import LoginPage from '../../pages/LoginPage';

describe('Login', () => {

    it('deve exibir mensagem para credenciais inválidas', () => {

        LoginPage.visit();

        LoginPage.login('usuario@qa.com', 'SenhaInvalida123');

        LoginPage.validateInvalidLogin();

    });

});