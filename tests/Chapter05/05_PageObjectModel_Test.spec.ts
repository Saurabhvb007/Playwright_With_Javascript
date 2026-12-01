import { test, expect } from "@playwright/test";
import { HomePage } from "../../src/pages/Homepage.js";
import { ResultPage } from "../../src/pages/Resultpage.js";
import { PlaylistPage } from "../../src/pages/Playlistpage.js";

test("Page Object Model Test in Playwright", async ({ page }) => {

    await page.setViewportSize({ width: 1600, height: 700 });

    console.log("Search Keyword is.. : " + process.env.SEARCHKEYWORD);
    const homePage = new HomePage(page);
    await homePage.goToURL();
    await homePage.searchWithKeyword(`${process.env.SEARCHKEYWORD}`);

    const resultPage = new ResultPage(page);
    await resultPage.clickOnPlaylist(`${process.env.SEARCHKEYWORD}`);

    const playlistPage = new PlaylistPage(page);
    await playlistPage.validatePageTitle(
        `${process.env.SEARCHKEYWORD}` + " - Search",
    );
});
