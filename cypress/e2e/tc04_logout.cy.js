
// cypress/e2e/tc04_logout.cy.js
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';

const home = new HomePage();
const auth = new AuthPage();

describe('TC04 - Logout', () => {
  it('deve efetuar logout após login', () => {
    const usuarioChain = cy.gerarUsuario();

    home.visitar();
    home.irParaSignupLogin();

    usuarioChain.then((u) => {
      auth.preencherCadastro(u.nome, u.email);
      auth.preencherDetalhesConta(u);
      auth.validarContaCriada();
      auth.continuarDepoisCriar();
      auth.validarLogadoComo(u.nome);

      auth.sair();
      cy.contains('Login to your account', { timeout: 15000 }).should('be.visible');
      cy.allure().tag('logout');
    });
  });
});
