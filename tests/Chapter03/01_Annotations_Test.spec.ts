import { test, expect } from "@playwright/test";

test("Test 1", async ({ page }) => {
  
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveTitle(/Playwright/i);
  
await page.getByRole('link', { name: 'Get started' }).click();
await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  
});

test.skip("Test 2", async ({ page }) => {
  
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveTitle(/Playwright/i);
  
await page.getByRole('link', { name: 'Get started' }).click();
await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  
});

test.only("Test 3", async ({ page }) => {
  
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveTitle(/Playwright/i);
  
await page.getByRole('link', { name: 'Get started' }).click();
await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  
});


