# GitHub Setup Guide - Simple Steps

This guide will help you push your Playwright project to GitHub and get automated testing running.

## Prerequisites

- ✅ Git installed on your computer
- ✅ GitHub account created (free at https://github.com)
- ✅ Tests passing locally (`npm run test:chromium`)

## Step-by-Step Setup

### Step 1: Create GitHub Repository

**Option A: Using GitHub Website (Recommended for beginners)**

1. Go to https://github.com
2. Click the **"+"** icon (top right) → **"New repository"**
3. Fill in:
   - **Repository name**: `playwright-demo` (or your choice)
   - **Description**: "Playwright testing framework"
   - **Public** or **Private** (your choice)
   - **DON'T check** "Initialize with README" (we already have one)
4. Click **"Create repository"**

**Option B: Using GitHub CLI**
```bash
gh repo create playwright-demo --public --source=. --remote=origin --push
```

### Step 2: Initialize Git Locally

Open terminal in your project folder and run:

```bash
# Initialize git (if not already done)
git init

# Add all files to staging
git add .

# Create first commit
git commit -m "Initial commit: Playwright testing framework with GitHub Actions"
```

### Step 3: Connect to GitHub

Copy the commands from your GitHub repo page, OR use these:

```bash
# Add GitHub repo as remote (replace with YOUR username and repo name!)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/johndoe/playwright-demo.git
git branch -M main
git push -u origin main
```

**First time?** GitHub will ask you to authenticate:
- Use GitHub username and **Personal Access Token** (not password)
- Or use GitHub CLI (`gh auth login`)

### Step 4: Verify Upload

1. Refresh your GitHub repository page
2. You should see all your files uploaded
3. Check these are there:
   - ✅ `.github/workflows/` folder
   - ✅ `src/` folder
   - ✅ `README.md`
   - ✅ `package.json`

### Step 5: Watch Tests Run

1. Go to **"Actions"** tab (top of repo)
2. You'll see **"Playwright Tests"** workflow running
3. Click on it to watch progress
4. Wait ~3-5 minutes for completion
5. See results: ✅ All passed! (hopefully)

**That's it!** Your tests now run automatically on every push.

## What Happens Now?

### Automatic Testing

**Every time you:**
- Push code to `main`, `master`, or `develop`
- Create a pull request

**GitHub will:**
- Run all tests on Chrome, Firefox, and Safari
- Run tests in parallel (fast!)
- Save test reports for 30 days
- Show ✅ or ❌ status

### Daily Testing

**Every night at midnight:**
- Full test suite runs (all browsers + mobile)
- Regression testing
- You get notified if anything breaks

## Viewing Test Results

### In GitHub:

1. **Actions tab** → See all test runs
2. **Click a run** → See details
3. **Summary** → Quick overview
4. **Each job** → Logs for that browser
5. **Artifacts** (bottom) → Download reports

### Download Reports:

1. Go to workflow run page
2. Scroll to **"Artifacts"** section (bottom)
3. Click **"playwright-report-chromium"** (or any browser)
4. Download ZIP file
5. Extract ZIP
6. Open `index.html` in your browser
7. Beautiful HTML report with screenshots!

## Making Changes and Pushing

### Regular Workflow:

```bash
# 1. Make changes to your code

# 2. Stage changes
git add .

# 3. Commit with message
git commit -m "Add inventory page tests"

# 4. Push to GitHub
git push

# 5. Tests run automatically on GitHub!
```

### Check Status:

```bash
# View status
git status

# View commit history
git log --oneline

# View remote URL
git remote -v
```

## Creating Pull Requests

### Why PRs?

- Test code before merging to main
- Review code changes
- Keep main branch stable

### How to Create PR:

```bash
# 1. Create a new branch
git checkout -b feature/add-cart-tests

# 2. Make your changes

# 3. Commit changes
git add .
git commit -m "Add shopping cart tests"

# 4. Push branch to GitHub
git push -u origin feature/add-cart-tests

# 5. Go to GitHub → You'll see "Create Pull Request" button
# 6. Click it and fill in details
# 7. Tests run automatically on the PR!
```

## Troubleshooting

### Problem: "Permission denied"

**Solution 1: Use Personal Access Token**
1. Go to GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Select scopes: `repo` (full control)
4. Copy token
5. Use as password when pushing

**Solution 2: Use SSH**
1. Generate SSH key: `ssh-keygen -t ed25519 -C "your@email.com"`
2. Add to GitHub: Settings → SSH keys → New SSH key
3. Use SSH URL: `git remote set-url origin git@github.com:USERNAME/REPO.git`

### Problem: "Repository not found"

**Check:**
- Repository name is correct
- Username is correct
- Repository is public or you're authenticated
- Remote URL: `git remote -v`

**Fix:**
```bash
git remote set-url origin https://github.com/CORRECT_USERNAME/CORRECT_REPO.git
```

### Problem: Tests pass locally but fail on GitHub

**Common causes:**
1. **Timing issues** - Add proper waits in tests
2. **Different screen size** - GitHub uses 1280x720
3. **Missing dependencies** - Check workflow logs

**Debug:**
1. Download test artifacts from GitHub
2. Look at screenshots
3. Check workflow logs for errors

### Problem: Workflow not triggering

**Check:**
1. File is in `.github/workflows/`
2. File ends with `.yml`
3. Branch name matches trigger config
4. YAML syntax is correct (use validator)

## Branch Protection (Optional)

Prevent direct pushes to main, require tests to pass.

### Setup:

1. Go to repo → **Settings** → **Branches**
2. Click **"Add rule"**
3. Branch pattern: `main`
4. Enable:
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date before merging
   - ✅ Playwright Tests (select the workflow)
5. Save

Now: Can't merge if tests fail!

## Adding Collaborators

### Share your project:

1. Go to repo → **Settings** → **Collaborators**
2. Click **"Add people"**
3. Enter their GitHub username
4. Select permission level
5. They receive invitation

## Repository Settings

### Recommended Settings:

**Settings → General:**
- ✅ Allow squash merging
- ✅ Automatically delete head branches

**Settings → Actions → General:**
- ✅ Allow all actions and reusable workflows
- Read and write permissions (for artifacts)

## Next Steps

### Add Status Badge

In your `README.md`:
```markdown
![Tests](https://github.com/YOUR_USERNAME/YOUR_REPO/actions/workflows/playwright.yml/badge.svg)
```

Shows test status on your README!

### Set Up Notifications

**Settings → Notifications:**
- Get email when tests fail
- Get notified on PRs

### GitHub Pages (Optional)

Host your test reports on GitHub Pages:
1. Settings → Pages
2. Source: Deploy from a branch
3. Branch: Select a branch with reports
4. Reports accessible at: `https://username.github.io/repo-name/`

## Useful Git Commands

```bash
# Check status
git status

# View changes
git diff

# Undo changes (before commit)
git restore file.ts

# Undo last commit (keep changes)
git reset --soft HEAD~1

# View branches
git branch

# Switch branch
git checkout branch-name

# Pull latest changes
git pull

# View remote repos
git remote -v

# Clone repo to new location
git clone https://github.com/USERNAME/REPO.git
```

## Resources

**Git Learning:**
- https://git-scm.com/doc
- https://learngitbranching.js.org/

**GitHub Learning:**
- https://docs.github.com/en/get-started
- https://skills.github.com/

**GitHub Actions:**
- https://docs.github.com/en/actions
- See `.github/README.md` in this project

## Quick Reference Card

```bash
# Daily workflow
git add .
git commit -m "Your message"
git push

# Create feature branch
git checkout -b feature/your-feature
# ... make changes ...
git push -u origin feature/your-feature

# Update from main
git checkout main
git pull
git checkout your-branch
git merge main

# Undo last commit (not pushed)
git reset --soft HEAD~1

# Discard all local changes
git restore .
```

## Getting Help

- **Git help**: `git help <command>`
- **GitHub docs**: https://docs.github.com
- **This project**: See `README.md` and `.github/README.md`
- **Community**: https://github.community/

---

**You're all set!** Your tests are now running automatically on GitHub. Happy testing! 🎉
