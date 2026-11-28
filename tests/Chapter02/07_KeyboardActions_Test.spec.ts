import { test, expect } from '@playwright/test';


test('Keyboard actions in playwright', async ({ page }) => {

    await page.goto('https://www.bing.com')

    //Enter Action
    // await page.getByTitle('Enter your search term').fill('Playwright by Testers Talk');
    // await page.getByTitle('Enter your search term').press('Enter');

    // Selecting & deleting from keyboard
    // await page.getByTitle('Enter your search term').fill('Playwright by Testers Talk');
    // await page.keyboard.press('Control+A');
    // await page.keyboard.press('Delete');

    // Press TAB and Enter
    await page.getByTitle('Enter your search term').click();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter'); 

    })