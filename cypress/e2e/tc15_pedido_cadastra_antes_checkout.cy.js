
// cypress/e2e/tc15_pedido_cadastra_antes_checkout.cy.js
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

const home = new HomePage();
const auth = new AuthPage();
const produtos = new ProductsPage();
const carrinho = new CartPage();
const checkout = new CheckoutPage();

describe('TC15 - Pedido: cadastrar antes do checkout', () => {
  it('deve cadastrar, adicionar produto e concluir pedido', () => {
    const usuarioChain = cy.gerarUsuario();

    home.visitar();
    home.irParaSignupLogin();

    usuarioChain.then((u) => {
      auth.preencherCadastro(u.nome, u.email);
      auth.preencherDetalhesConta(u);
      auth.validarContaCriada();
      auth.continuarDepoisCriar();
      auth.validarLogadoComo(u.nome);

      home.irParaProducts();
      produtos.adicionarPrimeiroAoCarrinho();
      cy.contains('View Cart', { timeout: 15000 }).scrollIntoView().click({ force: true });

      carrinho.validarItens();
      carrinho.prosseguirCheckout();

      cy.contains('Address Details', { timeout: 15000 }).should('be.visible');
      cy.contains('Review Your Order', { timeout: 15000 }).should('be.visible');

      checkout.realizarPedido();
      checkout.preencherPagamento({
        nomeCartao: Cypress.env('CARTAO_NOME'),
        numero: Cypress.env('CARTAO_NUMERO'),
        cvc: Cypress.env('CARTAO_CVC'),
        mes: Cypress.env('CARTAO_MES'),
        ano: Cypress.env('CARTAO_ANO')
      });
      checkout.validarPedidoSucesso();

      carrinho.abrir();
      carrinho.removerTodos();
      cy.allure().tag('checkout', 'pedido');
    });
  });
});
