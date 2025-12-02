# Documentation Index

Complete guide to all documentation in this project. **Start here** to find what you need!

## Quick Links by Topic

### Getting Started
- 📘 **[Main README](README.md)** - Project overview, quick start, commands
- 🚀 **[GitHub Setup Guide](GITHUB_SETUP.md)** - Step-by-step GitHub setup

### Writing Tests
- 📄 **[Tests Folder Guide](src/tests/README.md)** - How to write and organize tests
- 🎯 **[Page Objects Guide](src/pages/README.md)** - Page Object Model explained
- ⚙️ **[Test Data Guide](src/config/README.md)** - Managing test data

### CI/CD & Automation
- 🤖 **[GitHub Actions Guide](.github/README.md)** - Understanding CI/CD workflows

### Project Structure
- 📂 **[src/ Folder Guide](src/README.md)** - Overview of all source folders

---

## All Documentation Files

### Root Level

| File | What's Inside | When to Read |
|------|---------------|--------------|
| **[README.md](README.md)** | Main project overview, features, commands | **Start here!** First thing to read |
| **[GITHUB_SETUP.md](GITHUB_SETUP.md)** | Complete GitHub setup guide | When pushing to GitHub |
| **[DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)** | This file! | Finding documentation |

### Source Code Documentation

| File | What's Inside | When to Read |
|------|---------------|--------------|
| **[src/README.md](src/README.md)** | Overview of src folder structure | Understanding project organization |
| **[src/pages/README.md](src/pages/README.md)** | Page Object Model guide, BasePage, examples | Creating new page objects |
| **[src/tests/README.md](src/tests/README.md)** | Writing tests, assertions, hooks, debugging | Writing new tests |
| **[src/config/README.md](src/config/README.md)** | Test data management, environment config | Adding test data |

### CI/CD Documentation

| File | What's Inside | When to Read |
|------|---------------|--------------|
| **[.github/README.md](.github/README.md)** | GitHub Actions workflows, CI/CD setup | Understanding automated testing |

---

## Learning Path by Experience Level

### 🟢 Beginner - Never Used Playwright

**Read in this order:**
1. [Main README](README.md) - Get overview
2. [src/README.md](src/README.md) - Understand folders
3. [src/tests/README.md](src/tests/README.md) - Learn to write tests
4. [src/pages/README.md](src/pages/README.md) - Learn Page Object Model

**Then practice:**
- Run tests locally
- Read existing test file: `src/tests/login.spec.ts`
- Read existing page object: `src/pages/LoginPage.ts`

### 🟡 Intermediate - Know Playwright Basics

**Focus on:**
1. [src/pages/README.md](src/pages/README.md) - Advanced page patterns
2. [src/config/README.md](src/config/README.md) - Organize test data
3. [GITHUB_SETUP.md](GITHUB_SETUP.md) - Set up CI/CD
4. [.github/README.md](.github/README.md) - Customize workflows

**Then practice:**
- Create new page objects (InventoryPage, CartPage)
- Add more tests
- Push to GitHub and watch automation

### 🔴 Advanced - Ready for Production

**Focus on:**
1. [src/config/README.md](src/config/README.md) - Environment configs
2. [.github/README.md](.github/README.md) - Custom workflows
3. [src/tests/README.md](src/tests/README.md) - Test organization

**Then practice:**
- Set up multiple environments
- Add custom reporters
- Implement advanced CI/CD strategies

---

## Documentation by Task

### "I want to..."

#### Run Tests
→ [Main README](README.md) - Section: "Running Tests (Commands)"

#### Write My First Test
→ [src/tests/README.md](src/tests/README.md) - Section: "How to Write a Good Test"

#### Create a Page Object
→ [src/pages/README.md](src/pages/README.md) - Section: "How to Create a New Page Object"

#### Add Test Data
→ [src/config/README.md](src/config/README.md) - Section: "How to Add More Test Data"

#### Push to GitHub
→ [GITHUB_SETUP.md](GITHUB_SETUP.md) - Complete guide

#### Understand GitHub Actions
→ [.github/README.md](.github/README.md) - Complete guide

#### Debug Failing Tests
→ [src/tests/README.md](src/tests/README.md) - Section: "Debugging Tests"

#### Understand Project Structure
→ [src/README.md](src/README.md) - Overview

#### Set Up CI/CD
→ [GITHUB_SETUP.md](GITHUB_SETUP.md) + [.github/README.md](.github/README.md)

#### Add More Browsers
→ [Main README](README.md) + `playwright.config.ts`

#### Organize Test Data
→ [src/config/README.md](src/config/README.md)

#### View Test Reports
→ [Main README](README.md) - Run `npm run report`

---

## Quick Answers

### "Where do I put...?"

