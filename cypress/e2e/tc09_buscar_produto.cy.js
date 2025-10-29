
// cypress/e2e/tc09_buscar_produto.cy.js
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';

const home = new HomePage();
const produtos = new ProductsPage();

describe('TC09 - Buscar produto', () => {
  it('deve buscar e exibir resultados', () => {
    const termo = Cypress.env('PRODUTO_BUSCA');
    home.visitar();
    home.irParaProducts();
    produtos.buscar(termo);
    produtos.validarResultados(termo);
    cy.allure().tag('busca');
  });
});
