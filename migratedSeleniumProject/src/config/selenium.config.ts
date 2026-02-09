import * as dotenv from 'dotenv';

dotenv.config();

export interface DriverConfig {
    browserType: 'chrome' | 'firefox' | 'edge';
    baseUrl: string;
    headless: boolean;
    timeout: number;
    implicitWait: number;
    explicitWait: number;
    pageLoadTimeout: number;
    screenshot: boolean;
    video: boolean;
}

export interface BrowserOptions {
    chrome: {
        args: string[];
        prefs?: Record<string, any>;
    };
    firefox: {
        args: string[];
        prefs?: Record<string, any>;
    };
    edge: {
        args: string[];
        prefs?: Record<string, any>;
    };
}

export class SeleniumConfig {
    static readonly config: DriverConfig = {
        browserType: (process.env.BROWSER as 'chrome' | 'firefox' | 'edge') || 'chrome',
        baseUrl: process.env.BASE_URL || 'http://localhost:3000',
        headless: process.env.HEADLESS !== 'false',
        timeout: parseInt(process.env.TIMEOUT || '60000'),
        implicitWait: parseInt(process.env.IMPLICIT_WAIT || '10000'),
        explicitWait: parseInt(process.env.EXPLICIT_WAIT || '20000'),
        pageLoadTimeout: parseInt(process.env.PAGE_LOAD_TIMEOUT || '30000'),
        screenshot: process.env.SCREENSHOT !== 'false',
        video: process.env.VIDEO !== 'false',
    };

    static readonly browserOptions: BrowserOptions = {
        chrome: {
            args: [
                '--disable-blink-features=AutomationControlled',
                '--disable-extensions',
                '--disable-plugins',
                '--disable-images',
                '--disable-popup-blocking',
                'start-maximized',
            ],
            prefs: {
                'profile.default_content_settings.popups': 0,
                'download.prompt_for_download': false,
                'safebrowsing.enabled': false,
            },
        },
        firefox: {
            args: [
                '--allow-downgrade',
                '--disable-background-timer-throttling',
                '--disable-backgrounding-occluded-windows',
                '--disable-extensions',
            ],
            prefs: {
                'browser.download.folderList': 2,
                'browser.helperApps.neverAsk.saveToDisk': 'application/pdf',
            },
        },
        edge: {
            args: [
                '--allow-downgrade',
                '--disable-extensions',
                '--disable-plugins',
                'start-maximized',
            ],
            prefs: {
                'profile.default_content_settings.popups': 0,
                'download.prompt_for_download': false,
            },
        },
    };

    /**
     * Get configuration for a specific browser
     */
    static getBrowserConfig(browser: 'chrome' | 'firefox' | 'edge'): BrowserOptions[keyof BrowserOptions] {
        return this.browserOptions[browser];
    }

    /**
     * Get all configuration
     */
    static getConfig(): DriverConfig {
        return this.config;
    }
}
