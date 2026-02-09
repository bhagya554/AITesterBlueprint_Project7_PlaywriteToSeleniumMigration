import { WebDriver, until, By, WebElement } from 'selenium-webdriver';
import { WebDriverManager } from './WebDriverManager';
import { Logger } from './Logger';
import { SeleniumConfig } from '../config/selenium.config';

export class WaitHelper {
    private driver: WebDriver;
    private logger: Logger;
    private timeout: number;

    constructor(driver?: WebDriver) {
        this.driver = driver || WebDriverManager.getDriver();
        this.logger = Logger.create('WaitHelper');
        this.timeout = SeleniumConfig.getConfig().explicitWait;
    }

    /**
     * Wait for element to be visible
     */
    async waitForElementVisible(locator: By, timeout?: number): Promise<WebElement> {
        const _timeout = timeout || this.timeout;
        this.logger.debug(`Waiting for element visible: ${locator}`);

        try {
            return await this.driver.wait(
                until.elementLocated(locator),
                _timeout,
                `Element not found: ${locator}`
            );
        } catch (error) {
            this.logger.error(`Timeout waiting for element visible: ${locator}`);
            throw error;
        }
    }

    /**
     * Wait for element to be clickable
     */
    async waitForElementClickable(locator: By, timeout?: number): Promise<WebElement> {
        const _timeout = timeout || this.timeout;
        this.logger.debug(`Waiting for element clickable: ${locator}`);

        try {
            const element = await this.driver.wait(
                until.elementLocated(locator),
                _timeout
            );

            await this.driver.wait(
                until.elementIsVisible(element),
                _timeout
            );

            await this.driver.wait(
                until.elementIsEnabled(element),
                _timeout
            );

            return element;
        } catch (error) {
            this.logger.error(`Timeout waiting for element clickable: ${locator}`);
            throw error;
        }
    }

    /**
     * Wait for element presence in DOM
     */
    async waitForElementPresence(locator: By, timeout?: number): Promise<WebElement> {
        const _timeout = timeout || this.timeout;
        this.logger.debug(`Waiting for element presence: ${locator}`);

        try {
            return await this.driver.wait(
                until.elementLocated(locator),
                _timeout,
                `Element not found in DOM: ${locator}`
            );
        } catch (error) {
            this.logger.error(`Timeout waiting for element presence: ${locator}`);
            throw error;
        }
    }

    /**
     * Wait for element to be invisible/hidden
     */
    async waitForElementInvisible(locator: By, timeout?: number): Promise<void> {
        const _timeout = timeout || this.timeout;
        this.logger.debug(`Waiting for element invisible: ${locator}`);

        try {
            await this.driver.wait(
                async () => {
                    const elements = await this.driver.findElements(locator);
                    if (elements.length === 0) return true;
                    return !(await elements[0].isDisplayed());
                },
                _timeout,
                `Element still visible: ${locator}`
            );
        } catch (error) {
            this.logger.error(`Timeout waiting for element invisible: ${locator}`);
            throw error;
        }
    }

    /**
     * Wait for URL to match pattern
     */
    async waitForUrlMatch(pattern: string, timeout?: number): Promise<void> {
        const _timeout = timeout || this.timeout;
        this.logger.debug(`Waiting for URL match: ${pattern}`);

        try {
            await this.driver.wait(
                async () => {
                    const currentUrl = await this.driver.getCurrentUrl();
                    return new RegExp(pattern).test(currentUrl);
                },
                _timeout,
                `URL did not match pattern: ${pattern}`
            );
        } catch (error) {
            this.logger.error(`Timeout waiting for URL: ${pattern}`);
            throw error;
        }
    }

    /**
     * Wait for URL to contain string
     */
    async waitForUrlContains(substring: string, timeout?: number): Promise<void> {
        const _timeout = timeout || this.timeout;
        this.logger.debug(`Waiting for URL contains: ${substring}`);

        try {
            await this.driver.wait(
                until.urlContains(substring),
                _timeout,
                `URL does not contain: ${substring}`
            );
        } catch (error) {
            this.logger.error(`Timeout waiting for URL: ${substring}`);
            throw error;
        }
    }

    /**
     * Wait for custom condition
     */
    async waitForCondition(
        condition: () => Promise<boolean>,
        timeout?: number,
        message?: string
    ): Promise<void> {
        const _timeout = timeout || this.timeout;
        const _message = message || 'Custom condition not met';

        this.logger.debug(`Waiting for condition: ${_message}`);

        try {
            await this.driver.wait(condition, _timeout, _message);
        } catch (error) {
            this.logger.error(`Timeout: ${_message}`);
            throw error;
        }
    }

    /**
     * Wait for text to be present in element
     */
    async waitForTextInElement(
        locator: By,
        text: string,
        timeout?: number
    ): Promise<WebElement> {
        const _timeout = timeout || this.timeout;
        this.logger.debug(`Waiting for text in element: ${text}`);

        try {
            const element = await this.driver.wait(
                async () => {
                    const elements = await this.driver.findElements(locator);
                    if (elements.length === 0) return null;
                    const elementText = await elements[0].getText();
                    return elementText.includes(text) ? elements[0] : null;
                },
                _timeout,
                `Text "${text}" not found in element: ${locator}`
            ) as WebElement | null;
            
            if (!element) {
                throw new Error(`Text "${text}" not found in element: ${locator}`);
            }
            return element;
        } catch (error) {
            this.logger.error(`Timeout waiting for text: ${text}`);
            throw error;
        }
    }

    /**
     * Wait for attribute value
     */
    async waitForAttribute(
        locator: By,
        attributeName: string,
        attributeValue: string,
        timeout?: number
    ): Promise<void> {
        const _timeout = timeout || this.timeout;
        this.logger.debug(`Waiting for attribute: ${attributeName}=${attributeValue}`);

        try {
            await this.driver.wait(
                async () => {
                    const element = await this.driver.findElement(locator);
                    const value = await element.getAttribute(attributeName);
                    return value === attributeValue;
                },
                _timeout,
                `Attribute ${attributeName} did not equal ${attributeValue}`
            );
        } catch (error) {
            this.logger.error(`Timeout waiting for attribute: ${attributeName}`);
            throw error;
        }
    }

    /**
     * Wait with retry logic
     */
    async waitWithRetry<T>(
        action: () => Promise<T>,
        maxRetries: number = 3,
        delayMs: number = 1000
    ): Promise<T> {
        let lastError: Error | null = null;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                this.logger.debug(`Retry attempt ${attempt}/${maxRetries}`);
                return await action();
            } catch (error) {
                lastError = error as Error;
                if (attempt < maxRetries) {
                    await new Promise(resolve => setTimeout(resolve, delayMs));
                }
            }
        }

        this.logger.error(`Failed after ${maxRetries} retries`);
        throw lastError || new Error('Max retries exceeded');
    }

    /**
     * Sleep for specified milliseconds
     */
    async sleep(milliseconds: number): Promise<void> {
        this.logger.debug(`Sleeping for ${milliseconds}ms`);
        return new Promise(resolve => setTimeout(resolve, milliseconds));
    }

    /**
     * Set custom timeout for next wait
     */
    setCustomTimeout(timeout: number): void {
        this.timeout = timeout;
    }

    /**
     * Reset timeout to default
     */
    resetTimeout(): void {
        this.timeout = SeleniumConfig.getConfig().explicitWait;
    }
}
