import { WebDriver } from 'selenium-webdriver';
import { WebDriverManager } from '../utils/WebDriverManager';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginModule } from '../modules/LoginModule';
import { ProductModule } from '../modules/ProductModule';
import { CheckoutModule } from '../modules/CheckoutModule';
import { Logger } from '../utils/Logger';
import { SeleniumConfig } from '../config/selenium.config';
import usersData from '../testdata/users.json';
import * as fs from 'fs';
import * as path from 'path';

export interface TestFixture {
    driver: WebDriver;
    logger: Logger;
    loginPage: LoginPage;
    homePage: HomePage;
    productPage: ProductPage;
    checkoutPage: CheckoutPage;
    loginModule: LoginModule;
    productModule: ProductModule;
    checkoutModule: CheckoutModule;
    testUsers: any;
    config: any;
    cleanup: () => Promise<void>;
    loginAsUser: (userIndex: number) => Promise<void>;
    logout: () => Promise<void>;
    navigateToHome: () => Promise<void>;
    navigateToProduct: (productId: string) => Promise<void>;
    navigateToCheckout: () => Promise<void>;
}

/**
 * Create a test fixture with all initialized components
 */
export async function createTestFixture(testName: string): Promise<TestFixture> {
    const logger = Logger.create(testName);

    logger.info('='.repeat(60));
    logger.info(`Starting test: ${testName}`);
    logger.info('='.repeat(60));

    // Initialize WebDriver
    const driver = await WebDriverManager.initializeDriver();
    logger.step(1, 'WebDriver initialized');

    // Initialize Page Objects
    const loginPage = new LoginPage(driver);
    const homePage = new HomePage(driver);
    const productPage = new ProductPage(driver);
    const checkoutPage = new CheckoutPage(driver);
    logger.step(2, 'Page objects initialized');

    // Initialize Modules
    const loginModule = new LoginModule(driver);
    const productModule = new ProductModule(driver);
    const checkoutModule = new CheckoutModule(driver);
    logger.step(3, 'Modules initialized');

    logger.info('Test setup complete');

    // Helper functions
    const loginAsUser = async (userIndex: number = 0): Promise<void> => {
        const users = usersData.validUsers || [];
        if (users.length === 0) {
            throw new Error('No valid users found in test data');
        }
        const user = users[userIndex];
        logger.info(`Logging in as user: ${user.username}`);
        await loginModule.doLogin(user.username, user.password);
    };

    const logout = async (): Promise<void> => {
        logger.info('Logging out');
        await loginModule.doLogout();
    };

    const navigateToHome = async (): Promise<void> => {
        logger.info('Navigating to home page');
        await homePage.navigate();
    };

    const navigateToProduct = async (productId: string): Promise<void> => {
        logger.info(`Navigating to product: ${productId}`);
        await productPage.navigate(productId);
    };

    const navigateToCheckout = async (): Promise<void> => {
        logger.info('Navigating to checkout');
        await checkoutModule.goToCheckout();
    };

    const cleanup = async (): Promise<void> => {
        logger.info('='.repeat(60));
        logger.info(`Finishing test: ${testName}`);

        try {
            // Close WebDriver
            await WebDriverManager.quitDriver();
            logger.step(1, 'WebDriver closed');
        } catch (error) {
            logger.error(`Error during cleanup: ${error}`);
        }

        logger.info('='.repeat(60));
    };

    return {
        driver,
        logger,
        loginPage,
        homePage,
        productPage,
        checkoutPage,
        loginModule,
        productModule,
        checkoutModule,
        testUsers: usersData,
        config: SeleniumConfig.getConfig(),
        cleanup,
        loginAsUser,
        logout,
        navigateToHome,
        navigateToProduct,
        navigateToCheckout,
    };
}

/**
 * Deprecated: Legacy class-based TestBase for backward compatibility
 * Use createTestFixture instead
 */
export class TestBase {
    protected driver!: WebDriver;
    protected logger: Logger;

    // Page Objects
    protected loginPage!: LoginPage;
    protected homePage!: HomePage;
    protected productPage!: ProductPage;
    protected checkoutPage!: CheckoutPage;

