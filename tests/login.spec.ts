import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/1_loginpage';
import { users } from '../data/users';
import { testdata } from '../data/constant';

let loginPage: LoginPage;

// Execute before every test.
test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.openURL();
});

// Test Case 1: Verify login with valid credentials.
test('Verify login page with valid credentials', { tag: '@smoke' }, async ({ page }) => {

    await loginPage.login(users.standardUser.username,users.standardUser.password);

    // Verify successful navigation to inventory page.
    await expect(page).toHaveURL(testdata.urls.inventory);

    // Verify the inventory page title.
    await expect(page.locator('.title')).toHaveText(testdata.text.productTitle);
    }
);