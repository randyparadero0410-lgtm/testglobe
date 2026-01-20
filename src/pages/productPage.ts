import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly sizeSelector: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole('button', { name: 'Add To Cart' });
    this.productTitle = page.locator('h1.text-2xl.uppercase.tracking-tight.font-medium');
    this.productPrice = page.locator('p.inline.text-danger');
    this.sizeSelector = page.locator('button:has-text("Please choose Size"), [data-testid="size-selector"]').first();
  }

  async selectFirstProduct() {
    // Wait for products to load
    await this.page.waitForLoadState('networkidle');
    
    // Find first product link
    const firstProduct = this.page.locator('a[href*="/products/"]').first();
    await firstProduct.click();
    await this.page.waitForLoadState('networkidle');
  }

  async selectSize() {
    await this.page.getByLabel('Please choose Size').click();  
      // Select first available size option
      await this.page.getByRole('menuitem', { name: 'S' }).click();
      
      await this.page.waitForTimeout(500);
    
  }

  async addToCart() {

    // Select size if needed
    await this.selectSize();
    
    // Now click add to bag/cart
    await this.addToCartButton.click();
    
    // Wait for cart update
    await this.page.waitForTimeout(1000);
  }

  async getProductName(): Promise<string> {
    const name = await this.productTitle.textContent() || '';
    return name.trim();
  }

  async getProductPrice(): Promise<string> {
    // Wait for the price element to be visible
    await this.productPrice.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {
      console.log('Price element not found');
    });
    
    const price = await this.productPrice.textContent() || '';
    return price.trim();
  }

  async verifyProductPage() {
    await expect(this.page).toHaveURL(/.*\/products\/.*/);
    // Check if size selector exists
    const hasSizeSelector = await this.sizeSelector.isVisible().catch(() => false);
    
    expect(hasSizeSelector).toBeTruthy();
  }
}
