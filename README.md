# QA Automation - ServeRest

This project contains automated **Web** and **API** tests for the **ServeRest** application using **Cypress**.

The project was developed following automation best practices, including **Page Object Model (POM)**, **Custom Commands**, and the **Factory Pattern** to improve maintainability, readability, and code reuse.

---

## Technologies

- Cypress 15
- JavaScript (ES6+)
- @faker-js/faker

---

## Project Structure

```text
cypress
│
├── e2e
│   ├── api
│   │   ├── login.cy.js
│   │   └── users.cy.js
│   │
│   └── web
│       ├── cadastro.cy.js
│       ├── login.cy.js
│       └── loginInvalido.cy.js
│
├── pages
│   ├── CadastroPage.js
│   ├── HomePage.js
│   └── LoginPage.js
│
├── support
│   └── commands.js
│
└── utils
    └── userFactory.js
```

---

## Design Patterns

This project follows automation best practices:

- **Page Object Model (POM)** for UI interactions
- **Custom Cypress Commands** for reusable API requests
- **Factory Pattern** for dynamic test data generation using Faker
- Clear separation between **Web** and **API** test suites

---

## Automated Test Scenarios

### Web Tests

- User Registration
- Valid Login
- Invalid Login

### API Tests

- Create User
- Get User
- Delete User
- Valid Login
- Invalid Login

---

## Installation

Clone the repository:

```bash
git clone https://github.com/marcelo-bellato/qa-automation-serverest.git
```

Navigate to the project folder:

```bash
cd qa-automation-serverest
```

Install the dependencies:

```bash
npm install
```

---

## Running the Tests

### Open Cypress Test Runner

```bash
npm run cy:open
```

### Run all tests (Headless)

```bash
npm test
```

or

```bash
npm run cy:run
```

---

## Project Highlights

- Reusable Page Objects
- Reusable Custom Cypress Commands
- Dynamic test data generation with Faker
- Web and API automation
- Positive and negative test scenarios
- Clean and maintainable project architecture

---

## Author

**Marcelo Bellato**

Senior QA Engineer

- Test Automation
- API Testing
- Cypress
- Selenium
- Playwright