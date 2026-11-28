import { test, expect } from "@playwright/test";

test("Multiple Browsers/Tabs in Playwright", async ({ page, browser }) => {
    await page.goto("https://playwright.dev/");

    await expect(page).toHaveTitle(/Playwright/i);

    await page.getByRole("link", { name: "Get started" }).click();
    await expect(
        page.getByRole("heading", { name: "Installation" }),
    ).toBeVisible();

    //New Browser Context
    const context = await browser.newContext();
    const page2 = await context.newPage();

    await page2.goto("https://playwright.dev/");

    await expect(page2).toHaveTitle(/Playwright/i);

    await page2.getByRole("link", { name: "Get started" }).click();
    await expect(
        page2.getByRole("heading", { name: "Installation" }),
    ).toBeVisible();

    //New Tab in the same Browser Context
    const tab2 = await context.newPage();
    await tab2.goto("https://playwright.dev/");

    await expect(tab2).toHaveTitle(/Playwright/i);
});
