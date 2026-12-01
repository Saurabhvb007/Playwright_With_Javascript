import { test, expect } from '@playwright/test';
import { readJSONFile } from '../../src/utils/JsonHelper.js';

type TestData = {
    TestDataSet1: {
        Skill1: string;
        Skill2: string;
    };
    TestDataSet2: {
        Skill1: string;
        Skill2: string;
    };
};

const typedTestData = readJSONFile<TestData>(
    'test-data/qa/testdata.json'
);

for (const dataSetName in typedTestData) {

    const skill = typedTestData[dataSetName as keyof TestData];

    test(
        `Data Driven Testing Using JSON file in Playwright: ${skill.Skill2}`,
        { tag: ['@DataDrivenTesting'] },
        async ({ page }) => {

            await page.goto('https://www.bing.com/');

            await page
                .locator('textarea[type="search"]')
                .fill(skill.Skill2);

            await page.getByRole('button', {
                name: 'Search',
                exact: true
            }).click();

            await page.waitForLoadState('domcontentloaded');

            await page.getByRole('link', {
                name: skill.Skill2
            }).first().click();

            await expect(page).toHaveTitle(
                `${skill.Skill2} - Search`
            );
        }
    );
}