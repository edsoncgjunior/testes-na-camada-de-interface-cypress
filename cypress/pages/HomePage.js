
// cypress/pages/HomePage.js
export class HomePage {
  visitar() { cy.visit('/'); }
  validarHomeVisivel() { cy.contains('h2', 'Features Items', { timeout: 20000 }).should('be.visible'); }
  irParaSignupLogin() { cy.contains('a', 'Signup / Login').click(); }
  irParaProducts() { cy.contains('a', 'Products').click(); }
  irParaCart() { cy.contains('a', 'Cart').click(); }
  assinar(email) {
    cy.contains('Subscription', { matchCase: false }).scrollIntoView();
    cy.get("input[type='email']").last().clear().type(email);
    cy.get("button[type='submit'], #subscribe").last().click();
  }
}
