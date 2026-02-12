# Playwright Test Automation Project

A simple Playwright boilerplate for web automation testing.

## Prerequisites

- Node.js (version 16 or higher)
- npm (comes with Node.js)

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

### Basic Commands

- **Run all tests:**
  ```bash
  npm test
  ```

- **Run tests in headed mode (see browser):**
  ```bash
  npm run test:headed
  ```

- **Run tests in debug mode:**
  ```bash
  npm run test:debug
  ```

- **Run tests with UI mode:**
  ```bash
  npm run test:ui
  ```

- **Show test report:**
  ```bash
  npm run test:report
  ```

- **Generate test code:**
  ```bash
  npm run test:codegen
  ```

### Advanced Commands

- **Run specific test file:**
  ```bash
  npx playwright test tests/example.spec.js
  ```

- **Run tests in specific browser:**
  ```bash
  npx playwright test --project=chromium
  ```

- **Run tests with specific grep pattern:**
  ```bash
  npx playwright test --grep "has title"
  ```

## Project Structure

```
├── tests/                 # Test files
│   └── example.spec.js    # Sample test file
├── playwright.config.js   # Playwright configuration
├── package.json          # Project dependencies and scripts
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## Configuration

The `playwright.config.js` file contains:
- Test directory configuration
- Browser settings (Chromium, Firefox, WebKit)
- Retry and parallel execution settings
- Screenshot and video recording on failure
- HTML reporter configuration

## Writing Tests

Tests are written using Playwright's test runner. Example:

```javascript
const { test, expect } = require('@playwright/test');

test('my test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Expected Title');
});
```

## Useful Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Test API](https://playwright.dev/docs/api/class-test)
- [Locators Guide](https://playwright.dev/docs/locators)
- [Best Practices](https://playwright.dev/docs/best-practices)

## Tips

1. Use `page.pause()` to pause execution during test development
2. Use `--debug` flag to step through tests
3. Use `--ui` flag for interactive test development
4. Use codegen to record user interactions and generate test code
5. Check the HTML report for detailed test results and traces