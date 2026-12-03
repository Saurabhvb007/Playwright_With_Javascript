import { test, expect } from "@playwright/test";

test("[3] test",{ tag: ['@PlaywrightWithAzureDevOpsPipeline','@PlaywrightWithGitHubActions'] }, async ({ page }) => {
  await test.step("Navigating to URL", async () => {
    await page.goto("https://github.com/");
    await page.getByRole("link", { name: "Sign in" }).click();
  });

  await test.step("Enter username & password", async () => {
    await page
      .getByRole("textbox", { name: "Username or email address" })
      .fill("testerstalk");
    await page.getByRole("textbox", { name: "Password" }).click();
    await page.getByRole("textbox", { name: "Password" }).fill("test123");
  });

  await test.step("Clicking Sign in", async () => {
    await page.getByRole("button", { name: "Sign in" }).click();
  });

  await test.step("Validate error message", async () => {
    await expect(page.getByRole("alert")).toContainText(
      "Incorrect username or password.",
    );
  });
});

test('[8] Test 2 will fail', { tag: ['@PlaywrightWithAzureDevOpsPipeline','@PlaywrightWithGitHubActions'] }, async ({ page }) => {
  await page.goto('https://www.youtube.com/@testerstalk');
  expect(true).toBe(false);
});