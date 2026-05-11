describe('Checkout', () => {

    beforeEach(() => {
  
      cy.login('standard_user', 'secret_sauce')
  
      cy.addProductToCart()
  
      cy.get('.shopping_cart_link').click()
    })
  
    it('CT-04 - Realizar checkout completo (Happy Path)', () => {
  
      cy.get('[data-test="checkout"]').click()
  
      cy.get('[data-test="firstName"]').type('Matheus')
      cy.get('[data-test="lastName"]').type('Alberto')
      cy.get('[data-test="postalCode"]').type('88160-000')
  
      cy.get('[data-test="continue"]').click()
  
      cy.get('[data-test="finish"]').click()
  
      cy.contains('Thank you for your order!')
        .should('be.visible')
    })
  
    it('CT-05 - Validar valores no checkout', () => {
  
      cy.get('[data-test="checkout"]').click()
  
      cy.get('[data-test="firstName"]').type('Matheus')
      cy.get('[data-test="lastName"]').type('Alberto')
      cy.get('[data-test="postalCode"]').type('88160-000')
  
      cy.get('[data-test="continue"]').click()
  
      cy.get('.summary_subtotal_label')
        .should('contain', 'Item total: $29.99')
  
      cy.get('.summary_tax_label')
        .should('contain', 'Tax: $2.40')
  
      cy.get('.summary_total_label')
        .should('contain', 'Total: $32.39')
    })
  
    it('CT-06 - Validar checkout sem preenchimento obrigatório', () => {
  
      cy.get('[data-test="checkout"]').click()
  
      cy.get('[data-test="continue"]').click()
  
      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', 'Error: First Name is required')
    })
  
  })