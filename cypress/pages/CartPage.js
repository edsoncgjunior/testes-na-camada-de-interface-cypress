
// cypress/pages/CartPage.js
export class CartPage {
  abrir() { cy.contains('a', 'Cart').click(); }
  validarItens() { cy.get('#cart_info, .cart_description').should('exist'); }
  prosseguirCheckout() { cy.contains('Proceed To Checkout').click({ force: true }); }
  removerTodos() {
    // Alguns fluxos limpam o carrinho automaticamente após o pedido.
    // Se não houver itens, apenas registra e segue em frente.
    cy.get('body').then(($body) => {
      const temDelete = $body.find('.cart_quantity_delete').length > 0;
      if (temDelete) {
        cy.get('.cart_quantity_delete', { timeout: 10000 })
          .click({ multiple: true, force: true });
      } else {
        cy.log('Carrinho já está vazio após o checkout.');
      }
    });
  }
}
