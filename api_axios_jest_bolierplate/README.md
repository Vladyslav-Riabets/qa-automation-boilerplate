# API Axios Jest Boilerplate

Axios-based API test automation boilerplate using Jest, ESLint, and Prettier.

## Prerequisites

- Node.js 18 or later
- npm 9 or later

## Start After Download

If you downloaded the repository as a ZIP, extract it first and then open a terminal in this folder:

```bash
api_axios_jest_bolierplate
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```bash
cp .env.example .env
```

Windows CMD alternative:

```cmd
copy .env.example .env
```

The project works with default public API endpoints, so `.env` can stay minimal. If needed, you can set custom values such as:

```env
BASE_URL=https://jsonplaceholder.typicode.com
REQRES_BASE_URL=https://reqres.in/api
PETSTORE_BASE_URL=https://petstore.swagger.io/v2
REQUEST_TIMEOUT=10000
API_KEY=
ENVIRONMENT=dev
```

## Run Commands

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run coverage and HTML report generation:

```bash
npm run test:coverage
```

Run specific test groups:

```bash
npm run test:smoke
npm run test:functional
npm run test:negative
npm run test:integration
npm run test:mocking
```

Run lint:

```bash
npm run lint
```

Fix lint issues automatically where possible:

```bash
npm run lint:fix
```

Format files:

```bash
npm run format
```

## Reports

- Coverage report: `reports/coverage`
- HTML test report: `reports/html/report.html`

## Project Structure

- `src/config` - environment config and endpoint definitions
- `src/services` - Axios client and API service layer
- `src/utils` - logger and validators
- `src/data` - reusable test data
- `tests` - smoke, functional, integration, mocking, and negative tests
