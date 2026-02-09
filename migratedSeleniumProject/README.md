# Selenium WebDriver Test Automation Framework

A modular, scalable test automation framework built with **Selenium WebDriver**, **TypeScript**, and **TestNG**.

## Architecture

### 3-Layer Architecture
```
Tests (TestNG Test Classes)
    ↓
Modules (Business Logic & Workflows)
    ↓
Pages (UI Locators & Actions)
    ↓
Selenium WebDriver
```

### Project Structure
```
src/
├── pages/           # Page Object Model - UI locators and actions
├── modules/         # Business logic and workflow orchestration
├── tests/           # TestNG test specifications
├── fixtures/        # Test setup and initialization
├── utils/           # Helpers (Logger, WaitHelper, WebDriverManager)
├── api/             # API testing utilities
├── config/          # Configuration files
└── testdata/        # Test data (JSON files)
```

## Key Features

- **Multiple Browser Support**: Chrome, Firefox, Edge
- **Parallel Execution**: TestNG parallel test execution with thread-safe WebDriver
- **Test Groups**: Smoke, Regression, P0, P1, P2 tags
- **Custom Logging**: Colorized step-by-step logging
- **Page Object Model**: Clean separation of UI and logic
- **WebDriver Wait Helpers**: Explicit waits with retry logic
- **Test Data Management**: JSON-based test data
- **Screenshots on Failure**: Automatic screenshot capture
- **TestNG Integration**: Full TestNG listener support

## Installation

```bash
npm install
```

## Setup

1. Copy `.env.example` to `.env` and update values:
```bash
cp .env.example .env
```

2. Install WebDriver drivers:
```bash
npx webdrivermanager chrome firefox edge
```

3. Start your test application:
```bash
npm start
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests for specific browser
```bash
npm run test:chrome
npm run test:firefox
npm run test:edge
```

### Run parallel tests
```bash
npm run test:parallel
```

### Run tests by group
```bash
npm run test:smoke
npm run test:regression
npm run test:p0
```

### Generate report
```bash
npm run test:report
```

## Configuration

Configure tests in `testng.xml`:
- Set parallel execution mode
- Define test groups
- Configure browser lists
- Set thread count

## Test Data

Test data is stored in `src/testdata/`:
- `users.json` - User credentials
- `products.json` - Product information
- Add more as needed

## Writing Tests

### Example Test Class

```typescript
import { Test, BeforeMethod, AfterMethod } from 'testng';
import { TestBase } from '../fixtures/TestBase';

export class MyTests extends TestBase {
    @BeforeMethod
    async beforeMethod(): Promise<void> {
        await this.beforeEach();
    }

    @AfterMethod
    async afterMethod(): Promise<void> {
        await this.afterEach();
    }

    @Test({ groups: ['Smoke', 'P0'] })
    async testExample(): Promise<void> {
        await this.loginModule.doLogin('user', 'pass');
        await this.homePage.expectUserAvatarVisible();
    }
}
```

### Using Page Objects

```typescript
// Never do this:
await driver.findElement(By.id('username')).sendKeys('test');

// Do this instead:
await this.loginPage.enterUsername('test');
```

### Using Modules

```typescript
// Complex workflows belong in modules
await this.checkoutModule.completeCheckout(shippingInfo, paymentInfo);
```

## Logging

Logs include timestamps, context, and levels:

```typescript
this.logger.step(1, 'Login to application');
this.logger.info('User logged in successfully');
this.logger.warn('Element might not be visible');
this.logger.error('Test failed due to timeout');
```

## Wait Strategies

Use explicit waits, not hardcoded sleeps:

```typescript
await this.waitHelper.waitForElementVisible(locator);
await this.waitHelper.waitForUrlContains('/home');
await this.waitHelper.waitForCondition(async () => {
    // custom condition
});
```

## Build & Compile

```bash
npm run build
```

## Clean Build Artifacts

```bash
npm run clean
```

## Troubleshooting

### WebDriver not found
```bash
npx webdrivermanager chrome
```

### Port already in use
Update BASE_URL in .env

### Tests timing out
Increase timeout values in `selenium.config.ts`

## Best Practices

1. ✅ Use Page Objects for locators
2. ✅ Use Modules for workflows
3. ✅ Use test data from JSON files
4. ✅ Use explicit waits
5. ✅ Add meaningful log messages
6. ✅ Use test groups for filtering

## Don't

1. ❌ Hardcode credentials
2. ❌ Use hardcoded timeouts
3. ❌ Put business logic in pages
4. ❌ Put locators in modules
5. ❌ Use `console.log` (use Logger)
6. ❌ Skip test.step() calls

## Documentation

- See [ARCHITECTURE.md](../docs/ARCHITECTURE.md) for detailed architecture
- See [QUICK_REFERENCE.md](../docs/QUICK_REFERENCE.md) for quick reference

## License

ISC

---

**Framework Version**: 1.0.0  
**Last Updated**: February 2026
