# EventHub API Automation Tests

A professional API automation testing project built with Playwright and TypeScript to validate the EventHub REST API endpoints for authentication, events, and bookings.

This repository is designed to showcase strong API testing practices, including:
- structured test organization
- reusable page object and helper patterns
- payload management for test data
- assertion-based validation for API responses
- HTML reporting for test execution results

## Overview

EventHub API Automation Tests covers core API workflows such as:
- user authentication
- event creation, retrieval, update, and deletion
- booking creation and lookup and deletion
-

The project emphasizes reliability, maintainability, and readability, making it suitable for demonstrating API automation skills in a professional GitHub portfolio.

## Tech Stack

- TypeScript
- Playwright Test
- Node.js
- HTML reporting

## Project Structure

```text
tests/
  api/
    bookings-api.spec.ts
    event-api.spec.ts
  fixtures/
    payloads.ts
  pageObjects/
    AuthApiPage.ts
    BookingsApiPage.ts
    EventApiPage.ts
  utils/
    apiUtils.ts
playwright.config.ts
package.json
```

## Features

- API testing using Playwright's request context
- Organized test suites for different API domains
- Reusable payload builders for cleaner test data management
- Page object pattern for API interactions
- Clear assertions for success, response body validation, and state changes
- HTML test reports for easy analysis of failures

## Prerequisites

Make sure you have the following installed:
- Node.js (recommended: latest LTS)
- npm

## Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd Eventhub-API-Tests
```

Install dependencies:

```bash
npm install
```

Install Playwright browser binaries:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/api/event-api.spec.ts
```

Run a specific test case:

```bash
npx playwright test tests/api/bookings-api.spec.ts --grep "Create Booking"
```

## Test Reports

Playwright HTML reports are generated after execution.

To open the report:

```bash
npx playwright show-report
```

## Example Test Coverage

This suite currently includes tests for:
- retrieving all bookings
- creating a booking
- looking up a booking by reference
- looking up a booking by ID
- deleting a booking
- creating, retrieving, updating, and deleting events

## Best Practices Demonstrated

This project reflects commonly used API automation practices such as:
- separation of concerns between test logic and API wrappers
- reusable test data builders
- assertive validation of API responses
- maintainable and readable test structure

## Future Enhancements

Potential improvements for this project include:
- adding environment-based configuration
- integrating CI/CD pipelines
- adding more negative test scenarios
- adding authentication token handling improvements
- generating JUnit or Allure reporting

## License

This project is for demonstration and learning purposes.
