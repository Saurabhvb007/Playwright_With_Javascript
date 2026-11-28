import { test, expect } from "@playwright/test";

test("Read Env File Config in playwright", async ({ page }) => {
  
  await page.goto(`${process.env.PLAYWRIGHT_URL}`);

  await expect(page).toHaveTitle(/Playwright/i);
  
await page.getByRole('link', { name: 'Get started' }).click();
await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  
});