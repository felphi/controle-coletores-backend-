import connection from '../database/conecction.js'


const getFuncionarios = async (req, res) => {
    try {

        const pol = await connection()
        const result = await pol.request().query('SELECT NOME, CPF, ENCARREGADO, EMPRESA FROM FUNCIONARIOS')
        
        res.status(200).json(result.recordset)
    }
    catch(err) {
        res.status(500).json({erro: "Erro interno no servidor"})
        console.log(err)
    }
}

export default getFuncionarios