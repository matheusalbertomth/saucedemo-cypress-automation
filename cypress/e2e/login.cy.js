describe('Funcionalidade Login', () => {

    it('CT-01 - Login com sucesso', () => {
  
      cy.login('standard_user', 'secret_sauce')
  
      cy.url().should('include', '/inventory.html')
  
      cy.contains('Products').should('be.visible')
    })
  
    it('CT-02 - Login com credenciais inválidas', () => {
  
      cy.login('invalid_user', 'invalid_password')
  
      cy.get('[data-test="error"]')
        .should('be.visible')
        .and(
          'contain',
          'Epic sadface: Username and password do not match any user in this service'
        )
    })
  
  })