import * as users from './Users.js';
import * as clientes from './Cliente.js';
import * as funcionarios from './Funcionario.js';
import * as restaurantes from './Restaurante.js';
import * as cardapio from './ItemCardapio.js';
import * as pedidos from './Pedido.js';
import * as itensPedido from './ItemPedido.js';

export const schemas = {
    ...users,
    ...clientes,
    ...funcionarios,
    ...restaurantes,
    ...cardapio,
    ...pedidos,
    ...itensPedido,
};