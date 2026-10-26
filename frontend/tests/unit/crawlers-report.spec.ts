import { vi } from "vitest";
vi.mock("server-only", () => ({}));
import { describe, expect, it } from "vitest";
import { rangeStartDay, summarizeCrawlerHits } from "@/lib/crawlers/report";

describe("summarizeCrawlerHits", () => {
  it("adds up kinds and days per crawler, busiest first, with catalog labels", () => {
    const rows = summarizeCrawlerHits([
      { day: "2026-10-26", crawler: "gptbot", kind: "page", requests: 5 },
      { day: "2026-10-25", crawler: "gptbot", kind: "robots", requests: 2 },
      { day: "2026-10-24", crawler: "googlebot", kind: "page", requests: 40 },
      { day: "2026-10-26", crawler: "googlebot", kind: "sitemap", requests: 3 },
      { day: "2026-10-20", crawler: "retired-bot", kind: "page", requests: 1 },
    ]);
    expect(rows.map((r) => [r.id, r.total])).toEqual([["googlebot", 43], ["gptbot", 7], ["retired-bot", 1]]);
    expect(rows[0]).toMatchObject({ name: "Googlebot", org: "Google", category: "search", page: 40, sitemap: 3, lastDay: "2026-10-26" });
    expect(rows[1]).toMatchObject({ category: "ai-crawler", page: 5, robots: 2, lastDay: "2026-10-26" });
    expect(rows[2]).toMatchObject({ name: "retired-bot", org: null, category: null });
  });
});

describe("rangeStartDay", () => {
  it("counts back in Istanbul days, today included", () => {
    expect(rangeStartDay(7, new Date("2026-10-26T22:30:00Z"))).toBe("2026-10-21"); // already the 27th in Istanbul
    expect(rangeStartDay(1, new Date("2026-10-26T10:00:00Z"))).toBe("2026-10-26");
    expect(rangeStartDay(30, new Date("2026-03-01T10:00:00Z"))).toBe("2026-01-31");
  });
});
