import connection from "../database/conecction.js"
import sql from 'mssql'


const postFuncionarios = async (req, res) => {
    const {
        NOME,
        CPF,
        ENCARREGADO,
        EMPRESA

    } = req.body
    try {
    const pol = await connection()

        const result = await pol.request()
        .input("nome", sql.NVarChar, NOME)
        .input("cpf", sql.NVarChar, CPF)
        .input("encarregado", sql.Bit, ENCARREGADO)
        .input("empresa", sql.NVarChar, EMPRESA)
        .query(`
            INSERT INTO FUNCIONARIOS (NOME, CPF, ENCARREGADO, EMPRESA)    
            VALUES (@nome, @cpf, @encarregado, @empresa)
        `)

        res.status(201).json({sucess: "Funcionario cadastrado"})


    }
    catch(err) {
        console.error(err)
        res.status(500).json({error: "Erro interno no servidor"})
    }

    
} 
export default postFuncionarios