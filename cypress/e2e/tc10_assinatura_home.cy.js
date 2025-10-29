
// cypress/e2e/tc10_assinatura_home.cy.js
import { HomePage } from '../pages/HomePage';

const home = new HomePage();

describe('TC10 - Assinatura na home', () => {
  it('deve assinar newsletter com e-mail', () => {
    home.visitar();
    const email = `sub+${Date.now()}@example.com`;
    home.assinar(email);
    cy.contains('You have been successfully subscribed!').should('be.visible');
    cy.allure().tag('assinatura');
  });
});
