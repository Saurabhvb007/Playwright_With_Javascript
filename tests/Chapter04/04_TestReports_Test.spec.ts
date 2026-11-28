import { test, expect } from "@playwright/test";

test.describe("Smoke Testing", () => {
  test("Test 1", async ({ page }) => {

    await page.goto("https://playwright.dev/");

    await expect(page).toHaveTitle(/Playwright/i);

    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();

  });

});


test.describe("Regression Testing", () => {
  test("Test 2", async ({ page }) => {

    await page.goto("https://playwright.dev/");

    await expect(page).toHaveTitle(/Playwright/i);

    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();

  });

  test("Test 3", async ({ page }) => {

    await page.goto("https://playwright.dev/");

    await expect(page).toHaveTitle(/Playwright/i);

    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();

  });

  test("Test 4", async ({ page }) => {

    await page.goto("https://playwright.dev/");

    await expect(page).toHaveTitle(/Playwright/i);

    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page.getByRole('heading', { name: '123//Installation' })).toBeVisible();

  });
})



