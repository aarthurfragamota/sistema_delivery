import { mysqlTable, int, text, varchar } from "drizzle-orm/mysql-core";

export const restaurantes = mysqlTable("restaurantes", {
    id: int("id").autoincrement().primaryKey(),
    nome: varchar("nome", {length: 256}).unique().notNull(),
    tipoCozinha: varchar("tipo_cozinha", {length: 100}).notNull(),
    telefone: varchar("telefone", {length: 20}).unique().notNull(),
});