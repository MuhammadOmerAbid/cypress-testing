describe('Task 2 - Assertions, Aliases & Custom Commands', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com')
  })


  // ✅ CUSTOM COMMAND TEST
  it('Login using custom command', () => {
    cy.login('standard_user', 'secret_sauce')

    cy.url().should('include', '/inventory')
  })


  // ✅ ASSERTION 1 - be.visible
  it('Check inventory container is visible', () => {
    cy.login('standard_user', 'secret_sauce')

    cy.get('.inventory_list')
      .should('be.visible')
  })


  // ✅ ASSERTION 2 - have.text
  it('Check page title text', () => {
    cy.login('standard_user', 'secret_sauce')

    cy.get('.title')
      .should('have.text', 'Products')
  })


  // ✅ ASSERTION 3 - have.attr
  it('Check logo has correct attribute', () => {
    cy.login('standard_user', 'secret_sauce')

    cy.get('.app_logo')
      .should('have.attr', 'class')
  })


  // ❌ NEGATIVE ASSERTION TEST
  it('Negative assertion - login button should not exist after login', () => {
    cy.login('standard_user', 'secret_sauce')

    cy.get('#login-button')
      .should('not.exist')
  })


  // ⭐ ALIAS TEST
  it('Alias practice with cart button', () => {
    cy.login('standard_user', 'secret_sauce')

    cy.get('.shopping_cart_link').as('cartBtn')

    cy.get('@cartBtn').click()

    cy.url().should('include', 'cart')
  })

})