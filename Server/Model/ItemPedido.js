import { mysqlTable, int, decimal, text } from "drizzle-orm/mysql-core";
import { pedidos } from "./Pedido.js";
import { relations } from "drizzle-orm";
import { cardapio } from "./ItemCardapio.js";

export const itensPedido = mysqlTable("itens_pedido", {
    id: int("id").autoincrement().primaryKey(),
    idPedido: int("id_pedido").references(() => pedidos.id, {onDelete: 'cascade'}).notNull(),
    idItemCardapio: int("id_item_cardapio").references(() => cardapio.id, {onDelete: 'cascade'}).notNull(),
    quantidade: int("quantidade").notNull(),
    precoUnitario: decimal("preco_unitario", {precision: 10, scale: 2}).notNull(),
});

export const relacionamentoItensPedido = relations(itensPedido, ({one}) => ({
    pedido: one(pedidos, {
        fields: [itensPedido.idPedido],
        references: [pedidos.id],
    }),
}));