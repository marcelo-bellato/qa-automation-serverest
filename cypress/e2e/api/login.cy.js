import { createUserData } from '../../utils/userFactory';

describe('Login API', () => {

    it('deve realizar login com sucesso', () => {

        const user = createUserData();

        cy.createUser(user).then((createResponse) => {

            expect(createResponse.status).to.eq(201);

            cy.login(user.email, user.password).then((loginResponse) => {

                expect(loginResponse.status).to.eq(200);

                expect(loginResponse.body.message)
                    .to.eq('Login realizado com sucesso');

                expect(loginResponse.body)
                    .to.have.property('authorization');

                expect(loginResponse.body.authorization)
                    .to.be.a('string');

                expect(loginResponse.body.authorization)
                    .to.not.be.empty;

            });

        });

    });

    it('deve retornar erro para credenciais inválidas', () => {

        cy.login('usuario@qa.com', 'SenhaInvalida123').then((loginResponse) => {

            expect(loginResponse.status).to.eq(401);

            expect(loginResponse.body.message)
                .to.eq('Email e/ou senha inválidos');

        });

    });

});