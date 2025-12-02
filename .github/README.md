# .github/ Folder - GitHub Actions (CI/CD)

This folder contains **GitHub Actions workflows** that automatically run your tests on GitHub.

## What is GitHub Actions?

GitHub Actions is a **CI/CD tool** that:
- Runs your tests automatically when you push code
- Tests on multiple browsers in parallel
- Saves test reports and screenshots
- Runs on GitHub's servers (not your computer)

**Think of it as**: Your personal robot that tests your code every time you push to GitHub!

## Folder Structure

```
.github/
├── workflows/
│   ├── playwright.yml                    # Main workflow (runs on push/PR)
│   └── playwright-all-browsers.yml       # Full suite (daily + manual)
└── dependabot.yml                        # Auto-updates dependencies
```

## Workflow Files Explained

### 1. `playwright.yml` - Main CI Workflow

**When it runs:**
- ✅ When you push code to `main`, `master`, or `develop` branches
- ✅ When you create a pull request
- ✅ Can be triggered manually from GitHub UI

**What it does:**
1. Checks out your code
2. Installs Node.js 18
3. Installs npm dependencies
4. Installs Playwright browsers
5. Runs tests on Chrome, Firefox, and Safari **in parallel**
6. Saves test reports as artifacts (kept for 30 days)

**Key Features:**
```yaml
strategy:
  matrix:
    browser: [chromium, firefox, webkit]
```
This runs tests on 3 browsers at the same time (parallel execution = faster!).

**Retries:**
- Automatically retries failed tests 2 times
- Helps handle flaky tests

### 2. `playwright-all-browsers.yml` - Full Test Suite

**When it runs:**
- ✅ Every day at midnight (scheduled)
- ✅ Can be triggered manually from GitHub UI

**What it does:**
- Runs ALL tests on ALL browsers (including mobile)
- More comprehensive than the main workflow
- Good for nightly regression testing

**Why daily?**
- Catch issues that might not appear on every commit
- Test with latest browser versions
- Full regression testing

### 3. `dependabot.yml` - Dependency Updates

**What it does:**
- Automatically checks for npm package updates weekly
- Checks for GitHub Actions updates weekly
- Creates pull requests with updates

**Benefits:**
- Keeps your dependencies up to date
- Improves security (updates fix vulnerabilities)
- Reduces manual work

## How to View Test Results on GitHub

### Step-by-Step:

**1. Go to your GitHub repository**

**2. Click on "Actions" tab at the top**

**3. You'll see:**
- List of workflow runs
- Status: ✅ Success, ❌ Failure, 🟡 Running

**4. Click on a workflow run to see:**
- Summary of test results
- Logs for each browser
- Test artifacts (reports, screenshots, videos)

**5. Download artifacts:**
- Scroll to bottom of workflow run page
- Click on artifact (e.g., "playwright-report-chromium")
- Download and extract
- Open `index.html` in browser

## How to Trigger Tests Manually

**1. Go to "Actions" tab**

**2. Select workflow** (e.g., "Playwright Tests - All Browsers")

**3. Click "Run workflow" button** (top right)

**4. Select branch** (usually `main`)

**5. Click green "Run workflow" button**

**6. Watch it run!** Tests start within seconds

## Understanding the Workflow File

Let's break down `playwright.yml`:

### 1. Workflow Name
```yaml
name: Playwright Tests
```
The name shown in GitHub Actions tab.

### 2. When to Run (Triggers)
```yaml
on:
  push:
    branches: [ main, master, develop ]
  pull_request:
    branches: [ main, master, develop ]
  workflow_dispatch:
```
- `push`: Runs when you push to these branches
- `pull_request`: Runs on PRs to these branches
- `workflow_dispatch`: Allows manual triggering

