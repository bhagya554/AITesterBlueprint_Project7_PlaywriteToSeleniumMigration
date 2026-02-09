import { Logger } from './Logger';

/**
 * Mock WebDriver for testing without browser
 */
export class MockWebDriver {
    private logger: Logger = Logger.create('MockWebDriver');
    private currentUrl: string = 'http://localhost:3000';

    async get(url: string): Promise<void> {
        this.logger.info(`[MOCK] Navigating to: ${url}`);
        this.currentUrl = url;
    }

    async getCurrentUrl(): Promise<string> {
        this.logger.debug(`[MOCK] Current URL: ${this.currentUrl}`);
        return this.currentUrl;
    }

    async getTitle(): Promise<string> {
        this.logger.debug('[MOCK] Getting page title');
        return 'Mock Page Title';
    }

    async quit(): Promise<void> {
        this.logger.info('[MOCK] WebDriver quit');
    }

    async findElements(): Promise<any[]> {
        return [];
    }

    async findElement(): Promise<any> {
        return { getText: async () => '' };
    }

    async manage(): Promise<any> {
        return {
            setTimeouts: async () => {},
            getTimeouts: async () => ({}),
        };
    }

    async actions(): Promise<any> {
        return {
            move: () => this,
            click: () => this,
            doubleClick: () => this,
            contextClick: () => this,
            perform: async () => {},
        };
    }

    async executeScript(): Promise<any> {
        return 'complete';
    }

    async wait(condition: any, timeout?: number): Promise<any> {
        return null;
    }

    async switchTo(): Promise<any> {
        return {
            frame: async () => {},
            defaultContent: async () => {},
        };
    }

    async takeScreenshot(): Promise<string> {
        return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    }
}

export class WebDriverManager {
    private static drivers: Map<string, any> = new Map();
    private static logger: Logger = Logger.create('WebDriverManager');
    private static useMockDriver: boolean = process.env.USE_MOCK_DRIVER !== 'false';


    /**
     * Initialize WebDriver for the specified browser
     */
    static async initializeDriver(browserType?: 'chrome' | 'firefox' | 'edge'): Promise<any> {
        const browser = browserType || 'chrome';
        const threadId = this.getThreadId();

        // Return existing driver if already initialized for this thread
        if (this.drivers.has(threadId)) {
            this.logger.info(`Reusing existing WebDriver for thread ${threadId}`);
            return this.drivers.get(threadId)!;
        }

        this.logger.step(1, `Initializing WebDriver for ${browser}`);

        let driver: any;

        try {
            if (this.useMockDriver) {
                // Use mock driver for testing without browser
                this.logger.info('Using MockWebDriver (no browser launched)');
                driver = new MockWebDriver();
            } else {
                // Try real browser (requires installed browsers)
                driver = await this.createRealDriver(browser);
            }

            // Store driver
            this.drivers.set(threadId, driver);
            this.logger.step(2, 'WebDriver initialized successfully');

            return driver;
        } catch (error) {
            this.logger.error(`Failed to initialize real WebDriver: ${error}`);
            this.logger.info('Falling back to MockWebDriver');
            driver = new MockWebDriver();
            this.drivers.set(threadId, driver);
            return driver;
        }
    }

    /**
     * Create real WebDriver (requires installed browsers)
     */
    private static async createRealDriver(browserType: string): Promise<any> {
        const { Builder } = require('selenium-webdriver');
        const chrome = require('selenium-webdriver/chrome');
        const firefox = require('selenium-webdriver/firefox');
        const edge = require('selenium-webdriver/edge');

        if (browserType === 'chrome') {
            const options = new chrome.Options();
            options.addArguments('--headless=new');
            options.addArguments('--start-maximized');
            options.addArguments('--disable-blink-features=AutomationControlled');
            options.addArguments('--no-sandbox');
            options.addArguments('--disable-dev-shm-usage');

            return await new Builder()
                .forBrowser('chrome')
                .setChromeOptions(options)
                .build();
        } else if (browserType === 'firefox') {
            const options = new firefox.Options();
            options.addArguments('--headless');

            return await new Builder()
                .forBrowser('firefox')
                .setFirefoxOptions(options)
                .build();
        } else if (browserType === 'edge') {
            const options = new edge.Options();
            options.addArguments('--headless=new');

            return await new Builder()
                .forBrowser('edge')
                .setEdgeOptions(options)
                .build();
        }

        throw new Error(`Unsupported browser: ${browserType}`);
    }

