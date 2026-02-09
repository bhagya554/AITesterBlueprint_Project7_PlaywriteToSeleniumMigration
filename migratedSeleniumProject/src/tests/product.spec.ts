import { expect } from 'chai';
import { createTestFixture } from '../fixtures/TestBase';
import { ProductModule } from '../modules/ProductModule';
import productsData from '../testdata/products.json';

/**
 * Product Tests Suite
 * Tests the product functionality of the application
 */
describe('@Smoke @Product Product Tests', () => {
    let fixture: any;
    let productModule: ProductModule;

    beforeEach(async () => {
        fixture = await createTestFixture('ProductTests');
        productModule = fixture.productModule;
    });

    afterEach(async () => {
        if (fixture) {
            await fixture.cleanup();
        }
    });

    /**
     * Test: Display product details correctly @P0
     */
    test('@P0 testDisplayProductDetailsCorrectly - should display product details correctly', async () => {
        const testProduct = productsData.products[0];
        const details = await productModule.getProductDetails(testProduct.id);

        expect(details.title).to.equal(testProduct.name);
        expect(details.price).to.include(testProduct.price.toString());
    });

    /**
     * Test: Show in-stock status for available products @P0
     */
    test('@P0 testShowInStockStatusForAvailableProducts - should show in-stock status', async () => {
        const testProduct = productsData.products[0];
        const inStock = await productModule.verifyProductInStock(testProduct.id);

        expect(inStock).to.equal(true);
    });

    /**
     * Test: Show out-of-stock status for unavailable products @P1
     */
    test('@P1 @Regression testShowOutOfStockStatusForUnavailableProducts - should show out-of-stock', async () => {
        const outOfStockProduct = productsData.outOfStockProduct;
        const inStock = await productModule.verifyProductInStock(outOfStockProduct.id);

        expect(inStock).to.equal(false);
    });

    /**
     * Test: Add product to cart with default quantity @P1
     */
    test('@P1 @Regression testAddProductToCartWithDefaultQuantity - should add with default qty', async () => {
        const testProduct = productsData.products[0];
        await productModule.addProductToCart(testProduct.id);
    });

    /**
     * Test: Add product to cart with custom quantity @P1
     */
    test('@P1 @Regression testAddProductToCartWithCustomQuantity - should add with custom qty', async () => {
        const testProduct = productsData.products[0];
        await productModule.addProductToCart(testProduct.id, { quantity: 3 });
    });

    /**
     * Test: Add product to cart with size selection @P2
     */
    test('@P2 @Regression testAddProductToCartWithSizeSelection - should add with size', async () => {
        const clothingProduct = productsData.products.find(
            (p: any) => p.sizes && p.sizes.length > 0
        );

        if (clothingProduct && clothingProduct.sizes) {
            await productModule.addProductToCart(clothingProduct.id, {
                size: clothingProduct.sizes[0],
                quantity: 1,
            });
        }
    });

    /**
     * Test: Add product to cart with color selection @P2
     */
    test('@P2 @Regression testAddProductToCartWithColorSelection - should add with color', async () => {
        const colorProduct = productsData.products.find(
            (p: any) => p.colors && p.colors.length > 0
        );

        if (colorProduct && colorProduct.colors) {
            await productModule.addProductToCart(colorProduct.id, {
                color: colorProduct.colors[0],
                quantity: 1,
            });
        }
    });

    /**
     * Test: Redirect to checkout when clicking buy now @P1
     */
    test('@P1 @Regression testRedirectToCheckoutWhenClickingBuyNow - should redirect to checkout', async () => {
        const testProduct = productsData.products[0];
        await productModule.buyProductNow(testProduct.id);

        const currentUrl = await fixture.driver.getCurrentUrl();
        expect(currentUrl).to.include('/checkout');
    });

    /**
     * Test: Redirect to checkout with selected options @P2
     */
    test('@P2 @Regression testRedirectToCheckoutWithSelectedOptions - should redirect with options', async () => {
        const clothingProduct = productsData.products.find(
            (p: any) =>
                p.sizes && p.sizes.length > 0 &&
                p.colors && p.colors.length > 0
        );

        if (clothingProduct && clothingProduct.sizes && clothingProduct.colors) {
            await productModule.buyProductNow(clothingProduct.id, {
                size: clothingProduct.sizes[0],
                color: clothingProduct.colors[0],
                quantity: 2,
            });

            const currentUrl = await fixture.driver.getCurrentUrl();
            expect(currentUrl).to.include('/checkout');
        }
    });

    /**
     * Test: Add product to wishlist @P2
     */
    test('@P2 @Regression testAddProductToWishlist - should add to wishlist', async () => {
        const testProduct = productsData.products[0];
        await productModule.addProductToWishlist(testProduct.id);
    });

    /**
     * Test: Search for products @P1
     */
    test('@P1 @Regression testSearchForProducts - should search for products', async () => {
        const searchTerm = 'laptop';
        await productModule.searchProducts(searchTerm);
    });
});
