
import { Locator, Page } from "@playwright/test";
import { Basepage } from "./Basepage";


export class SearchResultsPage extends Basepage {

    //private Locators: 
    private readonly searchResults: Locator;


    //const... of the class: init the locators
    constructor(page: Page) {
        super(page);
        this.searchResults = page.locator('.product-layout');
    };

    //actions:
    async getProductSearchResultsCount(): Promise<number> {
        console.log(this.searchResults);
        return await this.searchResults.count();
    }

    async selectProduct(productName: string): Promise<void> {
        await this.page.getByRole('link', { name: productName, exact: true }).first().click();
    }


}