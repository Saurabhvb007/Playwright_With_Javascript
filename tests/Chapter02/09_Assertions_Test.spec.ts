import { test, expect } from '@playwright/test';


test('Assertions in playwright', async ({ page }) => {

    await page.goto('https://www.youtube.com/');

    const SearchBox = page.getByPlaceholder('Search');
    const dummyElement = page.getByPlaceholder('Playwright');

    //Visibility, Enablement, Editability, Emptiness Assertions
    await expect(SearchBox).toBeVisible();
    await expect(SearchBox).toBeEnabled();
    await expect(SearchBox).toBeEditable();
    await expect(SearchBox).toBeEmpty();

    //Negative Assertions
    await expect(dummyElement).not.toBeVisible();
    //await expect(dummyElement).not.toBeEnabled();
    // await expect(dummyElement).not.toBeEditable();
    // await expect(dummyElement).not.toBeEmpty(); 
    
    //URL, Title, Text, Count Assertions
    await SearchBox.fill('Playwright by Testers Talk');
    await SearchBox.press('Enter');
    await expect(page).toHaveURL('https://www.youtube.com/results?search_query=Playwright+by+Testers+Talk');
    await expect(page).toHaveTitle('Playwright by Testers Talk - YouTube');
   // await expect(page.locator('a[href="/@testerstalk"]')).filter({ hasText: /^Testers Talk$/ }).toHaveText('Testers Talk');
    await expect(page.locator('a[href="/@testerstalk"]')).toHaveCount(46);

    //await expect(page.locator('span[id="title"]')).toBeDisabled();

    


})