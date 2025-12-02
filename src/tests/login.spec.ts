import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testUsers, urls, errorMessages } from '../config/testData';

test.describe('Login Functionality', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should display login page correctly', async () => {
    await expect(loginPage.loginLogo).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await loginPage.login(testUsers.standardUser.username, testUsers.standardUser.password);

    await page.waitForURL(urls.inventoryUrl);
    expect(page.url()).toBe(urls.inventoryUrl);

    const inventoryContainer = page.locator('[data-test="inventory-container"]');
    await expect(inventoryContainer).toBeVisible();
  });

  test('should show error for locked out user', async () => {
    await loginPage.login(testUsers.lockedOutUser.username, testUsers.lockedOutUser.password);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(errorMessages.lockedOutUser);
  });

  test('should show error for invalid credentials', async () => {
    await loginPage.login(testUsers.invalidUser.username, testUsers.invalidUser.password);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(errorMessages.invalidCredentials);
  });

  test('should show error when username is empty', async () => {
    await loginPage.login('', testUsers.standardUser.password);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(errorMessages.usernameRequired);
  });

  test('should show error when password is empty', async () => {
    await loginPage.login(testUsers.standardUser.username, '');

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(errorMessages.passwordRequired);
  });

  test('should show error when both fields are empty', async () => {
    await loginPage.login('', '');

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(errorMessages.usernameRequired);
  });

  test('should clear username field', async () => {
    await loginPage.fillInput(loginPage.usernameInput, 'test_user');
    await loginPage.clearUsername();

    const usernameValue = await loginPage.usernameInput.inputValue();
    expect(usernameValue).toBe('');
  });

  test('should clear password field', async () => {
    await loginPage.fillInput(loginPage.passwordInput, 'test_password');
    await loginPage.clearPassword();

    const passwordValue = await loginPage.passwordInput.inputValue();
    expect(passwordValue).toBe('');
  });

  test('should verify login button is enabled', async () => {
    const isEnabled = await loginPage.isLoginButtonEnabled();
    expect(isEnabled).toBe(true);
  });
});
