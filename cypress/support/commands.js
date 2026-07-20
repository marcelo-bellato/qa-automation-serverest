const apiUrl = Cypress.env('apiUrl');

const usersUrl = `${apiUrl}/usuarios`;
const loginUrl = `${apiUrl}/login`;

// ==========================
// Users Commands
// ==========================

Cypress.Commands.add('createUser', (user) => {
    return cy.request({
        method: 'POST',
        url: usersUrl,
        body: user,
        failOnStatusCode: false
    });
});

Cypress.Commands.add('getUser', (userId) => {
    return cy.request({
        method: 'GET',
        url: `${usersUrl}/${userId}`,
        failOnStatusCode: false
    });
});

Cypress.Commands.add('deleteUser', (userId) => {
    return cy.request({
        method: 'DELETE',
        url: `${usersUrl}/${userId}`,
        failOnStatusCode: false
    });
});

// ==========================
// Authentication Commands
// ==========================

Cypress.Commands.add('login', (email, password) => {
    return cy.request({
        method: 'POST',
        url: loginUrl,
        body: {
            email,
            password
        },
        failOnStatusCode: false
    });
});