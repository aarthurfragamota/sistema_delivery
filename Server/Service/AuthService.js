import { database } from "../Config/Database.js";
import * as bcrypt from "bcryptjs";
import { users, userRoleEnum } from "../Model/Users.js";
import { clientes } from "../Model/Cliente.js";
import { funcionarios } from "../Model/Funcionario.js";
import { eq, SQL } from "drizzle-orm";

const SALT_ROUNDS = 10;

export async function autenticarUsuario(email, senha) {
    const [user] = await database.select().from(users).where(eq(users.email, email)).limit(1);

    if (!user) {
        throw new Error("Credenciais inválidas");
    }

    const senhaCorreta = await bcrypt.compare(senha, user.senha);

    if (!senhaCorreta) {
        throw new Error("Credenciais inválidas");
    }

    let perfilCompletoQuery;

    if (user.cargo === 'cliente') {
        perfilCompletoQuery = database.query.users.findFirst({
            where: eq(users.id, user.id),
            with: {
                cliente: true
            }
        });
    } else if (user.cargo === 'admin' || user.cargo === 'atendente') {
        perfilCompletoQuery = database.query.users.findFirst({
            where: eq(users.id, user.id),
            with: {
                funcionario: true
            }
        });
    } else {
        perfilCompletoQuery = database.query.users.findFirst({
            where: eq(users.id, user.id)
        });
    }

    const perfilCompleto = await perfilCompletoQuery;

    if (perfilCompleto && perfilCompleto.senha) {
        delete perfilCompleto.senha;
    }

    return perfilCompleto;
}