# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter05\01_ReadEnvFile_Test.spec.ts >> Read Env File Config in playwright
- Location: tests\Chapter05\01_ReadEnvFile_Test.spec.ts:3:1

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "undefined", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test("Read Env File Config in playwright", async ({ page }) => {
  4  |   
> 5  |   await page.goto(`${process.env.PLAYWRIGHT_URL}`);
     |              ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  6  | 
  7  |   await expect(page).toHaveTitle(/Playwright/i);
  8  |   
  9  | await page.getByRole('link', { name: 'Get started' }).click();
  10 | await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  11 |   
  12 | });
```