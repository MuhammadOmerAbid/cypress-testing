Cypress End-to-End Testing Project (Task 1 & Task 2)
Project Overview

This project demonstrates End-to-End (E2E) UI automation testing using Cypress on the SauceDemo web application:

https://www.saucedemo.com

It includes both:

Task 1: Basic UI Functional Testing
Task 2: Advanced Cypress Concepts (Assertions, Aliases, Custom Commands)
 Task 1 — UI Functional Testing
 Objective

To write basic Cypress test cases for login, navigation, and form interactions.

 Covered Test Cases
 Login Tests
Valid login with correct credentials
Invalid login with wrong password
Login with empty fields validation
 Navigation Tests
Navigate to product details page
Navigate to cart page
 Functional Test
Add item to cart and verify cart update
 Bonus Tests Included
Element visibility checks
Dropdown selection test
Logout functionality test
Screenshot capture using cy.screenshot()
Text-based element selection using cy.contains()
 Key Cypress Commands Used (Task 1)
cy.visit()
cy.get()
cy.type()
cy.click()
cy.should()
cy.contains()
cy.url()
cy.screenshot()
 Task 2 — Assertions, Aliases & Custom Commands
 Objective

To practice advanced Cypress features for writing reusable and maintainable test scripts.

 Concepts Covered
 Assertions
cy.should('be.visible')
cy.should('have.text')
cy.should('have.attr')
 Negative Assertions
cy.should('not.exist')
cy.should('not.be.visible')
 Aliases
cy.get().as('aliasName')
cy.get('@aliasName') for reuse
 Custom Commands

A reusable login command was created in:

cypress/support/commands.js

Example:

Cypress.Commands.add('login', (username, password) => {
  cy.get('#user-name').type(username)
  cy.get('#password').type(password)
  cy.get('#login-button').click()
})
 beforeEach Hook

Used to avoid repeating cy.visit() in every test.

 Key Cypress Commands Used (Task 2)
cy.should()
cy.as()
cy.get('@alias')
cy.contains()
cy.visit()
cy.login() (custom command)
beforeEach()
 Project Structure
cypress/
│
├── e2e/
│   ├── task1_saucedemo.cy.js
│   ├── task2_advanced.cy.js
│
├── fixtures/
│
├── support/
│   ├── commands.js   (custom commands)
│   ├── e2e.js
│
cypress.config.js
 How to Run the Project
1️⃣ Install Dependencies
npm install
2️⃣ Open Cypress Test Runner
npx cypress open
3️⃣ Run in Headless Mode (Terminal)
npx cypress run
📸 Screenshots

Screenshots can be captured using:

cy.screenshot('test-name')

They are saved automatically inside the Cypress screenshots folder.

 Learning Outcomes

After completing this project, I learned:

How to automate UI testing using Cypress
How to write functional and advanced test cases
How to use assertions effectively
How to reuse code using custom commands
How to simplify tests using aliases
How to structure test suites professionally

 Challenges Faced

One difficulty was avoiding repetitive login code in every test. This was solved by creating a custom Cypress command. Another challenge was understanding aliases, which was resolved through practice with cy.get('@alias'). Managing different assertion types also improved my understanding of test validation strategies.

 Author

Cypress Automation Testing Assignment
Beginner QA Project (Task 1 & Task 2)

 FINAL NOTE

This project demonstrates:

Clean test structure
Beginner to intermediate Cypress skills
Real-world QA automation practices