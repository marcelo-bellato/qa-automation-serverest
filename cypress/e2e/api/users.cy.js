import { createUser } from '../../utils/userFactory';

describe('Usuários API', () => {

    it('deve cadastrar um usuário com sucesso', () => {

        const user = createUser();

        cy.createUser(user).then((response) => {

            expect(response.status).to.eq(201);
            expect(response.body.message).to.eq('Cadastro realizado com sucesso');

            expect(response.body).to.have.property('_id');
            expect(response.body._id).to.be.a('string');
            expect(response.body._id).to.not.be.empty;

        });

    });

    it('deve buscar um usuário existente', () => {

        const user = createUser();

        cy.createUser(user).then((createResponse) => {

            const userId = createResponse.body._id;

            cy.getUser(userId).then((getResponse) => {

                expect(getResponse.status).to.eq(200);
                expect(getResponse.body.nome).to.eq(user.nome);
                expect(getResponse.body.email).to.eq(user.email);
                expect(getResponse.body.administrador).to.eq(user.administrador);

            });

        });

    });

    it('deve excluir um usuário', () => {

        const user = createUser();

        cy.createUser(user).then((createResponse) => {

            const userId = createResponse.body._id;

            cy.deleteUser(userId).then((deleteResponse) => {

                expect(deleteResponse.status).to.eq(200);
                expect(deleteResponse.body.message)
                    .to.eq('Registro excluído com sucesso');

            });

        });

    });

    it('deve retornar erro ao buscar um usuário excluído', () => {

        const user = createUser();

        cy.createUser(user).then((createResponse) => {

            const userId = createResponse.body._id;

            cy.deleteUser(userId).then(() => {

                cy.getUser(userId).then((response) => {

                    expect(response.status).to.eq(400);
                    expect(response.body.message).to.eq('Usuário não encontrado');

                });

            });

        });

    });

});