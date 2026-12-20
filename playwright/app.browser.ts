import { test, expect } from "@playwright/test";

test.describe("KaryaJahit Konveksi Browser E2E", () => {
  test("homepage renders main heading, catalog link, and health endpoint", async ({
    page,
    request,
  }) => {
    const healthRes = await request.get("/api/health");
    expect(healthRes.ok()).toBe(true);
    const healthJson = await healthRes.json();
    expect(["ok", "degraded"]).toContain(healthJson.status);

    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('a[href="/katalog"]').first()).toBeVisible();
  });

  test("404 fallback page renders cleanly for unknown routes", async ({
    page,
  }) => {
    const response = await page.goto("/route-does-not-exist-404");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('a[href="/"]').first()).toBeVisible();
  });

  test("catalog and estimator routes render cleanly", async ({ page }) => {
    await page.goto("/katalog");
    await expect(page.locator("h1")).toBeVisible();

    await page.goto("/estimasi");
    await expect(page.locator("h1")).toBeVisible();
  });
});
