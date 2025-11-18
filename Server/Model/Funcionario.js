import { mysqlTable, int, text, varchar } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";
import { users } from "./Users.js";

export const funcionarios = mysqlTable("funcionarios", {
    id: int("user_id").references(() => users.id, {onDelete: 'cascade'}).notNull().primaryKey(),
    nome: varchar("nome", {length: 100}).notNull(),
});

export const relacionamentoFuncionarios = relations(funcionarios, ({one}) => ({
    user: one(users, {
        fields: [funcionarios.id],
        references: [users.id],
    }),
}));