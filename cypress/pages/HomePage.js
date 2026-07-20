class HomePage {

  validateHomePage() {
    cy.url().should('include', '/home');
  }

  validateLogoutButton() {
    cy.get('[data-testid="logout"]').should('be.visible');
  }

}

export default new HomePage();