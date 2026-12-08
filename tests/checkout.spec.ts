import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/1_loginpage';
import { InventoryPage } from '../pages/2_inventorypage';
import { CartPage } from '../pages/3_cartpage';
import { CheckoutPage } from '../pages/4_checkoutpage';
import { users } from '../data/users';
import { testdata } from '../data/constant';

let loginPage: LoginPage;
let inventoryPage: InventoryPage;
let cartPage: CartPage;
let checkoutPage: CheckoutPage;

// Execute before every test.
test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.openURL();

    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );

});

// Test Case: Verify checkout with valid customer information.
test('Verify checkout with valid user information', { tag: '@smoke' }, async ({ page }) => {
    await inventoryPage.addToCart(testdata.text.itemTitle1);
    await inventoryPage.addToCart(testdata.text.itemTitle2);
    await cartPage.goToCart();

    // Navigate to checkout.
    await checkoutPage.clickOnCheckout();

    // Enter customer information.
    await checkoutPage.fillDetails(testdata.checkoutData.firstName,testdata.checkoutData.lastName,testdata.checkoutData.postalCode);

    // Continue to order overview.
    await checkoutPage.continueButton();

    // Verify navigation to order overview page.
    await expect(page).toHaveURL(testdata.urls.checkOutURL);
    }
);