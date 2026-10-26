/**
 * Known crawlers, recognised by a user-agent token (first match wins, so the more specific token comes first, e.g.
 * Applebot-Extended before Applebot). `id` is what proxy.ts records (crawler_hits.crawler); the rest labels the admin
 * report. Categories follow the vendors' own docs: `search` indexes for a search engine, `ai-crawler` collects training
 * data, `ai-search` indexes for an AI answer engine, `ai-assistant` fetches a page because a person asked an assistant,
 * `seo` is a marketing tool. A user agent can be faked; the report counts what the requests claim to be.
 */
export type CrawlerCategory = "search" | "ai-crawler" | "ai-search" | "ai-assistant" | "seo" | "social";
export type Crawler = { id: string; name: string; org: string; category: CrawlerCategory; token: string };

export const CRAWLERS: readonly Crawler[] = [
  // OpenAI
  { id: "oai-searchbot", name: "OAI-SearchBot", org: "OpenAI", category: "ai-search", token: "oai-searchbot" },
  { id: "chatgpt-user", name: "ChatGPT-User", org: "OpenAI", category: "ai-assistant", token: "chatgpt-user" },
  { id: "gptbot", name: "GPTBot", org: "OpenAI", category: "ai-crawler", token: "gptbot" },
  // Anthropic
  { id: "claude-searchbot", name: "Claude-SearchBot", org: "Anthropic", category: "ai-search", token: "claude-searchbot" },
  { id: "claude-user", name: "Claude-User", org: "Anthropic", category: "ai-assistant", token: "claude-user" },
  { id: "claudebot", name: "ClaudeBot", org: "Anthropic", category: "ai-crawler", token: "claudebot" },
  // Perplexity
  { id: "perplexity-user", name: "Perplexity-User", org: "Perplexity", category: "ai-assistant", token: "perplexity-user" },
  { id: "perplexitybot", name: "PerplexityBot", org: "Perplexity", category: "ai-search", token: "perplexitybot" },
  // Google
  { id: "google-extended", name: "Google-Extended", org: "Google", category: "ai-crawler", token: "google-extended" },
  { id: "googleother", name: "GoogleOther", org: "Google", category: "ai-crawler", token: "googleother" },
  { id: "google-inspectiontool", name: "Google-InspectionTool", org: "Google", category: "search", token: "google-inspectiontool" },
  { id: "googlebot", name: "Googlebot", org: "Google", category: "search", token: "googlebot" },
  // Microsoft
  { id: "bingbot", name: "bingbot", org: "Microsoft", category: "search", token: "bingbot" },
  // Apple
  { id: "applebot-extended", name: "Applebot-Extended", org: "Apple", category: "ai-crawler", token: "applebot-extended" },
  { id: "applebot", name: "Applebot", org: "Apple", category: "ai-search", token: "applebot" },
  // Meta
  { id: "meta-externalagent", name: "meta-externalagent", org: "Meta", category: "ai-crawler", token: "meta-externalagent" },
  { id: "meta-externalfetcher", name: "meta-externalfetcher", org: "Meta", category: "ai-assistant", token: "meta-externalfetcher" },
  { id: "facebookexternalhit", name: "facebookexternalhit", org: "Meta", category: "social", token: "facebookexternalhit" },
  // Others: AI
  { id: "amazonbot", name: "Amazonbot", org: "Amazon", category: "ai-crawler", token: "amazonbot" },
  { id: "bytespider", name: "Bytespider", org: "ByteDance", category: "ai-crawler", token: "bytespider" },
  { id: "petalbot", name: "PetalBot", org: "Huawei", category: "ai-crawler", token: "petalbot" },
  { id: "ccbot", name: "CCBot", org: "Common Crawl", category: "ai-crawler", token: "ccbot" },
  { id: "mistralai-user", name: "MistralAI-User", org: "Mistral", category: "ai-assistant", token: "mistralai-user" },
  { id: "cohere-ai", name: "cohere-ai", org: "Cohere", category: "ai-crawler", token: "cohere-ai" },
  { id: "duckassistbot", name: "DuckAssistBot", org: "DuckDuckGo", category: "ai-assistant", token: "duckassistbot" },
  { id: "youbot", name: "YouBot", org: "You.com", category: "ai-search", token: "youbot" },
  { id: "diffbot", name: "Diffbot", org: "Diffbot", category: "ai-crawler", token: "diffbot" },
  // Others: search
  { id: "yandexbot", name: "YandexBot", org: "Yandex", category: "search", token: "yandexbot" },
  { id: "duckduckbot", name: "DuckDuckBot", org: "DuckDuckGo", category: "search", token: "duckduckbot" },
  { id: "baiduspider", name: "Baiduspider", org: "Baidu", category: "search", token: "baiduspider" },
  { id: "yeti", name: "Yeti", org: "Naver", category: "search", token: "yeti/" },
  // Social previews and SEO tools
  { id: "twitterbot", name: "Twitterbot", org: "X", category: "social", token: "twitterbot" },
  { id: "linkedinbot", name: "LinkedInBot", org: "LinkedIn", category: "social", token: "linkedinbot" },
  { id: "whatsapp", name: "WhatsApp", org: "Meta", category: "social", token: "whatsapp/" },
  { id: "telegrambot", name: "TelegramBot", org: "Telegram", category: "social", token: "telegrambot" },
  { id: "slackbot", name: "Slackbot", org: "Slack", category: "social", token: "slackbot" },
  { id: "ahrefsbot", name: "AhrefsBot", org: "Ahrefs", category: "seo", token: "ahrefsbot" },
  { id: "semrushbot", name: "SemrushBot", org: "Semrush", category: "seo", token: "semrushbot" },
  { id: "mj12bot", name: "MJ12bot", org: "Majestic", category: "seo", token: "mj12bot" },
  { id: "dotbot", name: "DotBot", org: "Moz", category: "seo", token: "dotbot" },
];

const byId = new Map(CRAWLERS.map((c) => [c.id, c]));
export const crawlerById = (id: string): Crawler | undefined => byId.get(id);

/** The crawler a user agent claims to be, or null for everything else (people, unknown bots). */
export function detectCrawler(userAgent: string | null | undefined): Crawler | null {
  if (!userAgent) return null;
  const ua = userAgent.toLowerCase();
  return CRAWLERS.find((c) => ua.includes(c.token)) ?? null;
}

export type CrawlerKind = "page" | "robots" | "sitemap" | "llms";

/** What the request fetched, for the report's columns. */
export function crawlerKindOf(pathname: string): CrawlerKind {
  if (pathname === "/robots.txt") return "robots";
  if (pathname === "/llms.txt") return "llms";
  if (pathname.startsWith("/sitemap")) return "sitemap";
  return "page";
}
