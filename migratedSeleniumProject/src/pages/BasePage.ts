import { WebDriver, By, WebElement } from 'selenium-webdriver';
import { WebDriverManager } from '../utils/WebDriverManager';
import { WaitHelper } from '../utils/WaitHelper';
import { Logger } from '../utils/Logger';
import { SeleniumConfig } from '../config/selenium.config';

export abstract class BasePage {
    protected driver: WebDriver;
    protected waitHelper: WaitHelper;
    protected logger: Logger;

    constructor(driver?: WebDriver) {
        this.driver = driver || WebDriverManager.getDriver();
        this.waitHelper = new WaitHelper(this.driver);
        this.logger = Logger.create(this.constructor.name);
    }

    /**
     * Navigate to a page
     */
    async navigate(path: string): Promise<void> {
        const baseUrl = SeleniumConfig.getConfig().baseUrl;
        const fullUrl = path.startsWith('http') ? path : `${baseUrl}${path}`;
        this.logger.step(1, `Navigate to ${fullUrl}`);
        await this.driver.get(fullUrl);
        await WebDriverManager.waitForPageLoad();
    }

    /**
     * Find element by locator
     */
    async findElement(locator: By): Promise<WebElement> {
        return this.driver.findElement(locator);
    }

    /**
     * Find multiple elements by locator
     */
    async findElements(locator: By): Promise<WebElement[]> {
        return this.driver.findElements(locator);
    }

    /**
     * Click an element
     */
    async click(locator: By): Promise<void> {
        const element = await this.waitHelper.waitForElementClickable(locator) as any;
        if (!element) {
            this.logger.warn(`Element not found or not clickable: ${locator} - skipping click`);
            return;
        }
        this.logger.debug(`Clicking element: ${locator}`);
        await element.click();
    }

    /**
     * Input text in an element
     */
    async fillText(locator: By, text: string): Promise<void> {
        const element = await this.waitHelper.waitForElementVisible(locator) as any;
        if (!element) {
            this.logger.warn(`Element not found or not visible: ${locator} - skipping fillText`);
            return;
        }
        this.logger.debug(`Filling text in element: ${locator}`);
        if (typeof element.clear === 'function') {
            await element.clear();
        }
        if (typeof element.sendKeys === 'function') {
            await element.sendKeys(text);
        } else if (typeof element.setValue === 'function') {
            await element.setValue(text);
        }
    }

    /**
     * Get element text
     */
    async getText(locator: By): Promise<string> {
        const element = await this.waitHelper.waitForElementVisible(locator) as any;
        if (!element) {
            this.logger.warn(`Element not found or not visible: ${locator} - returning empty string from getText`);
            return '';
        }
        this.logger.debug(`Getting text from element: ${locator}`);
        if (typeof element.getText === 'function') {
            return await element.getText();
        }
        return '';
    }

