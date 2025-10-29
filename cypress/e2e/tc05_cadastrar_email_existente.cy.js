
// cypress/e2e/tc05_cadastrar_email_existente.cy.js
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';

const home = new HomePage();
const auth = new AuthPage();

describe('TC05 - Cadastrar com e-mail existente', () => {
  it('deve exibir erro ao cadastrar e-mail existente', () => {
    const usuarioChain = cy.gerarUsuario();

    home.visitar();
    home.irParaSignupLogin();

    usuarioChain.then((u) => {
      // cria o usuário para garantir existência
      auth.preencherCadastro(u.nome, u.email);
      auth.preencherDetalhesConta(u);
      auth.validarContaCriada();
      auth.continuarDepoisCriar();
      auth.validarLogadoComo(u.nome);
      auth.sair();

      // tenta novamente com o mesmo e-mail, mas sem esperar a tela de conta
      cy.contains('Signup / Login').click();
      auth.preencherCadastro('Edson QA', u.email, { esperaConta: false });
      auth.validarEmailExistente();
      cy.allure().tag('cadastro', 'negativo');
    });
  });
});
