
import { test, expect } from "@playwright/test";

test("Verify Playwright Chromium", async ({ page }) => {

  await page.goto('https://playwright.dev/');
 
  await expect(page).toHaveTitle(/Playwright/i);

   await expect(page.getByRole('link', { name: 'Playwright logo Playwright' })).toBeVisible();
   await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
   await expect(page.locator('h1')).toContainText('Playwright enables reliable web automation for testing, scripting, and AI agents.');
   await expect(page.getByRole('banner')).toContainText('One API to drive Chromium, Firefox, and WebKit — in your tests, your scripts, and your agent workflows. Available for TypeScript, Python, .NET, and Java.');

});
