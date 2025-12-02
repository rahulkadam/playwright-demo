# pages/ Folder - Page Object Model

This folder contains **Page Objects** - classes that represent web pages in your application.

## What is a Page Object?

A **Page Object** is a class that:
- Represents a web page (or part of a page)
- Contains elements on that page (buttons, inputs, links)
- Contains methods to interact with those elements
- Makes tests cleaner and easier to maintain

## Current Files

### `BasePage.ts` - The Foundation

This is the **parent class** for all pages. It contains common methods used by every page.

**Common Methods Available:**
```typescript
navigateTo(url)              // Go to a URL
clickElement(locator)        // Click an element
fillInput(locator, text)     // Type into an input
getElementText(locator)      // Get text from element
isElementVisible(locator)    // Check if element is visible
waitForElement(locator)      // Wait for element to appear
getCurrentUrl()              // Get current page URL
getPageTitle()               // Get page title
takeScreenshot(name)         // Take a screenshot
pressKey(key)                // Press a keyboard key
```

**Why BasePage?**
- Avoid repeating code
- All pages inherit these methods
- Easy to add new common methods

### `LoginPage.ts` - Login Page Example

This represents the SauceDemo login page.

**What it contains:**
```typescript
// Elements on the page
usernameInput      // Username field
passwordInput      // Password field
loginButton        // Login button
errorMessage       // Error message display
loginLogo          // Logo

// Methods to interact with the page
goto()                          // Go to login page
login(username, password)       // Fill in and submit login
getErrorMessage()               // Get error text
isLoginPageDisplayed()          // Check if page loaded
clearUsername()                 // Clear username field
clearPassword()                 // Clear password field
```

**Example Usage in Tests:**
```typescript
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('standard_user', 'secret_sauce');
```

## How to Create a New Page Object

Let's say you want to create a page for the Products/Inventory page.

**Step 1: Create the file** `InventoryPage.ts`

**Step 2: Write the class**
```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  // Define elements
  readonly addToCartButton: Locator;
  readonly cartIcon: Locator;
  readonly productTitle: Locator;

  constructor(page: Page) {
    super(page);  // Call BasePage constructor
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.productTitle = page.locator('.inventory_item_name');
  }

  // Define methods
  async goto(): Promise<void> {
    await this.navigateTo('https://www.saucedemo.com/inventory.html');
  }

  async addProductToCart(): Promise<void> {
    await this.clickElement(this.addToCartButton);
  }

  async getProductTitle(): Promise<string> {
    return await this.getElementText(this.productTitle);
  }
}
```

**Step 3: Use it in tests**
```typescript
import { InventoryPage } from '../pages/InventoryPage';

const inventoryPage = new InventoryPage(page);
await inventoryPage.goto();
await inventoryPage.addProductToCart();
```

## Best Practices

### ✅ DO:
- **Extend BasePage**: Always extend your pages from `BasePage`
- **Use data-test attributes**: Prefer `[data-test="..."]` selectors (most stable)
- **One page = one file**: Keep pages separate
- **Descriptive names**: Use clear method names like `clickAddToCartButton()`
- **Return Promises**: Use `async/await` for all actions
- **Type everything**: Use TypeScript types (`: Locator`, `: Promise<void>`)

### ❌ DON'T:
- **No assertions**: Don't put `expect()` in page objects (keep in tests)
- **No test logic**: Page objects just interact with the page
- **Avoid hard waits**: Use `waitForElement()` instead of `waitForTimeout()`
- **Don't repeat code**: If multiple pages need it, add to `BasePage`

## Locator Strategies (Best to Worst)

1. **data-test attributes**: `[data-test="username"]` ⭐ Best
2. **ID**: `#username` ⭐ Good
3. **Name**: `[name="username"]` ⭐ Good
4. **Text**: `text=Login` ⚠️ OK (can break with text changes)
5. **CSS class**: `.login-button` ⚠️ OK (can break with styling changes)
6. **XPath**: `//div[@class="..."]` ❌ Avoid (brittle)

## Page Object Benefits

**Before Page Objects (messy):**
```typescript
// Repeated in every test
await page.locator('[data-test="username"]').fill('standard_user');
await page.locator('[data-test="password"]').fill('secret_sauce');
await page.locator('[data-test="login-button"]').click();
```

**With Page Objects (clean):**
```typescript
// Reusable, maintainable
await loginPage.login('standard_user', 'secret_sauce');
```

**If the page changes, you only update the page object once!**

## Examples of More Page Objects to Create

- `InventoryPage.ts` - Products page
- `CartPage.ts` - Shopping cart
- `CheckoutPage.ts` - Checkout flow
- `ProductDetailPage.ts` - Individual product page

## Questions?

- See `BasePage.ts` for available common methods
- See `LoginPage.ts` for a complete example
- Check `../tests/login.spec.ts` to see how pages are used in tests
