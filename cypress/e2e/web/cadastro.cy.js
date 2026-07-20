import CadastroPage from '../../pages/CadastroPage';
import HomePage from '../../pages/HomePage';
import { createUser } from '../../utils/userFactory';

describe('Cadastro de Usuário', () => {

  it('deve cadastrar um usuário com sucesso', () => {

    const user = createUser();

    CadastroPage.visit();
    CadastroPage.register(user);

    HomePage.validateHomePage();

  });

});