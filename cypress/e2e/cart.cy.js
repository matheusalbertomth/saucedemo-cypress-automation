describe('Carrinho de Compras', () => {

    beforeEach(() => {
      cy.login('standard_user', 'secret_sauce')
    })
  
    it('CT-03 - Adicionar produto ao carrinho', () => {
  
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
  
      cy.get('[data-test="remove-sauce-labs-backpack"]')
        .should('be.visible')
        .and('contain', 'Remove')
  
      cy.get('.shopping_cart_link').click()
  
      cy.contains('Sauce Labs Backpack')
        .should('be.visible')
    })
  
  })