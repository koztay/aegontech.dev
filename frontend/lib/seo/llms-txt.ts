/**
 * Builds /llms.txt (https://llmstxt.org) from the site's live content. Pure: the route handler fetches the data, so
 * this stays easy to test. Only published, indexable content goes in; a section with no data is left out.
 */
import { slugify } from "@/lib/slug";

export interface LlmsTxtData {
  siteUrl: string;
  services: { title: string; description: string }[];
  portfolio: { title: string; description: string; type: "saas" | "mobile" }[];
  posts: { slug: string; title: string; excerpt: string }[];
}

/** Keep a description to one line (llms.txt link lists are one item per line). */
function oneLine(text: string | null | undefined): string {
  return (text ?? "").replace(/\s+/g, " ").trim();
}

function item(title: string, url: string, description?: string): string {
  const d = oneLine(description);
  return d ? `- [${oneLine(title)}](${url}): ${d}` : `- [${oneLine(title)}](${url})`;
}

/** The canonical origin: proxy.ts 301s the apex host to www, so links point at www directly. */
export function normalizeSiteUrl(url: string | undefined): string {
  const u = new URL(url || "https://www.aegontech.dev");
  if (u.hostname === "aegontech.dev") u.hostname = "www.aegontech.dev";
  return u.origin;
}

export function buildLlmsTxt({ siteUrl, services, portfolio, posts }: LlmsTxtData): string {
  const lines: string[] = [
    "# Aegontech.dev",
    "",
    "> Aegontech.dev is a software product studio that designs, engineers and ships SaaS platforms and mobile apps end to end, from the first sketch to the App Store. The content below comes from the studio's own portfolio, services and blog.",
    "",
    "The site is in English. The home page holds the work, practice and contact sections; each portfolio project has its own page under /portfolio/ and each blog post under /blog/.",
    "",
    "## Main pages",
    "",
    item("Home", `${siteUrl}/`, "who the studio is, selected work, practice and contact"),
    item("Portfolio", `${siteUrl}/portfolio`, "SaaS platforms and mobile apps the studio has shipped"),
    item("Blog", `${siteUrl}/blog`, "articles from the studio"),
    item("Contact", `${siteUrl}/#contact`, "contact form and studio details"),
  ];

  if (services.length) {
    lines.push("", "## Services", "");
    for (const s of services) lines.push(item(s.title, `${siteUrl}/#practice`, s.description));
  }
  if (portfolio.length) {
    lines.push("", "## Portfolio", "");
    for (const p of portfolio) {
      const kind = p.type === "mobile" ? "Mobile app" : "SaaS";
      const d = oneLine(p.description);
      lines.push(item(p.title, `${siteUrl}/portfolio/${slugify(p.title)}`, d ? `${kind}. ${d}` : kind));
    }
  }
  if (posts.length) {
    lines.push("", "## Blog", "");
    for (const p of posts) lines.push(item(p.title, `${siteUrl}/blog/${encodeURIComponent(p.slug)}`, p.excerpt));
  }

  lines.push("", "## Optional", "", item("Sitemap", `${siteUrl}/sitemap.xml`), "");
  return lines.join("\n");
}
