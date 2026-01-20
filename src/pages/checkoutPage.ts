import { Page, Locator, expect } from '@playwright/test';
import { TestDataGenerator } from '../utils/testDataGenerator';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly zipCodeInput: Locator;
  readonly phoneInput: Locator;
  readonly continueButton: Locator;
  readonly completeOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByLabel(/first name|firstname/i);
    this.lastNameInput = page.getByLabel(/last name|lastname/i);
    this.addressInput = page.getByLabel(/address|street/i).first();
    this.cityInput = page.getByLabel(/city/i);
    this.zipCodeInput = page.getByLabel(/zip|postal/i);
    this.phoneInput = page.getByLabel(/phone/i);
    this.continueButton = page.getByRole('button', { name: 'Save and Continue' });
    this.completeOrderButton = page.getByRole('button', { name: 'Pay now' });
  }

  async fillShippingAddress() {
    const address = TestDataGenerator.generateShippingAddress();
    
    await this.firstNameInput.fill(address.firstName);
    await this.lastNameInput.fill(address.lastName);
    await this.addressInput.fill(address.address);
    await this.cityInput.fill(address.city);
    await this.zipCodeInput.fill(address.zipCode);
    await this.phoneInput.fill(address.phone);
  }

  async continue() {
    const isVisible = await this.continueButton.isVisible().catch(() => false);
    if (isVisible) {
      await this.continueButton.click();
      //await this.page.waitForLoadState('networkidle');
    }
  }

  async selectShippingMethod() {
    // Wait for shipping options to load
    await this.page.waitForTimeout(2000);
    
    // Select first available shipping method
    const firstShipping = this.page.locator('[type="radio"][name*="shipping"], [data-testid*="shipping-method"]').first();
    const isVisible = await firstShipping.isVisible().catch(() => false);
    if (isVisible) {
      await firstShipping.click();
    }
  }

  async verifyShippingOptions() {
    // Check if multiple shipping options are available
    const shippingOptions = this.page.locator('[data-testid*="shipping"], .shipping-method, [name*="shipping_method"]');
    const count = await shippingOptions.count();
    expect(count).toBeGreaterThan(0);
  }

  async selectPaymentMethod() {
    // Wait for payment options
    await this.page.waitForTimeout(2000);
  
  }

  async fillPaymentDetails() {
    const cardDetails = TestDataGenerator.getTestCardDetails();
    
    // Wait for the iframe to load
    await this.page.waitForTimeout(2000);
    
    // Get the iframe using locator and contentFrame
    const stripeFrame = this.page.locator('iframe[name^="__privateStripeFrame"]').first().contentFrame();
    
    // Fill card number
    const cardInput = stripeFrame.getByRole('textbox', { name: 'Card number' });
    await cardInput.fill(cardDetails.cardNumber);
    
    // Fill expiry
    const expiryInput = stripeFrame.getByRole('textbox', { name: 'Expiration date MM / YY' });
    await expiryInput.fill(cardDetails.expiry);
    
    // Fill CVC
    const cvcInput = stripeFrame.getByRole('textbox', { name: 'Security code' });
    await cvcInput.fill(cardDetails.cvc);
  }

  async completeOrder() {
    await this.completeOrderButton.click();
    // Wait for the order to be processed and redirect to confirmation page
    await this.page.waitForURL(/.*\/checkout\/[a-zA-Z0-9]+\/complete/, { timeout: 30000 });
  }
}
