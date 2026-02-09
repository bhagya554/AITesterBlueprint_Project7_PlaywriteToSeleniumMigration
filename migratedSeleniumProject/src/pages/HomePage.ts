import { By, WebDriver } from 'selenium-webdriver';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
    constructor(driver?: WebDriver) {
        super(driver);
    }

    // ============================================
    // LOCATORS (as By selectors)
    // ============================================

    private readonly userAvatar = By.css('[data-testid="user-avatar"]');
    private readonly usernameDisplay = By.css('[data-testid="username-display"]');
    private readonly logoutButton = By.css('[data-testid="logout-button"]');
    private readonly navigationMenu = By.css('nav');
    private readonly searchInput = By.css('[data-testid="search-input"]');
    private readonly searchButton = By.css('[data-testid="search-button"]');
    private readonly cartIcon = By.css('[data-testid="cart-icon"]');
    private readonly cartCount = By.css('[data-testid="cart-count"]');
    private readonly welcomeMessage = By.css('[data-testid="welcome-message"]');
    private readonly featuredProducts = By.css('[data-testid="featured-products"]');
    private readonly categoryMenu = By.css('[data-testid="category-menu"]');
    private readonly notificationBell = By.css('[data-testid="notification-bell"]');
    private readonly settingsLink = By.css('[data-testid="settings-link"]');

    // ============================================
    // ACTIONS (simple, single UI interactions)
    // ============================================

    /**
     * Navigate to the home page
     */
    async navigate(): Promise<void> {
        this.logger.step(1, 'Navigate to home page');
        await super.navigate('/');
    }

    /**
     * Click the user avatar
     */
    async clickUserAvatar(): Promise<void> {
        this.logger.step(1, 'Click user avatar');
        await this.click(this.userAvatar);
    }

    /**
     * Click the logout button
     */
    async clickLogout(): Promise<void> {
        this.logger.step(1, 'Click logout button');
        await this.click(this.logoutButton);
    }

    /**
     * Enter search text
     */
    async enterSearchText(text: string): Promise<void> {
        this.logger.step(1, `Enter search text: ${text}`);
        await this.fillText(this.searchInput, text);
    }

    /**
     * Click the search button
     */
    async clickSearch(): Promise<void> {
        this.logger.step(2, 'Click search button');
        await this.click(this.searchButton);
    }

    /**
     * Click the cart icon
     */
    async clickCart(): Promise<void> {
        this.logger.step(1, 'Click cart icon');
        await this.click(this.cartIcon);
    }

    /**
     * Get the cart count value
     */
    async getCartCount(): Promise<number> {
        this.logger.step(1, 'Get cart count');
        const text = await this.getText(this.cartCount);
        return parseInt(text || '0', 10);
    }

    /**
     * Get the welcome message text
     */
    async getWelcomeMessage(): Promise<string> {
        this.logger.step(1, 'Get welcome message');
        return await this.getText(this.welcomeMessage);
    }

    /**
     * Get the displayed username
     */
    async getDisplayedUsername(): Promise<string> {
        this.logger.step(1, 'Get displayed username');
        return await this.getText(this.usernameDisplay);
    }

    /**
     * Click the notification bell
     */
    async clickNotifications(): Promise<void> {
        this.logger.step(1, 'Click notification bell');
        await this.click(this.notificationBell);
    }

    /**
     * Click the settings link
     */
    async clickSettings(): Promise<void> {
        this.logger.step(1, 'Click settings link');
        await this.click(this.settingsLink);
    }

    /**
     * Select a category from the menu
     */
    async selectCategory(categoryName: string): Promise<void> {
        this.logger.step(1, `Select category: ${categoryName}`);
        const categoryLink = By.xpath(`//nav//*[contains(text(), '${categoryName}')]`);
        await this.click(categoryLink);
    }

    // ============================================
    // ASSERTIONS (inline expectations)
    // ============================================

    /**
     * Expect user avatar to be visible
     */
    async expectUserAvatarVisible(): Promise<void> {
        this.logger.step(1, 'Verify user avatar is visible');
        await this.waitForVisibility(this.userAvatar);
    }

    /**
     * Expect to be on the home page
     */
    async expectOnHomePage(): Promise<void> {
        this.logger.step(1, 'Verify user is on home page');
        await this.waitForUrl('/home');
    }

    /**
     * Expect logout button to be visible
     */
    async expectLogoutButtonVisible(): Promise<void> {
        this.logger.step(1, 'Verify logout button is visible');
        await this.waitForVisibility(this.logoutButton);
    }

    /**
     * Expect cart icon to be visible
     */
    async expectCartIconVisible(): Promise<void> {
        this.logger.step(1, 'Verify cart icon is visible');
        await this.waitForVisibility(this.cartIcon);
    }

    /**
     * Expect welcome message to contain text
     */
    async expectWelcomeMessageContains(text: string): Promise<void> {
        this.logger.step(1, `Verify welcome message contains: ${text}`);
        const message = await this.getWelcomeMessage();
        if (!message.includes(text)) {
            throw new Error(`Welcome message does not contain "${text}". Got: ${message}`);
        }
    }

    /**
     * Expect featured products to be visible
     */
    async expectFeaturedProductsVisible(): Promise<void> {
        this.logger.step(1, 'Verify featured products are visible');
        await this.waitForVisibility(this.featuredProducts);
    }
}
