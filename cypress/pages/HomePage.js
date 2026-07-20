class HomePage {

  elements = {
    logoutButton: () => cy.get('[data-testid="logout"]')
  };

  validateHomePage() {
    cy.location('pathname', { timeout: 10000 })
      .should('eq', '/home');  
  }
}

export default new HomePage();