# playwright-course # Playwright E2E Test Automation Project

This repository contains an end-to-end (E2E) test automation project built with **Playwright** and **JavaScript**.

The automated test simulates a complete user journey in an e-commerce application including product selection, checkout, user registration, delivery details and payment completion.

The project uses the **Page Object Model (POM)** to keep the test code clean, maintainable and scalable.

---

## Tech Stack

* Playwright
* JavaScript
* Node.js
* Page Object Model (POM)
* UUID (dynamic test data)
* Git / GitHub

---

## Project Structure

page-objects/
Contains Page Object classes used to interact with different pages.

tests/
Contains the end-to-end automated test scenarios.

page-objects/data/
Contains test data such as delivery details and payment information.

playwright.config.js
Configuration file for Playwright.

package.json
Project dependencies and scripts.

---

## Test Scenario

This automated test simulates a complete e-commerce purchase flow:

1. Visit the products page
2. Sort products by price
3. Add multiple products to the basket
4. Navigate to checkout
5. Remove the cheapest product
6. Continue to checkout
7. Register a new user with dynamically generated credentials
8. Fill delivery details
9. Apply discount
10. Enter payment details
11. Complete payment

A unique email and password are generated using UUID to ensure every test run creates a new user.

---

## Running the Tests

Install dependencies:

npm install

Run tests:

npx playwright test

Run tests in UI mode:

npx playwright test --ui

Run tests in headed mode:

npx playwright test --headed

---

## Purpose of the Project

This project was created as part of my learning path toward becoming a **Software Tester / QA Automation Engineer**.

It demonstrates experience with:

* automated UI testing
* end-to-end testing
* Page Object Model structure
* Playwright automation

---

## Author

Dhiradj Ramgatie
ISTQB Certified Tester (CTFL)
