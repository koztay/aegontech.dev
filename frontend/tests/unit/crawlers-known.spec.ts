import { describe, expect, it } from "vitest";
import { CRAWLERS, crawlerKindOf, detectCrawler } from "@/lib/crawlers/known";

describe("detectCrawler", () => {
  it("recognises the vendors' published user agents", () => {
    expect(detectCrawler("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)")?.id).toBe("gptbot");
    expect(detectCrawler("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot")?.id).toBe("chatgpt-user");
    expect(detectCrawler("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)")?.id).toBe("claudebot");
    expect(detectCrawler("Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)")?.id).toBe("perplexitybot");
    expect(detectCrawler("Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/W.X.Y.Z Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)")?.id).toBe("googlebot");
    expect(detectCrawler("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)")?.id).toBe("applebot");
    expect(detectCrawler("Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)")?.id).toBe("bingbot");
  });
  it("prefers the specific token over the general one", () => {
    expect(detectCrawler("Mozilla/5.0 (compatible; Applebot-Extended/0.1)")?.id).toBe("applebot-extended");
    expect(detectCrawler("Mozilla/5.0 (compatible; Claude-User/1.0)")?.id).toBe("claude-user");
  });
  it("leaves people and empty user agents alone", () => {
    expect(detectCrawler("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1")).toBeNull();
    expect(detectCrawler(null)).toBeNull();
    expect(detectCrawler("")).toBeNull();
  });
  it("uses ids the database accepts and never two crawlers with one id", () => {
    for (const c of CRAWLERS) expect(c.id).toMatch(/^[a-z0-9][a-z0-9-]{0,39}$/);
    expect(new Set(CRAWLERS.map((c) => c.id)).size).toBe(CRAWLERS.length);
  });
  it("no general token sits before a more specific one that contains it", () => {
    CRAWLERS.forEach((c, i) => {
      for (const later of CRAWLERS.slice(i + 1)) expect(later.token.includes(c.token), `${c.token} shadows ${later.token}`).toBe(false);
    });
  });
});

describe("crawlerKindOf", () => {
  it("tells robots, sitemaps and llms.txt from pages", () => {
    expect(crawlerKindOf("/robots.txt")).toBe("robots");
    expect(crawlerKindOf("/sitemap/0.xml")).toBe("sitemap");
    expect(crawlerKindOf("/llms.txt")).toBe("llms");
    expect(crawlerKindOf("/portfolio/maximus-iptv-player")).toBe("page");
  });
});
