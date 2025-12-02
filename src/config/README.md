# config/ Folder - Test Data & Configuration

This folder stores **test data** and **configuration** that your tests use.

## Why Separate Test Data?

✅ **Easy to update** - Change data in one place
✅ **No hardcoded values** - Keep tests clean
✅ **Reusable** - Use same data across multiple tests
✅ **Maintainable** - When credentials change, update once

## Current Files

### `testData.ts` - Test Data

Contains all test data used in tests.

**What's inside:**

#### 1. Test Users
```typescript
export const testUsers = {
  standardUser: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedOutUser: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  // ... more users
};
```

**Usage in tests:**
```typescript
import { testUsers } from '../config/testData';

await loginPage.login(
  testUsers.standardUser.username,
  testUsers.standardUser.password
);
```

#### 2. URLs
```typescript
export const urls = {
  baseUrl: 'https://www.saucedemo.com/',
  inventoryUrl: 'https://www.saucedemo.com/inventory.html',
};
```

**Usage in tests:**
```typescript
import { urls } from '../config/testData';

expect(page.url()).toBe(urls.inventoryUrl);
```

#### 3. Error Messages
```typescript
export const errorMessages = {
  lockedOutUser: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentials: 'Epic sadface: Username and password do not match',
  // ... more messages
};
```

**Usage in tests:**
```typescript
import { errorMessages } from '../config/testData';

expect(errorText).toContain(errorMessages.invalidCredentials);
```

## How to Add More Test Data

### Example: Add Product Data

**Step 1: Open** `testData.ts`

**Step 2: Add your data**
```typescript
export const products = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: '$29.99',
    id: 'sauce-labs-backpack',
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    price: '$9.99',
    id: 'sauce-labs-bike-light',
  },
};
```

**Step 3: Use in tests**
```typescript
import { products } from '../config/testData';

const productName = page.locator(`[data-test="item-${products.backpack.id}"]`);
await expect(productName).toHaveText(products.backpack.name);
```

## Organizing Test Data

### Option 1: Keep in `testData.ts` (Current)

Good for small projects. Everything in one file.

```typescript
// testData.ts
export const testUsers = { ... };
export const urls = { ... };
export const errorMessages = { ... };
export const products = { ... };
```

### Option 2: Split into Multiple Files

Better for large projects. Separate concerns.

```
config/
├── users.ts           # User credentials
├── urls.ts            # All URLs
├── messages.ts        # Error/success messages
├── products.ts        # Product data
└── index.ts           # Export everything
```

**Example split structure:**

**`users.ts`**
```typescript
export const testUsers = {
  standardUser: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
};
```

**`urls.ts`**
```typescript
export const urls = {
  baseUrl: 'https://www.saucedemo.com/',
  inventoryUrl: 'https://www.saucedemo.com/inventory.html',
};
```

**`index.ts`** (export everything)
```typescript
export * from './users';
export * from './urls';
export * from './messages';
export * from './products';
```

**Usage:**
```typescript
import { testUsers, urls, errorMessages } from '../config';
```

## Environment-Specific Configuration

For different environments (dev, staging, prod).

### Create `environments.ts`

```typescript
type Environment = {
  baseUrl: string;
  apiUrl: string;
};

const environments: { [key: string]: Environment } = {
  dev: {
    baseUrl: 'https://dev.example.com',
    apiUrl: 'https://api-dev.example.com',
  },
  staging: {
    baseUrl: 'https://staging.example.com',
    apiUrl: 'https://api-staging.example.com',
  },
  prod: {
    baseUrl: 'https://www.example.com',
    apiUrl: 'https://api.example.com',
  },
};

// Get environment from env variable or default to dev
const currentEnv = process.env.TEST_ENV || 'dev';
export const config = environments[currentEnv];
```

### Use in tests:
```typescript
import { config } from '../config/environments';

await page.goto(config.baseUrl);
```

### Run tests with specific environment:
```bash
TEST_ENV=staging npm test
TEST_ENV=prod npm test
```

## Using Environment Variables

For sensitive data (don't commit to git!).

### Create `.env` file (root of project)
```
USERNAME=standard_user
PASSWORD=secret_sauce
BASE_URL=https://www.saucedemo.com
```

### Install dotenv
```bash
npm install -D dotenv
```

### Load in config
```typescript
import * as dotenv from 'dotenv';
dotenv.config();

export const envConfig = {
  username: process.env.USERNAME,
  password: process.env.PASSWORD,
  baseUrl: process.env.BASE_URL,
};
```

### Use in tests
```typescript
import { envConfig } from '../config/envConfig';

await loginPage.login(envConfig.username, envConfig.password);
```

**Important**: Add `.env` to `.gitignore` (already done!)

## Best Practices

### ✅ DO:

**1. Use constants, not magic strings**
```typescript
// Good
expect(errorText).toContain(errorMessages.invalidCredentials);

// Bad
expect(errorText).toContain('Username and password do not match');
```

**2. Group related data**
```typescript
export const checkoutData = {
  validCustomer: {
    firstName: 'John',
    lastName: 'Doe',
    zipCode: '12345',
  },
  invalidCustomer: {
    firstName: '',
    lastName: '',
    zipCode: '',
  },
};
```

**3. Use TypeScript types**
```typescript
type User = {
  username: string;
  password: string;
};

export const testUsers: { [key: string]: User } = {
  standardUser: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
};
```

**4. Document complex data**
```typescript
// User with special permissions for admin tests
export const adminUser = {
  username: 'admin',
  password: 'admin123',
};
```

### ❌ DON'T:

- **Don't hardcode in tests** - Always import from config
- **Don't commit secrets** - Use `.env` for sensitive data
- **Don't duplicate** - Keep data in one place
- **Don't make too complex** - Keep it simple and readable

## Example: Complete Test Data File

```typescript
// testData.ts

// Users
export const testUsers = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
};

// URLs
export const urls = {
  login: 'https://www.saucedemo.com/',
  inventory: 'https://www.saucedemo.com/inventory.html',
  cart: 'https://www.saucedemo.com/cart.html',
};

// Messages
export const messages = {
  errors: {
    invalidLogin: 'Username and password do not match',
    emptyUsername: 'Username is required',
    emptyPassword: 'Password is required',
  },
  success: {
    addedToCart: 'Added to cart',
    orderComplete: 'Thank you for your order',
  },
};

// Products
export const products = {
  backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
};

// Checkout data
export const checkoutInfo = {
  valid: { firstName: 'John', lastName: 'Doe', zip: '12345' },
  invalid: { firstName: '', lastName: '', zip: '' },
};
```

## Questions?

- Check `testData.ts` for current examples
- See `../tests/login.spec.ts` to see how test data is used
- Look at `playwright.config.ts` (root) for Playwright-specific config
