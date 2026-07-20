import { faker } from '@faker-js/faker';

export const createUserData = (administrator = 'true') => {
  const firstName = faker.person.firstName();
  const randomNumber = faker.number.int({ min: 1000, max: 9999 });

  return {
    nome: firstName,
    email: `${firstName.toLowerCase()}${randomNumber}@qa.com`,
    password: 'Teste@123',
    administrador: administrator
  };
};