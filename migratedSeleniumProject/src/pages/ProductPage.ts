import { By, WebDriver } from 'selenium-webdriver';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
    constructor(driver?: WebDriver) {
        super(driver);
    }

    // ============================================
    // LOCATORS (as By selectors)
    // ============================================

    private readonly productTitle = By.css('[data-testid="product-title"]');
    private readonly productPrice = By.css('[data-testid="product-price"]');
    private readonly productDescription = By.css('[data-testid="product-description"]');
    private readonly productImage = By.css('[data-testid="product-image"]');
    private readonly quantityInput = By.css('[data-testid="quantity-input"]');
    private readonly addToCartButton = By.css('[data-testid="add-to-cart"]');
    private readonly buyNowButton = By.css('[data-testid="buy-now"]');
    private readonly productRating = By.css('[data-testid="product-rating"]');
    private readonly reviewsSection = By.css('[data-testid="reviews-section"]');
    private readonly reviewCount = By.css('[data-testid="review-count"]');
    private readonly addReviewButton = By.css('[data-testid="add-review"]');
    private readonly sizeSelector = By.css('[data-testid="size-selector"]');
    private readonly colorSelector = By.css('[data-testid="color-selector"]');
    private readonly stockStatus = By.css('[data-testid="stock-status"]');
    private readonly wishlistButton = By.css('[data-testid="wishlist-button"]');
    private readonly shareButton = By.css('[data-testid="share-button"]');
    private readonly relatedProducts = By.css('[data-testid="related-products"]');
    private readonly breadcrumb = By.css('[data-testid="breadcrumb"]');

    // ============================================
    // ACTIONS (simple, single UI interactions)
    // ============================================

    /**
     * Navigate to a product page by ID
     */
    async navigate(productId: string): Promise<void> {
        this.logger.step(1, `Navigate to product: ${productId}`);
        await super.navigate(`/products/${productId}`);
    }

    /**
     * Get the product title text
     */
    async getProductTitle(): Promise<string> {
        this.logger.step(1, 'Get product title');
        return await this.getText(this.productTitle);
    }

    /**
     * Get the product price
     */
    async getProductPrice(): Promise<string> {
        this.logger.step(1, 'Get product price');
        return await this.getText(this.productPrice);
    }

    /**
     * Get the product description
     */
    async getProductDescription(): Promise<string> {
        this.logger.step(1, 'Get product description');
        return await this.getText(this.productDescription);
    }

    /**
     * Set the quantity
     */
    async setQuantity(quantity: number): Promise<void> {
        this.logger.step(1, `Set quantity to ${quantity}`);
        await this.fillText(this.quantityInput, quantity.toString());
    }

    /**
     * Increment the quantity
     */
    async incrementQuantity(): Promise<void> {
        this.logger.step(1, 'Increment quantity');
        const element = await this.findElement(this.quantityInput);
        const currentValue = await element.getAttribute('value');
        const newValue = (parseInt(currentValue || '0') + 1).toString();
        await element.clear();
        await element.sendKeys(newValue);
    }

    /**
     * Decrement the quantity
     */
    async decrementQuantity(): Promise<void> {
        this.logger.step(1, 'Decrement quantity');
        const element = await this.findElement(this.quantityInput);
        const currentValue = await element.getAttribute('value');
        const newValue = Math.max(1, parseInt(currentValue || '1') - 1).toString();
        await element.clear();
        await element.sendKeys(newValue);
    }

    /**
     * Click the add to cart button
     */
    async clickAddToCart(): Promise<void> {
        this.logger.step(1, 'Click add to cart button');
        await this.click(this.addToCartButton);
    }

    /**
     * Click the buy now button
     */
    async clickBuyNow(): Promise<void> {
        this.logger.step(1, 'Click buy now button');
        await this.click(this.buyNowButton);
    }

    /**
     * Select a size
     */
    async selectSize(size: string): Promise<void> {
        this.logger.step(1, `Select size: ${size}`);
        await this.selectByValue(this.sizeSelector, size);
    }

    /**
     * Select a color
     */
    async selectColor(color: string): Promise<void> {
        this.logger.step(1, `Select color: ${color}`);
        const colorOption = By.css(`[data-color="${color}"]`);
        await this.click(colorOption);
    }

    /**
     * Click the add to wishlist button
     */
    async clickAddToWishlist(): Promise<void> {
        this.logger.step(1, 'Click add to wishlist button');
        await this.click(this.wishlistButton);
    }

    /**
     * Click the share button
     */
    async clickShare(): Promise<void> {
        this.logger.step(1, 'Click share button');
        await this.click(this.shareButton);
    }

    /**
     * Click the add review button
     */
    async clickAddReview(): Promise<void> {
        this.logger.step(1, 'Click add review button');
        await this.click(this.addReviewButton);
    }

    /**
     * Get the stock status text
     */
    async getStockStatus(): Promise<string> {
        this.logger.step(1, 'Get stock status');
        return await this.getText(this.stockStatus);
    }

    /**
     * Get the product rating value
     */
    async getRating(): Promise<string> {
        this.logger.step(1, 'Get product rating');
        return await this.getText(this.productRating);
    }

    // ============================================
    // ASSERTIONS (inline expectations)
    // ============================================

    /**
     * Expect product title to be visible
     */
    async expectProductTitleVisible(): Promise<void> {
        this.logger.step(1, 'Verify product title is visible');
        await this.waitForVisibility(this.productTitle);
    }

    /**
     * Expect product price to be visible
     */
    async expectProductPriceVisible(): Promise<void> {
        this.logger.step(1, 'Verify product price is visible');
        await this.waitForVisibility(this.productPrice);
    }

    /**
     * Expect add to cart button to be visible
     */
    async expectAddToCartButtonVisible(): Promise<void> {
        this.logger.step(1, 'Verify add to cart button is visible');
        await this.waitForVisibility(this.addToCartButton);
    }

    /**
     * Expect product to be in stock
     */
    async expectProductInStock(): Promise<void> {
        this.logger.step(1, 'Verify product is in stock');
        const stockStatus = await this.getStockStatus();
        if (!stockStatus.toLowerCase().includes('in stock')) {
            throw new Error(`Product is not in stock. Status: ${stockStatus}`);
        }
    }
}
