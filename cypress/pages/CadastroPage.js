class CadastroPage {

  elements = {
    nameInput: () => cy.get('[data-testid="nome"]'),
    emailInput: () => cy.get('[data-testid="email"]'),
    passwordInput: () => cy.get('[data-testid="password"]'),
    administratorCheckbox: () => cy.get('[data-testid="checkbox"]'),
    registerButton: () => cy.get('[data-testid="cadastrar"]')
  };

  visit() {
    cy.visit('/cadastrarusuarios');
  }

  fillName(name) {
    this.elements.nameInput().clear().type(name);
  }

  fillEmail(email) {
    this.elements.emailInput().clear().type(email);
  }

  fillPassword(password) {
    this.elements.passwordInput().clear().type(password);
  }

  checkAdministrator() {
    this.elements.administratorCheckbox().check();
  }

  clickRegister() {
    this.elements.registerButton().click();
  }

  register(user) {
    this.fillName(user.nome);
    this.fillEmail(user.email);
    this.fillPassword(user.password);
    this.clickRegister();
  }

}

export default new CadastroPage();