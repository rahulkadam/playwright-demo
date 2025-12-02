# Playwright Interview Preparation Guide

Complete guide to ace your Playwright coding interview and explain your framework.

## 🎯 Interview Format (Based on Your Description)

### Round 1: Coding Interview
- Write Playwright tests live
- Demonstrate problem-solving
- Show best practices

### Round 2: Explaining Your Code
- Explain your framework architecture
- Discuss design decisions
- Answer technical questions

---

## 📝 Round 1: Coding Interview - What to Expect

### Common Coding Tasks

#### 1. Write a Basic Test
**Task**: "Write a test to verify login functionality"

**What they're looking for:**
- Can you structure a test?
- Do you use proper locators?
- Do you add assertions?

**Your Answer** (Show from this project):
```typescript
test('should login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
});
```

#### 2. Create a Page Object
**Task**: "Create a page object for this form"

**Your Answer**:
```typescript
export class ContactPage extends BasePage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.locator('#name');
    this.emailInput = page.locator('#email');
    this.submitButton = page.locator('button[type="submit"]');
  }

  async submitForm(name: string, email: string) {
    await this.fillInput(this.nameInput, name);
    await this.fillInput(this.emailInput, email);
    await this.clickElement(this.submitButton);
  }
}
```

#### 3. Handle Dynamic Elements
**Task**: "Wait for a loading spinner to disappear"

**Your Answer**:
```typescript
await page.waitForSelector('.loading-spinner', { state: 'hidden' });
// or
await expect(page.locator('.loading-spinner')).toBeHidden();
```

#### 4. Test with Multiple Data Sets
**Task**: "Run same test with different inputs"

**Your Answer**:
```typescript
const testData = [
  { username: 'user1', password: 'pass1', expected: 'success' },
  { username: 'user2', password: 'pass2', expected: 'success' },
  { username: 'invalid', password: 'wrong', expected: 'error' },
];

for (const data of testData) {
  test(`login with ${data.username}`, async ({ page }) => {
    await loginPage.login(data.username, data.password);
    if (data.expected === 'success') {
      await expect(page).toHaveURL(/inventory/);
    } else {
      await expect(loginPage.errorMessage).toBeVisible();
    }
  });
}
```

#### 5. Handle API Testing
**Task**: "Verify API response"

**Your Answer**:
```typescript
test('should fetch user data via API', async ({ request }) => {
  const response = await request.get('https://api.example.com/users/1');

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  const data = await response.json();
  expect(data).toHaveProperty('id');
  expect(data).toHaveProperty('name');
});
```

---

## 🗣️ Round 2: Explaining Your Framework

### Questions They'll Ask

#### Q1: "Explain your framework structure"

**Your Answer:**
```
"I've built a Playwright framework using the Page Object Model pattern.

Structure:
- src/pages/ - Page objects representing each page
- src/tests/ - Test specifications
- src/config/ - Test data and configuration
- .github/ - CI/CD with GitHub Actions

Each page object extends a BasePage that contains common methods
like click, fill, wait, etc. This promotes code reuse and makes
tests more maintainable.

Tests are organized by feature (login.spec.ts, inventory.spec.ts)
and use page objects to interact with the application."
```

#### Q2: "Why did you use Page Object Model?"

**Your Answer:**
```
"I used POM for several reasons:

1. Maintainability - If a locator changes, I update it once in
   the page object, not in every test

2. Reusability - Common operations like login can be reused
   across multiple tests

3. Readability - Tests read like plain English:
   loginPage.login(user, pass)
   instead of page.locator(...).fill(...)

4. Separation of Concerns - Test logic is separate from
   page structure

5. Industry Standard - POM is widely adopted and expected
   in professional projects"
```

#### Q3: "How do you handle waits?"

**Your Answer:**
```
"I use Playwright's built-in auto-waiting, which waits for
elements to be actionable before interacting.

For explicit waits, I use:
- waitForSelector() - Wait for element to appear
- waitForLoadState() - Wait for page to load
- waitFor({ state: 'visible' }) - Wait for visibility

I avoid waitForTimeout() (hard waits) because they make tests
slower and less reliable.

Example:
await this.element.waitFor({ state: 'visible', timeout: 5000 });
```

#### Q4: "How do you handle test data?"

**Your Answer:**
```
"Test data is centralized in src/config/testData.ts.

Benefits:
- Single source of truth
- Easy to update
- No hardcoded values in tests
- Can support multiple environments

I organize data by type:
- testUsers - User credentials
- urls - Application URLs
- errorMessages - Expected error messages

For sensitive data, I use environment variables with .env files."
```

#### Q5: "Explain your CI/CD setup"

**Your Answer:**
```
"I use GitHub Actions for CI/CD.

Workflow triggers on:
- Every push to main/develop
- Every pull request
- Daily at midnight (full regression)

Tests run in parallel on 3 browsers (Chrome, Firefox, Safari)
using matrix strategy.

On failure:
- Screenshots captured
- Videos recorded
- Test reports saved as artifacts for 30 days

CI configuration includes:
- 2 automatic retries for flaky tests
- Proper timeouts
- Caching for faster runs
```

#### Q6: "How do you handle flaky tests?"

**Your Answer:**
```
"To handle flaky tests:

1. Use proper waits (auto-waiting, explicit waits)
2. Enable auto-retry in CI (2 retries)
3. Use strict locators (data-test attributes preferred)
4. Set appropriate timeouts
5. Use test.retry() for specific tests
6. Investigate and fix root cause, not just retry

Example:
test.describe.configure({ retries: 2 });

I also review test traces when failures occur to understand
why tests failed."
```

#### Q7: "What locator strategies do you use?"

