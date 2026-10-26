/**
 * /llms.txt (https://llmstxt.org): what the site is, for AI assistants. Generated from the same tables the pages read,
 * revalidated hourly. Queries here do NOT fall back to the pages' placeholder items, so nothing invented gets listed;
 * a failed query only leaves its section out.
 */
import { getDb, unwrap } from "@/lib/db/supabase";
import { buildLlmsTxt, normalizeSiteUrl, type LlmsTxtData } from "@/lib/seo/llms-txt";

export const revalidate = 3600;

async function rows<T>(label: string, query: () => PromiseLike<{ data: T[] | null; error: { message: string } | null }>): Promise<T[]> {
  try {
    return unwrap(await query()) ?? [];
  } catch (error) {
    console.warn(`llms.txt: ${label} unavailable`, error instanceof Error ? error.message : error);
    return [];
  }
}

export async function GET() {
  const [services, portfolio, posts] = await Promise.all([
    rows<LlmsTxtData["services"][number]>("services", () =>
      getDb().from("services").select("title, description").order("sort_order", { ascending: true }).order("id")),
    rows<LlmsTxtData["portfolio"][number]>("portfolio", () =>
      getDb().from("portfolio_items").select("title, description, type").eq("published", true)
        .order("created_at", { ascending: false }).order("id")),
    rows<LlmsTxtData["posts"][number]>("blog", () =>
      getDb().from("blog_posts").select("slug, title, excerpt").eq("status", "published")
        .order("published_at", { ascending: false }).order("id").limit(100)),
  ]);

  const body = buildLlmsTxt({ siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL), services, portfolio, posts });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
