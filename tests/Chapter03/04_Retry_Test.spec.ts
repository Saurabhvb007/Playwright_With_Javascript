import { test, expect } from "@playwright/test";

test("My First Playwright Typescript Test", async ({ page }) => {
  
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveTitle(/Playwright/i);
  
await page.getByRole('link', { name: 'Get started' }).click();
await expect(page.getByRole('heading', { name: '123/Installation' })).toBeVisible();
  
});