
// cypress/e2e/tc01_cadastrar_usuario.cy.js
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';

const home = new HomePage();
const auth = new AuthPage();

describe('TC01 - Cadastrar usuário', () => {
  it('deve cadastrar um novo usuário com sucesso', () => {
    const usuarioChain = cy.gerarUsuario();

    home.visitar();
    home.validarHomeVisivel();
    home.irParaSignupLogin();

    usuarioChain.then((u) => {
      auth.preencherCadastro(u.nome, u.email);
      auth.preencherDetalhesConta(u);
      auth.validarContaCriada();
      auth.continuarDepoisCriar();
      auth.validarLogadoComo(u.nome);
      cy.allure().tag('cadastro', 'fluxo-basico');
    });
  });
});
