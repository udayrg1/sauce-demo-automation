import { Page, Locator } from '@playwright/test';

export class PaymentPage {

    private readonly subtotal: Locator;
    private readonly tax: Locator;
    private readonly totalPrice: Locator;
    private readonly finishButton: Locator;

    constructor(page: Page) {
        this.subtotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.totalPrice = page.locator('[data-test="total-label"]');
        this.finishButton = page.getByRole('button', { name: 'Finish' });
    }

    // Extract a numerical price from the displayed text.
    private async readPrice(locator: Locator): Promise<number> {

        const text = await locator.textContent();

        // Check whether the element contains text.
        if (text === null) {
            throw new Error('Price text was not found');
        }

        // Extract the numerical value after the dollar symbol.
        const match = text.match(/\$(\d+(?:\.\d{1,2})?)/);

        // Check whether the regular expression found a price.
        if (!match || match[1] === undefined) {
            throw new Error(`Unable to extract price from: ${text}`);
        }

        // Convert the extracted string into a number.
        return Number.parseFloat(match[1]);
    }

    // Retrieve the subtotal amount.
    async getSubTotal(): Promise<number> {
        return this.readPrice(this.subtotal);
    }

    // Retrieve the tax amount.
    async getTax(): Promise<number> {
        return this.readPrice(this.tax);
    }

    // Retrieve the total amount.
    async getTotalPrice(): Promise<number> {
        return this.readPrice(this.totalPrice);
    }

    // Finish the order.
    async clickFinish(): Promise<void> {
        await this.finishButton.click();
    }
}