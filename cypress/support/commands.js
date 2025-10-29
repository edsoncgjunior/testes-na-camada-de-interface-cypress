
// cypress/support/commands.js
import { faker } from '@faker-js/faker';

Cypress.Commands.add('navegar', (rotulo) => {
  cy.get('header, .navbar, .shop-menu').first().contains(rotulo, { matchCase: false }).click();
});

Cypress.Commands.add('gerarUsuario', () => {
  const primeiro = faker.person.firstName();
  const ultimo = faker.person.lastName();
  const email = `edson+${Date.now()}@example.com`;
  return cy.wrap({
    nome: `${primeiro} ${ultimo}`,
    email,
    senha: 'Senha@123',
    empresa: faker.company.name(),
    endereco1: faker.location.streetAddress(),
    endereco2: faker.location.secondaryAddress(),
    pais: 'Canada',
    estado: faker.location.state(),
    cidade: faker.location.city(),
    cep: faker.location.zipCode(),
    celular: faker.phone.number('###########')
  });
});
