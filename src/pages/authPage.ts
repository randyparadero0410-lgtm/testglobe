import { Page, Locator, expect } from '@playwright/test';

export class AuthPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly passwordConfirmationInput: Locator;
  readonly signUpButton: Locator;
  readonly loginButton: Locator;
  readonly signUpLink: Locator;
  readonly loginLink: Locator;
  readonly logoutButton: Locator;
  readonly closeAccountSidebarButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password', exact: true });
    this.passwordConfirmationInput = page.getByRole('textbox', { name: 'Password Confirmation' });
    this.signUpButton = page.getByRole('button', { name: 'Sign Up' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.signUpLink = page.getByRole('link', { name: 'Sign Up' });
    this.loginLink = page.getByRole('link', { name: 'Login' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.closeAccountSidebarButton = page.getByRole('button', { name: 'Close account sidebar' });
  }

  async signUp(email: string, password: string) {
    // Wait for Sign Up link to be visible
    await this.signUpLink.waitFor({ state: 'visible', timeout: 10000 });
    
    // Click on Sign Up link to navigate to signup form
    await this.signUpLink.click();
    await this.page.waitForLoadState('networkidle');
    await expect(this.signUpButton).toBeVisible();
    
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.passwordConfirmationInput.fill(password);
    await this.signUpButton.click();
  }

  async login(email: string, password: string) {
    
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    // Wait for page to load after login submission
    await this.page.waitForLoadState('networkidle').catch(() => {});
  }

  async logout() {
    // Check if logout button is visible
    const isLogoutVisible = await this.logoutButton.isVisible().catch(() => false);
    if (isLogoutVisible) {
      await this.logoutButton.click();
      await this.page.waitForLoadState('networkidle');
      // Close the account sidebar after logout
      await this.closeAccountSidebar();
    }
  }

  async closeAccountSidebar() {
    const isVisible = await this.closeAccountSidebarButton.isVisible().catch(() => false);
    if (isVisible) {
      await this.closeAccountSidebarButton.click();
      await this.page.waitForTimeout(500);
    }
  }

  async verifySuccessfulRegistration() {
    // Verify the success message is displayed
    const successMessage = this.page.getByText('Welcome! You have signed up successfully.');
    await expect(successMessage).toBeVisible({ timeout: 10000 });
    
  }

  async verifySuccessfulLogin() {
    // Verify the success message is displayed
    const successMessage = this.page.getByText('Signed in successfully.');
    await expect(successMessage).toBeVisible({ timeout: 10000 });
    
  }
}
