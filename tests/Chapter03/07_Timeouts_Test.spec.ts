import { test, expect } from "@playwright/test";

test("My First Playwright Typescript Test", async ({ page }) => {
   test.setTimeout(1 * 60 * 1000);
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveTitle(/Playwright/i);
  
await page.getByRole('link', { name: '12345//Get started' }).click({timeout: 6000});
await expect(page.getByRole('heading', { name: '12345//Installation' })).toBeVisible({timeout: 10000});
  
 await page.waitForTimeout(70000);
});