# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter02\06_MouseActions_Test.spec.ts >> Mouse actions in playwright
- Location: tests\Chapter02\06_MouseActions_Test.spec.ts:4:1

# Error details

```
Error: page.goto: net::ERR_ABORTED at https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E
Call log:
  - navigating to "https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | 
  4  | test('Mouse actions in playwright', async ({ page }) => {
  5  | 
  6  |     // Left button click
  7  |     await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
  8  |     await page.getByRole('link', {name: 'Playwright by Testers Talk - YouTube',exact: true}).click({ button: 'left' });
  9  |     page.close();
  10 |    
  11 | 
  12 |     // Middle button click
> 13 |    await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
     |               ^ Error: page.goto: net::ERR_ABORTED at https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E
  14 |     await page.getByRole('link', {name: 'Playwright by Testers Talk - YouTube',exact: true}).click({ button: 'middle' });
  15 |     page.close();
  16 |     
  17 | 
  18 |     // Right button click
  19 |     await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
  20 |   await page.getByRole('link', {name: 'Playwright by Testers Talk - YouTube',exact: true}).click({ button: 'right' });
  21 |     page.close();
  22 |     
  23 |     // Mouse hover
  24 |     await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
  25 |     await page.getByLabel('Search by voice').hover();
  26 | 
  27 |     // Double click
  28 |     await page.goto('https://www.bing.com/search?q=playwright+testers+talk&form=QBLH&sp=-1&ghc=1&lq=0&pq=playwright+testers+talk&sc=9-23&qs=n&sk=&cvid=243266053C36438096F9AB6AF599797E');
  29 |     await page.getByLabel('Search by voice').dblclick();
  30 | });
  31 | 
```