import type { Metadata } from "next";
import Link from "next/link";
import { Bot } from "lucide-react";
import { requireAdminPage } from "@/lib/auth/admin-page";
import { listCrawlerHits, rangeStartDay, summarizeCrawlerHits } from "@/lib/crawlers/report";
import type { CrawlerCategory } from "@/lib/crawlers/known";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const RANGES = [7, 30, 90] as const;
const KINDS = ["page", "robots", "sitemap", "llms"] as const;
const KIND_LABEL: Record<(typeof KINDS)[number], string> = { page: "Pages", robots: "robots.txt", sitemap: "Sitemap", llms: "llms.txt" };
const CATEGORY_LABEL: Record<CrawlerCategory, string> = {
  search: "Search engine",
  "ai-crawler": "AI crawler",
  "ai-search": "AI search",
  "ai-assistant": "AI assistant",
  social: "Social preview",
  seo: "SEO tool",
};

const fmt = new Intl.NumberFormat("en-GB");
const dayFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** Admin › Crawler reports: known bots' requests per day and kind, counted by proxy.ts (migration 005). */
export default async function CrawlersPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  await requireAdminPage();
  const wanted = Number((await searchParams).days);
  const days = (RANGES as readonly number[]).includes(wanted) ? wanted : 30;
  const rows = summarizeCrawlerHits(await listCrawlerHits(rangeStartDay(days, new Date())));
  const sum = (k: (typeof KINDS)[number] | "total") => rows.reduce((n, r) => n + r[k], 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-3xl font-semibold text-foreground flex items-center gap-3">
          <Bot className="w-8 h-8 text-signal" />
          Crawler reports
        </h2>
        <p className="text-muted-foreground">Requests from known search engines, AI bots and SEO tools, per bot (Istanbul days).</p>
      </div>

      <nav aria-label="Range" className="flex gap-2">
        {RANGES.map((d) => (
          <Link
            key={d}
            href={`/admin/crawlers?days=${d}`}
            aria-current={d === days ? "page" : undefined}
            className={cn(
              "rounded-md border px-3 py-1.5 text-sm font-medium",
              d === days ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            Last {d} days
          </Link>
        ))}
      </nav>

      {rows.length === 0 ? (
        <p className="rounded-md border border-border bg-surface p-6 text-muted-foreground">No requests from known bots in this period.</p>
      ) : (
        <div className="overflow-x-auto rounded-md border border-border bg-surface">
          <table className="w-full min-w-[760px] text-sm" data-testid="crawler-table" aria-label="Crawler reports">
            <thead className="bg-secondary text-left text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Crawler</th>
                <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                {KINDS.map((k) => <th key={k} scope="col" className="px-4 py-3 text-right font-semibold">{KIND_LABEL[k]}</th>)}
                <th scope="col" className="px-4 py-3 text-right font-semibold">Total requests</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Last seen</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-border">
                  <th scope="row" className="px-4 py-3 text-left font-normal">
                    <b className="block font-semibold text-foreground">{r.name}</b>
                    {r.org ? <span className="text-muted-foreground">{r.org}</span> : null}
                  </th>
                  <td className="px-4 py-3"><span className="rounded-md border border-border px-2 py-0.5 text-xs">{r.category ? CATEGORY_LABEL[r.category] : "Unknown"}</span></td>
                  {KINDS.map((k) => <td key={k} className="px-4 py-3 text-right tabular-nums">{r[k] ? fmt.format(r[k]) : "—"}</td>)}
                  <td className="px-4 py-3 text-right font-semibold tabular-nums">{fmt.format(r.total)}</td>
                  <td className="px-4 py-3 text-right text-muted-foreground">{dayFmt.format(new Date(`${r.lastDay}T00:00:00Z`))}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-border font-semibold">
                <th scope="row" colSpan={2} className="px-4 py-3 text-left">Total</th>
                {KINDS.map((k) => <td key={k} className="px-4 py-3 text-right tabular-nums">{fmt.format(sum(k))}</td>)}
                <td className="px-4 py-3 text-right tabular-nums">{fmt.format(sum("total"))}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      <p className="text-sm text-muted-foreground">
        Bots are not blocked. Counts follow the user agent a request announces, which can be faked. Pages served from cache are counted.
      </p>
    </div>
  );
}
