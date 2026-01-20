import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.getByRole('link', { name: 'Checkout' });
  }

  async verifyCartPage() {
    await expect(this.page.getByText('Cart', { exact: true })).toBeVisible();
  }


  async verifyCartDetails(productName: string, quantity: string, price: string) {
    // Find the turbo-frame containing the product link
    const productFrame = this.page.locator(`turbo-frame:has(a:has-text("${productName}"))`).first();
    
    // Verify product name is visible
    const productLink = productFrame.getByRole('link', { name: productName }).first();
    await expect(productLink).toBeVisible({ timeout: 10000 });
    
    // Verify price matches the expected price
    const priceElement = productFrame.locator('span.text-danger');
    await expect(priceElement).toBeVisible();
    const cartPrice = await priceElement.textContent() || '';
    expect(cartPrice.trim()).toBe(price.trim());
    
    // Verify quantity field within the same frame
    const quantityInput = productFrame.locator('#line_item_quantity');
    await expect(quantityInput).toBeVisible();
    await expect(quantityInput).toHaveValue(quantity);
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}
