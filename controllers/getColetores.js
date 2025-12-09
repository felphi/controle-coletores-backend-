import connection from "../database/conecction.js";

const getColetores = async (req, res) => {

    try {
        const pol = await connection()

        const result = await pol.request().query('SELECT * FROM COLETORES')
        console.log(result.recordset)
        
        res.status(200).send(result.recordset)

    }
    catch(err) {
        res.status(500).json({erro: "Erro interno no servidor"})
    }
}

export default getColetores