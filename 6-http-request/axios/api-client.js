import axios from 'axios';

// GET Request
async function getUsers() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    console.log('Usuários:', response.data);
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar usuários:', error.message);
    throw error;
  }
}

// POST Request
async function createUser(userData) {
  try {
    const response = await axios.post(
      'https://jsonplaceholder.typicode.com/users',
      userData,
      {
        headers: {
          'Content-Type': 'application/json',
        }
      }
    );
    console.log('Usuário criado:', response.data);
    return response.data;
  } catch (error) {
    console.error('Erro ao criar usuário:', error.message);
    throw error;
  }
}

// Executar
getUsers();
createUser({ name: 'Pedro', email: 'pedro@example.com' });
