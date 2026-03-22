# Playwright Test Boilerplate

A lightweight Playwright test automation framework boilerplate with best practices for end-to-end testing.

## Prerequisites

- **Node.js**: Version 16 or higher
- **npm**: Version 7 or higher

## Installation & Setup

### 1. Install Dependencies

After downloading the project, install all required dependencies:

```bash
npm install
```

This will install:

- Playwright and its browsers
- ESLint for code linting
- Prettier for code formatting
- Testing framework and utilities

### 2. Configure Environment Variables

Create a `.env` file in the project root based on the `.env.example` template:

```bash
cp .env.example .env
```

Edit the `.env` file and set your test base URL:

```env
BASE_URL=https://example.com
```

### 3. Install Playwright Browsers (if not already installed)

```bash
npx playwright install
```

## Running Tests

### Run All Tests

Execute all tests in headless mode:

```bash
npm test
```

### Run Tests in UI Mode

Interactive mode with visual test runner:

```bash
npm run test:ui
```

### Run Tests in Headed Mode

Run tests with browser visible:

```bash
npm run test:headed
```

### Run Tests on Chromium Only

Test only on Chromium browser:

```bash
npm run test:chromium
```

### View Test Report

After running tests, view the HTML report:

```bash
npm run report
```

## Code Quality

### Linting

Check code for style and quality issues:

```bash
npm run lint
```

Automatically fix linting issues:

```bash
npm run lint:fix
```

### Code Formatting

Format code with Prettier:

```bash
npm run format
```

Check if code is properly formatted:

```bash
npm run format:check
```

## Project Structure

```
playwright_boilerplate/
├── tests/
│   └── test.spec.js           # Test files
├── playwright.config.js        # Playwright configuration
├── eslint.config.js           # ESLint configuration
├── .env.example               # Environment variables template
├── .env                       # Environment variables (local)
├── package.json               # Project dependencies
└── README.md                  # This file
```

## Configuration

### Playwright Config (`playwright.config.js`)

The framework is configured to run tests on multiple browsers:

- **Chromium** (Desktop Chrome)
- **Firefox** (Desktop Firefox)
- **WebKit** (Desktop Safari)

Key settings:

- **Test directory**: `./tests`
- **Base URL**: Loaded from `.env` (BASE_URL)
- **Reporter**: HTML report (`playwright-report/`)
- **Parallel execution**: Enabled by default
- **Retries**: 0 in local environment, 2 in CI environment

## Writing Tests

Example test structure:

```javascript
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
	await page.goto('/');

	await expect(page).toHaveTitle(/Example/);
});
```

For more information: [Playwright Documentation](https://playwright.dev)

## Troubleshooting

### Browsers not installed

If you see browser-related errors, run:

```bash
npx playwright install
```

### Port conflicts

If tests fail due to port conflicts, ensure no other services are using required ports.

### Environment variables not loading

Verify the `.env` file exists in the project root with the correct `BASE_URL` value.

## Resources

- [Playwright Official Documentation](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [ESLint Configuration](https://eslint.org)
- [Prettier Documentation](https://prettier.io)

## License

ISC
