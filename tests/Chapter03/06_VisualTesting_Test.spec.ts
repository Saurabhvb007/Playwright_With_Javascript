import { test, expect } from "@playwright/test";

test("Visual Comparison in Playwright", async ({ page }) => {
  await page.goto("https://github.com/login");

  // Compare page screnshots
  await expect(page).toHaveScreenshot("github-loginpage.png");

  await page.locator("#login_field").fill("testersTalk");

  await expect(page).toHaveScreenshot("github-loginpage.png");
});

test("Element Visual Comparison in Playwright", async ({ page }) => {
  await page.goto("https://github.com/login");

  // Compare element screenshots
  await expect(page).toHaveScreenshot("github-loginpage.png");

  const element = page
    .locator('form[action="/session"]')
    .filter({ has: page.locator("#login_field") });

  await expect(element).toHaveScreenshot("github-loginelementpage.png");

  await page.locator("#login_field").fill("testersTalk");

  await expect(element).toHaveScreenshot("github-loginelementpage.png");
});
