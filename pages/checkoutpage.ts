import { Page, Locator } from '@playwright/test';

export class CheckoutPage {

    private readonly checkoutButton: Locator;
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly postalCode: Locator;
    private readonly continueToOverviewButton: Locator;

    constructor(page: Page) {
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.firstName = page.getByPlaceholder('First Name');
        this.lastName = page.getByPlaceholder('Last Name');
        this.postalCode = page.getByPlaceholder('Zip/Postal Code');
        this.continueToOverviewButton = page.locator('[data-test="continue"]');
    }

    // Click the checkout button.
    async clickOnCheckout(): Promise<void> {
        await this.checkoutButton.click();
    }

    // Enter customer information.
    async fillDetails(firstName: string, lastName: string, postalCode: string): Promise<void> {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
    }

    // Continue to the order overview page.
    async continueButton(): Promise<void> {
        await this.continueToOverviewButton.click();
    }
}