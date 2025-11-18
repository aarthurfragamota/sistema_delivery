import { mysqlTable, int, text, varchar } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";
import { users } from "./Users.js";

export const clientes = mysqlTable("clientes", {
    id: int("user_id").references(() => users.id, {onDelete: 'cascade'}).notNull().primaryKey(),
    nome: varchar("nome", {length: 100}).notNull(),
    telefone: varchar("telefone", {length: 20}).unique().notNull(),
    endereco: varchar("endereco", {length: 200}).notNull(),
});

export const relacionamentoCliente = relations(clientes, ({one}) => ({
    user: one(users, {
        fields: [clientes.id],
        references: [users.id],
    }),
}));

