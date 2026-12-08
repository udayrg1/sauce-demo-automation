import { Page, Locator, expect } from '@playwright/test';

export class ThankyouPage {

    private readonly thanksMessage: Locator;

    constructor(page: Page) {
        this.thanksMessage = page.locator('[data-test="complete-header"]');
    }

    // Verify the successful order confirmation message.
    async verifyGreetings(): Promise<void> {
        await expect(this.thanksMessage).toHaveText(
            'Thank you for your order!'
        );
    }
}