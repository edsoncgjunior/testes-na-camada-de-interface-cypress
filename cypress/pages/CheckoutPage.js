
// cypress/pages/CheckoutPage.js
export class CheckoutPage {
  realizarPedido() { 
    cy.contains('Place Order', { timeout: 15000 }).scrollIntoView().click({ force: true }); 
  }

  preencherPagamento({ nomeCartao, numero, cvc, mes, ano }) {
    cy.get('input[name="name_on_card"]', { timeout: 15000 }).scrollIntoView().clear().type(nomeCartao);
    cy.get('input[name="card_number"]').clear().type(numero);
    cy.get('input[name="cvc"]').clear().type(cvc);
    cy.get('input[name="expiry_month"]').clear().type(mes);
    cy.get('input[name="expiry_year"]').clear().type(ano);
    cy.contains('Pay and Confirm Order', { timeout: 15000 }).scrollIntoView().click({ force: true });
  }

  validarPedidoSucesso() { 
    // Aceita diferentes mensagens/locais que o site usa
    cy.location('pathname', { timeout: 30000 }).then(() => {
      cy.contains(/(Your order has been placed successfully|Congratulations!|Order Placed)/i, { timeout: 30000 })
        .should('be.visible');
    });
  }
}
