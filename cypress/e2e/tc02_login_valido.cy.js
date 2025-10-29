
// cypress/e2e/tc02_login_valido.cy.js
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';

const home = new HomePage();
const auth = new AuthPage();

describe('TC02 - Login válido', () => {
  it('deve logar com credenciais válidas', () => {
    // auto-suficiente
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
      cy.contains('Login to your account').should('be.visible');

      auth.preencherLogin(u.email, u.senha);
      auth.validarLogadoComo(u.nome);
      cy.allure().tag('login', 'fluxo-valido');
    });
  });
});
