# SauceDemo & JSONPlaceholder API QA Automation Project

## Overview
This project is an automated testing framework designed to validate critical user journeys for the **SauceDemo** web application and the **JSONPlaceholder API**. It leverages a **Page Object Model (POM)** architecture combined with Behavior-Driven Development (BDD) scenarios, completely written in **TypeScript** to ensure high maintainability and type safety.

## Why this Tech Stack?
- **WebdriverIO:** Provides stable browser automation, an excellent API for interacting with DOM elements, and native TypeScript support.
- **Cucumber (Gherkin):** Allows us to write test scenarios in plain English, acting as living documentation that both technical and non-technical stakeholders can understand.
- **TypeScript:** Enforces strong typing, reducing runtime errors and making refactoring significantly safer.
- **pnpm:** A fast, disk-space-efficient package manager. It uses hard links and symlinks to save space and significantly speeds up dependency installation compared to standard `npm`.

## Test Scenarios Overview
The project covers both UI (Frontend) and API (Backend) layers, testing positive and negative flows.

### Frontend UI Scenarios (SauceDemo)
- **Successful login:** Verifies a standard user can authenticate and access the inventory.
- **[Negative] Locked out user:** Verifies the system correctly blocks access and displays the expected error message.
- **Complete checkout flow:** Tests the end-to-end purchasing process.
- **Complex checkout:** Tests sorting products, adding/removing items from the cart, and completing the purchase.

### Backend API Scenarios (JSONPlaceholder API)
- **[Positive] Fetch user details:** Verifies the API successfully returns an HTTP `200` status and correct payload for an existing user.
- **[Negative] Fetch non-existent user:** Verifies the API gracefully handles invalid requests by returning an HTTP `404` status.
  - Endpoint under test: `GET https://jsonplaceholder.typicode.com/users/{id}`

## Automated Error Reporting
To streamline debugging, the framework features an automated reporting mechanism.
If any step in a Cucumber scenario fails, WebdriverIO's `afterStep` hook will automatically:
1. **Take a Screenshot:** Captures the browser state at the exact moment of failure and saves it as a `.png`.
2. **Generate a Markdown Report:** Automatically appends the failure details (Date, Feature, Scenario, Failed Step, sanitized Error Message, and screenshot reference) to `error_reports/AUTOMATED_FAILURES.md`.

## Project Structure
```text
tests/
  api/                 # API service logic and step definitions
  e2e/                 # Page Objects and features for the E2E checkout flows
  login/               # Page Objects and features for authentication
  shared/              # Shared base classes (e.g., Base Page)
  step-definitions/    # Centralized UI Cucumber step definitions
error_reports/
  reports/             # Directory where execution logs and screenshots are saved
  AUTOMATED_FAILURES.md # The auto-generated markdown report for failed tests
wdio.conf.ts           # The core WebdriverIO configuration file
```

## Prerequisites
- **Node.js** `v18` or higher
- **pnpm** (Install via `npm install -g pnpm` if not already available)
- A Chromium-based browser (Chrome or Edge) installed locally

## Setup & Execution

1. **Install dependencies using pnpm:**
   ```bash
   pnpm install
   ```
2. **Verify TypeScript compilation (Typecheck):**
   Ensures there are no TypeScript or module resolution errors before running the tests.
   ```bash
   pnpm run typecheck
   ```
3. **(Optional) Clean previous execution artifacts:**
   ```bash
   pnpm run clean:artifacts
   ```
4. **Execute the full test suite:**
   Runs all UI + API Cucumber scenarios through WebdriverIO.
   ```bash
   pnpm test
   ```
5. **Execute only a subset when needed:**
   ```bash
   pnpm run test:ui
   pnpm run test:api
   ```

All test artifacts (screenshots, browser profiles) are generated securely within the `error_reports` folder and git-ignored.