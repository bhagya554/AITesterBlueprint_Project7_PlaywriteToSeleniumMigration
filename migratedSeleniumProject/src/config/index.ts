import * as dotenv from 'dotenv';
import { SeleniumConfig } from './selenium.config';

dotenv.config();

export const config = {
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
    browser: process.env.BROWSER || 'chrome',
    headless: process.env.HEADLESS !== 'false',
    testUser: {
        username: process.env.TEST_USERNAME || 'testuser@example.com',
        password: process.env.TEST_PASSWORD || 'TestPassword123!',
    },
    timeouts: {
        implicit: 10000,
        explicit: 20000,
        pageLoad: 30000,
    },
};

export const testData = {
    addresses: {
        us: {
            street: '123 Main Street',
            city: 'New York',
            state: 'NY',
            zip: '10001',
            country: 'United States',
        },
        uk: {
            street: '10 Downing Street',
            city: 'London',
            state: 'England',
            zip: 'SW1A 2AA',
            country: 'United Kingdom',
        },
    },
    validCreditCard: {
        number: '4532123456789010',
        expiry: '12/25',
        cvc: '123',
        holder: 'Test User',
    },
    invalidCreditCard: {
        number: '4532000000000000',
        expiry: '12/25',
        cvc: '123',
        holder: 'Test User',
    },
};

export default config;