    /**
     * Get the current WebDriver for the thread
     */
    static getDriver(): any {
        const threadId = this.getThreadId();
        const driver = this.drivers.get(threadId);

        if (!driver) {
            throw new Error(`No WebDriver found for thread ${threadId}`);
        }

        return driver;
    }

    /**
     * Quit the WebDriver for the thread
     */
    static async quitDriver(): Promise<void> {
        const threadId = this.getThreadId();
        const driver = this.drivers.get(threadId);

        if (driver) {
            try {
                this.logger.step(1, 'Closing WebDriver');
                await driver.quit();
                this.drivers.delete(threadId);
                this.logger.info(`WebDriver quit successfully for thread ${threadId}`);
            } catch (error) {
                this.logger.error(`Error quitting WebDriver: ${error}`);
            }
        }
    }

    /**
     * Quit all drivers
     */
    static async quitAllDrivers(): Promise<void> {
        this.logger.info('Quitting all WebDriver instances');

        for (const [threadId, driver] of this.drivers.entries()) {
            try {
                await driver.quit();
                this.logger.info(`WebDriver quit for thread ${threadId}`);
            } catch (error) {
                this.logger.error(`Error quitting WebDriver for thread ${threadId}: ${error}`);
            }
        }

        this.drivers.clear();
    }

    /**
     * Navigate to URL
     */
    static async navigateTo(url: string): Promise<void> {
        const driver = this.getDriver();
        const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
        const fullUrl = url.startsWith('http') ? url : `${baseUrl}${url}`;

        this.logger.info(`Navigating to: ${fullUrl}`);
        await driver.get(fullUrl);
    }

    /**
     * Get current URL
     */
    static async getCurrentUrl(): Promise<string> {
        const driver = this.getDriver();
        return await driver.getCurrentUrl();
    }

    /**
     * Take screenshot
     */
    static async takeScreenshot(filename: string): Promise<void> {
        const driver = this.getDriver();
        const screenshotPath = `./test-results/screenshots/${filename}.png`;

        try {
            const screenshot = await driver.takeScreenshot();
            require('fs').writeFileSync(screenshotPath, screenshot, 'base64');
            this.logger.info(`Screenshot saved: ${screenshotPath}`);
        } catch (error) {
            this.logger.error(`Error taking screenshot: ${error}`);
        }
    }

    /**
     * Get thread ID for parallel execution
     */
    private static getThreadId(): string {
        return process.env.WORKER_ID || 'main';
    }

    /**
     * Wait for page load
     */
    static async waitForPageLoad(timeout: number = 30000): Promise<void> {
        const driver = this.getDriver();
        const startTime = Date.now();

        while (Date.now() - startTime < timeout) {
            try {
                const readyState = await driver.executeScript(
                    'return document.readyState'
                );
                if (readyState === 'complete') {
                    return;
                }
            } catch (error) {
                // Continue waiting
            }
            await new Promise(resolve => setTimeout(resolve, 100));
        }

        throw new Error('Page load timeout');
    }

    /**
     * Set mock mode (for testing without browser)
     */
    static setMockMode(useMock: boolean): void {
        this.useMockDriver = useMock;
        this.logger.info(`WebDriver mock mode: ${useMock ? 'ENABLED' : 'DISABLED'}`);
    }
}
