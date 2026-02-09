# Quick Start Guide - Selenium Test Framework

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
cd migratedSeleniumProject
npm install
```

### 2. Setup Environment
```bash
cp .env.example .env
# Edit .env if needed (optional - defaults are set)
```

### 3. Run Tests
```bash
# Run all tests
npm test

# Run Smoke tests only
npm run test:smoke

# Run on specific browser
npm run test:chrome
npm run test:firefox
npm run test:edge

# Run in parallel (3 threads)
npm run test:parallel

# Run specific priority
npm run test:p0
npm run test:p1
```

### 4. View Results
```bash
# Results are in test-results/
# Screenshots: test-results/screenshots/
# Videos: test-results/videos/
# Traces: test-results/traces/
```

---

## 📁 Project Structure

```
src/
├── pages/              # UI Objects (Page Object Model)
│   ├── BasePage.ts     # Base class with common methods
│   ├── LoginPage.ts    # Login page
│   ├── HomePage.ts     # Home page
│   ├── ProductPage.ts  # Product page
│   ├── CheckoutPage.ts # Checkout page
│   └── index.ts        # Barrel export
│
├── modules/            # Business Logic (Workflows)
│   ├── LoginModule.ts       # Login workflows
│   ├── ProductModule.ts     # Product workflows
│   ├── CheckoutModule.ts    # Checkout workflows
│   └── index.ts             # Barrel export
│
├── tests/              # Test Specifications (Test Cases)
│   ├── login.spec.ts        # 9 login tests
│   ├── product.spec.ts      # 10 product tests
│   └── checkout.spec.ts     # 9 checkout tests
│
├── utils/              # Helper Utilities
│   ├── WebDriverManager.ts  # Browser lifecycle
│   ├── WaitHelper.ts        # Explicit waits
│   ├── Logger.ts            # Structured logging
│   ├── DataGenerator.ts     # Random data
│   ├── ApiHelper.ts         # HTTP requests
│   ├── TestNGListener.ts    # Test events
│   ├── AllureListener.ts    # Allure reports
│   └── index.ts             # Barrel export
│
├── fixtures/           # Test Infrastructure
│   ├── TestBase.ts          # Base test class
│   └── index.ts             # Barrel export
│
├── config/             # Configuration
│   └── index.ts         # Config constants
│
└── testdata/           # Test Data
    ├── users.json       # User credentials
    └── products.json    # Product data
```

---

## 🧪 Test Commands Cheat Sheet

```bash
npm test                    # All tests
npm run test:smoke         # Smoke tests (quick, high priority)
npm run test:regression    # Regression tests (comprehensive)
npm run test:p0            # P0 tests (critical)
npm run test:p1            # P1 tests (high)
npm run test:p2            # P2 tests (medium)
npm run test:chrome        # Chrome browser only
npm run test:firefox       # Firefox browser only
npm run test:edge          # Edge browser only
npm run test:parallel      # 3 threads parallel
npm run test:report        # Generate report
npm run lint               # Check code quality
npm run format             # Auto-format code
npm run build              # Compile TypeScript
npm run clean              # Clean build artifacts
```

---

## 📝 Creating Your First Test

```typescript
// src/tests/example.spec.ts
import { test } from '@fixtures/index';
import { usersData } from '@testdata/users';

test.describe('@Smoke Example Test Suite', () => {
    
    @Test({ groups: ['Smoke', 'P0'] })
    async testLoginFlow(): Promise<void> {
        // Use modules - NOT pages directly!
        await test.step('Login as user', async () => {
            const user = usersData.validUsers[0];
            await this.loginModule.doLogin(user.username, user.password);
        });
        
        // Verify
        await test.step('Verify logged in', async () => {
            await this.loginModule.verifyLoggedIn();
        });
    }
});
```

---

## 🎯 Architecture Rules

### ✅ DO
- Use modules in tests (high-level workflows)
- Keep pages simple (single UI action per method)
- Use logger for tracking steps
- Put test data in JSON files
- Use explicit waits (WaitHelper)
- Extend TestBase for tests

### ❌ DON'T
- Call pages directly in tests
- Put business logic in pages
- Use `Thread.sleep()` or `await new Promise()`
- Hardcode test data
- Use `page.waitForNavigation()` (implicit)
- Create multiple driver instances

---

## 🔧 Configuration

Edit `.env` to customize:

```env
# Base URL (required)
BASE_URL=http://localhost:3000

# Browser (chrome, firefox, edge)
BROWSER=chrome

# Headless mode
HEADLESS=true

# Timeouts (milliseconds)
IMPLICIT_WAIT=10000
EXPLICIT_WAIT=15000
PAGE_LOAD_TIMEOUT=20000

# Logging
LOG_LEVEL=INFO

# Reporting
SCREENSHOT=true
VIDEO=false

