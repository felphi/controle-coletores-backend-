import connection from "../database/conecction.js";
import sql from 'mssql'

const putRemoveColeorFuncionario = async (req, res) => {
    try{
        const {CPF} = req.body

        const pol = await connection()
        
        await pol.request()
        .input('cpf', sql.NVarChar, CPF)
        .query(`
            UPDATE FUNCIONARIOS SET COLETOR_ATRIBUIDO = null
            WHERE CPF = @cpf
        `)
        res.status(200).json({sucess: "Coletor removido"})
    }
    catch(err) {
        res.status(500).json({error: "Erro interno no servidor", msg: err})
    }
} 
export default putRemoveColeorFuncionario