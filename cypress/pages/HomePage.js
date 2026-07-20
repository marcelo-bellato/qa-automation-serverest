class HomePage {

    elements = {
        logoutButton: () => cy.get('[data-testid="logout"]')
    };

    validateHomePage() {

        cy.location('pathname', { timeout: 10000 })
            .should('eq', '/admin/home');

        this.elements.logoutButton()
            .should('be.visible');

    }

}

export default new HomePage();