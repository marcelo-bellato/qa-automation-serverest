const apiUrl = Cypress.env('apiUrl');

/* ==========================
   Users Commands
========================== */

Cypress.Commands.add('createUser', (user) => {
  return cy.request({
    method: 'POST',
    url: `${apiUrl}/usuarios`,
    body: user
  });
});

Cypress.Commands.add('getUser', (userId) => {
  return cy.request({
    method: 'GET',
    url: `${apiUrl}/usuarios/${userId}`,
    failOnStatusCode: false
  });
});

Cypress.Commands.add('deleteUser', (userId) => {
  return cy.request({
    method: 'DELETE',
    url: `${apiUrl}/usuarios/${userId}`,
    failOnStatusCode: false
  });
});

/* ==========================
   Authentication Commands
========================== */

Cypress.Commands.add('login', (email, password) => {
  return cy.request({
    method: 'POST',
    url: `${apiUrl}/login`,
    body: {
      email,
      password
    },
    failOnStatusCode: false
  });
});