# Parallel execution
PARALLEL=true
THREAD_COUNT=3
```

---

## 🐛 Debugging

### View Logs
```bash
# Logs go to console with timestamps
# Look for [STEP] entries for workflow steps
# Look for [ERROR] for failures
```

### Take Screenshots
```bash
# Automatic on test failure
# Manual in test: 
await this.driver.takeScreenshot('my-screenshot');
```

### Debug Single Test
```bash
# Edit testng.xml to include only 1 test
# Or use @Test with specific class
```

### Add Breakpoints
```typescript
// Insert debugger statement
debugger;

// Then run with inspector
node --inspect-brk ./node_modules/.bin/testng
```

---

## 📊 Current Test Coverage

| Suite | Count | Status |
|-------|-------|--------|
| Login | 9 | ✅ |
| Product | 10 | ✅ |
| Checkout | 9 | ✅ |
| **Total** | **28** | **✅** |

| Priority | Count | Status |
|----------|-------|--------|
| P0 (Critical) | 6 | ✅ |
| P1 (High) | 12 | ✅ |
| P2 (Medium) | 10 | ✅ |

---

## 🚢 What's Included

- ✅ 28 test cases (login, product, checkout)
- ✅ 5 page objects (BasePage + 4 concrete)
- ✅ 3 workflow modules
- ✅ 7 utility helpers (Logger, WaitHelper, etc.)
- ✅ Chrome, Firefox, Edge support
- ✅ Parallel execution (3 threads)
- ✅ Test grouping (Smoke, Regression, P0-P2)
- ✅ Custom logging and reporting
- ✅ Screenshot capture on failure
- ✅ API testing support (ApiHelper)
- ✅ Test data management
- ✅ Comprehensive documentation

---

## 🆘 Common Issues

### "WebDriver not found"
```bash
# Install browser drivers
npm install --save-dev chromedriver geckodriver edgedriver
```

### "Element not found"
```typescript
// Use waitHelper to wait for element
await this.waitHelper.waitForElementVisible(By.id('element'));
await this.click(By.id('element'));
```

### "Tests hanging"
```bash
# Increase timeout in .env
EXPLICIT_WAIT=30000
PAGE_LOAD_TIMEOUT=30000
```

### "Port already in use"
```bash
# If testing local app, ensure it's running
# Or change BASE_URL in .env
```

---

## 📚 Best Practices

1. **One assertion per test focus**
   ```typescript
   // ✅ Good - clear intent
   async testLoginWithValidCredentials()
   
   // ❌ Bad - too many things
   async testLoginAndSearchAndAddToCart()
   ```

2. **Use meaningful test names**
   ```typescript
   // ✅ Good
   testLoginWithValidCredentials()
   
   // ❌ Bad
   testLogin1()
   ```

3. **Test one thing at a time**
   ```typescript
   // ✅ Good - isolated
   async testAddProductToCart() {
       await productModule.addProductToCart('123');
       expect(cartCount).to.equal(1);
   }
   
   // ❌ Bad - too much
   async testShoppingFlow() {
       // Login, browse, add, checkout
   }
   ```

4. **Use test data, not hardcoded values**
   ```typescript
   // ✅ Good
   const user = usersData.validUsers[0];
   
   // ❌ Bad
   const user = 'testuser@example.com';
   ```

5. **Explicit waits over implicit**
   ```typescript
   // ✅ Good
   await waitHelper.waitForElementVisible(By.id('element'));
   
   // ❌ Bad
   await new Promise(r => setTimeout(r, 5000));
   ```

---

## 🔗 Useful Links

- [Selenium WebDriver Docs](https://www.selenium.dev/documentation/)
- [TestNG Documentation](https://testng.org/doc/)
- [By Locator Strategies](https://www.selenium.dev/documentation/webdriver/elements/locators/)
- [Wait Strategies](https://www.selenium.dev/documentation/webdriver/waits/)

---

## ❓ FAQ

**Q: How do I add a new page?**  
A: Create `src/pages/NewPage.ts` extending `BasePage`

**Q: How do I add a new test?**  
A: Create `src/tests/new.spec.ts` extending `TestBase`

**Q: How do I run tests on multiple browsers in parallel?**  
A: `npm run test:parallel` - already configured for 3 threads

**Q: How do I get test reports?**  
A: Check `test-results/` folder for screenshots, or run `npm run test:report`

**Q: Can I use my own test framework?**  
A: Yes, but currently configured for TestNG

**Q: How do I add API tests?**  
A: Use `ApiHelper` in modules, see `ApiHelper.ts` for examples

**Q: Can I extend this for mobile testing?**  
A: Yes, add mobile capabilities to `selenium.config.ts`

**Q: How do I integrate with CI/CD?**  
A: Jenkins/GitHub Actions can run: `npm test` or specific scripts

---

## ✨ Next Steps

1. ✅ `npm install` - Done
2. ✅ `npm test` - Verify setup
3. ✅ Read `README.md` - Understand framework
4. ✅ Explore test files - See patterns
5. ✅ Add your tests - Use as template
6. ✅ Integrate to CI/CD - Automate

---

**Framework Status**: ✅ Production Ready  
**Last Updated**: February 9, 2026  
**Maintenance**: Active
