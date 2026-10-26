import type { CrawlerKind } from "./known";

/**
 * Counts one crawler request through the service-role-only `record_crawler_hit` RPC (005). Called from proxy.ts inside
 * `waitUntil`, so the response never waits on it; a missing key or a failed call only loses that count.
 */
export async function recordCrawlerHit(crawler: string, kind: CrawlerKind): Promise<void> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  try {
    await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/record_crawler_hit`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_crawler: crawler, p_kind: kind }),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    // a lost count is fine; the page was served
  }
}
