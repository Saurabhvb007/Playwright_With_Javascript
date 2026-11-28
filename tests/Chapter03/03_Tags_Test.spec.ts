import { test, expect } from "@playwright/test";

test("My First Playwright Typescript Test 01",{tag: ['@SmokeTesting']}, async ({ page }) => {
  
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveTitle(/Playwright/i);
  
await page.getByRole('link', { name: 'Get started' }).click();
await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  
});

test("My Second Playwright Typescript Test 02",{tag: ['@SmokeTesting', '@RegressionTesting']}, async ({ page }) => {
  
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveTitle(/Playwright/i);
  
await page.getByRole('link', { name: 'Get started' }).click();
await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  
});

test("My Third Playwright Typescript Test 03",{tag: ['@RegressionTesting']}, async ({ page }) => {
  
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveTitle(/Playwright/i);
  
await page.getByRole('link', { name: 'Get started' }).click();
await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  
});