
// cypress/pages/AuthPage.js
export class AuthPage {
  // Cadastro com opção de esperar ou não a tela de "Enter Account Information"
  preencherCadastro(nome, email, { esperaConta = true } = {}) {
    cy.get('input[data-qa="signup-name"]').clear().type(nome);
    cy.get('input[data-qa="signup-email"]').clear().type(email);
    cy.get('button[data-qa="signup-button"]').click();
    if (esperaConta) {
      cy.contains('Enter Account Information', { timeout: 20000 }).should('be.visible');
    }
  }

  preencherDetalhesConta(usuario) {
    cy.contains('Enter Account Information', { timeout: 20000 }).should('be.visible');
    cy.get('#id_gender1').check({ force: true });
    cy.get('#password').type(usuario.senha);
    cy.get('#days').select('10');
    cy.get('#months').select('June');
    cy.get('#years').select('1995');
    cy.get('#newsletter').check({ force: true });
    cy.get('#optin').check({ force: true });

    const [nome, sobrenome] = usuario.nome.split(' ');
    cy.get('#first_name').type(nome);
    cy.get('#last_name').type(sobrenome || 'QA');
    cy.get('#company').type(usuario.empresa);
    cy.get('#address1').type(usuario.endereco1);
    cy.get('#address2').type(usuario.endereco2);
    cy.get('#country').select(usuario.pais);
    cy.get('#state').type(usuario.estado);
    cy.get('#city').type(usuario.cidade);
    cy.get('#zipcode').type(usuario.cep);
    cy.get('#mobile_number').type(usuario.celular);
    cy.get('button[data-qa="create-account"]').click();
  }

  validarContaCriada() { cy.contains('Account Created!').should('be.visible'); }
  continuarDepoisCriar() { cy.contains('a, button', 'Continue').click({ force: true }); }

  preencherLogin(email, senha) {
    cy.get('input[data-qa="login-email"]').clear().type(email);
    cy.get('input[data-qa="login-password"]').clear().type(senha);
    cy.get('button[data-qa="login-button"]').click();
  }

  validarLogadoComo(nome) { cy.contains('Logged in as', { timeout: 15000 }).should('be.visible').and('contain.text', (nome || '').split(' ')[0]); }
  sair() {
    cy.get('header, .navbar, .shop-menu').first().contains('Logout', { timeout: 15000 }).click({ force: true });
  }
  validarErroLogin() { cy.contains('Your email or password is incorrect!').should('be.visible'); }
  validarEmailExistente() { cy.contains('Email Address already exist!').should('be.visible'); }
}
