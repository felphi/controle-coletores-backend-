import connection from "../database/conecction.js";

const getUsuarios = async (req, res) => {
    try {
        const pol = await connection()
        const result = await pol.request().query('SELECT* FROM CONTROLE_COLETORES_USUARIOS')
        
        res.status(200).send(result.recordset)
    }
    catch(err) {
        res.status(500).json({erro: "Erro interno no servidor"})
    }

}

export default getUsuarios