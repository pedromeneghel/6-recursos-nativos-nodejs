async function getUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Usuários:', data);
    return data;
  } catch (error) {
    console.error('Erro ao buscar usuários:', error.message);
    throw error;
  }
}

// POST Request
async function createUser(userData) {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Usuário criado:', data);
    return data;
  } catch (error) {
    console.error('Erro ao criar usuário:', error.message);
    throw error;
  }
}

// Executar
getUsers();
createUser({ name: 'Pedro', email: 'pedro@example.com' });
