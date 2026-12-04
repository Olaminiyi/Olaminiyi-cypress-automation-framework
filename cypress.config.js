
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com", // define the application url
    specPattern: "cypress/e2e/**/*.cy.js", // Tells Cypress where to find test specification files.
    supportFile: "cypress/support/e2e.js", // Identifies the file loaded before E2E tests.

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
