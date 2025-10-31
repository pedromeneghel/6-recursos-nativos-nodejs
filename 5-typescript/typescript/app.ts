interface User {
  id: number;
  name: string;
  email: string;
}

function greetUser(user: User): string {
  return `Olá, ${user.name}! Seu email é ${user.email}`;
}

const user: User = {
  id: 1,
  name: 'Pedro',
  email: 'pedro@example.com'
};

console.log(greetUser(user));
