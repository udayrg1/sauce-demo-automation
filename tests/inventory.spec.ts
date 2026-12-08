import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/1_loginpage';
import { InventoryPage } from '../pages/2_inventorypage';
import { users } from '../data/users';
import { testdata } from '../data/constant';

let loginPage: LoginPage;
let inventoryPage: InventoryPage;

// Execute before every test.
test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.openURL();

    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );
});

// Test Case 1: Verify cart badge count.
test('Verify cart badge function', { tag: '@smoke' }, async () => {
    await inventoryPage.addToCart(testdata.text.itemTitle1);
    await inventoryPage.addToCart(testdata.text.itemTitle2);
    const cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(2);
    }
);

// Test Case 2: Verify sorting by price from low to high.
test('Verify sort - price low to high', { tag: '@smoke' }, async () => {
    await inventoryPage.sortBy(
        testdata.sortOptions.priceLowToHigh
    );

    const prices = await inventoryPage.getAllProductPrices();

    // Create a sorted copy of the original price array.
    const expectedSortedPrices = [...prices].sort((a, b) => a - b);

    // Compare actual prices with expected sorted prices.
    expect(prices).toEqual(expectedSortedPrices);
    }
);