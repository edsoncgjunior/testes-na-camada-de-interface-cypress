
// cypress/support/e2e.js
import './commands';
import '@shelex/cypress-allure-plugin';

Cypress.on('uncaught:exception', () => {
  return false;
});
