import { test, expect } from "@playwright/test";

test("Mock API From HAR file in playwright", async ({ page }) => {
       await page.routeFromHAR('./har/fruits.har',{
        url: '**/api/v1/fruits',
        update: false
       })


    await page.goto('https://demo.playwright.dev/api-mocking/');
    
    await expect(page.getByText('Strawberry')).toBeVisible({ timeout: 15000 });
    await expect(page.getByText('abc')).toBeVisible();
    await expect(page.getByText('def')).toBeVisible();
    // await expect(page.getByText('jkl')).toBeVisible();
    // await expect(page.getByText('mno')).toBeVisible();
});