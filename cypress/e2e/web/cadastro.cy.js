import CadastroPage from '../../pages/CadastroPage';
import HomePage from '../../pages/HomePage';
import { createUserData } from '../../utils/userFactory';

describe('Cadastro de Usuário', () => {

  it('deve cadastrar um usuário com sucesso', () => {

    const user = createUserData();

    CadastroPage.visit();
    CadastroPage.register(user);

    HomePage.validateHomePage();

  });

});