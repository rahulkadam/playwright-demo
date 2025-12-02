# Playwright Demo Project

A simple, production-ready Playwright testing framework for learning test automation.

## What is This?

This is a **Playwright testing project** that tests the [SauceDemo](https://www.saucedemo.com/) website. It's set up with best practices and ready to run on your computer or GitHub.

### Quick Start (3 steps)

```bash
# 1. Install dependencies
npm install

# 2. Run tests
npm run test:chromium

# 3. View report
npm run report
```

That's it! Your tests should run and pass.

## Test Website
We're testing [SauceDemo](https://www.saucedemo.com/) - a demo shopping website made for testing practice.

### Login Credentials (for testing)
- **Username**: `standard_user`
- **Password**: `secret_sauce`

Other test users: `locked_out_user`, `problem_user`, `performance_glitch_user` (same password)

## Folder Structure (Simple Explanation)

```
playwright-demo/
├── src/                        # All test code goes here
│   ├── pages/                  # Page objects (represents web pages)
│   │   ├── BasePage.ts         # Common methods used by all pages
│   │   └── LoginPage.ts        # Login page (buttons, inputs, etc.)
│   ├── tests/                  # Your actual tests
│   │   └── login.spec.ts       # Tests for login functionality
│   ├── config/                 # Test data (usernames, passwords, etc.)
│   │   └── testData.ts
│   ├── fixtures/               # Reusable test setup (empty for now)
│   ├── utils/                  # Helper functions (empty for now)
│   └── types/                  # TypeScript types (empty for now)
│
├── .github/                    # GitHub Actions (auto-runs tests)
│   └── workflows/              # CI/CD workflows
│
├── playwright.config.ts        # Playwright settings
├── package.json                # Project info & scripts
└── README.md                   # This file!
```

**See detailed README in each folder for more info.**

## What Can This Do?

✅ Test on **Chrome, Firefox, Safari** (and mobile browsers)
✅ Run tests in **parallel** (fast!)
✅ **Auto-retry** failed tests (handles flaky tests)
✅ Take **screenshots & videos** when tests fail
✅ Generate beautiful **HTML reports**
✅ Run automatically on **GitHub** (CI/CD)
✅ **TypeScript** for better code quality
✅ **Page Object Model** (organized, reusable code)

## Running Tests (Commands)

### Basic Commands
```bash
npm test                 # Run all tests (all browsers)
npm run test:chromium    # Run tests in Chrome only
npm run test:headed      # See the browser while testing
npm run report           # View test results (HTML report)
```

### Advanced Commands
```bash
npm run test:firefox     # Test in Firefox
npm run test:webkit      # Test in Safari
npm run test:mobile      # Test on mobile browsers
npm run test:debug       # Debug mode (step through tests)
npm run test:ui          # Interactive UI mode
npm run codegen          # Generate test code automatically
```

## Current Tests (10 Login Tests)

✓ Display login page correctly
✓ Login with valid credentials
✓ Show error for locked out user
✓ Show error for invalid credentials
✓ Show error when username is empty
✓ Show error when password is empty
✓ Show error when both fields are empty
✓ Clear username and password fields
✓ Verify login button is enabled

**All 10 tests passing!**

## How to Add More Tests

1. **Add more pages**: Create new files in `src/pages/` (e.g., `InventoryPage.ts`)
2. **Write tests**: Create new test files in `src/tests/` (e.g., `products.spec.ts`)
3. **Add test data**: Update `src/config/testData.ts`

See README files in each folder for detailed instructions.

## GitHub Actions (Auto-Run Tests on GitHub)

This project runs tests automatically on GitHub when you push code!

### What Happens Automatically

✅ **On every push/PR**: Tests run on Chrome, Firefox, and Safari in parallel
✅ **Daily at midnight**: Full test suite runs (all browsers including mobile)
✅ **Test reports saved**: Reports, screenshots, and videos available for 30 days

### How to Set Up on GitHub

**Step 1: Create a repo on GitHub** (via github.com)

**Step 2: Push your code:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

**Step 3: That's it!**
- Go to **Actions** tab on GitHub
- Watch your tests run automatically

### How to View Test Results on GitHub

1. Go to your repo → **Actions** tab
2. Click on any workflow run
3. See test results for each browser
4. Download reports/screenshots at the bottom of the page
5. Open `playwright-report/index.html` to view the full report

### Run Tests Manually on GitHub

1. Go to **Actions** tab
2. Click "Playwright Tests - All Browsers"
3. Click **Run workflow** button
4. Tests will run on demand

**See `.github/README.md` for more details about GitHub Actions setup.**
