class LoginPage {

    elements = {
        emailInput: () => cy.get('[data-testid="email"]'),
        passwordInput: () => cy.get('[data-testid="senha"]'),
        loginButton: () => cy.get('[data-testid="entrar"]')
    }

    visit() {
        cy.visit('/login');
    }

    fillEmail(email) {
        this.elements.emailInput().clear().type(email);
    }

    fillPassword(password) {
        this.elements.passwordInput().clear().type(password);
    }

    clickLogin() {
        this.elements.loginButton().click();
    }

    login(email, password) {
        this.fillEmail(email);
        this.fillPassword(password);
        this.clickLogin();
    }

    validateInvalidLogin() {

        cy.contains('Email e/ou senha inválidos')
            .should('be.visible');

        cy.location('pathname')
            .should('eq', '/login');

    }

}

export default new LoginPage();