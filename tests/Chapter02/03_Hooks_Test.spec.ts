import { test, expect } from "@playwright/test";

test.beforeAll(async () => {
  console.log("Before All Tests");
});

test.afterAll(async () => {
  console.log("After All Tests");
});

test.beforeEach(async ({ page }) => {
  console.log("Before Each Test");
  await page.goto("https://playwright.dev/");
});

test.afterEach(async ({ page }) => {
  console.log("After Each Test");
  await expect(
    page.getByRole("heading", { name: "Installation" }),
  ).toBeVisible();
});

test("Test1", async ({ page }) => {
  //   await page.goto("https://playwright.dev/");
  console.log("Test1 execution is started");
  await expect(page).toHaveTitle(/Playwright/i);

  await page.getByRole("link", { name: "Get started" }).click();
  //await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test("Test2", async ({ page }) => {
  //await page.goto("https://playwright.dev/");
  console.log("Test2 execution is started");
  await expect(page).toHaveTitle(/Playwright/i);

  await page.getByRole("link", { name: "Get started" }).click();
  // await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
