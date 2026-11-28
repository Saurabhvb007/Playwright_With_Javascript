import {Locator, Page} from "@playwright/test";

export class HomePage {
    readonly page: Page;
    readonly searchBox: Locator;
    readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchBox = page.locator('textarea[type="search"]');
        this.searchButton = page.getByRole("button", { name: "Search", exact: true });
    }

    async goToURL() {
        await this.page.goto(`${process.env.BING_URL}`);
    }

    async searchWithKeyword(keyword: string) {
        await this.searchBox.fill(keyword);
        await this.searchButton.click();
        await this.page.waitForLoadState("domcontentloaded");
    }
}