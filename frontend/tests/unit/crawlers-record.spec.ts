import { afterEach, describe, expect, it, vi } from "vitest";
import { recordCrawlerHit } from "@/lib/crawlers/record";

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("recordCrawlerHit", () => {
  it("posts the crawler and kind to the service-role RPC", async () => {
    vi.stubEnv("SUPABASE_URL", "https://db.test/");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "srk");
    const fetchMock = vi.fn(async () => new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    await recordCrawlerHit("gptbot", "page");
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://db.test/rest/v1/rpc/record_crawler_hit");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer srk");
    expect(JSON.parse(String(init.body))).toEqual({ p_crawler: "gptbot", p_kind: "page" });
  });
  it("does nothing without a key and swallows network errors", async () => {
    vi.stubEnv("SUPABASE_URL", "https://db.test");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
    const fetchMock = vi.fn(async () => { throw new Error("down"); });
    vi.stubGlobal("fetch", fetchMock);
    await recordCrawlerHit("gptbot", "page");
    expect(fetchMock).not.toHaveBeenCalled();
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "srk");
    await expect(recordCrawlerHit("gptbot", "page")).resolves.toBeUndefined();
  });
});
