import { describe, expect, it, vi, beforeEach } from "vitest";
import { buildLlmsTxt, normalizeSiteUrl } from "@/lib/seo/llms-txt";

const SITE = "https://www.aegontech.dev";

describe("buildLlmsTxt", () => {
  const body = buildLlmsTxt({
    siteUrl: SITE,
    services: [{ title: "Product engineering", description: "We build\nSaaS platforms." }],
    portfolio: [{ title: "Maximus IPTV Player", description: "IPTV player for iPhone", type: "mobile" }],
    posts: [{ slug: "shipping-fast", title: "Shipping fast", excerpt: "How we ship." }],
  });

  it("starts with the site name and a blockquote summary", () => {
    const lines = body.split("\n");
    expect(lines[0]).toBe("# Aegontech.dev");
    expect(lines[2].startsWith("> ")).toBe(true);
  });
  it("lists main pages, data sections and the sitemap", () => {
    expect(body).toContain("## Main pages");
    expect(body).toContain("- [Product engineering](https://www.aegontech.dev/#practice): We build SaaS platforms.");
    expect(body).toContain("- [Maximus IPTV Player](https://www.aegontech.dev/portfolio/maximus-iptv-player): Mobile app. IPTV player for iPhone");
    expect(body).toContain("- [Shipping fast](https://www.aegontech.dev/blog/shipping-fast): How we ship.");
    expect(body).toContain("## Optional\n\n- [Sitemap](https://www.aegontech.dev/sitemap.xml)");
  });
  it("uses only absolute links on the production domain", () => {
    const links = [...body.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(5);
    for (const l of links) expect(l.startsWith(`${SITE}/`)).toBe(true);
  });
  it("leaves out sections with no data and makes no unverified claims", () => {
    const empty = buildLlmsTxt({ siteUrl: SITE, services: [], portfolio: [], posts: [] });
    expect(empty).not.toContain("## Services");
    expect(empty).not.toContain("## Portfolio");
    expect(empty).not.toContain("## Blog");
    expect(empty).not.toMatch(/rate limit/i);
    expect(new TextEncoder().encode(body).length).toBeLessThan(50_000);
  });
});

describe("normalizeSiteUrl", () => {
  it("points the apex host and trailing slashes at the www origin", () => {
    expect(normalizeSiteUrl(undefined)).toBe(SITE);
    expect(normalizeSiteUrl("https://aegontech.dev/")).toBe(SITE);
    expect(normalizeSiteUrl("https://www.aegontech.dev/")).toBe(SITE);
  });
});

const tables: Record<string, { data: unknown[] | null; error: { message: string } | null }> = {};
vi.mock("@/lib/db/supabase", async (orig) => {
  const actual = await orig<typeof import("@/lib/db/supabase")>();
  const chain = (table: string) => {
    const q: any = {
      select: () => q, order: () => q, eq: () => q, limit: () => q,
      then: (res: (v: unknown) => unknown, rej: (e: unknown) => unknown) => Promise.resolve(tables[table]).then(res, rej),
    };
    return q;
  };
  return { ...actual, getDb: () => ({ from: chain }) };
});

describe("GET /llms.txt", () => {
  beforeEach(() => {
    tables.services = { data: [{ title: "Mobile apps", description: "iOS and Android" }], error: null };
    tables.portfolio_items = { data: [], error: { message: "down" } };
    tables.blog_posts = { data: [{ slug: "a", title: "A", excerpt: "x" }], error: null };
  });
  it("answers text/plain utf-8 and drops only the section whose query failed", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const { GET } = await import("@/app/llms.txt/route");
    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    const text = await res.text();
    expect(text).toContain("## Services");
    expect(text).not.toContain("## Portfolio");
    expect(text).toContain("## Blog");
  });
});
