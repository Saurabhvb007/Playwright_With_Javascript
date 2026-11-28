import { test, expect } from "@playwright/test";

test("Locators in Playwright ", async ({ page }) => {


    // GetByRole
    await page.goto('https://github.com/BakkappaN/');
    await page.getByRole('link', { name: 'Sign in' }).click()

    // GetBylabel
    await page.goto('https://github.com/BakkappaN/');
    await page.getByLabel('Homepage', { exact: true }).first().click();

    // GetByAltText
    await page.goto('https://github.com/BakkappaN/');
    await page.getByAltText("View BakkappaN's full-sized avatar").click();

    // GetByTestId
    await page.goto('https://github.com/BakkappaN/');
    await page.getByTestId("projects").first().click();

    // GetByText
    await page.goto('https://github.com/BakkappaN/');
    await page.getByText("Sign up").click();

    // GetByPlaceholder
    await page.goto('https://www.youtube.com/@testerstalk');
    await page.getByPlaceholder('Search').fill('cypress by testers talk');

    //Xpath
    await page.goto('https://www.youtube.com/@testerstalk');
    await page.locator('//input[@name="search_query"]').first().fill('playwright by testers talk');

    //CSSSelectors
    await page.goto('https://www.youtube.com/@testerstalk');    
    await page.locator('input[name="search_query"]').first().fill('playwright typescript by testers talk');

    // GetByTitle
    // await page.goto('https://www.w3schools.com/');
    // await expect(page.getByTitle('Visit W3Schools')).toBeVisible();
})