
// cypress.config.js
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL || 'https://automationexercise.com',
    viewportWidth: 1366,
    viewportHeight: 768,
    video: true,
    retries: { runMode: 2, openMode: 0 },
    defaultCommandTimeout: 15000,
    pageLoadTimeout: 60000,
    setupNodeEvents(on, config) {
      require('@shelex/cypress-allure-plugin/writer')(on, config);
      return config;
    }
  },
  env: {
    allure: true,
    allureResultsPath: 'allure-results',
    allureReuseAfterSpec: true,
    EMAIL: process.env.EMAIL || 'existing@example.com',
    PASSWORD: process.env.PASSWORD || 'Senha@123',
    CARTAO_NOME: process.env.CARTAO_NOME || 'Edson Junior',
    CARTAO_NUMERO: process.env.CARTAO_NUMERO || '4111111111111111',
    CARTAO_CVC: process.env.CARTAO_CVC || '123',
    CARTAO_MES: process.env.CARTAO_MES || '12',
    CARTAO_ANO: process.env.CARTAO_ANO || '2030',
    PRODUTO_BUSCA: process.env.PRODUTO_BUSCA || 'dress'
  }
});
