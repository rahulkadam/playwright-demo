# src/ Folder

This is where **all your test code** lives.

## What's Inside

```
src/
├── pages/          # Page Objects (represents web pages)
├── tests/          # Your test files (.spec.ts files)
├── config/         # Test data (usernames, URLs, error messages)
├── fixtures/       # Reusable test setup (empty for now)
├── utils/          # Helper functions (empty for now)
└── types/          # TypeScript type definitions (empty for now)
```

## Folder Purposes

### 📄 `pages/` - Page Objects
- Contains classes that represent web pages
- Each page has its elements (buttons, inputs, etc.)
- Makes tests easier to maintain

**Example**: `LoginPage.ts` represents the login page

### 🧪 `tests/` - Test Files
- Your actual test cases go here
- Files end with `.spec.ts`
- Use page objects to write tests

**Example**: `login.spec.ts` contains 10 login tests

### ⚙️ `config/` - Test Data
- Store test data here (usernames, passwords, URLs)
- Keep data separate from test logic
- Easy to update in one place

**Example**: `testData.ts` has all login credentials

### 🔧 `fixtures/` - Custom Setup (Empty)
- Reusable test setup/teardown
- Create custom fixtures here
- Not used yet, but ready for you!

### 🛠️ `utils/` - Helpers (Empty)
- Helper/utility functions
- Common operations used across tests
- Not used yet, but ready for you!

### 📝 `types/` - TypeScript Types (Empty)
- Custom TypeScript type definitions
- Interface definitions
- Not used yet, but ready for you!

## How to Add New Tests

1. **Want to test a new page?**
   - Create a new page object in `pages/`
   - Example: `InventoryPage.ts` for the products page

2. **Want to write new tests?**
   - Create a new test file in `tests/`
   - Example: `products.spec.ts` for product tests

3. **Need test data?**
   - Add data to `config/testData.ts`
   - Keep all data in one place

## File Naming Convention

- **Page Objects**: `PageName.ts` (e.g., `LoginPage.ts`, `CartPage.ts`)
- **Tests**: `feature.spec.ts` (e.g., `login.spec.ts`, `checkout.spec.ts`)
- **Config**: `descriptiveName.ts` (e.g., `testData.ts`, `urls.ts`)

## Next Steps

Check out the README files in each subfolder for more details:
- `pages/README.md` - Learn about Page Object Model
- `tests/README.md` - Learn how to write tests
- `config/README.md` - Learn about test data management
