import { Page, Locator, expect } from '@playwright/test';

export class OrderConfirmationPage {
  readonly page: Page;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.successMessage = page.getByRole('heading', { name: 'Your order is confirmed!' });
  }

  async verifyOrderConfirmation() {
    // Verify we're on the complete checkout page
    await expect(this.page).toHaveURL(/.*\/complete/);
    
    // Verify success message
    await expect(this.successMessage).toBeVisible({ timeout: 15000 });
  }

 
}
