import { expect, test } from "@playwright/test";

test.describe("blog rendering", () => {
  test("index links to a post that renders with its schema", async ({ page }) => {
    await page.goto("/blog");
    await expect(page.getByRole("heading", { level: 1, name: "Blog" })).toBeVisible();

    const post = page.locator('main a[href^="/blog/"]').first();
    const title = await post.getByRole("heading").innerText();
    await post.click();

    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(schemas.some((s) => s.includes('"Article"'))).toBe(true);
    await expect(page.locator("article")).not.toContainText("<p>");
  });

  test("browser back returns to the earlier page of posts", async ({ page }) => {
    await page.goto("/blog");
    const first = page.locator('main a[href^="/blog/"]').first();
    const href = await first.getAttribute("href");
    await page.getByRole("link", { name: "Next page" }).click();
    await page.waitForURL(/page=2/);
    await page.goBack();
    await expect(first).toHaveAttribute("href", href!);
  });
});
