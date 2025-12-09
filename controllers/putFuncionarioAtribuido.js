import connection from "../database/conecction.js";
import sql from 'mssql'   

const putFuncionarioAtribuido = async (req,res) => {
    try {
        const {COLETOR, NOME_COLABORADOR, CPF} = req.body
        const pol = await connection()

        await pol.request()
        .input("coletor", sql.NVarChar, COLETOR)
        .input("nome_colaborador", sql.NVarChar, NOME_COLABORADOR)
        .input("cpf", sql.NVarChar, CPF)
        .query(`
            UPDATE COLETORES SET UTILIZADOR = @nome_colaborador, UTILIZANDO = 1,
            ULTIMA_UTILIZACAO = GETDATE(), CPF = @cpf
            WHERE PATRIMONIO = @coletor    
        `)

        res.status(200).json({sucess: "Coletor atualizado"})
    }
    catch(err) {
        res.status(500).json({erro:"Erro interno no servidor", msg: err})
    }
}
export default putFuncionarioAtribuido