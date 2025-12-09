import connection from "../database/conecction.js";
import jwt from "jsonwebtoken";

const postLogin = async (req, res) => {
    const { usuario, senha } = req.body;

    try {
        // Validação dos campos
        if (!usuario || !senha) {
            return res.status(400).json({ error: "Usuário e senha são obrigatórios" });
        }

        // Verifica se o JWT_SECRET está correto
        if (!process.env.JWT_SECRET) {
            console.error("ERRO: JWT_SECRET NÃO ENCONTRADO");
            return res.status(500).json({
                erro: "Configuração do servidor incorreta (JWT_SECRET faltando)"
            });
        }

        const pol = await connection();

        const retornaUsuario = await pol.request()
            .input('usuario', usuario.trim())
            .input('senha', senha.trim())
            .query(`
                SELECT *
                FROM CONTROLE_COLETORES_USUARIOS
                WHERE LTRIM(RTRIM(USUARIO)) = LTRIM(RTRIM(@usuario))
                AND   LTRIM(RTRIM(SENHA))  = LTRIM(RTRIM(@senha))
            `);

        // Caso usuário não exista
        if (retornaUsuario.recordset.length === 0) {
            return res.status(400).json({ erro: "Usuário ou senha inválidos" });
        }

        const user = retornaUsuario.recordset[0];

        // Payload do token
        const payload = {
            usuario: user.USUARIO,
            tipo_usuario: user.TIPO_USUARIO
        };

        let token;

        try {
            // Criação do Token JWT
            token = jwt.sign(
                payload,
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES || "8h" } // GARANTIDO
            );
        } catch (e) {
            console.error("Erro ao gerar token:", e);
            return res.status(500).json({ erro: "Falha ao gerar token JWT" });
        }

        // Retorno final SEM TRAVAR
        return res.status(200).json({
            success: "Login realizado",
            token,
            usuario: user.USUARIO,
            tipo_usuario: user.TIPO_USUARIO
        });

    } catch (err) {
        console.error("Erro no login:", err);
        return res.status(500).json({ erro: "Erro interno no servidor" });
    }
};

export default postLogin;
