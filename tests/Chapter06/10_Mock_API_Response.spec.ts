import { test, expect } from "@playwright/test";

test("Mock API response in playwright", async ({ page }) => {
    await page.route('*/**/api/v1/fruits',async route =>{

        const response = await route.fetch();
        const json = await response.json();

        json.push({name: 'abc', id:10});
        json.push({name: 'def', id:10});
        json.push({name: 'ghi', id:10});
        json.push({name: 'jkl', id:10});
        json.push({name: 'mno', id:10});

        await route.fulfill({response,json});
    })

    await page.goto('https://demo.playwright.dev/api-mocking/');

    await expect(page.getByText('abc')).toBeVisible();
    await expect(page.getByText('def')).toBeVisible();
    await expect(page.getByText('ghi')).toBeVisible();
    await expect(page.getByText('jkl')).toBeVisible();
    await expect(page.getByText('mno')).toBeVisible();
});
