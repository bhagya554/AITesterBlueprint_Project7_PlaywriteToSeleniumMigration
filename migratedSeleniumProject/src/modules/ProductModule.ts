import { WebDriver } from 'selenium-webdriver';
import { ProductPage } from '../pages/ProductPage';
import { HomePage } from '../pages/HomePage';
import { Logger } from '../utils/Logger';

export interface ProductDetails {
    title: string;
    price: string;
    description: string;
    rating: string;
    stockStatus: string;
}

export interface AddToCartOptions {
    quantity?: number;
    size?: string;
    color?: string;
}

export class ProductModule {
    private driver: WebDriver;
    private productPage: ProductPage;
    private homePage: HomePage;
    private logger: Logger;

    constructor(driver: WebDriver) {
        this.driver = driver;
        this.productPage = new ProductPage(driver);
        this.homePage = new HomePage(driver);
        this.logger = Logger.create('ProductModule');
    }

    /**
     * Navigate to a product and get its details
     */
    async getProductDetails(productId: string): Promise<ProductDetails> {
        this.logger.section('GET PRODUCT DETAILS');

        this.logger.step(1, `Navigate to product: ${productId}`);
        await this.productPage.navigate(productId);

        this.logger.step(2, 'Extract product details');
        const details: ProductDetails = {
            title: await this.productPage.getProductTitle(),
            price: await this.productPage.getProductPrice(),
            description: await this.productPage.getProductDescription(),
            rating: await this.productPage.getRating(),
            stockStatus: await this.productPage.getStockStatus(),
        };

        this.logger.info(`✓ Retrieved details for product: ${details.title}`);
        this.logger.endSection();
        return details;
    }

    /**
     * Add a product to cart with optional configuration
     */
    async addProductToCart(productId: string, options?: AddToCartOptions): Promise<void> {
        this.logger.section('ADD PRODUCT TO CART');

        this.logger.step(1, `Navigate to product: ${productId}`);
        await this.productPage.navigate(productId);

        if (options?.size) {
            this.logger.step(2, `Select size: ${options.size}`);
            await this.productPage.selectSize(options.size);
        }

        if (options?.color) {
            this.logger.step(3, `Select color: ${options.color}`);
            await this.productPage.selectColor(options.color);
        }

        if (options?.quantity && options.quantity > 1) {
            this.logger.step(4, `Set quantity: ${options.quantity}`);
            await this.productPage.setQuantity(options.quantity);
        }

        this.logger.step(5, 'Click add to cart');
        await this.productPage.clickAddToCart();

        this.logger.info('✓ Product added to cart successfully');
        this.logger.endSection();
    }

    /**
     * Buy a product immediately with optional configuration
     */
    async buyProductNow(productId: string, options?: AddToCartOptions): Promise<void> {
        this.logger.section('BUY PRODUCT NOW');

        this.logger.step(1, `Navigate to product: ${productId}`);
        await this.productPage.navigate(productId);

        if (options?.size) {
            this.logger.step(2, `Select size: ${options.size}`);
            await this.productPage.selectSize(options.size);
        }

        if (options?.color) {
            this.logger.step(3, `Select color: ${options.color}`);
            await this.productPage.selectColor(options.color);
        }

        if (options?.quantity && options.quantity > 1) {
            this.logger.step(4, `Set quantity: ${options.quantity}`);
            await this.productPage.setQuantity(options.quantity);
        }

        this.logger.step(5, 'Click buy now');
        await this.productPage.clickBuyNow();

        this.logger.step(6, 'Wait for checkout page');
        // Wait for checkout page to load
        await this.productPage.waitForUrl('/checkout');

        this.logger.info('✓ Redirected to checkout page');
        this.logger.endSection();
    }

    /**
     * Add a product to wishlist
     */
    async addProductToWishlist(productId: string): Promise<void> {
        this.logger.section('ADD PRODUCT TO WISHLIST');

        this.logger.step(1, `Navigate to product: ${productId}`);
        await this.productPage.navigate(productId);

        this.logger.step(2, 'Click add to wishlist');
        await this.productPage.clickAddToWishlist();

        this.logger.info('✓ Product added to wishlist');
        this.logger.endSection();
    }

    /**
     * Search for products from home page
     */
    async searchProducts(searchTerm: string): Promise<void> {
        this.logger.section('SEARCH PRODUCTS');

        this.logger.step(1, 'Navigate to home page');
        await this.homePage.navigate();

        this.logger.step(2, `Enter search term: ${searchTerm}`);
        await this.homePage.enterSearchText(searchTerm);

        this.logger.step(3, 'Click search button');
        await this.homePage.clickSearch();

        this.logger.info(`✓ Searched for: ${searchTerm}`);
        this.logger.endSection();
    }

    /**
     * Verify product is in stock
     */
    async verifyProductInStock(productId: string): Promise<boolean> {
        this.logger.step(1, `Navigate to product: ${productId}`);
        await this.productPage.navigate(productId);

        const stockStatus = await this.productPage.getStockStatus();
        const inStock = stockStatus.toLowerCase().includes('in stock');

        if (inStock) {
            this.logger.info(`✓ Product is in stock: ${stockStatus}`);
        } else {
            this.logger.warn(`✗ Product is not in stock: ${stockStatus}`);
        }

        return inStock;
    }

    /**
     * Verify product is out of stock
     */
    async verifyProductOutOfStock(productId: string): Promise<boolean> {
        const inStock = await this.verifyProductInStock(productId);
        return !inStock;
    }

    /**
     * Get current product price
     */
    async getProductPrice(productId: string): Promise<string> {
        this.logger.step(1, `Navigate to product: ${productId}`);
        await this.productPage.navigate(productId);

        const price = await this.productPage.getProductPrice();
        this.logger.info(`Product price: ${price}`);

        return price;
    }
}
