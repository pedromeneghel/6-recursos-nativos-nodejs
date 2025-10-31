import Database from 'better-sqlite3';

const db = new Database('mydb.db');

// Criar tabela
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL
  )
`);

// Inserir dados
const insert = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
insert.run('João Silva', 'joao@example.com');

// Consultar dados
const users = db.prepare('SELECT * FROM users').all();
console.log(users);
