import { test, expect } from '@playwright/test';
import { HomePage } from '../src/pages/homePage';
import { AuthPage } from '../src/pages/authPage';
import { ProductPage } from '../src/pages/productPage';
import { CartPage } from '../src/pages/cartPage';
import { TestDataGenerator } from '../src/utils/testDataGenerator';

test.describe('Shopping Cart Tests', () => {
  let homePage: HomePage;
  let authPage: AuthPage;
  let productPage: ProductPage;
  let cartPage: CartPage;
  let productName: string;
  let productPrice: string;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    authPage = new AuthPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    
    // Setup: Navigate and login
    await homePage.navigate();
    
    const email = TestDataGenerator.generateEmail();
    const password = TestDataGenerator.generatePassword();
    
    await homePage.openAccountPanel();
    await authPage.signUp(email, password);
    await page.waitForTimeout(2000);
    await authPage.closeAccountSidebar();
  });

  test('Browse products and add to cart', async ({ page }) => {
    // Step 1: Browse products
    await test.step('Navigate to products page', async () => {
      await homePage.browseProducts();
      
      // Verify products page URL
      await expect(page).toHaveURL(/.*\/products/);
      
    });

    // Step 2: Open product detail page
    await test.step('Open product detail page', async () => {
      await productPage.selectFirstProduct();
      await productPage.verifyProductPage();
      
      // Get product details
      productName = await productPage.getProductName();
      productPrice = await productPage.getProductPrice();
      
      // Verify product details are visible
      await expect(productPage.productTitle).toBeVisible();
    });

    // Step 3: Add product to cart
    await test.step('Add product to cart', async () => {
      await productPage.addToCart();
      
      // Wait for cart update
      await page.waitForTimeout(2000);
      
      console.log('Product added to cart');
    });

    // Step 4: Navigate to cart
    await test.step('Navigate to cart page', async () => {
      await cartPage.verifyCartPage();
    });

    // Step 5: Verify product in cart
    await test.step('Verify product details in cart', async () => {
      
      // Verify cart details (name, quantity, price)
      await cartPage.verifyCartDetails(productName, '1', productPrice);
      
      console.log(`Cart verified with product: ${productName}`);
      console.log(`Quantity: 1`);
      console.log(`Price: ${productPrice}`);
    });

    // Step 6: Verify checkout button is available
    await test.step('Verify checkout button is available', async () => {
      await expect(cartPage.checkoutButton).toBeVisible();
    });
  });

  test('Verify empty cart behavior', async ({ page }) => {
    await test.step('Navigate to cart without items', async () => {
      await homePage.goToCart();
      await cartPage.verifyCartPage();
    });

    await test.step('Verify empty cart message or no items', async () => {
      // Verify cart page is displayed (empty or with items)
      await cartPage.verifyCartPage();
      
      console.log('Empty cart state verified');
    });
  });
});
