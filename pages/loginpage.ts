import { Page, Locator } from '@playwright/test';

export class LoginPage {

    private readonly page: Page;
    private readonly baseURL: string;
    private readonly username: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Read the application URL from environment variables.
        const baseURL = process.env.BASE_URL;

        if (!baseURL) {
            throw new Error('BASE_URL is not defined in the environment');
        }

        this.baseURL = baseURL;

        // Initialize page locators.
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    // Navigate to the application.
    async openURL(): Promise<void> {
        await this.page.goto(this.baseURL);
    }

    // Enter credentials and perform login.
    async login(username: string, password: string): Promise<void> {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}