import { test, expect } from '@playwright/test';
import path from 'path';
import { readExcelFile } from '../../src/utils/ExcelHelper.js';

const filePath = path.resolve('test-data/qa/testdata.xlsx');

const records = readExcelFile(filePath);

for (const record of records) {
    test(
        `Data Driven Testing Using Excel file in Playwright: ${record.Skill1}`,
        { tag: ['@DataDrivenTesting'] },
        async ({ page }) => {
            await page.goto('https://www.bing.com/');

            await page.locator('textarea[type="search"]').fill(record.Skill1);

            await page.getByRole('button', {
                name: 'Search',
                exact: true
            }).click();

            await page.waitForLoadState('domcontentloaded');

            await page.getByRole('link', {
                name: record.Skill1
            }).first().click();

            await expect(page).toHaveTitle(
                `${record.Skill1} - Search`
            );
        }
    );
}