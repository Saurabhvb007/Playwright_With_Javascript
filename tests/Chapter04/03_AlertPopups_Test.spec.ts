import { test, expect } from "@playwright/test";

test("Handling Alert Popups", async ({ page }) => {
    await page.goto(
        "https://www.selenium.dev/documentation/webdriver/interactions/alerts/",
    );

    page.once("dialog", async (dialog) => {
        console.log(`Dialog type is : ${dialog.type()}`);
        dialog.accept();
        console.log(`Dialog message: ${dialog.message()}`);
        await page.getByText("See an example alert", { exact: true }).click();
    });
});

test("Handling Popups", async ({ page }) => {
    await page.goto(
        "https://www.selenium.dev/documentation/webdriver/interactions/alerts/",
    );

    page.once("dialog", async (dialog) => {
        console.log(`Dialog type is : ${dialog.type()}`);
        dialog.accept();
        //dialog.dismiss();
        console.log(`Dialog message: ${dialog.message()}`);
        await page.getByText("See a sample confirm", { exact: true }).click();
    });
});

test("Handling Prompt Popups", async ({ page }) => {
    await page.goto(
        "https://www.selenium.dev/documentation/webdriver/interactions/alerts/",
    );

    page.once("dialog", async (dialog) => {
        console.log(`Dialog type is : ${dialog.type()}`);
        dialog.accept();
        console.log(`Dialog message: ${dialog.message()}`);
        await page.getByText("See a sample prompt", { exact: true }).click();
    });
});
