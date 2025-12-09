import connection from "../database/conecction.js";

const getColetoresUtilizados = async (req, res) => {
    try{ 
        const pol = await connection()

        const response = await pol.request().query(`
            SELECT * FROM COLETORES WHERE UTILIZANDO = 1 AND UTILIZADOR <> ''
        `)
        res.status(200).json(response.recordset)
    }
    catch(err) {
        res.status(500).json({error: "Erro interno no servidor", msg: err})
    }
}

export default getColetoresUtilizados