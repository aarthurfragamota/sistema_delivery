import { mysqlTable, int, timestamp, varchar, mysqlEnum } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";
import { itensPedido } from "./ItemPedido.js";
import { restaurantes } from "./Restaurante.js";
import { users } from "./Users.js";

export const pedidos = mysqlTable("pedidos", {
    id: int("id").autoincrement().primaryKey(),
    idCliente: int("id_cliente").references(() => users.id).notNull(),
    idRestaurante: int("id_restaurante").references(() => restaurantes.id).notNull(),
    statusPedido: mysqlEnum('status', ['em preparo', 'a caminho', 'entregue']).notNull(),
    realizadoEm: timestamp("realizado_em").defaultNow(),
})

export const relacionamentoPedidos = relations(pedidos, ({many, one}) => ({
    itens: many(itensPedido),
    cliente: one(users, {
        fields: [pedidos.idCliente],
        references: [users.id],
    }),
    restaurante: one(restaurantes, {
        fields: [pedidos.idRestaurante],
        references: [restaurantes.id],
    }),
}));

