import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const result = dotenv.config({ path: path.resolve(__dirname, '.env') });

if (result.error) {
    console.error("Erro ao carregar o arquivo .env:", result.error);
} else {
    console.log("Arquivo .env carregado.");
}

console.log("Iniciando o servidor");
const { default: Server } = await import('./Server.js');

const server = new Server();
server.listen();