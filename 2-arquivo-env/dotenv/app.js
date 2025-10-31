import dotenv from 'dotenv'
dotenv.config()

const dbHost = process.env.DB_HOST;
const dbPort = process.env.DB_PORT;
const apiKey = process.env.API_KEY;

console.log(`Conectando ao banco: ${dbHost}:${dbPort}`);
console.log(`API Key: ${apiKey}`);
