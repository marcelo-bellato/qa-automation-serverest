import LoginPage from '../../pages/LoginPage';
import HomePage from '../../pages/HomePage';
import { createUserData } from '../../utils/userFactory';

describe('Login', () => {

    let user;

    beforeEach(() => {
        user = createUserData();

        cy.createUser(user).then((createResponse) => {
            expect(createResponse.status).to.eq(201);
        });
    });

    it('deve realizar login com sucesso', () => {

        cy.visit('/login');

        LoginPage.login(user.email, user.password);

        HomePage.validateHomePage();

    });

});