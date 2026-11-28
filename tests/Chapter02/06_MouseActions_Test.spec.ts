import { test, expect } from '@playwright/test';


test('Mouse actions in playwright', async ({ page }) => {

    // Left button click
    await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
    await page.getByRole('link', {name: 'Playwright by Testers Talk - YouTube',exact: true}).click({ button: 'left' });
   await page.waitForLoadState("domcontentloaded");

    // Middle button click
   await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
    await page.getByRole('link', {name: 'Playwright by Testers Talk - YouTube',exact: true}).click({ button: 'middle' });
    
    await page.waitForLoadState("domcontentloaded");

    // Right button click
    await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
  await page.getByRole('link', {name: 'Playwright by Testers Talk - YouTube',exact: true}).click({ button: 'right' });
    
    await page.waitForLoadState("domcontentloaded");

    // Mouse hover
    await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
    const voiceSearch = page.getByLabel('Search by voice');

console.log(await voiceSearch.count());

    // Double click
    await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
    await page.getByLabel('Search by voice').dblclick();
});
