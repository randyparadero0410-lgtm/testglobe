import { test, expect } from '@playwright/test';
import { HomePage } from '../src/pages/homePage';
import { AuthPage } from '../src/pages/authPage';
import { ProductPage } from '../src/pages/productPage';
import { CartPage } from '../src/pages/cartPage';
import { CheckoutPage } from '../src/pages/checkoutPage';
import { OrderConfirmationPage } from '../src/pages/orderConfirmationPage';
import { TestDataGenerator } from '../src/utils/testDataGenerator';

test.describe('Checkout and Order Tests', () => {
  let homePage: HomePage;
  let authPage: AuthPage;
  let productPage: ProductPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;
  let orderConfirmationPage: OrderConfirmationPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    authPage = new AuthPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    orderConfirmationPage = new OrderConfirmationPage(page);
    
    // Setup: Navigate, register, add product to cart
    await homePage.navigate();
    
    const email = TestDataGenerator.generateEmail();
    const password = TestDataGenerator.generatePassword();
    
    // Register user
    await homePage.openAccountPanel();
    await authPage.signUp(email, password);
    await page.waitForTimeout(2000);
    await authPage.closeAccountSidebar();
    
    // Add product to cart
    await homePage.browseProducts();
    await productPage.selectFirstProduct();
    await productPage.addToCart();
    await page.waitForTimeout(2000);
  });

  test('Complete checkout process and place order', async ({ page }) => {
    // Step 1: Navigate to cart
    await test.step('Verify cart', async () => {
      await cartPage.verifyCartPage();
    }); 

    // Step 2: Proceed to checkout
    await test.step('Proceed to checkout', async () => {
      await cartPage.proceedToCheckout();
      await page.waitForTimeout(2000);
    });

    // Step 3: Fill shipping address
    await test.step('Add shipping address', async () => {
      await checkoutPage.fillShippingAddress();
      
      await checkoutPage.continue();
      await page.waitForTimeout(2000);
    });

    // Step 4: Select shipping method
      
      await checkoutPage.continue();
      await page.waitForTimeout(2000);
    


    // Step 6: Select payment method
    await test.step('Select payment method', async () => {
      await checkoutPage.selectPaymentMethod();
      
      console.log('Payment method selected');
      
      await page.waitForTimeout(1000);
    });

    // Step 7: Fill payment details with test card
    await test.step('Fill payment details', async () => {
      await checkoutPage.fillPaymentDetails();
      await page.waitForTimeout(2000);
    });

    // Step 8: Complete order
    await test.step('Complete and place order', async () => {
      await checkoutPage.completeOrder();
      
      // Wait for order processing
      await page.waitForTimeout(3000);
      

    });

    // Step 9: Verify order confirmation
    await test.step('Verify order confirmation page', async () => {
      await orderConfirmationPage.verifyOrderConfirmation();
      
      // Verify success message
      await expect(orderConfirmationPage.successMessage).toBeVisible();
      
      // Extract and validate order number
      const orderNumber = await page.locator('p:has(strong)').getByRole('strong').textContent();
      expect(orderNumber).toBeTruthy();
      console.log(`Order Number: ${orderNumber}`);
    });


  });

});
