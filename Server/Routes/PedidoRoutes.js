import express from 'express';
import * as PedidoController from '../Controller/PedidoController.js';

const router = express.Router();

router.get('/restaurante/:idRestaurante', PedidoController.handleListarPedidosRestaurante);
router.post('/', PedidoController.handleCriarPedido);
router.get('/:idPedido', PedidoController.handleBuscarPedido);
router.patch('/:idPedido/status', PedidoController.handleAtualizarStatus);
router.delete('/:idPedido', PedidoController.handleExcluirPedido);

export default router;