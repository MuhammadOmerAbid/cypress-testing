describe('SauceDemo UI Tests', () => {

  // =========================================
  // LOGIN TEST 1 - VALID LOGIN
  // =========================================
  it('Login with valid credentials', () => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.url().should('include', '/inventory')
    cy.get('.title').should('contain', 'Products')
  })


  // =========================================
  // LOGIN TEST 2 - INVALID PASSWORD
  // =========================================
  it('Login with invalid password', () => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('wrong_password')
    cy.get('#login-button').click()

    cy.get('[data-test="error"]')
      .should('be.visible')
  })


  // =========================================
  // LOGIN TEST 3 - EMPTY FIELDS
  // =========================================
  it('Login with empty fields', () => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#login-button').click()

    cy.get('[data-test="error"]')
      .should('be.visible')
  })


  // =========================================
  // NAVIGATION TEST 1 - PRODUCT DETAILS PAGE
  // =========================================
  it('Navigate to product details page', () => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.get('.inventory_item_name')
      .first()
      .click()

    cy.url().should('include', 'inventory-item')

    cy.get('.inventory_details_name')
      .should('be.visible')
  })


  // =========================================
  // NAVIGATION TEST 2 - CART PAGE
  // =========================================
  it('Navigate to cart page', () => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.get('.shopping_cart_link').click()

    cy.url().should('include', 'cart')
  })


  // =========================================
  // FORM TEST - ADD TO CART
  // =========================================
  it('Add item to cart and verify', () => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.get('.inventory_item button')
      .first()
      .click()

    cy.get('.shopping_cart_badge')
      .should('contain', '1')
  })


  // =========================================
  // BONUS TEST 1 - BUTTON VISIBILITY
  // =========================================
  it('Check Add to Cart button visibility', () => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.get('.btn_inventory')
      .first()
      .should('be.visible')
  })


  // =========================================
  // BONUS TEST 2 - DROPDOWN TEST
  // =========================================
  it('Select dropdown option and verify', () => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.get('.product_sort_container')
      .select('Price (low to high)')

    cy.get('.inventory_item_price')
      .first()
      .should('be.visible')
  })


  // =========================================
  // BONUS TEST 3 - LOGOUT TEST
  // =========================================
  it('Logout and verify login page appears', () => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.get('#react-burger-menu-btn').click()

    cy.get('#logout_sidebar_link')
      .should('be.visible')
      .click()

    cy.get('#login-button')
      .should('be.visible')
  })


  // =========================================
  // BONUS TEST 4 - SCREENSHOT TEST
  // =========================================
  it('Capture screenshot after login', () => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.screenshot('products-page')

    cy.get('.title')
      .should('contain', 'Products')
  })


  // =========================================
  // BONUS TEST 5 - cy.contains() TEST
  // =========================================
  it('Find product using cy.contains()', () => {
    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.contains('Sauce Labs Backpack')
      .should('be.visible')
  })

})