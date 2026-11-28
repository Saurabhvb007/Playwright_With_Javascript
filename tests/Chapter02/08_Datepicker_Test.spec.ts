import { test, expect } from '@playwright/test';


test('Selecting date values in playwright', async ({ page }) => {

    await page.goto('https://jqueryui.com/datepicker/');

    //Hardcoded date selection
    // const iframe = page.frameLocator('[class="demo-frame"]');
    // await iframe.locator('#datepicker').fill('12/31/2026');

    //Dynamic date selection
    // const iframe = page.frameLocator('[class="demo-frame"]');
    // await iframe.locator('#datepicker').click();
    // await iframe.locator('.ui-datepicker-today').click();

   //Selecting past date
    // const iframe = page.frameLocator('[class="demo-frame"]');       
    // await iframe.locator('#datepicker').click();
    // await iframe.getByTitle('Prev').dblclick();
    // await iframe.locator('text="24"').click();

    //Selecting future date
    const iframe = page.frameLocator('[class="demo-frame"]');       
    await iframe.locator('#datepicker').click();
    await iframe.getByTitle('Next').dblclick();
    await iframe.locator('text="1"').click();
})