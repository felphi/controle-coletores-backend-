import connection from "../database/conecction.js";

const getColetoresDiponives = async (req, res) => {
    try{
        const pol = await connection()

        const result = await pol.request()
        .query(`
            SELECT 
                NUMERO_SERIE,
                PATRIMONIO,
                ULTIMA_UTILIZACAO,
                USUARIO_COL
            FROM COLETORES
            WHERE UTILIZANDO = 0
        `)

        res.status(200).json(result.recordset)

    }
    catch(err){
        console.log("houve um erro")
        res.status(500).json({error:"Houve um erro interno no servidor"})
    }
}

export default getColetoresDiponives