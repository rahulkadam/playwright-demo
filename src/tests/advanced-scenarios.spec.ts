import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testUsers } from '../config/testData';

test.describe('Advanced Test Scenarios', () => {
  test('data-driven testing with multiple users', async ({ page }) => {
    const testData = [
      { user: testUsers.standardUser, shouldPass: true },
      { user: testUsers.lockedOutUser, shouldPass: false },
      { user: testUsers.invalidUser, shouldPass: false },
    ];

    for (const data of testData) {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(data.user.username, data.user.password);

      if (data.shouldPass) {
        await expect(page).toHaveURL(/inventory/);
        await page.goto('https://www.saucedemo.com/');
      } else {
        await expect(loginPage.errorMessage).toBeVisible();
      }
    }
  });

  test('handle dynamic loading and waiting', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testUsers.standardUser.username, testUsers.standardUser.password);

    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/inventory/);
  });

  test('keyboard navigation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.usernameInput.fill(testUsers.standardUser.username);
    await loginPage.usernameInput.press('Tab');

    await loginPage.passwordInput.fill(testUsers.standardUser.password);
    await loginPage.passwordInput.press('Enter');

    await expect(page).toHaveURL(/inventory/);
  });

  test('verify element attributes', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.usernameInput).toHaveAttribute('type', 'text');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.loginButton).toHaveAttribute('type', 'submit');
  });

  test('verify CSS classes', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.loginButton).toHaveClass(/btn_action/);
  });

  test('conditional testing based on element presence', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const errorMessage = loginPage.errorMessage;
    const isVisible = await errorMessage.isVisible().catch(() => false);

    if (!isVisible) {
      await loginPage.login('invalid', 'credentials');
      await expect(errorMessage).toBeVisible();
    }
  });

  test('retry specific test on failure', async ({ page }) => {
    test.setTimeout(30000);

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testUsers.standardUser.username, testUsers.standardUser.password);

    await expect(page).toHaveURL(/inventory/);
  });

  test('verify multiple elements in array', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testUsers.standardUser.username, testUsers.standardUser.password);

    const productNames = await page.locator('.inventory_item_name').allTextContents();
    expect(productNames.length).toBe(6);
    expect(productNames).toContain('Sauce Labs Backpack');
  });

  test('chain multiple actions', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.usernameInput
      .fill(testUsers.standardUser.username);

    await loginPage.passwordInput
      .fill(testUsers.standardUser.password);

    await loginPage.loginButton.click();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
  });

  test('screenshot on specific step', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await page.screenshot({ path: 'test-results/login-page.png' });

    await loginPage.login(testUsers.standardUser.username, testUsers.standardUser.password);

    await page.screenshot({ path: 'test-results/inventory-page.png' });
  });
});

test.describe('Parallel Execution Examples', () => {
  test.describe.configure({ mode: 'parallel' });

  test('parallel test 1', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('parallel test 2', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(loginPage.usernameInput).toBeVisible();
  });

  test('parallel test 3', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(loginPage.passwordInput).toBeVisible();
  });
});
