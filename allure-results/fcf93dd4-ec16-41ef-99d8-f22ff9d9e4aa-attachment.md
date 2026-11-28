# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter03\06_VisualTesting_Test.spec.ts >> Element Visual Comparison in Playwright
- Location: tests\Chapter03\06_VisualTesting_Test.spec.ts:14:1

# Error details

```
Error: expect(locator).toHaveScreenshot(expected) failed

Locator: locator('form[action="/session"]').filter({ has: locator('#login_field') })
  164 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: github-loginelementpage.png

Call log:
  - Expect "toHaveScreenshot(github-loginelementpage.png)" locator('form[action="/session"]').filter({ has: locator('#login_field') }) with timeout 6000ms
    - verifying given screenshot expectation
  - waiting for locator('form[action="/session"]').filter({ has: locator('#login_field') })
    - locator resolved to <form method="post" action="/session" data-turbo="false" accept-charset="UTF-8">…</form>
  - taking element screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - attempting scroll into view action
    - waiting for element to be stable
  - 164 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - waiting for locator('form[action="/session"]').filter({ has: locator('#login_field') })
    - locator resolved to <form method="post" action="/session" data-turbo="false" accept-charset="UTF-8">…</form>
  - taking element screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - attempting scroll into view action
    - waiting for element to be stable
  - captured a stable screenshot
  - 164 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - link "Skip to content" [ref=e4] [cursor=pointer]:
      - /url: "#start-of-content"
    - banner [ref=e6]
  - main [ref=e9]:
    - generic [ref=e10]:
      - heading "Sign in to GitHub" [level=1] [ref=e20]
      - generic [ref=e21]:
        - generic [ref=e22]:
          - generic [ref=e23]:
            - generic [ref=e24]: Username or email address
            - textbox "Username or email address" [active] [ref=e25]: testersTalk
          - generic [ref=e26]:
            - generic [ref=e27]: Password
            - textbox "Password" [ref=e28]
            - link "Forgot password?" [ref=e29] [cursor=pointer]:
              - /url: /password_reset
          - button "Sign in" [ref=e31] [cursor=pointer]
        - generic [ref=e32]:
          - generic [ref=e33]: or
          - button "Continue with Google" [ref=e36] [cursor=pointer]
          - button "Continue with Apple" [ref=e40] [cursor=pointer]
      - generic [ref=e43]:
        - paragraph [ref=e45]:
          - text: New to GitHub?
          - link "Create an account" [ref=e46] [cursor=pointer]:
            - /url: /signup?source=login
        - paragraph [ref=e48]:
          - button "Sign in with a passkey" [ref=e49] [cursor=pointer]
  - contentinfo [ref=e52]:
    - list [ref=e53]:
      - listitem [ref=e54]:
        - link "Terms" [ref=e55] [cursor=pointer]:
          - /url: https://docs.github.com/site-policy/github-terms/github-terms-of-service
      - listitem [ref=e56]:
        - link "Privacy" [ref=e57] [cursor=pointer]:
          - /url: https://docs.github.com/site-policy/privacy-policies/github-privacy-statement
      - listitem [ref=e58]:
        - link "Docs" [ref=e59] [cursor=pointer]:
          - /url: https://docs.github.com
      - listitem [ref=e60]:
        - link "Contact GitHub Support" [ref=e61] [cursor=pointer]:
          - /url: https://support.github.com
      - listitem [ref=e62]:
        - button "Manage cookies" [ref=e64] [cursor=pointer]
      - listitem [ref=e65]:
        - button "Do not share my personal information" [ref=e67] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test("Visual Comparison in Playwright", async ({ page }) => {
  4  |   await page.goto("https://github.com/login");
  5  | 
  6  |   // Compare page screnshots
  7  |   await expect(page).toHaveScreenshot("github-loginpage.png");
  8  | 
  9  |   await page.locator("#login_field").fill("testersTalk");
  10 | 
  11 |   await expect(page).toHaveScreenshot("github-loginpage.png");
  12 | });
  13 | 
  14 | test("Element Visual Comparison in Playwright", async ({ page }) => {
  15 |   await page.goto("https://github.com/login");
  16 | 
  17 |   // Compare element screenshots
  18 |   await expect(page).toHaveScreenshot("github-loginpage.png");
  19 | 
  20 |   const element = page
  21 |     .locator('form[action="/session"]')
  22 |     .filter({ has: page.locator("#login_field") });
  23 | 
  24 |   await expect(element).toHaveScreenshot("github-loginelementpage.png");
  25 | 
  26 |   await page.locator("#login_field").fill("testersTalk");
  27 | 
> 28 |   await expect(element).toHaveScreenshot("github-loginelementpage.png");
     |                         ^ Error: expect(locator).toHaveScreenshot(expected) failed
  29 | });
  30 | 
```