### 3. Jobs
```yaml
jobs:
  test:
    runs-on: ubuntu-latest
```
Runs on Ubuntu Linux (GitHub's free runner).

### 4. Strategy (Parallel Testing)
```yaml
strategy:
  fail-fast: false
  matrix:
    browser: [chromium, firefox, webkit]
```
- Creates 3 parallel jobs (one per browser)
- `fail-fast: false`: Don't stop other browsers if one fails

### 5. Steps

**a. Checkout Code**
```yaml
- uses: actions/checkout@v4
```
Downloads your code to the runner.

**b. Setup Node.js**
```yaml
- uses: actions/setup-node@v4
  with:
    node-version: '18'
    cache: 'npm'
```
Installs Node.js 18 and caches npm for speed.

**c. Install Dependencies**
```yaml
- run: npm ci
```
Installs your npm packages (faster than `npm install`).

**d. Install Browsers**
```yaml
- run: npx playwright install --with-deps ${{ matrix.browser }}
```
Installs the specific browser for this job.

**e. Run Tests**
```yaml
- run: npx playwright test --project=${{ matrix.browser }}
  env:
    CI: true
```
Runs tests for this browser. `CI: true` enables CI mode (retries, etc.).

**f. Upload Artifacts**
```yaml
- uses: actions/upload-artifact@v4
  if: always()
  with:
    name: playwright-report-${{ matrix.browser }}
    path: playwright-report/
```
Saves test reports even if tests fail (`if: always()`).

## Customizing Workflows

### Run on Different Branches

Change the branches:
```yaml
on:
  push:
    branches: [ main, develop, feature/* ]
```

### Change Schedule

Run twice daily:
```yaml
on:
  schedule:
    - cron: '0 0,12 * * *'  # Midnight and noon UTC
```

### Add More Browsers

```yaml
matrix:
  browser: [chromium, firefox, webkit, mobile-chrome, mobile-safari]
```

### Add Notifications

Add Slack/email notifications on failure:
```yaml
- name: Notify on failure
  if: failure()
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

## Secrets and Environment Variables

### Add Secrets to GitHub

**1. Go to repo Settings**

**2. Click "Secrets and variables" → "Actions"**

**3. Click "New repository secret"**

**4. Add secret** (e.g., `API_KEY`, `PASSWORD`)

**5. Use in workflow:**
```yaml
- run: npm test
  env:
    API_KEY: ${{ secrets.API_KEY }}
```

## Status Badges

Add a badge to your README to show test status!

### Add to main README.md:
```markdown
![Playwright Tests](https://github.com/YOUR_USERNAME/YOUR_REPO/actions/workflows/playwright.yml/badge.svg)
```

Replace `YOUR_USERNAME` and `YOUR_REPO` with yours.

Result: ![Passing](https://img.shields.io/badge/tests-passing-brightgreen) or ![Failing](https://img.shields.io/badge/tests-failing-red)

## Cost

**GitHub Actions is FREE for public repositories!**

For private repos:
- 2,000 minutes/month free
- This project uses ~5 minutes per run
- = ~400 runs per month for free

## Troubleshooting

### Tests Pass Locally But Fail on GitHub

**Possible causes:**
1. **Different browser versions** - Update browsers locally
2. **Timing issues** - Add proper waits
3. **Screen resolution** - CI uses 1280x720 by default
4. **Missing dependencies** - Check `npm ci` output

**Fix:**
```yaml
- run: npx playwright install --with-deps  # Includes system dependencies
```

### Workflow Not Triggering

**Check:**
1. Workflow file is in `.github/workflows/`
2. File has `.yml` or `.yaml` extension
3. YAML syntax is correct (use YAML validator)
4. Branch name matches trigger config

### Artifacts Not Saving

**Make sure:**
```yaml
- uses: actions/upload-artifact@v4
  if: always()  # Important! Saves even on failure
```

## Best Practices

### ✅ DO:

1. **Use caching** - Speeds up runs
```yaml
- uses: actions/cache@v3
  with:
    path: ~/.cache
    key: ${{ runner.os }}-cache
```

2. **Set timeouts** - Prevent hanging jobs
```yaml
jobs:
  test:
    timeout-minutes: 60
```

3. **Use matrix for parallel tests** - Faster feedback

4. **Upload artifacts with `if: always()`** - Get reports even on failure

5. **Use secrets for sensitive data** - Never hardcode credentials

### ❌ DON'T:

- Don't run on every commit to every branch (costs minutes)
- Don't install all browsers if testing one
- Don't forget to cache dependencies
- Don't commit secrets to workflow files

## Learning More

**GitHub Actions Docs:**
- https://docs.github.com/en/actions

**Playwright CI Docs:**
- https://playwright.dev/docs/ci

**Workflow Syntax:**
- https://docs.github.com/en/actions/reference/workflow-syntax-for-github-actions

## Questions?

- Check the Actions tab on GitHub for logs
- Look at `playwright.yml` and `playwright-all-browsers.yml` for examples
- See main `README.md` for how to push to GitHub
