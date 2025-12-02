# tests/ Folder - Your Test Cases

This folder contains your **actual test cases** - the tests that run and verify your application works correctly.

## Current Tests

### `login.spec.ts` - Login Tests (10 tests)

This file tests the login functionality of SauceDemo.

**Tests included:**
1. ✓ Display login page correctly
2. ✓ Login with valid credentials
3. ✓ Show error for locked out user
4. ✓ Show error for invalid credentials
5. ✓ Show error when username is empty
6. ✓ Show error when password is empty
7. ✓ Show error when both fields are empty
8. ✓ Clear username field
9. ✓ Clear password field
10. ✓ Verify login button is enabled

**All tests are passing!** ✅

## Anatomy of a Test File

### Basic Structure

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Functionality', () => {
  let loginPage: LoginPage;

  // Runs BEFORE each test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // Your test cases
  test('should login successfully', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    expect(page.url()).toBe('https://www.saucedemo.com/inventory.html');
  });
});
```

### Key Parts Explained

**1. Imports**
```typescript
import { test, expect } from '@playwright/test';  // Playwright test tools
import { LoginPage } from '../pages/LoginPage';    // Your page object
```

**2. Test Group** (`test.describe`)
```typescript
test.describe('Login Functionality', () => {
  // All login tests go here
});
```
Groups related tests together. Shows in reports as "Login Functionality".

**3. Setup** (`test.beforeEach`)
```typescript
test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.goto();
});
```
Runs before every test. Sets up the page object and navigates to the page.

**4. Test Case** (`test`)
```typescript
test('should login successfully', async ({ page }) => {
  // Your test steps
  await loginPage.login('user', 'pass');

  // Your assertions
  expect(page.url()).toBe('expected-url');
});
```

## How to Write a Good Test

### 3 Parts of Every Test (AAA Pattern)

**1. Arrange** - Set up test data
```typescript
const username = 'standard_user';
const password = 'secret_sauce';
```

**2. Act** - Perform actions
```typescript
await loginPage.login(username, password);
```

**3. Assert** - Check results
```typescript
expect(page.url()).toBe('https://www.saucedemo.com/inventory.html');
```

### Example: Complete Test

```typescript
test('should show error for invalid login', async () => {
  // Arrange
  const invalidUser = 'wrong_user';
  const invalidPass = 'wrong_pass';

  // Act
  await loginPage.login(invalidUser, invalidPass);

  // Assert
  const errorText = await loginPage.getErrorMessage();
  expect(errorText).toContain('Username and password do not match');
});
```

## Common Assertions

```typescript
// Check page URL
expect(page.url()).toBe('https://example.com');
expect(page.url()).toContain('inventory');

// Check element visibility
await expect(element).toBeVisible();
await expect(element).toBeHidden();

// Check element state
await expect(button).toBeEnabled();
await expect(button).toBeDisabled();
await expect(checkbox).toBeChecked();

// Check text content
expect(text).toBe('exact text');
expect(text).toContain('partial text');
await expect(element).toHaveText('expected text');

// Check input values
const value = await input.inputValue();
expect(value).toBe('expected value');

// Check counts
await expect(page.locator('.item')).toHaveCount(5);
```

## Creating a New Test File

Let's create tests for the Products/Inventory page.

**Step 1: Create** `inventory.spec.ts`

**Step 2: Write the test structure**
```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { testUsers } from '../config/testData';

test.describe('Inventory/Products Page', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    // Login first
    loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testUsers.standardUser.username, testUsers.standardUser.password);

    // Now on inventory page
    inventoryPage = new InventoryPage(page);
  });

  test('should display all products', async ({ page }) => {
    const products = page.locator('.inventory_item');
    await expect(products).toHaveCount(6);  // SauceDemo has 6 products
  });

  test('should add product to cart', async () => {
    await inventoryPage.addProductToCart();
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
  });
});
```

**Step 3: Run your new tests**
```bash
npm run test:chromium
```

## Test Organization Tips

### ✅ DO:

**1. Group related tests**
```typescript
test.describe('Login Functionality', () => {
  test.describe('Valid Login', () => {
    // All valid login tests
  });

  test.describe('Invalid Login', () => {
    // All invalid login tests
  });
});
```

**2. Use descriptive test names**
```typescript
// Good
test('should display error when username is empty', async () => { ... });

// Bad
test('test1', async () => { ... });
```

**3. Use test data from config**
```typescript
import { testUsers } from '../config/testData';
await loginPage.login(testUsers.standardUser.username, testUsers.standardUser.password);
```

**4. Clean up with afterEach (if needed)**
```typescript
test.afterEach(async ({ page }) => {
  // Clear cookies, localStorage, etc.
  await page.context().clearCookies();
});
```

### ❌ DON'T:

- **Don't make tests depend on each other** - Each test should run independently
- **Don't use hardcoded waits** - Use `waitFor` methods instead of `setTimeout`
- **Don't repeat page navigation** - Use `beforeEach` for common setup
- **Don't put too much in one test** - One test = one thing

## Test Hooks (Setup/Teardown)

```typescript
test.describe('My Tests', () => {
  test.beforeAll(async () => {
    // Runs ONCE before all tests in this group
  });

  test.beforeEach(async ({ page }) => {
    // Runs BEFORE each test
  });

  test.afterEach(async ({ page }) => {
    // Runs AFTER each test
  });

  test.afterAll(async () => {
    // Runs ONCE after all tests in this group
  });
});
```

## Running Tests

```bash
# Run all tests
npm test

# Run specific file
npx playwright test login.spec.ts

# Run specific test by name
npx playwright test -g "should login successfully"

# Run in headed mode (see browser)
npm run test:headed

# Debug mode
npm run test:debug

# UI mode (interactive)
npm run test:ui
```

## Debugging Tests

### 1. Use `page.pause()`
```typescript
test('my test', async ({ page }) => {
  await loginPage.goto();
  await page.pause();  // Stops here, opens inspector
  await loginPage.login('user', 'pass');
});
```

### 2. Use `test.only()` to run one test
```typescript
test.only('should test this one', async ({ page }) => {
  // Only this test will run
});
```

### 3. Use `test.skip()` to skip a test
```typescript
test.skip('skip this test', async ({ page }) => {
  // This test won't run
});
```

### 4. Use screenshots
```typescript
await page.screenshot({ path: 'debug.png' });
```

## Test File Naming

- **Feature-based**: `login.spec.ts`, `checkout.spec.ts`
- **Page-based**: `inventory.spec.ts`, `cart.spec.ts`
- **Always end with**: `.spec.ts`

## Next Test Files to Create

- `inventory.spec.ts` - Test product listing and filtering
- `cart.spec.ts` - Test adding/removing items from cart
- `checkout.spec.ts` - Test checkout process
- `navigation.spec.ts` - Test menu and navigation

## Questions?

- Look at `login.spec.ts` for examples
- Check `../pages/README.md` to understand page objects
- Run `npm run test:ui` to explore tests interactively