**Your Answer:**
```
"I prefer locators in this order:

1. data-test attributes (most stable)
   page.locator('[data-test="login-button"]')

2. IDs (if unique and stable)
   page.locator('#submit')

3. Text content (for links/buttons)
   page.getByRole('button', { name: 'Login' })

4. CSS selectors (as last resort)
   page.locator('.login-btn')

I avoid XPath because it's brittle and hard to maintain."
```

#### Q8: "How do you organize tests?"

**Your Answer:**
```
"Tests are organized by feature using test.describe():

test.describe('Login Functionality', () => {
  test.beforeEach() // Setup
  test('valid login') // Test case
  test('invalid login') // Test case
});

I use hooks:
- beforeEach - Run before each test (setup)
- afterEach - Run after each test (cleanup)
- beforeAll - Run once before all tests
- afterAll - Run once after all tests

One test = one thing. Tests are independent and can run
in any order."
```

---

## 💻 Live Coding Tips

### During the Coding Round

**1. Think Out Loud**
```
"First, I'll create a page object for this form...
I'll define locators using data-test attributes...
Now I'll write a method to submit the form..."
```

**2. Ask Clarifying Questions**
```
"Should I use strict locators?"
"Do you want me to add error handling?"
"Should this be a unit test or e2e test?"
```

**3. Start Simple, Then Refactor**
```typescript
// Step 1: Write basic test
test('login', async ({ page }) => {
  await page.goto('...');
  await page.fill('#username', 'user');
  await page.fill('#password', 'pass');
  await page.click('#login');
});

// Step 2: Refactor with page object
test('login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('user', 'pass');
});
```

**4. Explain Trade-offs**
```
"I'm using CSS selector here because the element doesn't
have a data-test attribute. Ideally, I'd work with devs
to add one for stability."
```

**5. Show Best Practices**
- Use TypeScript types
- Add descriptive test names
- Use proper assertions
- Handle async/await correctly
- Add comments for complex logic

---

## 🎓 Key Concepts to Master

### 1. Locators
```typescript
// By role (accessible)
page.getByRole('button', { name: 'Submit' })

// By text
page.getByText('Welcome')

// By test ID
page.getByTestId('login-button')

// CSS selector
page.locator('.class-name')

// XPath (avoid)
page.locator('//div[@class="name"]')
```

### 2. Assertions
```typescript
// Visibility
await expect(element).toBeVisible()
await expect(element).toBeHidden()

// Content
await expect(element).toHaveText('expected')
await expect(element).toContainText('partial')

// State
await expect(element).toBeEnabled()
await expect(element).toBeDisabled()
await expect(element).toBeChecked()

// Count
await expect(page.locator('.item')).toHaveCount(5)

// URL
await expect(page).toHaveURL(/inventory/)

// Value
await expect(input).toHaveValue('expected')
```

### 3. Navigation
```typescript
await page.goto('https://example.com')
await page.goBack()
await page.goForward()
await page.reload()
```

### 4. Interactions
```typescript
await element.click()
await element.dblclick()
await element.fill('text')
await element.clear()
await element.check()
await element.uncheck()
await element.selectOption('value')
await element.hover()
await element.press('Enter')
await element.type('text')
```

### 5. Waiting
```typescript
await page.waitForLoadState('networkidle')
await page.waitForURL(/inventory/)
await element.waitFor({ state: 'visible' })
await page.waitForTimeout(1000) // Avoid!
```

---

## 📚 Common Interview Questions & Answers

### Technical Questions

**Q: Difference between Playwright and Selenium?**
```
Playwright:
✓ Auto-waiting built-in
✓ Better for modern web apps
✓ Native support for multiple contexts
✓ Better debugging tools
✓ Faster execution

Selenium:
✓ More mature
✓ Larger community
✓ More language support
✓ Some companies still use it
```

**Q: What are fixtures in Playwright?**
```
Fixtures are a way to set up test environment and share
objects between tests.

Example:
- Authenticated page fixture
- Database connection fixture
- API client fixture

Fixtures provide isolation and reusability.
```

**Q: How do you debug failing tests?**
```
1. Use --debug flag: npm run test:debug
2. Add page.pause() to stop execution
3. Check screenshots in test results
4. Use trace viewer for step-by-step replay
5. Check console logs
6. Add console.log() for debugging
7. Run in headed mode: --headed
```

**Q: What is test isolation?**
```
Each test should:
- Run independently
- Not depend on other tests
- Clean up after itself
- Have its own browser context

Playwright provides browser context per test for isolation.
```

---

## 🎯 What to Practice Before Interview

### High Priority (Must Practice)

1. **Write a complete page object** (10 min)
   - Define 5+ elements
   - Create 3+ methods
   - Extend BasePage
   - Use TypeScript types

2. **Write 5 different tests** (15 min)
   - Valid input
   - Invalid input
   - Empty fields
   - Edge cases
   - Happy path

3. **Explain this project** (5 min)
   - Structure
   - Why POM?
   - How CI/CD works
   - Design decisions

### Medium Priority (Should Practice)

4. **Write API test** (5 min)
5. **Handle dynamic elements** (5 min)
6. **Create custom fixture** (10 min)
7. **Implement test data** (5 min)

### Low Priority (Nice to Have)

8. **Visual testing** (screenshot comparison)
9. **File upload/download**
10. **Multiple tabs/windows**

---

## 🚀 What to Add to This Project (Optional)

To make your project even more interview-ready:

### 1. Add InventoryPage
```bash
# Create this before interview to show multi-page flows
```

### 2. Add API Tests
```typescript
// Add to src/tests/api.spec.ts
```

### 3. Add Custom Fixture
```typescript
// Add to src/fixtures/authFixture.ts
```

### 4. Add More Complex Scenario
```typescript
// End-to-end: Login → Browse → Add to Cart → Checkout
```

Let me create these additional examples for you!
