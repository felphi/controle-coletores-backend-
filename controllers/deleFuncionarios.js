import connection from "../database/conecction.js";
import sql from 'mssql'


const deleteFuncionarios = async (req,res) => {
     const {cpf} = req.params

    try {
        const pol = await connection()

        const result = pol.request()
        .input("CPF", sql.NVarChar, cpf)
        .query(`
            DELETE FROM FUNCIONARIOS 
            WHERE CPF = @CPF    
        `)
        
        res.status(201).json({sucess: "Funcionario excluido"})

    }
    catch(err) {

        console.error(err)
        res.status(500).json({error: "Erro interno no servidor"})
    }
}

export default deleteFuncionarios