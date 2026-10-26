import "server-only";
import { getDb, unwrap } from "@/lib/db/supabase";
import { crawlerById, type CrawlerCategory, type CrawlerKind } from "./known";

/** Days are counted in this timezone, both by record_crawler_hit() (005) and by the report's ranges. */
export const CRAWLER_TIMEZONE = "Europe/Istanbul";

export interface CrawlerHit { day: string; crawler: string; kind: CrawlerKind; requests: number }

export interface CrawlerRow {
  id: string; name: string; org: string | null; category: CrawlerCategory | null;
  page: number; robots: number; sitemap: number; llms: number; total: number;
  /** Latest Istanbul day with a request. */
  lastDay: string;
}

/** The crawler report's rows (005) from `fromDay` (Istanbul `YYYY-MM-DD`) on, newest first. Service role: call only behind requireAdminPage(). */
export async function listCrawlerHits(fromDay: string): Promise<CrawlerHit[]> {
  const out: CrawlerHit[] = [];
  for (let from = 0; ; from += 1000) {
    const rows = unwrap(
      await getDb().from("crawler_hits").select("day, crawler, kind, requests")
        .gte("day", fromDay).order("day", { ascending: false }).order("crawler").order("kind").range(from, from + 999)
    ) as CrawlerHit[] | null;
    out.push(...(rows ?? []));
    if (!rows || rows.length < 1000) return out;
  }
}

/** One row per crawler over the fetched days, busiest first; ids no longer in the catalog keep their raw id. */
export function summarizeCrawlerHits(hits: CrawlerHit[]): CrawlerRow[] {
  const by = new Map<string, CrawlerRow>();
  for (const h of hits) {
    let row = by.get(h.crawler);
    if (!row) {
      const c = crawlerById(h.crawler);
      row = { id: h.crawler, name: c?.name ?? h.crawler, org: c?.org ?? null, category: c?.category ?? null, page: 0, robots: 0, sitemap: 0, llms: 0, total: 0, lastDay: h.day };
      by.set(h.crawler, row);
    }
    row[h.kind] += h.requests;
    row.total += h.requests;
    if (h.day > row.lastDay) row.lastDay = h.day;
  }
  return [...by.values()].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
}

/** The Istanbul calendar day `days - 1` days before `now` (the range includes today). */
export function rangeStartDay(days: number, now: Date): string {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: CRAWLER_TIMEZONE }).format(now);
  const d = new Date(`${today}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - (days - 1));
  return d.toISOString().slice(0, 10);
}
