# QA Automation Boilerplate

A comprehensive collection of test automation boilerplate projects for API, Cypress, and
Playwright testing frameworks. Ready-to-use templates with best practices, configurations,
and example tests.

## Contents

- **API Axios Jest** - HTTP API testing with Axios, Jest, and ESLint
- **Cypress** - End-to-end testing with Cypress
- **Playwright** - Cross-browser testing with Playwright

## Prerequisites

- Node.js 18 or later
- npm 9 or later
- Git 2.0 or later

## Quick Start

1. **Choose a boilerplate** (api_axios_jest_boilerplate, cypress_boilerplate, or
   playwright_boilerplate)
2. **Navigate to the directory:**
   ```bash
   cd api_axios_jest_bolierplate
   # or
   cd cypress_boilerplate
   # or
   cd playwright_boilerplate
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Review the README** in that directory for framework-specific setup
5. **Run tests:**
   ```bash
   npm test
   ```

For detailed instructions on each boilerplate, see the README file inside each folder.

## Git Setup & Workflow

Choose one of these approaches based on your needs:

### Option 1: Use as a GitHub Template

Best for: Creating a new repository based on this boilerplate.

**Steps:**

1. Go to the GitHub repository:
   https://github.com/Vladyslav-Riabets/qa-automation-boilerplate

2. Click the green **"Use this template"** button (top-right)

3. Create a new repository with a name of your choice

4. Clone your new repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME
   ```

5. Install dependencies for your chosen boilerplate:
   ```bash
   cd api_axios_jest_bolierplate
   npm install
   ```

### Option 2: Clone and Link to Another Repository

Best for: Using this boilerplate in an existing project or repository.

**Steps:**

1. Clone this repository locally:
   ```bash
   git clone https://github.com/Vladyslav-Riabets/qa-automation-boilerplate.git
   cd qa-automation-boilerplate
   ```

2. Copy the boilerplate folder you need to your target project:
   ```bash
   cp -r api_axios_jest_bolierplate /path/to/your/project/
   # or on Windows:
   xcopy api_axios_jest_bolierplate \path\to\your\project\ /E /I
   ```

3. In your target project, initialize Git (if not already initialized):
   ```bash
   git init
   git add .
   git commit -m "Initial commit with boilerplate"
   ```

4. Add the boilerplate repository as a remote (optional, for future updates):
   ```bash
   git remote add boilerplate https://github.com/Vladyslav-Riabets/qa-automation-boilerplate.git
   ```

5. To pull updates from the boilerplate in the future:
   ```bash
   git fetch boilerplate
   git merge boilerplate/main --allow-unrelated-histories
   ```

## Safe Git Practices

- **Never commit sensitive data** - use `.env` files and `.gitignore`
- **Create a feature branch** before making changes:
  ```bash
  git checkout -b feature/my-tests
  ```
- **Commit frequently** with clear messages:
  ```bash
  git commit -m "Add smoke tests for login flow"
  ```
- **Pull before push** to avoid conflicts:
  ```bash
  git pull origin main
  git push origin feature/my-tests
  ```
- **Review changes** before committing:
  ```bash
  git status
  git diff
  ```

## License

ISC