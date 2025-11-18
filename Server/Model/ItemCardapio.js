import { mysqlTable, int, varchar, decimal } from "drizzle-orm/mysql-core";
import { restaurantes } from "./Restaurante.js";

export const cardapio = mysqlTable("cardapio", {
    id: int("id").autoincrement().primaryKey(),
    idRestaurante: int("id_restaurante").references(() => restaurantes.id).notNull(),
    nome: varchar("nome", {length: 256}).notNull(),
    descricao: varchar("descricao", {length: 256}).notNull(),
    preco: decimal("preco", {precision: 10, scale: 2}).notNull(),
});