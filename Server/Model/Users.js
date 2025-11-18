import { mysqlTable, int, timestamp, varchar, mysqlEnum } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";
import { clientes } from "./Cliente.js";
import { funcionarios } from "./Funcionario.js";

export const users = mysqlTable("users", {
    id: int("id").autoincrement().primaryKey(),
    email: varchar("email", {length: 256}).unique().notNull(),
    senha: varchar("senha", {length: 256}).notNull(),
    cargo: mysqlEnum('cargo', ['cliente', 'admin', 'atendente']).notNull(),
    createdAt: timestamp("criado_em").defaultNow(),
});

export const relacionamentoUsers = relations(users, ({one}) => ({
    cliente: one(clientes, {
        fields: [users.id],
        references: [clientes.id],
    }),

    funcionario: one(funcionarios, {
        fields: [users.id],
        references: [funcionarios.id],
    }),
}));