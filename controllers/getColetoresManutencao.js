import connection from "../database/conecction.js";

const getColetoresSemManutencao = async (req, res) => {
    
    try{
            const pol = await connection()

            const result = await pol.request()
            .query(`
                    SELECT 
                NUMERO_SERIE,
                PATRIMONIO,
                ULTIMA_UTILIZACAO
            FROM COLETORES
            WHERE MANUTENCAO = 0     
        `)

        res.status(200).json(result.recordset)

    }
    catch(err) {
        console.error(err)
        res.status(500).json({error: "Houve um erro interno no servidor"})
    }


}

export default getColetoresSemManutencao