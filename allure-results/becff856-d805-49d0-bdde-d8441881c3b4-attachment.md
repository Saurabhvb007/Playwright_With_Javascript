# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter04\02_ReRunFailed_Test.spec.ts >> Test 03
- Location: tests\Chapter04\02_ReRunFailed_Test.spec.ts:20:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test("Test 01", async ({ page }) => {
  4  |   
  5  |   await page.goto("https://playwright.dev/");
  6  | 
  7  |   await expect(page).toHaveTitle(/Playwright/i);
  8  |   
  9  | await page.getByRole('link', { name: 'Get started' }).click();
  10 | await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  11 |   
  12 | });
  13 | 
  14 | test("Test 02", async ({ page }) => {
  15 |   
  16 |  expect(true).toBe(false);
  17 |   
  18 | });
  19 | 
  20 | test("Test 03", async ({ page }) => {
  21 |   
> 22 |  expect(true).toBe(false);
     |               ^ Error: expect(received).toBe(expected) // Object.is equality
  23 |   
  24 | });
```