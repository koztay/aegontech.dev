import { expect, test } from "@playwright/test";

// Bot requests (proxy.ts) -> crawler_hits (migration 005) -> Admin › Crawler reports. Needs a server with the real
// SUPABASE_* keys and migration 005 applied, and the admin password in E2E_ADMIN_PASSWORD.
const GPTBOT = "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)";
const password = process.env.E2E_ADMIN_PASSWORD;

test.describe("crawler report", () => {
  test("bot requests to a page, robots.txt, a sitemap and llms.txt show up for staff", async ({ page, playwright, baseURL }) => {
    test.skip(!password, "E2E_ADMIN_PASSWORD not set");
    const bot = await playwright.request.newContext({ baseURL, extraHTTPHeaders: { "user-agent": GPTBOT } });
    for (const path of ["/", "/robots.txt", "/sitemap.xml", "/llms.txt"]) {
      expect((await bot.get(path)).status(), path).toBe(200);
    }
    await bot.dispose();

    const login = await page.request.post("/api/admin/login", { data: { password } });
    expect(login.status()).toBe(200);

    // The count is written in the background, so give it a moment.
    await expect(async () => {
      await page.goto("/admin/crawlers?days=7");
      const row = page.getByTestId("crawler-table").getByRole("row", { name: /GPTBot/ });
      await expect(row).toContainText("OpenAI");
      await expect(row).toContainText("AI crawler");
    }).toPass({ timeout: 30_000 });
  });

  test("a signed-out visitor cannot open the report", async ({ page }) => {
    await page.goto("/admin/crawlers");
    await expect(page).toHaveURL(/\/admin-login/);
  });
});