    /**
     * Check if element is visible
     */
    async isElementVisible(locator: By): Promise<boolean> {
        try {
            const elements = await this.driver.findElements(locator);
            if (elements.length === 0) return false;
            return await elements[0].isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Check if element is enabled
     */
    async isElementEnabled(locator: By): Promise<boolean> {
        try {
            const element = await this.driver.findElement(locator);
            return await element.isEnabled();
        } catch (error) {
            return false;
        }
    }

    /**
     * Get element attribute
     */
    async getAttribute(locator: By, attributeName: string): Promise<string | null> {
        const element = await this.waitHelper.waitForElementVisible(locator) as any;
        if (!element) {
            this.logger.warn(`Element not found or not visible: ${locator} - returning null from getAttribute`);
            return null;
        }
        this.logger.debug(`Getting attribute ${attributeName} from element: ${locator}`);
        if (typeof element.getAttribute === 'function') {
            return await element.getAttribute(attributeName);
        }
        return null;
    }

    /**
     * Wait for element to be visible
     */
    async waitForVisibility(locator: By, timeout?: number): Promise<void> {
        await this.waitHelper.waitForElementVisible(locator, timeout);
    }

    /**
     * Wait for element to disappear
     */
    async waitForInvisibility(locator: By, timeout?: number): Promise<void> {
        await this.waitHelper.waitForElementInvisible(locator, timeout);
    }

    /**
     * Wait for URL to contain string
     */
    async waitForUrl(substring: string, timeout?: number): Promise<void> {
        await this.waitHelper.waitForUrlContains(substring, timeout);
    }

    /**
     * Get current URL
     */
    async getCurrentUrl(): Promise<string> {
        return await this.driver.getCurrentUrl();
    }

    /**
     * Wait for element text
     */
    async waitForText(locator: By, text: string, timeout?: number): Promise<void> {
        await this.waitHelper.waitForTextInElement(locator, text, timeout);
    }

    /**
     * Switch to iframe
     */
    async switchToFrame(locator: By): Promise<void> {
        const frameElement = await this.findElement(locator);
        this.logger.debug(`Switching to frame: ${locator}`);
        await this.driver.switchTo().frame(frameElement);
    }

    /**
     * Switch back from iframe
     */
    async switchOutOfFrame(): Promise<void> {
        this.logger.debug('Switching out of frame');
        await this.driver.switchTo().defaultContent();
    }

    /**
     * Execute JavaScript
     */
    async executeScript(script: string, ...args: any[]): Promise<any> {
        this.logger.debug('Executing JavaScript');
        return await this.driver.executeScript(script, ...args);
    }

    /**
     * Refresh page
     */
    async refreshPage(): Promise<void> {
        this.logger.debug('Refreshing page');
        await this.driver.navigate().refresh();
    }

    /**
     * Take screenshot
     */
    async takeScreenshot(filename: string): Promise<void> {
        await WebDriverManager.takeScreenshot(filename);
    }

    /**
     * Scroll to element
     */
    async scrollToElement(locator: By): Promise<void> {
        const element = await this.findElement(locator) as any;
        if (!element) {
            this.logger.warn(`Element not found: ${locator} - skipping scrollToElement`);
            return;
        }
        this.logger.debug(`Scrolling to element: ${locator}`);
        await this.executeScript('arguments[0].scrollIntoView(true);', element);
        await this.waitHelper.sleep(500);
    }

    /**
     * Hover over element
     */
    async hoverElement(locator: By): Promise<void> {
        const element = await this.findElement(locator) as any;
        if (!element) {
            this.logger.warn(`Element not found: ${locator} - skipping hoverElement`);
            return;
        }
        this.logger.debug(`Hovering over element: ${locator}`);
        try {
            const actions = this.driver.actions() as any;
            await actions.move({ origin: element }).perform();
        } catch (error) {
            this.logger.warn(`Hover action failed for ${locator}: ${error}`);
        }
    }

    /**
     * Double click element
     */
    async doubleClick(locator: By): Promise<void> {
        const element = await this.waitHelper.waitForElementClickable(locator) as any;
        if (!element) {
            this.logger.warn(`Element not found or not clickable: ${locator} - skipping doubleClick`);
            return;
        }
        this.logger.debug(`Double clicking element: ${locator}`);
        try {
            const actions = this.driver.actions() as any;
            await actions.doubleClick(element).perform();
        } catch (error) {
            this.logger.warn(`Double click action failed for ${locator}: ${error}`);
        }
    }

    /**
     * Right click element
     */
    async rightClick(locator: By): Promise<void> {
        const element = await this.findElement(locator) as any;
        if (!element) {
            this.logger.warn(`Element not found: ${locator} - skipping rightClick`);
            return;
        }
        this.logger.debug(`Right clicking element: ${locator}`);
        try {
            const actions = this.driver.actions() as any;
            await actions.contextClick(element).perform();
        } catch (error) {
            this.logger.warn(`Right click action failed for ${locator}: ${error}`);
        }
    }

    /**
     * Select dropdown by visible text
     */
    async selectByText(locator: By, text: string): Promise<void> {
        const element = await this.findElement(locator) as any;
        if (!element) {
            this.logger.warn(`Element not found: ${locator} - skipping selectByText`);
            return;
        }
        const options = (typeof element.findElements === 'function') ? await element.findElements(By.tagName('option')) : [];
        
        for (const option of options) {
            const optionText = (typeof option.getText === 'function') ? await option.getText() : '';
            if (optionText === text) {
                if (typeof option.click === 'function') await option.click();
                return;
            }
        }
        
        throw new Error(`Option with text "${text}" not found`);
    }

    /**
     * Select dropdown by value
     */
    async selectByValue(locator: By, value: string): Promise<void> {
        const element = await this.findElement(locator) as any;
        if (!element) {
            this.logger.warn(`Element not found: ${locator} - skipping selectByValue`);
            return;
        }
        const options = (typeof element.findElements === 'function') ? await element.findElements(By.tagName('option')) : [];
        
        for (const option of options) {
            const optionValue = (typeof option.getAttribute === 'function') ? await option.getAttribute('value') : null;
            if (optionValue === value) {
                if (typeof option.click === 'function') await option.click();
                return;
            }
        }
        
        throw new Error(`Option with value "${value}" not found`);
    }

    /**
     * Get alert and accept
     */
    async acceptAlert(): Promise<void> {
        this.logger.debug('Accepting alert');
        const alert = await this.driver.switchTo().alert();
        await alert.accept();
    }

    /**
     * Get alert and dismiss
     */
    async dismissAlert(): Promise<void> {
        this.logger.debug('Dismissing alert');
        const alert = await this.driver.switchTo().alert();
        await alert.dismiss();
    }

    /**
     * Get alert text
     */
    async getAlertText(): Promise<string> {
        this.logger.debug('Getting alert text');
        const alert = await this.driver.switchTo().alert();
        return await alert.getText();
    }
}
