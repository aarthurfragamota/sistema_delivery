import { database } from "../Config/Database.js";
import { pedidos } from "../Model/Pedido.js";
import { itensPedido } from "../Model/ItemPedido.js";
import { cardapio } from "../Model/ItemCardapio.js";
import { eq, inArray, sql, desc } from "drizzle-orm"

function calcularSubTotal(item) {
    return parseFloat(item.precoUnitario) * item.quantidade;
}

export async function criarPedido(idCliente, idRestaurante, itens, enderecoEntregaString) {
    if (!itens || itens.length === 0) {
        throw new Error("O pedido deve conter pelo menos um item");
    }

    const idsItens = itens.map(item => item.idItemCardapio);
    const precosCardapio = await database.select({
        id: cardapio.id,
        preco: cardapio.preco
    })
    .from(cardapio)
    .where(inArray(cardapio.id, idsItens));

    const precoMap = new Map(precosCardapio.map(p => [p.id, p.preco]));

    if (precosCardapio.length !== idsItens.length) {
        throw new Error("Um ou mais itens do cardápio não são válidos");
    }

    let totalPedido = 0;
    const itensParaInserir = itens.map(item => {
        const precoUnitario = precoMap.get(item.idItemCardapio);

        const subtotal = calcularSubTotal({precoUnitario, quantidade: item.quantidade});
        totalPedido += subtotal;

        return {
            idItemCardapio: item.idItemCardapio,
            quantidade: item.quantidade,
            precoUnitario: precoUnitario,
        };
    });

    const resultado = await database.transaction(async (tx) => {
        const [novoPedido] = await tx.insert(pedidos).values({
            idCliente: idCliente,
            idResturante: idRestaurante,
            statusPedido: 'em preparo',
            valorTotal: totalPedido.toFixed(2),
            enderecoEntrega: enderecoEntregaString,
        }).returning({id: pedidos.id});

        const pedidoId = novoPedido.id;
        const itensComIdPedido = itensParaInserir.map(item => ({
            ...item,
            idPedido: pedidoId,
        }));

        await tx.insert(itensPedido).values(itensComIdPedido);
        return { pedidoId, total: totalPedido };
    });

    return resultado;
}

export async function buscarPedidoCompleto(pedidoId) {
    const pedido = await database.query.pedidos.findFirst({
        where: eq(pedidos.id, pedidoId),
        with: {
            itens: true,
        },
    });

    if (!pedido) {
        throw new Error("Pedido não encontrado");
    }
    return pedido;
}

export async function atualizarStatusPedido(pedidoId, novoStatus) {
    const [resultado] = await database.update(pedidos).set({statusPedido: novoStatus}).where(eq(pedidos.id, pedidoId)).returning({id: pedidos.id, status: pedidos.statusPedido});
    
    if (!resultado) {
        throw new Error("Pedido não encontrado para atualização");
    }
    return resultado;
}

export async function excluirPedido(pedidoId) {
    const resultado = await database.delete(pedidos).where(eq(pedidos.id, pedidoId));
    return {success: true, message: `Pedido ${pedidoId} excluido com sucesso.`};
}

export async function buscarPedidosPorRestaurante(idRestaurante) {
    const listaPedidos = await database.query.pedidos.findMany({
        where: eq(pedidos.idRestaurante, idRestaurante),
        orderBy: [desc(pedidos.realizadoEm)],
        with: {
            itens: true,
            cliente: {
                with: {
                    cliente: true
                }
            }
        }
    });
    return listaPedidos;
}