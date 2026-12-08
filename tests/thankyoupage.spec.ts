import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/1_loginpage';
import { InventoryPage } from '../pages/2_inventorypage';
import { CartPage } from '../pages/3_cartpage';
import { CheckoutPage } from '../pages/4_checkoutpage';
import { PaymentPage } from '../pages/5_paymentpage';
import { ThankyouPage } from '../pages/6_thankyoupage';
import { users } from '../data/users';
import { testdata } from '../data/constant';

let loginPage: LoginPage;
let inventoryPage: InventoryPage;
let cartPage: CartPage;
let checkoutPage: CheckoutPage;
let paymentPage: PaymentPage;
let thankyouPage: ThankyouPage;

// Execute before every test.
test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    paymentPage = new PaymentPage(page);
    thankyouPage = new ThankyouPage(page);

    await loginPage.openURL();

    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );
});

// Test Case: Verify successful order confirmation.
test('Verify thank-you page after placing an order', { tag: '@smoke' }, async ({ page }) => {

    // Add products to cart.
    await inventoryPage.addToCart(testdata.text.itemTitle1);
    await inventoryPage.addToCart(testdata.text.itemTitle2);

    await cartPage.goToCart();

    // Navigate to checkout.
    await checkoutPage.clickOnCheckout();

    // Enter customer information.
    await checkoutPage.fillDetails(testdata.checkoutData.firstName,testdata.checkoutData.lastName,testdata.checkoutData.postalCode);

    await checkoutPage.continueButton();

    // Finish the order.
    await paymentPage.clickFinish();

    // Verify successful order completion.
    await expect(page).toHaveURL(testdata.urls.thankYouPageURL);

    await thankyouPage.verifyGreetings();
    }
);