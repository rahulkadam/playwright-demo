import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testUsers } from '../config/testData';
import { Page } from '@playwright/test';

type AuthFixtures = {
  authenticatedPage: Page;
  loginAsStandardUser: Page;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      testUsers.standardUser.username,
      testUsers.standardUser.password
    );

    await page.waitForURL(/inventory/);

    await use(page);
  },

  loginAsStandardUser: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      testUsers.standardUser.username,
      testUsers.standardUser.password
    );

    await use(page);
  },
});

export { expect } from '@playwright/test';
