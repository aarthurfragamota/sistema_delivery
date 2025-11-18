import * as AuthService from '../Service/AuthService.js';

export async function handleLogin(req, res) {
    const {email, senha} = req.body;

    try {
        const perfil = await AuthService.autenticarUsuario(email, senha);
        return res.status(200).json({
            message: "Login bem-sucedido",
            perfil: perfil
        });
    } catch (error) {
        if (error.message.includes("Credenciais inválidas")) {
            return res.status(401).json({error: "E-mail ou senha incorretos"});
        }
        return res.status(500).json({error: "Falha interna no servidor."});
    }
}