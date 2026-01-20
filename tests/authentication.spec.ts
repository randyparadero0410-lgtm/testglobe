import { test, expect } from '@playwright/test';
import { HomePage } from '../src/pages/homePage';
import { AuthPage } from '../src/pages/authPage';
import { TestDataGenerator } from '../src/utils/testDataGenerator';

test.describe('User Authentication Tests', () => {
  let homePage: HomePage;
  let authPage: AuthPage;
  let testEmail: string;
  let testPassword: string;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    authPage = new AuthPage(page);
      await homePage.navigate();
    // }
  });

  test('User Registration - Sign up new user', async ({ page }) => {
    testEmail = TestDataGenerator.generateEmail();
    testPassword = TestDataGenerator.generatePassword();

    // Step 1: Navigate to store
    await test.step('Verify homepage loaded', async () => {
      await expect(page).toHaveTitle('Spree Commerce DEMO');
    });

    // Step 2: Open account panel
    await test.step('Open account panel', async () => {
      await homePage.openAccountPanel();
      
      await expect(authPage.signUpLink).toBeVisible();
    });

    // Step 3: Fill registration form
    await test.step('Fill and submit registration form', async () => {
      await authPage.signUp(testEmail, testPassword);
    });

    // Step 4: Verify successful registration
    await test.step('Verify registration success', async () => {
      await authPage.verifySuccessfulRegistration();
      // Wait for page to settle after success message appears
      await page.waitForTimeout(500);
      console.log(`User registered successfully: ${testEmail}`);
    });
  });

  test('User Login - Login with credentials', async ({ page: newPage }) => {
    // Use a new page instance for this test
    const homePage2 = new HomePage(newPage);
    const authPage2 = new AuthPage(newPage);
    
    // Navigate home to reset state
    await test.step('Navigate to home', async () => {
      await homePage2.navigate();
      await newPage.waitForLoadState('networkidle').catch(() => {});
      await newPage.waitForTimeout(500);
    });

    // Login with the registered user credentials from the registration test
    await test.step('Login with credentials', async () => {
      await homePage2.openAccountPanel();
      await newPage.waitForTimeout(500);
      await authPage2.login(testEmail, testPassword);
      await newPage.waitForLoadState('networkidle').catch(() => {});
      await authPage2.verifySuccessfulLogin();
      
      console.log(`User logged in successfully: ${testEmail}`);
    });

  });
});