    // Modules
    protected loginModule!: LoginModule;
    protected productModule!: ProductModule;
    protected checkoutModule!: CheckoutModule;

    // Test Data
    protected testUsers: any = usersData;
    protected config: any = SeleniumConfig.getConfig();

    constructor() {
        this.logger = Logger.create(this.constructor.name);
    }

    /**
     * Setup - runs before each test
     */
    protected async beforeEach(): Promise<void> {
        this.logger.info('='.repeat(60));
        this.logger.info(`Starting test: ${this.getTestName()}`);
        this.logger.info('='.repeat(60));

        // Initialize WebDriver
        this.driver = await WebDriverManager.initializeDriver();
        this.logger.step(1, 'WebDriver initialized');

        // Initialize Page Objects
        this.loginPage = new LoginPage(this.driver);
        this.homePage = new HomePage(this.driver);
        this.productPage = new ProductPage(this.driver);
        this.checkoutPage = new CheckoutPage(this.driver);
        this.logger.step(2, 'Page objects initialized');

        // Initialize Modules
        this.loginModule = new LoginModule(this.driver);
        this.productModule = new ProductModule(this.driver);
        this.checkoutModule = new CheckoutModule(this.driver);
        this.logger.step(3, 'Modules initialized');

        this.logger.info('Test setup complete');
    }

    /**
     * Teardown - runs after each test
     */
    protected async afterEach(): Promise<void> {
        this.logger.info('='.repeat(60));
        this.logger.info(`Finishing test: ${this.getTestName()}`);

        // Take screenshot on failure
        if (this.hasFailure()) {
            this.logger.warn('Test failed - taking screenshot');
            try {
                const screenshot = await this.driver.takeScreenshot();
                const screenshotDir = './test-results/screenshots';
                if (!fs.existsSync(screenshotDir)) {
                    fs.mkdirSync(screenshotDir, { recursive: true });
                }
                const filePath = path.join(screenshotDir, `${this.getTestName()}-failure.png`);
                fs.writeFileSync(filePath, screenshot, 'base64');
                this.logger.info(`Screenshot saved: ${filePath}`);
            } catch (error) {
                this.logger.error(`Failed to take screenshot: ${error}`);
            }
        }

        // Close WebDriver
        await WebDriverManager.quitDriver();
        this.logger.step(1, 'WebDriver closed');

        this.logger.info('='.repeat(60));
    }

    /**
     * Perform login as a test user
     */
    protected async loginAsUser(userIndex: number = 0): Promise<void> {
        const users = this.testUsers.validUsers || [];
        if (users.length === 0) {
            throw new Error('No valid users found in test data');
        }

        const user = users[userIndex];
        this.logger.info(`Logging in as user: ${user.username}`);
        await this.loginModule.doLogin(user.username, user.password);
    }

    /**
     * Perform logout
     */
    protected async logout(): Promise<void> {
        this.logger.info('Logging out');
        await this.loginModule.doLogout();
    }

    /**
     * Get test name - override in subclass
     */
    protected getTestName(): string {
        return 'Unknown Test';
    }

    /**
     * Check if test has failed - override in subclass
     */
    protected hasFailure(): boolean {
        return false;
    }

    /**
     * Navigate to home page
     */
    protected async navigateToHome(): Promise<void> {
        this.logger.info('Navigating to home page');
        await this.homePage.navigate();
    }

    /**
     * Navigate to a product
     */
    protected async navigateToProduct(productId: string): Promise<void> {
        this.logger.info(`Navigating to product: ${productId}`);
        await this.productPage.navigate(productId);
    }

    /**
     * Navigate to checkout
     */
    protected async navigateToCheckout(): Promise<void> {
        this.logger.info('Navigating to checkout');
        await this.checkoutModule.goToCheckout();
    }

    /**
     * Wait for element to be visible
     */
    protected async waitForElement(timeoutMs: number = 10000): Promise<void> {
        await new Promise(resolve => setTimeout(resolve, timeoutMs));
    }
}
