import { By, WebDriver } from 'selenium-webdriver';
import { BasePage } from './BasePage';
import { SeleniumConfig } from '../config/selenium.config';

export class LoginPage extends BasePage {
    constructor(driver?: WebDriver) {
        super(driver);
    }

    // ============================================
    // LOCATORS (as By selectors)
    // ============================================

    private readonly usernameInput = By.id('username');
    private readonly passwordInput = By.id('password');
    private readonly loginButton = By.css('button[type="submit"]');
    private readonly errorMessage = By.css('[data-testid="error-message"]');
    private readonly forgotPasswordLink = By.linkText('Forgot Password');
    private readonly rememberMeCheckbox = By.id('remember-me');
    private readonly signUpLink = By.linkText('Sign Up');
    private readonly pageTitle = By.tagName('h1');

    // ============================================
    // ACTIONS (simple, single UI interactions)
    // ============================================

    /**
     * Navigate to the login page
     */
    async navigate(): Promise<void> {
        this.logger.step(1, 'Navigate to login page');
        await super.navigate('/login');
        await this.waitForPageLoad();
    }

    /**
     * Enter username in the username field
     */
    async enterUsername(username: string): Promise<void> {
        this.logger.step(1, `Enter username: ${username}`);
        await this.fillText(this.usernameInput, username);
    }

    /**
     * Enter password in the password field
     */
    async enterPassword(password: string): Promise<void> {
        this.logger.step(2, 'Enter password');
        await this.fillText(this.passwordInput, password);
    }

    /**
     * Click the login button
     */
    async clickLogin(): Promise<void> {
        this.logger.step(3, 'Click login button');
        await this.click(this.loginButton);
    }

    /**
     * Click the forgot password link
     */
    async clickForgotPassword(): Promise<void> {
        this.logger.step(1, 'Click forgot password link');
        await this.click(this.forgotPasswordLink);
    }

    /**
     * Toggle the remember me checkbox
     */
    async toggleRememberMe(): Promise<void> {
        this.logger.step(1, 'Toggle remember me checkbox');
        await this.click(this.rememberMeCheckbox);
    }

    /**
     * Click the sign up link
     */
    async clickSignUp(): Promise<void> {
        this.logger.step(1, 'Click sign up link');
        await this.click(this.signUpLink);
    }

    /**
     * Get the error message text
     */
    async getErrorMessage(): Promise<string> {
        this.logger.step(1, 'Get error message text');
        return await this.getText(this.errorMessage);
    }

    /**
     * Get the page title text
     */
    async getPageTitle(): Promise<string> {
        this.logger.step(1, 'Get page title text');
        return await this.getText(this.pageTitle);
    }

    /**
     * Clear the username field
     */
    async clearUsername(): Promise<void> {
        this.logger.step(1, 'Clear username field');
        const element = await this.findElement(this.usernameInput);
        await element.clear();
    }

    /**
     * Clear the password field
     */
    async clearPassword(): Promise<void> {
        this.logger.step(1, 'Clear password field');
        const element = await this.findElement(this.passwordInput);
        await element.clear();
    }

    // ============================================
    // ASSERTIONS (inline expectations)
    // ============================================

    /**
     * Expect error message to be visible
     */
    async expectErrorVisible(): Promise<void> {
        this.logger.step(1, 'Verify error message is visible');
        await this.waitForVisibility(this.errorMessage);
    }

    /**
     * Expect error message to be hidden
     */
    async expectErrorHidden(): Promise<void> {
        this.logger.step(1, 'Verify error message is hidden');
        await this.waitForInvisibility(this.errorMessage);
    }

    /**
     * Expect login button to be enabled
     */
    async expectLoginButtonEnabled(): Promise<void> {
        this.logger.step(1, 'Verify login button is enabled');
        const isEnabled = await this.isElementEnabled(this.loginButton);
        if (!isEnabled) {
            throw new Error('Login button is not enabled');
        }
    }

    /**
     * Expect login button to be disabled
     */
    async expectLoginButtonDisabled(): Promise<void> {
        this.logger.step(1, 'Verify login button is disabled');
        const isEnabled = await this.isElementEnabled(this.loginButton);
        if (isEnabled) {
            throw new Error('Login button is not disabled');
        }
    }

    /**
     * Expect to be on the login page
     */
    async expectOnLoginPage(): Promise<void> {
        this.logger.step(1, 'Verify user is on login page');
        const baseUrl = SeleniumConfig.getConfig().baseUrl;
        await this.waitForUrl('/login');
        const currentUrl = await this.getCurrentUrl();
        if (!currentUrl.includes('/login')) {
            throw new Error(`Expected URL to contain '/login', but got ${currentUrl}`);
        }
    }

    /**
     * Expect username field to be visible
     */
    async expectUsernameFieldVisible(): Promise<void> {
        this.logger.step(1, 'Verify username field is visible');
        await this.waitForVisibility(this.usernameInput);
    }

    /**
     * Expect password field to be visible
     */
    async expectPasswordFieldVisible(): Promise<void> {
        this.logger.step(1, 'Verify password field is visible');
        await this.waitForVisibility(this.passwordInput);
    }

    /**
     * Wait for page load
     */
    private async waitForPageLoad(): Promise<void> {
        await this.waitForVisibility(this.pageTitle);
    }
}
