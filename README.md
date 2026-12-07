# Playwright TypeScript Automation Framework

I worked on this project refering https://www.youtube.com/@DevelopwithAakash youtube channel
Video link: https://www.youtube.com/watch?v=bP3M7vCGT4g&t=741s

Note: 
1. Actual video contains Java Script based project but I converted this into TypeScript based
  
2. **2. All credits goes to @DevelopwithAakash youtube channel**

## 1. Project Overview

This is an end-to-end web automation testing framework developed using **Playwright with TypeScript**.

The project automates the SauceDemo e-commerce application and validates its major functionalities, from user login to successful order placement.

The framework follows the **Page Object Model (POM)** design pattern to ensure code reusability, readability and maintainability.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| Playwright | Browser automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| Playwright Test | Test execution and assertions |
| dotenv | Environment variable management |
| HTML Reporter | Test execution reports |

## 3. Project Structure

```text
realtime_project/
│
├── .github/
├── data/
│   ├── constants.ts
│   └── users.ts
│
├── fixtures/
│
├── pages/
│   ├── cartpage.ts
│   ├── checkoutpage.ts
│   ├── inventorypage.ts
│   ├── loginpage.ts
│   ├── paymentpage.ts
│   └── thankyoupage.ts
│
├── tests/
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   ├── inventory.spec.ts
│   ├── login.spec.ts
│   ├── paymentpage.spec.ts
│   └── thankyoupage.spec.ts
│
├── utils/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## 4. Framework Architecture

The project follows the Page Object Model (POM).

Each application page has a dedicated TypeScript class containing its locators and reusable methods.

```text
Test Scripts
     |
     v
Page Object Classes
     |
     v
Playwright Locators
     |
     v
SauceDemo Application
     |
     v
Assertions and Validations
     |
     v
HTML Test Reports
```

## 5. Automated Test Scenarios

### Login Module
- Verify login using valid credentials.
- Validate successful navigation to the inventory page.

### Inventory Module
- Verify product availability.
- Validate product sorting.
- Verify cart badge functionality.

### Cart Module
- Verify adding products to the cart.
- Validate removing products from the cart.

### Checkout Module
- Verify checkout using valid user information.
- Validate checkout navigation.

### Payment Module
- Validate subtotal amount.
- Validate tax calculation.
- Validate total price.

### Thank You Module
- Verify successful order placement.
- Validate the order confirmation page.

## 6. Installation and Setup

### Prerequisites
- Node.js
- Visual Studio Code
- Git

### Clone the Repository

```bash
git clone <your-repository-url>
```

Navigate to the project directory:

```bash
cd realtime_project
```

### Install Dependencies

```bash
npm install
```

### Install Playwright Browsers

```bash
npx playwright install
```

## 7. Environment Configuration

Create a `.env` file in the project root directory.

Configure the application credentials:

```env
BASE_URL=https://www.saucedemo.com/
USERNAME=standard_user
PASSWORD=secret_sauce
```

Ensure that `.env` is included in `.gitignore` to prevent committing credentials.

## 8. Test Execution Commands

**Run all test cases:**

```bash
npx playwright test
```

**Run tests in headed mode:**

```bash
npx playwright test --headed
```

**Run tests in debug mode:**

```bash
npx playwright test --debug
```

**Run a specific test file:**

```bash
npx playwright test tests/login.spec.ts
```

**Run smoke tests:**

```bash
npx playwright test --grep @smoke
```

**Run tests in Chromium:**

```bash
npx playwright test --project=chromium
```

## 9. Test Reports

Generate and view the HTML report:

```bash
npx playwright show-report
```

The Playwright HTML report provides:

- Passed test cases.
- Failed test cases.
- Test execution duration.
- Error details.
- Screenshots.
- Test execution videos.

## 10. Git Workflow

Initialize Git:

```bash
git init
```

Check modified files:

```bash
git status
```

Stage changes:

```bash
git add .
```

Commit changes:

```bash
git commit -m "Complete Playwright TypeScript automation framework"
```

Push changes:

```bash
git push origin main
```

## 11. Project Summary

This project demonstrates the implementation of an end-to-end web automation framework using Playwright and TypeScript.

It covers:

- Page Object Model (POM).
- Reusable page classes and methods.
- Locator strategies.
- Asynchronous programming using async/await.
- Test organization and execution.
- Test data management.
- Assertions and validations.
- Environment variable management.
- HTML reporting.
- Git version control.

**Framework:** Playwright + TypeScript

**Design Pattern:** Page Object Model (POM)

**Application Under Test:** SauceDemo

**Testing Type:** End-to-End UI Automation
