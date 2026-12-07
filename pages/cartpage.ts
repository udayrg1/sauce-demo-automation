import { Page, Locator } from '@playwright/test';

export class CartPage {

    private readonly cartLink: Locator;
    private readonly itemNames: Locator;
    private readonly cartItems: Locator;

    constructor(page: Page) {
        this.cartLink = page.locator('.shopping_cart_link');
        this.itemNames = page.locator('[data-test="inventory-item-name"]');
        // Locator representing the complete cart item row.
        this.cartItems = page.locator('[data-test="inventory-item"]');
    }

    // Navigate to the cart page.
    async goToCart(): Promise<void> {
        await this.cartLink.click();
    }

    // Retrieve all product names available in the cart.
    async getAllItemNames(): Promise<string[]> {
        return await this.itemNames.allTextContents();
    }

    // Identify a particular cart item using its product name.
    getCartItem(productName: string): Locator {
        return this.cartItems.filter({ hasText: productName });
    }

    // Remove the selected product from the cart.
    async removeProduct(productName: string): Promise<void> {
        const item = this.getCartItem(productName);
        await item.getByRole('button', { name: 'Remove' }).click();
    }

    // Get the total number of cart items.
    async getCartItemCount(): Promise<number> {
        return await this.cartItems.count();
    }
}