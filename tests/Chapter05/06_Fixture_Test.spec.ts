//import { test, expect } from "@playwright/test";
import { test, expect } from "../../src/fixture/TextFixture";
import { HomePage } from "../../src/pages/Homepage";
import { ResultPage } from "../../src/pages/Resultpage";
import { PlaylistPage } from "../../src/pages/Playlistpage";


test("Page Object Model Test in Playwright", async ({ page }) => {

    console.log(`Test execution started...`);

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
    console.log(`Test execution completed...`);
});
