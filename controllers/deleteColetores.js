import connection from "../database/conecction.js";
import sql from "mssql";

const deleteColetores = async (req, res) => {
    try {
        const { patrimonio } = req.params;

        console.log("Recebido para deletar:", patrimonio);

        const pool = await connection();

        await pool.request()
            .input("PATRIMONIO", sql.NVarChar, patrimonio)
            .query(`
                DELETE FROM COLETORES 
                WHERE PATRIMONIO = @PATRIMONIO
            `);

        return res.status(200).json({ sucesso: "Coletor excluído" });

    } catch (err) {
        console.error("Erro ao deletar coletor:", err);
        return res.status(500).json({ erro: "Erro interno no servidor" });
    }
};

export default deleteColetores