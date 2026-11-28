import { test, expect } from "@playwright/test";

test("My First Playwright Typescript Test", async ({ page }) => {
  await page.goto("https://www.bing.com/");

  await page
    .locator('textarea[type="search"]')
    .fill("Playwright by Testers Talk");
  await page.getByRole("button", { name: "Search", exact: true }).click();

  await page.waitForLoadState("domcontentloaded");

  await page
    .getByRole("link", {
      name: "Playwright by Testers Talk",
    })
    .first()
    .click();

  await expect(page).toHaveTitle(`Playwright by Testers Talk - Search`);
});
