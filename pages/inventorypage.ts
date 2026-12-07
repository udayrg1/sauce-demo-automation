import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    private readonly inventoryItems: Locator;
    private readonly inventoryCards: Locator;
    private readonly cartBadge: Locator;
    private readonly sortDropDown: Locator;
    private readonly itemPrices: Locator;

    constructor(page: Page) {
        // Initialize inventory page locators.
        this.inventoryItems = page.locator('[data-test="inventory-item-name"]');
        this.inventoryCards = page.locator('[data-test="inventory-item"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.sortDropDown = page.locator('[data-test="product-sort-container"]');
        this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    }

    // Find a product using its name.
    getProductName(productName: string): Locator {
        return this.inventoryItems.filter({ hasText: productName });
    }

    // Find the complete product card using its name.
    getProductCard(productName: string): Locator {
        return this.inventoryCards.filter({ hasText: productName });
    }

    // Add the selected product to the cart.
    async addToCart(productName: string): Promise<void> {
        const product = this.getProductCard(productName);
        await product.getByRole('button', { name: 'Add to cart' }).click();
    }

    // Get the number of products displayed in the cart badge.
    async getCartCount(): Promise<number> {
        const badgeCount = await this.cartBadge.count();

        // If the badge does not exist, the cart is empty.
        if (badgeCount === 0) {
            return 0;
        }

        const badgeText = await this.cartBadge.textContent();
        return Number.parseInt(badgeText ?? '0', 10);
    }

    // Sort products using the selected dropdown option.
    async sortBy(optionValue: string): Promise<void> {
        await this.sortDropDown.selectOption(optionValue);
    }

    // Retrieve all product prices from the inventory page.
    async getAllProductPrices(): Promise<number[]> {
        const priceTexts = await this.itemPrices.allTextContents();

        return priceTexts.map((priceText) => {
            const price = Number.parseFloat(priceText.replace('$', '').trim());

            // Throw an error if the price cannot be converted into a number.
            if (Number.isNaN(price)) {
                throw new Error(`Unable to parse product price: ${priceText}`);
            }

            return price;
        });
    }
}