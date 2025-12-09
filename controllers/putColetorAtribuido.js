import connection from "../database/conecction.js";
import sql from 'mssql'

const putColetorAtribuid = async (req, res) => {
    try{
        const {CPF, COLETOR} = req.body

        const pol = await connection()

        await pol.request()
        .input("cpf",sql.NVarChar, CPF)
        .input("coletor", sql.NVarChar, COLETOR)
        .query (`
            UPDATE FUNCIONARIOS SET COLETOR_ATRIBUIDO = @coletor
            WHERE CPF = @cpf
      
        `)
        res.status(200).json({sucess: "movimentação realizada"})

    }
    catch(err){
        res.status(500).json({err: "Erro interno no servidor", msg: err})
    }
}

export default putColetorAtribuid