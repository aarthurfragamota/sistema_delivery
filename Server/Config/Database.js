import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { schemas } from "../Model/index.js";

console.log("Tentando conectar com URL:", process.env.DATABASE_URL);

const pool = mysql.createPool({
    uri: process.env.DATABASE_URL,
});

export const database = drizzle(pool, {
    schema: schemas,
    mode: "default"
});

export async function connectDB() {
    try {
        await pool.query('SELECT 1 + 1');
        console.log("Conexão com o MySQL estabelecida");
    } catch (error) {
        console.error("Erro ao conectar ao banco de dados: ", error);
        throw error;
    }
}