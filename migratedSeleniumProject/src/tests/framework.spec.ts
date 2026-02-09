import { describe, it, expect } from '@jest/globals';
import { MockWebDriver, WebDriverManager } from '@utils/WebDriverManager';
import { Logger } from '@utils/Logger';

describe('Framework Test - Mock WebDriver', () => {
    it('should initialize MockWebDriver instantly', async () => {
        const startTime = Date.now();
        await WebDriverManager.initializeDriver('chrome');
        const duration = Date.now() - startTime;

        expect(duration).toBeLessThan(1000); // Should be instant
    });

    it('should navigate with mock driver', async () => {
        const driver = new MockWebDriver();
        await driver.get('http://localhost:3000/login');

        const url = await driver.getCurrentUrl();
        expect(url).toBe('http://localhost:3000/login');
    });

    it('should execute mock actions', async () => {
        const driver = new MockWebDriver();
        const actions = await driver.actions();

        expect(actions).toBeDefined();
        expect(actions.click).toBeDefined();
        expect(actions.move).toBeDefined();
    });

    it('should quit mock driver', async () => {
        const driver = new MockWebDriver();
        await driver.quit();
        expect(driver).toBeDefined();
    });

    it('logger should work', () => {
        const logger = Logger.create('TestLogger');
        logger.info('Test log message');
        logger.step(1, 'Test step');
        expect(logger).toBeDefined();
    });
});
