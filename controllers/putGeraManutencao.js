import connection from "../database/conecction.js";
import sql from 'mssql'

const putGeraManutencao = async (req, res) => {
    try {
        const{PATRIMONIO} = req.body

        const pol = await connection()

        await pol.request()
        .input("patrimonio", sql.NVarChar, PATRIMONIO)
        .query(`
            UPDATE COLETORES SET MANUTENCAO = 1, UTILIZANDO = 1, UTILIZADOR = 'MANUTENÇÃO', ULTIMA_MANUTENCAO = GETDATE()
            WHERE PATRIMONIO = @patrimonio    
        `)

        res.status(200).json({sucess: "Movimentação de manutenção gera"})
    }
    catch(err){
        res.status(500).json({error: "Erro interno no serivdor", msg:err})
    }
}

export default putGeraManutencao