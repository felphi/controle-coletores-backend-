import connection from "../database/conecction.js";
import sql from 'mssql'

const putFuncionarios = async (req, res) => {

    try{
        const {
        NOME,
        CPF,
        ENCARREGADO,
        EMPRESA
    } = req.body

    const pol = await connection()

    const result = await pol.request()
    .input("nome", sql.NVarChar, NOME)
    .input("cpf", sql.NVarChar, CPF)
    .input("encarregado", sql.Bit, ENCARREGADO)
    .input("empresa", sql.NVarChar, EMPRESA)
    .query(`
        UPDATE FUNCIONARIOS SET 
           NOME = COALESCE(@nome, NOME),
           CPF = COALESCE(@cpf, CPF),
           ENCARREGADO = COALESCE(@encarregado, ENCARREGADO),
           EMPRESA = COALESCE(@empresa, EMPRESA)
        WHERE CPF = @cpf
    `)

    return res.status(200).json({sucess: "Dados do funcionarios atualizados"})


    }
    catch(err) 
    {
        console.error(err)
        res.status(500).json({error: "Erro interno no servidor"})
    }

}
export default putFuncionarios