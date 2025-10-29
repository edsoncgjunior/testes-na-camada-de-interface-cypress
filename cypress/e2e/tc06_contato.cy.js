
// cypress/e2e/tc06_contato.cy.js
import { HomePage } from '../pages/HomePage';
import { ContactPage } from '../pages/ContactPage';

const home = new HomePage();
const contato = new ContactPage();

describe('TC06 - Formulário de contato', () => {
  it('deve enviar o formulário com sucesso', () => {
    home.visitar();
    contato.abrir();
    contato.preencherFormulario({
      nome: 'Edson QA',
      email: 'edson@example.com',
      assunto: 'Teste de contato',
      mensagem: 'Mensagem automatizada via Cypress.'
    });
    contato.enviar();
    contato.validarSucesso();
    cy.allure().tag('contato');
  });
});
