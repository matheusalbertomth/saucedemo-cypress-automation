Cypress.Commands.add('login', (username, password) => {
    cy.visit('/')
  
    cy.get('[data-test="username"]').type(username)
    cy.get('[data-test="password"]').type(password)
    cy.get('[data-test="login-button"]').click()
  })
  
  Cypress.Commands.add('addProductToCart', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
  })