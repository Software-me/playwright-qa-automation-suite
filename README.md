# Playwright QA Automation Suite

## Overview

This project is a TypeScript + Playwright automation test suite built against the public demo application [Sauce Demo](https://www.saucedemo.com/). It demonstrates a structured, maintainable approach to end-to-end UI testing using modern QA engineering practices.

The goal of this suite is to reflect how automated tests are designed in real-world environments, focusing on readability, reusability, reliability, and clear validation of system behavior.

## Tech Stack

- Playwright (`@playwright/test`)
- TypeScript
- Node.js

## Project Structure

- `pages/`        -> Page Object Models (encapsulated UI interactions)
- `tests/`        -> Test specifications organized by user flows
- `utils/`        -> Shared helpers, constants, and reusable logic
- `test-data/`    -> Externalized test data (JSON)
- `screenshots/`  -> Captured automatically on test failure
- `videos/`       -> Optional test execution recordings

### Directory Tree

```text
Playwright-TestAutomationMiniSuite/
|
|-- pages/
|   |-- cart.page.ts
|   |-- checkout-step-one.page.ts
|   |-- inventory.page.ts
|   `-- login.page.ts
|
|-- tests/
|   |-- login.spec.ts
|   |-- navigation.spec.ts
|   `-- checkout-flow.spec.ts
|
|-- utils/
|   |-- helpers.ts
|   |-- constants.ts
|   `-- test-data.ts
|
|-- test-data/
|   |-- users.json
|   `-- checkout.json
|
|-- screenshots/
|-- videos/
|-- playwright-report/
|-- test-results/
|
|-- .env.example
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.ts
|-- tsconfig.json
`-- README.md
```

## Configuration Highlights

- Runs on Chromium with a configurable `baseURL`
- Supports environment overrides via `.env` (optional)
- Fallback to default URL ensures clone-and-run usability
- Retries enabled for CI stability
- Screenshots on failure for debugging
- Trace collection on first retry
- HTML + list reporters for test visibility

## Test Coverage

### Login Flow

- Successful login with valid credentials
- Invalid credentials (error validation)
- Empty username and password validation
- Locked-out user scenario (application-specific behavior)

### Checkout Flow (Step One)

- Successful form submission and navigation to next step
- Validation when all required fields are empty
- Partial form submission (missing required fields)
- Error message verification and navigation blocking

## Design Approach

- Uses the Page Object Model (POM) to separate UI logic from test logic
- Centralizes selectors and expected messages for consistency and maintainability
- Abstracts repeated workflows using reusable helpers (for example, `goToCheckout`)
- Validates both:
  - UI behavior (error messages, visibility)
  - Application state (URL, navigation, data flow)

This helps failures clearly distinguish between validation issues, navigation errors, and incorrect assertions.

## How to Run

Install dependencies:

1. `npm install`
2. `npx playwright install chromium`
3. Copy `.env.example` to `.env` only if you want to override `BASE_URL`

Run tests:

- `npm test`
- `npm run test:headed`
- `npm run test:ui`
- `npm run report`
