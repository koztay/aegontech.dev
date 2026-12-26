import { expect, test } from "@playwright/test";

test.describe("marketing home", () => {
  test("shows three products and links to the full list", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator('#work a[href^="/portfolio/"]')).toHaveCount(3);
    await expect(page.locator('#work a[href="/portfolio"]')).toBeVisible();
  });

  test("portfolio rows open the product page", async ({ page }) => {
    await page.goto("/portfolio");
    const row = page.locator('main a[href^="/portfolio/"]').first();
    const title = await row.getByRole("heading").innerText();
    await row.click();
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
  });

  test("unknown address shows the site's own 404", async ({ page }) => {
    const response = await page.goto("/does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("link", { name: /see our products/i })).toBeVisible();
  });
});
