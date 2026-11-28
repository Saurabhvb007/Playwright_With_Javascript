import { test, expect } from '@playwright/test';

test('Get Text & Get attribute value in playwright', async ({ page }) => {

    await page.goto('https://github.com/BakkappaN');

    // Get element text & assert
    const name = await page.locator('[itemprop="name"]').textContent();
    const finalName = name?.trim();
    console.log(`Name is : ${finalName}`);
    expect(finalName).toBe('Testers Talk');

    const name1 = await page.locator('[itemprop="name"]').innerText();
    const finalName1 = name1?.trim();
    console.log(`Name is : ${finalName1}`);
    expect(finalName1).toBe('Testers Talk');

    // Get attribute value
    const attributeValue = await page.getByTestId('repositories').first().getAttribute('data-selected-links');
    console.log(`Attribute value is : ${attributeValue}`);
});