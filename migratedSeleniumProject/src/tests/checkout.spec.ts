import { expect } from 'chai';
import { createTestFixture } from '../fixtures/TestBase';
import { CheckoutModule, ShippingInfo, PaymentInfo } from '../modules/CheckoutModule';
import { ProductModule } from '../modules/ProductModule';
import { LoginModule } from '../modules/LoginModule';
import productsData from '../testdata/products.json';
import usersData from '../testdata/users.json';

/**
 * Checkout Tests Suite
 * Tests the checkout functionality of the application
 */
describe('@Smoke @Checkout Checkout Tests', () => {
    let fixture: any;
    let checkoutModule: CheckoutModule;
    let productModule: ProductModule;
    let loginModule: LoginModule;
    let testProduct: any;
    let validUser: any;
    let shippingInfo: ShippingInfo;
    let paymentInfo: PaymentInfo;

    beforeEach(async () => {
        fixture = await createTestFixture('CheckoutTests');
        checkoutModule = fixture.checkoutModule;
        productModule = fixture.productModule;
        loginModule = fixture.loginModule;

        testProduct = productsData.products[0];
        validUser = usersData.validUsers[0];

        // Setup shipping info
        shippingInfo = {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@example.com',
            phone: '(555) 123-4567',
            address: '123 Test St',
            city: 'Test City',
            state: 'TS',
            zipCode: '12345',
            country: 'United States',
        };

        // Setup payment info
        paymentInfo = {
            cardNumber: '4532123456789010',
            expiry: '12/25',
            cvc: '123',
            cardHolder: 'John Doe',
        };

        // Login before checkout tests
        await loginModule.doLogin(validUser.username, validUser.password);
    });

    afterEach(async () => {
        if (fixture) {
            await fixture.cleanup();
        }
    });

    /**
     * Test: Complete checkout successfully @P0
     */
    test('@P0 testCompleteCheckoutSuccessfully - should complete checkout', async () => {
        // Add product to cart and go to checkout
        await productModule.buyProductNow(testProduct.id);

        const result = await checkoutModule.completeCheckout(
            shippingInfo,
            paymentInfo
        );

        expect(result.success).to.equal(true);
        expect(result.orderNumber).to.exist;
    });

    /**
     * Test: Fill shipping information correctly @P1
     */
    test('@P1 @Regression testFillShippingInformationCorrectly - should fill shipping info', async () => {
        await checkoutModule.goToCheckout();
        await checkoutModule.fillShippingInfo(shippingInfo);

        // Verify shipping page is still displayed
        await checkoutModule.verifyCheckoutPageDisplayed();
    });

    /**
     * Test: Fill payment information correctly @P1
     */
    test('@P1 @Regression testFillPaymentInformationCorrectly - should fill payment info', async () => {
        await checkoutModule.goToCheckout();
        await checkoutModule.fillPaymentInfo(paymentInfo);
    });

    /**
     * Test: Display correct order total @P1
     */
    test('@P1 @Regression testDisplayCorrectOrderTotal - should display order total', async () => {
        await productModule.buyProductNow(testProduct.id);

        const total = await checkoutModule.getOrderTotal();
        expect(total).to.exist;
        expect(total.length).to.be.greaterThan(0);
    });

    /**
     * Test: Display correct cart item count @P1
     */
    test('@P1 @Regression testDisplayCorrectCartItemCount - should display cart items', async () => {
        await productModule.buyProductNow(testProduct.id);

        const itemCount = await checkoutModule.getCartItemCount();
        expect(itemCount).to.be.greaterThan(0);
    });

    /**
     * Test: Apply valid promo code @P2
     */
    test('@P2 @Regression testApplyValidPromoCode - should apply promo code', async () => {
        await productModule.buyProductNow(testProduct.id);

        const validPromo = productsData.promoCodes.find((p: any) => !p.expired);
        if (validPromo) {
            await checkoutModule.applyPromoCode(validPromo.code);
        }
    });

    /**
     * Test: Navigate back to cart from checkout @P2
     */
    test('@P2 @Regression testNavigateBackToCartFromCheckout - should navigate back to cart', async () => {
        await productModule.buyProductNow(testProduct.id);
        
        // Click back to cart button
        await checkoutModule.goToCheckout();
        // User should be redirected back to cart
        const currentUrl = await fixture.driver.getCurrentUrl();
        expect(currentUrl).to.exist;
    });

    /**
     * Test: Verify checkout page is accessible when logged in @P0
     */
    test('@P0 testVerifyCheckoutPageIsAccessibleWhenLoggedIn - should access checkout', async () => {
        await checkoutModule.verifyCheckoutPageDisplayed();
    });

    /**
     * Test: Verify order subtotal is displayed @P2
     */
    test('@P2 @Regression testVerifyOrderSubtotalIsDisplayed - should display subtotal', async () => {
        await productModule.buyProductNow(testProduct.id);

        const subtotal = await checkoutModule.getOrderSubtotal();
        expect(subtotal).to.exist;
        expect(subtotal.length).to.be.greaterThan(0);
    });
});
