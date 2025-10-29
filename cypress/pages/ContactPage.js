
// cypress/pages/ContactPage.js
export class ContactPage {
  abrir() { cy.contains('a', 'Contact us').click(); }
  preencherFormulario({ nome, email, assunto, mensagem }) {
    cy.get('input[data-qa="name"]').type(nome);
    cy.get('input[data-qa="email"]').type(email);
    cy.get('input[data-qa="subject"]').type(assunto);
    cy.get('textarea[data-qa="message"]').type(mensagem);
  }
  enviar() { cy.contains('Submit').click({ force: true }); }
  validarSucesso() { cy.contains('Success! Your details have been submitted successfully.').should('be.visible'); }
}
