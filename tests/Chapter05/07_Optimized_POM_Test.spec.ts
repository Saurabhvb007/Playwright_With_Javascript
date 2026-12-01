import{test} from "../../src/fixture/TextFixture";


test("Page Object Model Test in Playwright", async ({ homePage, resultPage, playlistPage }) => {

   
    await homePage.goToURL();
    await homePage.searchWithKeyword(`${process.env.SEARCHKEYWORD}`);

   
    await resultPage.clickOnPlaylist(`${process.env.SEARCHKEYWORD}`);

    
    await playlistPage.validatePageTitle(
        `${process.env.SEARCHKEYWORD}` + " - Search",
    );
});
