
// cypress/e2e/tc03_login_invalido.cy.js
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';

const home = new HomePage();
const auth = new AuthPage();

describe('TC03 - Login inválido', () => {
  it('deve exibir erro ao informar credenciais erradas', () => {
    home.visitar();
    home.irParaSignupLogin();
    auth.preencherLogin('invalido@example.com', 'Errada@000');
    auth.validarErroLogin();
    cy.allure().tag('login', 'negativo');
  });
});
