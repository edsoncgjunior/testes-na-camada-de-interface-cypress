
// cypress/pages/ProductsPage.js
export class ProductsPage {
  validarListaVisivel() { cy.contains('All Products').should('be.visible'); }
  buscar(termo) {
    cy.get('#search_product').type(termo);
    cy.get('#submit_search').click();
  }
  validarResultados(termo) {
    cy.contains('Searched Products').should('be.visible');
    cy.contains(termo, { matchCase: false });
  }
  abrirPrimeiroProduto() { cy.get('.features_items .product-image-wrapper').first().trigger('mouseover'); }
  adicionarPrimeiroAoCarrinho() { cy.contains('Add to cart').first().click({ force: true }); }
  continuarComprando() { cy.contains('Continue Shopping').click(); }
}
