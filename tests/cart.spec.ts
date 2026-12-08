import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/1_loginpage';
import { InventoryPage } from '../pages/2_inventorypage';
import { CartPage } from '../pages/3_cartpage';
import { users } from '../data/users';
import { testdata } from '../data/constant';

let loginPage: LoginPage;
let inventoryPage: InventoryPage;
let cartPage: CartPage;

// Execute before every test.
test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.openURL();

    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );

});

// Test Case 1: Verify adding multiple products to cart.
test('Verify add to cart function', { tag: '@smoke' }, async ({ page }) => {
    await inventoryPage.addToCart(testdata.text.itemTitle1);
    await inventoryPage.addToCart(testdata.text.itemTitle2);
    await cartPage.goToCart();
    await expect(page).toHaveURL(testdata.urls.cartURL);

    const itemNames = await cartPage.getAllItemNames();
    // Verify both products are available in the cart.
    expect(itemNames).toEqual([testdata.text.itemTitle1,testdata.text.itemTitle2]);
    }
);

// Test Case 2: Verify removing a product from cart.
test('Validate remove button functionality', { tag: '@smoke' }, async () => {
    await inventoryPage.addToCart(testdata.text.itemTitle1);
    await inventoryPage.addToCart(testdata.text.itemTitle2);
    await cartPage.goToCart();

    // Remove the first product.
    await cartPage.removeProduct(testdata.text.itemTitle1);

    // Verify only one product remains.
    expect(await cartPage.getCartItemCount()).toBe(1);

    const remainingNames = await cartPage.getAllItemNames();

    // Verify that the second product remains.
    expect(remainingNames).toEqual([testdata.text.itemTitle2]);
    }
);