import { Page } from "@playwright/test";

export class NavigationPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async petTypesPage() {
        await this.page.getByRole('link', { name: 'Pet Types' }).click();
    }
}
