import connection from "../database/conecction.js";

const getFuncionariosSemColetor = async (req, res) => {
    try{
        const pol = await connection()

        const result = await pol.request()
        .query(`
            SELECT * FROM FUNCIONARIOS
            WHERE COLETOR_ATRIBUIDO IS NULL
        `)
        
        res.status(200).json(result.recordset)
    }
    catch(err) {
        console.error(err)
        res.status(500).json({error: "Houve um erro interno no servidor"})
    }
   
}

export default getFuncionariosSemColetor