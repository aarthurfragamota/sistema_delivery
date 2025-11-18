import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './Config/Database.js';

import PedidoRoutes from './Routes/PedidoRoutes.js';

dotenv.config();

class Server {
    constructor() {
        this.app = express();
        this.port = process.env.PORT || 3000;

        this.paths = {
            pedidos: '/api/pedidos',
        };

        this.conectarDB();
        this.middlewares();
        this.routes();
        this.handleNotFound();
    }

    async conectarDB() {
        try {
            await connectDB();
            console.log('Banco de dados conectado com sucesso');
        } catch (error) {
            console.error('Falha ao conectar ao banco de dados', error);
        }
    }

    middlewares() {
        this.app.use(cors());
        this.app.use(express.json());
        this.app.use(express.urlencoded({extended: true}));
    }

    routes() {
        this.app.use(this.paths.pedidos, PedidoRoutes);
    }

    handleNotFound() {
        this.app.use((req, res) => {
            res.status(404).json({
                erro: 'Rota não encontrada',
                caminho: req.originalUrl
            });
        });
    }

    listen() {
        this.app.listen(this.port, () => {
            console.log(`Servidor rodando na porta ${this.port}`);
        });
    }
}

export default Server