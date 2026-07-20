import { createUser } from '../../utils/userFactory';

describe('Login API', () => {

  it('deve realizar login com sucesso', () => {

    const user = createUser();

    cy.createUser(user).then(() => {

      cy.login(user.email, user.password).then((response) => {

        expect(response.status).to.eq(200);

        expect(response.body.message)
          .to.eq('Login realizado com sucesso');

        expect(response.body)
          .to.have.property('authorization');

        expect(response.body.authorization)
          .to.be.a('string');

        expect(response.body.authorization)
          .to.not.be.empty;

      });

    });

  });

  it('deve retornar erro para credenciais inválidas', () => {

    cy.login('usuario@qa.com', 'SenhaInvalida123').then((response) => {

      expect(response.status).to.eq(401);

      expect(response.body.message)
        .to.eq('Email e/ou senha inválidos');

    });

  });

});