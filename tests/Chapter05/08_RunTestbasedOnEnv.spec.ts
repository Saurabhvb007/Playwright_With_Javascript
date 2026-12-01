import { test } from "../../src/fixture/TextFixture.js";


test("Page Object Model Test in Playwright", async ({ homePage, resultPage, playlistPage, testData }) => {


    await homePage.goToURL();
    await homePage.searchWithKeyword(String(testData.Module1TestData?.Skill1));


    await resultPage.clickOnPlaylist(String(testData.Module1TestData?.Skill1));


    await playlistPage.validatePageTitle(
        String(testData.Module1TestData?.Skill1) + " - Search",
    );

    console.log(`Skill : ${String(testData.Module1TestData?.Skill1)}`);
    console.log(`Skill : ${String(testData.Module1TestData?.Skill2)}`);
    console.log(`Skill : ${String(testData.Module1TestData?.Skill3)}`);
});
