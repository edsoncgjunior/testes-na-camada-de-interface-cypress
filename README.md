
# 🧪 Automação de Testes na Camada de Interface (Web) — Automation Exercise

Este projeto automatiza os principais fluxos de interface do site [Automation Exercise](https://automationexercise.com), utilizando **Cypress** para execução de testes E2E e **Allure Reports** para geração de relatórios interativos.

O objetivo é demonstrar **boas práticas de automação de testes**, **estrutura de Page Objects**, **parametrização de dados e ambiente**, e **integração contínua via GitHub Actions**.

---

## 📋 Índice

- [Arquitetura do Projeto](#arquitetura-do-projeto)
- [Tecnologias e Ferramentas](#tecnologias-e-ferramentas)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Instalação e Execução Local](#instalação-e-execução-local)
- [Relatórios Allure](#relatórios-allure)
- [Integração Contínua (GitHub Actions)](#integração-contínua-github-actions)
- [Cenários de Teste](#cenários-de-teste)
- [Boas Práticas Aplicadas](#boas-práticas-aplicadas)
- [Autor](#autor)

---

## 🏗️ Arquitetura do Projeto

O projeto segue o **modelo Page Object Pattern (POM)** para garantir manutenção e escalabilidade dos testes.

Cada página do sistema possui sua respectiva classe em `/cypress/pages`, isolando a lógica de interação com os elementos da interface.

Os testes estão organizados em `/cypress/e2e`, onde cada arquivo corresponde a um caso de uso validado.

---

## ⚙️ Tecnologias e Ferramentas

| Categoria | Tecnologia | Descrição |
|------------|-------------|-----------|
| Linguagem | **JavaScript (ES6+)** | Base para os testes e configuração |
| Framework de Testes | **Cypress 13+** | Execução dos testes E2E e UI |
| Relatórios | **Allure Reporter** | Relatórios interativos e rastreáveis |
| Integração Contínua | **GitHub Actions** | Execução automática dos testes no pipeline |
| Gerenciador de Pacotes | **npm** | Instalação e versionamento de dependências |
| Organização de Código | **Page Object Pattern** | Reuso e isolamento da lógica de UI |

---

## 📁 Estrutura de Pastas

```
📦 testes-na-camada-de-interface-cypress
 ┣ 📂 cypress
 ┃ ┣ 📂 e2e               # Casos de teste
 ┃ ┣ 📂 pages             # Páginas (Page Objects)
 ┃ ┣ 📂 support           # Comandos e hooks globais
 ┃ ┗ 📂 fixtures          # Massa de dados e mocks
 ┣ 📂 .github/workflows   # Pipeline de CI (GitHub Actions)
 ┣ 📜 package.json        # Dependências e scripts
 ┣ 📜 cypress.config.js   # Configuração principal do Cypress
 ┣ 📜 .gitignore          # Arquivos ignorados no repositório
 ┗ 📜 README.md           # Este documento
```

---

## 💻 Instalação e Execução Local

> ⚠️ Pré-requisitos:
> - Node.js 20+
> - npm 10+
> - Google Chrome instalado

### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/edsoncgjunior/testes-na-camada-de-interface-cypress
cd testes-na-camada-de-interface-cypress
```

### 2️⃣ Instalar as dependências
```bash
npm ci
```

### 3️⃣ Executar os testes (modo headless)
```bash
npm run cy:run
```

### 4️⃣ Executar com interface interativa (modo visual)
```bash
npm run cy:open
```

---

## 📊 Relatórios Allure

Após a execução, gere o relatório Allure com:

```bash
npm run allure:generate
npm run allure:open
```

O relatório será gerado em:
```
allure-report/index.html
```

Exemplo de métricas exibidas:
- Total de testes executados
- Tempo médio por teste
- Screenshots e vídeos (automáticos)
- Histórico de execuções (CI/CD)

---

## 🔁 Integração Contínua (GitHub Actions)

O projeto inclui um pipeline YAML pronto (`.github/workflows/ci.yml`) com:

- Instalação automática via `npm ci`
- Execução dos testes no navegador Chrome
- Geração de relatórios Allure
- Upload automático de vídeos, screenshots e relatórios como artefatos
- Compatibilidade com GitHub Pages (para publicação dos relatórios)

### Execução automática:
- A cada `push` ou `pull request` na branch `main`

---

## ✅ Cenários de Teste

| Código | Caso de Teste | Status |
|--------|----------------|--------|
| **TC01** | Cadastrar usuário com sucesso | ✅ |
| **TC02** | Login válido | ✅ |
| **TC03** | Login inválido | ✅ |
| **TC04** | Logout após login | ✅ |
| **TC05** | Cadastrar e-mail existente | ✅ |
| **TC06** | Enviar formulário de contato | ✅ |
| **TC08** | Listar e detalhar produtos | ✅ |
| **TC09** | Buscar produto por nome | ✅ |
| **TC10** | Assinar newsletter na home | ✅ |
| **TC15** | Cadastrar antes do checkout e concluir pedido | ✅ |

> Todos os cenários foram validados com tempo médio de execução < 3 minutos no pipeline CI.

---

## 🌱 Boas Práticas Aplicadas

- ✅ Page Object Pattern (reuso e legibilidade)  
- ✅ Parametrização de dados e ambiente (`cypress.env.json` e variáveis de CI)  
- ✅ Relatórios Allure automáticos  
- ✅ Execução paralela no GitHub Actions  
- ✅ Seletores robustos e sem dependência de CSS dinâmico  
- ✅ Testes independentes e idempotentes  

---

## 👨‍💻 Autor

**Edson Castro Guimarães Júnior**  