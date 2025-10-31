interface User {
  id: number;
  name: string;
  email: string;
}

function greetUserNative(user: User): string {
  return `Olá, ${user.name}! Seu email é ${user.email}`;
}

const userNative: User = {
  id: 1,
  name: 'Pedro',
  email: 'pedro@example.com'
};

console.log(greetUserNative(userNative));