| What | Where | Guide |
|------|-------|-------|
| **New test** | `src/tests/yourtest.spec.ts` | [Tests Guide](src/tests/README.md) |
| **New page** | `src/pages/YourPage.ts` | [Pages Guide](src/pages/README.md) |
| **Test data** | `src/config/testData.ts` | [Config Guide](src/config/README.md) |
| **Helper functions** | `src/utils/` | [src Guide](src/README.md) |
| **Types** | `src/types/` | [src Guide](src/README.md) |
| **CI/CD workflows** | `.github/workflows/` | [GitHub Guide](.github/README.md) |

### "How do I...?"

| Task | Command | Guide |
|------|---------|-------|
| **Run all tests** | `npm test` | [Main README](README.md) |
| **Run one browser** | `npm run test:chromium` | [Main README](README.md) |
| **See browser** | `npm run test:headed` | [Main README](README.md) |
| **Debug tests** | `npm run test:debug` | [Tests Guide](src/tests/README.md) |
| **View report** | `npm run report` | [Main README](README.md) |
| **Generate code** | `npm run codegen` | [Main README](README.md) |

---

## File Tree with Documentation

```
playwright-demo/
│
├── README.md                           📘 Main project guide
├── GITHUB_SETUP.md                     🚀 GitHub setup steps
├── DOCUMENTATION_INDEX.md              📋 This file!
│
├── .github/
│   ├── README.md                       🤖 CI/CD explained
│   └── workflows/
│       ├── playwright.yml              (Main workflow)
│       └── playwright-all-browsers.yml (Full suite)
│
├── src/
│   ├── README.md                       📂 Folder overview
│   │
│   ├── pages/
│   │   ├── README.md                   🎯 Page Objects guide
│   │   ├── BasePage.ts                 (Common methods)
│   │   └── LoginPage.ts                (Login page object)
│   │
│   ├── tests/
│   │   ├── README.md                   📄 Writing tests guide
│   │   └── login.spec.ts               (10 login tests)
│   │
│   ├── config/
│   │   ├── README.md                   ⚙️ Test data guide
│   │   └── testData.ts                 (Users, URLs, messages)
│   │
│   ├── fixtures/                       (Empty - for custom setup)
│   ├── utils/                          (Empty - for helpers)
│   └── types/                          (Empty - for TS types)
│
├── playwright.config.ts                (Playwright settings)
├── package.json                        (Dependencies & scripts)
└── tsconfig.json                       (TypeScript config)
```

---

## Most Important Files to Read

### For Complete Beginners (Read these first)
1. ⭐ [README.md](README.md) - 10 minutes
2. ⭐ [src/tests/README.md](src/tests/README.md) - 15 minutes
3. ⭐ [GITHUB_SETUP.md](GITHUB_SETUP.md) - 10 minutes

**Total: ~35 minutes** to understand everything!

### For Quick Reference
- Commands: [README.md](README.md)
- Test examples: `src/tests/login.spec.ts`
- Page object examples: `src/pages/LoginPage.ts`

---

## External Resources

### Official Docs
- **Playwright**: https://playwright.dev
- **TypeScript**: https://www.typescriptlang.org
- **GitHub Actions**: https://docs.github.com/actions

### Learning Resources
- **Playwright Tutorial**: https://playwright.dev/docs/intro
- **Git Tutorial**: https://learngitbranching.js.org/
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/handbook/

---

## Still Have Questions?

### Check These Places:

1. **Search in documentation** - Use Ctrl+F / Cmd+F
2. **Read code examples** - `src/tests/login.spec.ts`
3. **Read page objects** - `src/pages/LoginPage.ts`
4. **Check config** - `playwright.config.ts`
5. **Playwright docs** - https://playwright.dev

### Common Questions Already Answered:

- **"How do I run tests?"** → [README.md](README.md)
- **"How do I write tests?"** → [src/tests/README.md](src/tests/README.md)
- **"How do I create pages?"** → [src/pages/README.md](src/pages/README.md)
- **"How do I push to GitHub?"** → [GITHUB_SETUP.md](GITHUB_SETUP.md)
- **"What are GitHub Actions?"** → [.github/README.md](.github/README.md)

---

## Documentation Checklist

Use this to track your learning:

- [ ] Read main README
- [ ] Ran tests locally (`npm run test:chromium`)
- [ ] Read tests guide
- [ ] Read pages guide
- [ ] Understand project structure
- [ ] Created your first page object
- [ ] Wrote your first test
- [ ] Pushed to GitHub
- [ ] Saw tests run on GitHub
- [ ] Downloaded test reports from GitHub

**All checked?** You're ready to build a production test framework! 🎉

---

**Happy Testing!** If you need help, start with the most relevant README file above.
