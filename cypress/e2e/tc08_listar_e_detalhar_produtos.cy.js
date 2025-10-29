
// cypress/e2e/tc08_listar_e_detalhar_produtos.cy.js
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';

const home = new HomePage();
const produtos = new ProductsPage();

describe('TC08 - Listar produtos e ver detalhes', () => {
  it('deve listar e abrir detalhes do primeiro produto', () => {
    home.visitar();
    home.irParaProducts();
    produtos.validarListaVisivel();
    produtos.abrirPrimeiroProduto();
    cy.contains('View Product').first().click({ force: true });
    cy.contains('Availability').should('be.visible');
    cy.contains('Condition').should('be.visible');
    cy.contains('Brand').should('be.visible');
    cy.allure().tag('produtos');
  });
});
