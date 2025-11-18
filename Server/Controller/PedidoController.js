import * as PedidoService from "../Service/PedidoService.js";

export async function handleCriarPedido(req, res) {
    const {idCliente, idRestaurante, itens, enderecoEntrega} = req.body;

    if (!enderecoEntrega) {
            return res.status(400).json({error: "Endereço de entrega é obrigatório"});
        }
        
    try {    
        const resultado = await PedidoService.criarPedido(idCliente, idRestaurante, itens, enderecoEntrega);
        return res.status(201).json({
            message: "Pedido criado com sucesso",
            pedido: resultado
        });
    } catch (error) {
        console.error("Erro ao criar pedido: ", error);
        return res.status(500).json({error: error.message});
    }
}

export async function handleBuscarPedido(req, res) {
    const pedidoId = parseInt(req.params.idPedido);

    if (isNaN(pedidoId)) {
        return res.status(400).json({error: "ID do pedido inválido"});
    }

    try {
        const pedido = await PedidoService.buscarPedidoCompleto(pedidoId);
        return res.status(200).json(pedido);
    } catch (error) {
        console.error("Erro ao buscar pedido: ", error);
        if (error.message.includes("não encontrado")) {
            return res.status(404).json({error: error.message});
        }
        return res.status(500).json({error: "Falha interna ao buscar pedido"});
    }
}

export async function handleAtualizarStatus(req, res) {
    const pedidoId = parseInt(req.params.idPedido);
    const {novoStatus} = req.body;

    if (!novoStatus) {
        return res.status(400).json({error: "O campo 'novoStatus' é obrigatório"});
    }

    try {
        const resultado = await PedidoService.atualizarStatusPedido(pedidoId, novoStatus);
        return res.status(200).json({
            message: `Status do pedido ${resultado.id} atualizado para ${resultado.status}`,
            status: resultado.status
        });
    } catch (error) {
        console.error("Erro ao atualizar status: ", error);
        if (error.message.includes("não encontrado")) {
            return res.status(404).json({error: error.message});
        }
        return res.status(400).json({error: "Status inválido ou falha na atualização"});
    }
}

export async function handleExcluirPedido(req, res) {
    const pedidoId = parseInt(req.params.idPedido);

    if (isNaN(pedidoId)) {
        return res.status(400).json({error: "ID do pedido inválido"});
    }

    try {
        await PedidoService.excluirPedido(pedidoId);
        return res.status(204).send();
    } catch (error) {
        console.error("Erro ao excluir pedido: ", error);
        return res.status(500).json({error: "Falha ao excluir pedido"});
    }
}

export async function handleListarPedidosRestaurante(req, res) {
    const idRestaurante = parseInt(req.params.idRestaurante);

    if (isNaN(idRestaurante)) {
        return res.status(400).json({error: "ID do restaurante inválido"});
    }

    try {
        const pedidos = await PedidoService.buscarPedidosPorRestaurante(idRestaurante);
        return res.status(200).json(pedidos);
    } catch (error) {
        console.error("Erro ao buscar pedidos: ", error);
        return res.status(500).json({error: "Erro interno ao buscar pedidos"});
    }
}