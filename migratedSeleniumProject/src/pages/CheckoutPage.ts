import { By, WebDriver } from 'selenium-webdriver';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
    constructor(driver?: WebDriver) {
        super(driver);
    }

    // ============================================
    // LOCATORS (as By selectors)
    // ============================================

    // Shipping Information
    private readonly firstNameInput = By.id('firstName');
    private readonly lastNameInput = By.id('lastName');
    private readonly emailInput = By.id('email');
    private readonly phoneInput = By.id('phone');
    private readonly addressInput = By.id('address');
    private readonly cityInput = By.id('city');
    private readonly stateInput = By.id('state');
    private readonly zipCodeInput = By.id('zipCode');
    private readonly countrySelect = By.id('country');

    // Payment Information
    private readonly cardNumberInput = By.id('cardNumber');
    private readonly cardExpiryInput = By.id('cardExpiry');
    private readonly cardCvcInput = By.id('cardCvc');
    private readonly cardHolderInput = By.id('cardHolder');

    // Order Summary
    private readonly orderSummary = By.css('[data-testid="order-summary"]');
    private readonly subtotal = By.css('[data-testid="subtotal"]');
    private readonly shipping = By.css('[data-testid="shipping-cost"]');
    private readonly tax = By.css('[data-testid="tax"]');
    private readonly total = By.css('[data-testid="total"]');
    private readonly cartItems = By.css('[data-testid="cart-item"]');

    // Buttons
    private readonly placeOrderButton = By.css('[data-testid="place-order"]');
    private readonly backToCartButton = By.css('[data-testid="back-to-cart"]');
    private readonly applyPromoButton = By.css('[data-testid="apply-promo"]');
    private readonly promoCodeInput = By.id('promoCode');

    // Messages
    private readonly errorMessage = By.css('[data-testid="error-message"]');
    private readonly successMessage = By.css('[data-testid="success-message"]');
    private readonly orderConfirmation = By.css('[data-testid="order-confirmation"]');
    private readonly orderNumber = By.css('[data-testid="order-number"]');

    // ============================================
    // ACTIONS (simple, single UI interactions)
    // ============================================

    async navigate(): Promise<void> {
        this.logger.step(1, 'Navigate to checkout page');
        await super.navigate('/checkout');
    }

    async enterFirstName(name: string): Promise<void> {
        this.logger.step(1, `Enter first name: ${name}`);
        await this.fillText(this.firstNameInput, name);
    }

    async enterLastName(name: string): Promise<void> {
        this.logger.step(2, `Enter last name: ${name}`);
        await this.fillText(this.lastNameInput, name);
    }

    async enterEmail(email: string): Promise<void> {
        this.logger.step(3, `Enter email: ${email}`);
        await this.fillText(this.emailInput, email);
    }

    async enterPhone(phone: string): Promise<void> {
        this.logger.step(4, `Enter phone: ${phone}`);
        await this.fillText(this.phoneInput, phone);
    }

    async enterAddress(address: string): Promise<void> {
        this.logger.step(5, `Enter address: ${address}`);
        await this.fillText(this.addressInput, address);
    }

    async enterCity(city: string): Promise<void> {
        this.logger.step(6, `Enter city: ${city}`);
        await this.fillText(this.cityInput, city);
    }

    async enterState(state: string): Promise<void> {
        this.logger.step(7, `Enter state: ${state}`);
        await this.fillText(this.stateInput, state);
    }

    async enterZipCode(zip: string): Promise<void> {
        this.logger.step(8, `Enter zip code: ${zip}`);
        await this.fillText(this.zipCodeInput, zip);
    }

    async selectCountry(country: string): Promise<void> {
        this.logger.step(9, `Select country: ${country}`);
        await this.selectByText(this.countrySelect, country);
    }

    async enterCardNumber(cardNumber: string): Promise<void> {
        this.logger.step(10, 'Enter card number');
        await this.fillText(this.cardNumberInput, cardNumber);
    }

    async enterCardExpiry(expiry: string): Promise<void> {
        this.logger.step(11, 'Enter card expiry');
        await this.fillText(this.cardExpiryInput, expiry);
    }

    async enterCardCvc(cvc: string): Promise<void> {
        this.logger.step(12, 'Enter card CVC');
        await this.fillText(this.cardCvcInput, cvc);
    }

    async enterCardHolder(name: string): Promise<void> {
        this.logger.step(13, `Enter card holder: ${name}`);
        await this.fillText(this.cardHolderInput, name);
    }

    async clickPlaceOrder(): Promise<void> {
        this.logger.step(14, 'Click place order button');
        await this.click(this.placeOrderButton);
    }

    async clickBackToCart(): Promise<void> {
        this.logger.step(1, 'Click back to cart button');
        await this.click(this.backToCartButton);
    }

    async enterPromoCode(code: string): Promise<void> {
        this.logger.step(1, `Enter promo code: ${code}`);
        await this.fillText(this.promoCodeInput, code);
    }

    async clickApplyPromo(): Promise<void> {
        this.logger.step(2, 'Click apply promo button');
        await this.click(this.applyPromoButton);
    }

    async getTotal(): Promise<string> {
        this.logger.step(1, 'Get total amount');
        return await this.getText(this.total);
    }

    async getSubtotal(): Promise<string> {
        this.logger.step(1, 'Get subtotal amount');
        return await this.getText(this.subtotal);
    }

    async getOrderNumber(): Promise<string> {
        this.logger.step(1, 'Get order number');
        return await this.getText(this.orderNumber);
    }

    async getErrorMessage(): Promise<string> {
        this.logger.step(1, 'Get error message');
        return await this.getText(this.errorMessage);
    }

    async getCartItemCount(): Promise<number> {
        this.logger.step(1, 'Get cart item count');
        const elements = await this.findElements(this.cartItems);
        return elements.length;
    }

    // ============================================
    // ASSERTIONS (inline expectations)
    // ============================================

    /**
     * Expect to be on checkout page
     */
    async expectOnCheckoutPage(): Promise<void> {
        this.logger.step(1, 'Verify user is on checkout page');
        await this.waitForUrl('/checkout');
    }

    /**
     * Expect order confirmation to be visible
     */
    async expectOrderConfirmationVisible(): Promise<void> {
        this.logger.step(1, 'Verify order confirmation is visible');
        await this.waitForVisibility(this.orderConfirmation);
    }

    /**
     * Expect error message to be visible
     */
    async expectErrorMessageVisible(): Promise<void> {
        this.logger.step(1, 'Verify error message is visible');
        await this.waitForVisibility(this.errorMessage);
    }

    /**
     * Expect all shipping fields to be visible
     */
    async expectShippingFieldsVisible(): Promise<void> {
        this.logger.step(1, 'Verify shipping fields are visible');
        await Promise.all([
            this.waitForVisibility(this.firstNameInput),
            this.waitForVisibility(this.emailInput),
            this.waitForVisibility(this.addressInput),
        ]);
    }

    /**
     * Expect place order button to be enabled
     */
    async expectPlaceOrderButtonEnabled(): Promise<void> {
        this.logger.step(1, 'Verify place order button is enabled');
        const isEnabled = await this.isElementEnabled(this.placeOrderButton);
        if (!isEnabled) {
            throw new Error('Place order button is not enabled');
        }
    }

    /**
     * Expect order summary to be visible
     */
    async expectOrderSummaryVisible(): Promise<void> {
        this.logger.step(1, 'Verify order summary is visible');
        await this.waitForVisibility(this.orderSummary);
    }
}
