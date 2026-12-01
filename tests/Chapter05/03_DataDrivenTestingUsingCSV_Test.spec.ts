import { test, expect } from '@playwright/test';
import { parse } from 'csv-parse/sync';
import fs from 'fs';
import path from 'path';

type TestRecords = {
    Skill1: string;
    Skill2: string;
};

const filePath = path.resolve('test-data/qa/testdata.csv');

const records = parse(fs.readFileSync(filePath, 'utf-8'), {
    columns: true,
    skip_empty_lines: true
}) as TestRecords[];

for (const record of records) {
    test(
        `Data Driven Testing Using CSV file in Playwright: ${record.Skill2}`,
        { tag: ['@DataDrivenTesting'] },
        async ({ page }) => {
            await page.goto('https://www.bing.com/');

            await page.locator('textarea[type="search"]').fill(record.Skill2);

            await page.getByRole('button', {
                name: 'Search',
                exact: true
            }).click();

            await page.waitForLoadState('domcontentloaded');

            await page.getByRole('link', {
                name: record.Skill2
            }).first().click();

            await expect(page).toHaveTitle(
                `${record.Skill2} - Search`
            );
        }
    );
}