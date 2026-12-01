import { test, expect } from "@playwright/test";

test("Mock API request in playwright", async ({ page }) => {
    await page.route('*/**/api/v1/fruits',async route =>{
        const json =[
            {name :  'abc', id : 10},
            {name :  'def', id : 11},
            {name :  'ghi', id : 12},
            {name :  'jkl', id : 13},
            {name :  'mno', id : 14},

        ];
        await route.fulfill({json});
    })
 
    await page.goto('https://demo.playwright.dev/api-mocking/');

    await expect(page.getByText('abc')).toBeVisible();
    await expect(page.getByText('def')).toBeVisible();
    await expect(page.getByText('ghi')).toBeVisible();
    await expect(page.getByText('jkl')).toBeVisible();
    await expect(page.getByText('mno')).toBeVisible();
});
