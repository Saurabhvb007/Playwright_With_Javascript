import { test, expect } from "@playwright/test";

test("Test 01", async ({ page }) => {
  
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveTitle(/Playwright/i);
  
await page.getByRole('link', { name: 'Get started' }).click();
await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  
});

test("Test 02", async ({ page }) => {
  
 expect(true).toBe(false);
  
});

test("Test 03", async ({ page }) => {
  
 expect(true).toBe(false);
  
});