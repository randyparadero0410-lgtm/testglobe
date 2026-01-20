import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly accountButton: Locator;
  readonly cartButton: Locator;
  readonly shopAllLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.accountButton = page.getByRole('button', { name: 'Open account panel' });
    this.cartButton = page.getByRole('link', { name: 'Items in cart, View bag' });
    this.shopAllLink = page.getByRole('link', { name: 'Shop All' }).first();
  }

  async navigate() {
    try {
      await this.page.goto('https://demo.spreecommerce.org/');
      
    } catch (error) {
      console.log('Navigation error (will continue):', error);
    }
  }

  async openAccountPanel() {
  
      await this.accountButton.click();
      await this.page.waitForTimeout(1000);
     
  }

  async goToCart() {
    await this.cartButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async browseProducts() {
    await this.shopAllLink.click();
  }
}
