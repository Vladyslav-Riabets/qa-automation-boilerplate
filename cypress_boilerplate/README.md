# Cypress Test Automation Boilerplate

A ready-to-use boilerplate project for end-to-end (E2E) test automation using **Cypress**, a modern JavaScript-based test framework designed for testing web applications.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Installation](#installation)
  - [Configuration](#configuration)
- [Running Tests](#running-tests)
  - [Interactive Mode](#interactive-mode)
  - [Headless Mode](#headless-mode)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Configuration Files](#configuration-files)
- [Code Quality & Formatting](#code-quality--formatting)
  - [ESLint](#eslint)
  - [Prettier](#prettier)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)
- [Resources](#resources)

## 📖 Overview

This boilerplate provides a lightweight, well-organized foundation for starting E2E test automation projects with Cypress. It includes pre-configured tools for code linting, formatting, and environment variable management.

### What is Cypress?

Cypress is a modern testing framework that makes writing and running tests for web applications simple and intuitive. It offers:

- **Real browser testing** - Tests run in actual browsers
- **Developer-friendly** - Easy-to-read, JavaScript-based test syntax
- **Time-travel debugging** - Rewind and replay your test execution
- **Network control** - Intercept and stub network requests
- **Reliable testing** - Automatic waiting and intelligent retries

## ✨ Features

- ✅ **Cypress 15.12.0** - Latest stable version with comprehensive E2E testing capabilities
- ✅ **Environment Variables** - Secure configuration management with `.env` files
- ✅ **Code Linting** - ESLint integration for code quality
- ✅ **Code Formatting** - Prettier for consistent code style
- ✅ **Support Files** - Pre-configured custom commands and hooks
- ✅ **Test Organization** - Organized directory structure for tests, fixtures, and support files
- ✅ **NPM Scripts** - Ready-to-use commands for running tests and linting

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v14 or higher) - [Download Node.js](https://nodejs.org/)
- **npm** (typically comes with Node.js) or **yarn**
- **Git** (optional, for version control)

To verify your installations, run:

```bash
node --version
npm --version
```

## 🚀 Getting Started

### Installation

Follow these steps to initialize the framework after downloading the project:

#### Step 1: Navigate to the Project Directory

```bash
cd cypress_boilerplate
```

#### Step 2: Install Dependencies

Install all required npm packages defined in `package.json`:

```bash
npm install
```

This command will:
- Download and install Cypress
- Install ESLint for code linting
- Install Prettier for code formatting
- Install dotenv for environment variable management

**Installation time:** ~2-5 minutes depending on your internet speed

#### Step 3: Configure Environment Variables

Create a `.env` file in the root directory based on `.env.example`:

```bash
# Copy the example environment file
cp .env.example .env
```

Edit the `.env` file and add your configuration:

```env
BASE_URL=https://example.com
```

> ⚠️ **Important**: Never commit `.env` files to version control. The `.gitignore` is already configured to exclude it.

#### Step 4: Verify Installation

To verify that Cypress is properly installed, run:

```bash
npm run test:open
```

This will launch the Cypress Test Runner. If you see the Cypress window open, the installation is successful!

## 🧪 Running Tests

### Interactive Mode

Open the Cypress Test Runner with an interactive UI for developing and debugging tests:

```bash
npm run test:open
```

**Benefits:**
- Watch tests in real-time
- Time-travel debugging
- Inspect DOM elements
- View network requests
- Re-run tests as you code

### Headless Mode

Run tests in the terminal without opening a browser (ideal for CI/CD pipelines):

```bash
npm run test:run
```

**Use cases:**
- Automated testing in CI/CD pipelines
- Quick validation of tests
- Server environments without display

## 📁 Project Structure

```
cypress_boilerplate/
├── cypress/
│   ├── e2e/                    # End-to-end test files
│   │   └── test.cy.js         # Example test case
│   ├── fixtures/               # Test data files (JSON, static assets)
│   ├── screenshots/            # Automatically captured screenshots
│   └── support/
│       ├── commands.js        # Custom Cypress commands
│       └── e2e.js             # Global test setup and hooks
├── .env                        # Environment variables (local, not in git)
├── .env.example               # Template for environment variables
├── .eslintignore              # Files to exclude from linting
├── .gitignore                 # Git configuration to exclude files
├── .prettierignore            # Files to exclude from formatting
├── .prettierrc                # Prettier configuration
├── cypress.config.js          # Cypress configuration file
├── eslint.config.js           # ESLint configuration
├── package.json               # Project dependencies and scripts
├── package-lock.json          # Locked dependency versions
└── README.md                  # This file
```

### Directory Details

| Directory | Purpose |
|-----------|---------|
| `cypress/e2e/` | Contains your E2E test files (`.cy.js`) |
| `cypress/fixtures/` | Store test data, mock responses, and assets |
| `cypress/support/` | Global setup, custom commands, and utilities |
| `cypress/screenshots/` | Auto-generated folder for failed test screenshots |

## 📜 Available Scripts

Run tests and manage code quality:

| Command | Description |
|---------|-------------|
| `npm run test:open` | Open Cypress Test Runner (interactive) |
| `npm run test:run` | Run tests headlessly in terminal |
| `npm run lint` | Check code for linting errors |
| `npm run lint:fix` | Automatically fix linting errors |
| `npm run format` | Format code using Prettier |
| `npm run format:check` | Check if code follows Prettier format |

## ⚙️ Configuration Files

### cypress.config.js

Main Cypress configuration file. Key settings:

```javascript
{
  baseUrl: process.env.BASE_URL,    // Base URL for tests
  reporter: 'spec',                  // Test output format
  e2e: {                             // E2E-specific settings
    setupNodeEvents(on, config) {}    // Hook for plugins/setup
  }
}
```

**Customize by:**
- Adding more environment variables
- Configuring test timeout values
- Setting up browser-specific options
- Adding plugins and event listeners

### .env.example

Template for environment variables:

```env
BASE_URL=https://example.com
```

Create a local `.env` file with your actual values.

### eslint.config.js

Code quality configuration. Enforces coding standards and best practices.

### .prettierrc

Code formatting configuration. Ensures consistent code style across the project.

## 🎨 Code Quality & Formatting

### ESLint

Analyzes code for potential errors and style issues:

```bash
# Check for linting errors
npm run lint

# Automatically fix fixable errors
npm run lint:fix
```

### Prettier

Auto-formats code to ensure consistent style:

```bash
# Format all files
npm run format

# Check formatting without making changes
npm run format:check
```

## ✅ Best Practices

### Writing Tests

1. **Use descriptive test names:**
   ```javascript
   it('should display welcome message when user logs in', () => {
     // test code
   });
   ```

2. **Organize tests with describe blocks:**
   ```javascript
   describe('Login Functionality', () => {
     it('should login with valid credentials', () => {});
     it('should show error with invalid credentials', () => {});
   });
   ```

3. **Use `.` for chaining commands:**
   ```javascript
   cy.visit('/');
   cy.get('input[name="username"]').type('testuser');
   cy.get('button[type="submit"]').click();
   ```

4. **Use fixtures for test data:**
   ```javascript
   cy.fixture('user-data.json').then((data) => {
     cy.login(data.username, data.password);
   });
   ```

### File Naming Conventions

- Test files: `*.cy.js` (e.g., `login.cy.js`, `dashboard.cy.js`)
- Fixture files: `*.json` (e.g., `user-data.json`)
- Lowercase with hyphens for multi-word names

### Environment Configuration

- Never commit `.env` to version control
- Document all required environment variables in `.env.example`
- Use meaningful variable names in UPPERCASE

## 🔧 Troubleshooting

### Issue: Cypress won't open

**Solution:**
```bash
# Clear Cypress cache
rm -rf ~/.cache/Cypress

# Reinstall Cypress
npm install cypress --force

# Try opening again
npm run test:open
```

### Issue: Tests fail due to environment variables

**Solution:**
- Ensure `.env` file exists in the project root
- Verify `BASE_URL` is set correctly
- Check that the URL is accessible from your machine

### Issue: "Cannot find module" errors

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Linting errors while running tests

**Solution:**
```bash
# Fix all automatically fixable issues
npm run lint:fix

# For remaining issues, follow ESLint suggestions
npm run lint
```

### Issue: Port already in use

**Solution:**
```bash
# macOS/Linux: Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Windows: Use Task Manager to end the process, or:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## 📚 Resources

### Official Documentation

- [Cypress Official Documentation](https://docs.cypress.io/)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Cypress API Reference](https://docs.cypress.io/api/table-of-contents)

### Learning Resources

- [Cypress Tutorial - Getting Started](https://docs.cypress.io/guides/getting-started/opening-the-app)
- [Writing Your First Test](https://docs.cypress.io/guides/getting-started/writing-your-first-test)
- [Testing Strategies](https://docs.cypress.io/guides/core-concepts/testing-strategies)

### Tools

- [ESLint Documentation](https://eslint.org/docs/rules/)
- [Prettier Documentation](https://prettier.io/docs/en/index.html)
- [npm Documentation](https://docs.npmjs.com/)

---

## 📝 Next Steps

1. ✅ Install dependencies (`npm install`)
2. ✅ Configure `.env` with your application URL
3. ✅ Replace example tests with your own test cases
4. ✅ Run tests with `npm run test:open` or `npm run test:run`
5. ✅ Commit your test code to version control (except `.env`)

Happy testing! 🎉

---

**Last Updated:** March 2026  
**Cypress Version:** 15.12.0  
**Node.js Required:** v14 or higher
