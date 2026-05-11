# Automação de Testes Cypress

Projeto de automação de testes E2E utilizando Cypress no site SauceDemo.

## Tecnologias utilizadas

- Cypress
- JavaScript
- GitHub Actions

## Cenários automatizados

- Login com sucesso
- Login inválido
- Adicionar produto ao carrinho
- Checkout completo
- Validação de valores
- Validação de campos obrigatórios

## Instalação

```bash
npm install
```

## Execução local

```bash
npx cypress open
```

## Execução headless

```bash
npx cypress run
```

## Pipeline CI/CD

O projeto possui integração contínua via GitHub Actions.

Pipeline executa automaticamente:
- Push
- Pull Request

## Autor

Matheus Alberto
