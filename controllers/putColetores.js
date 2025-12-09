import connection from "../database/conecction.js";
import sql from 'mssql'
const putColetores = async (req, res) => {

    try{
        const {
        NUMERO_SERIE,
        PATRIMONIO, 
        USUARIO_COL,
        AREA_ATUACAO,
        ULTIMA_UTILIZACAO,
        ULTIMA_MANUTENCAO,
        MANUTENCAO,
        UTILIZANDO
    } = req.body

    const pol = await connection()

    const result = await pol.request()
    .input("numero_serie",sql.NVarChar, NUMERO_SERIE )
    .input("patrimonio",sql.NVarChar, PATRIMONIO)
    .input("usuario_col",sql.NVarChar, USUARIO_COL)
    .input("area_atuacao",sql.NVarChar, AREA_ATUACAO)
    .input("ultima_utilizacao",sql.DateTime, ULTIMA_UTILIZACAO)
    .input("ultima_manutencao",sql.DateTime, ULTIMA_MANUTENCAO)
    .input("manutencao",sql.Bit, MANUTENCAO)
    .input("utilizando", sql.Bit, UTILIZANDO)
    .query(`
        UPDATE COLETORES SET
            NUMERO_SERIE = COALESCE(@numero_serie, NUMERO_SERIE),
            USUARIO_COL = COALESCE(@usuario_col, USUARIO_COL),
            AREA_ATUACAO = COALESCE(@area_atuacao, AREA_ATUACAO),
            ULTIMA_UTILIZACAO = COALESCE(@ultima_utilizacao, ULTIMA_UTILIZACAO),
            ULTIMA_MANUTENCAO = COALESCE(@ultima_manutencao, ULTIMA_MANUTENCAO),
            MANUTENCAO = COALESCE(@manutencao, MANUTENCAO),
            UTILIZANDO = COALESCE(@utilizando, UTILIZANDO),
            PATRIMONIO = COALESCE(@patrimonio, PATRIMONIO)
        WHERE PATRIMONIO = @patrimonio

    `)
    res.status(200).json({sucess: "Coletor atualizado com sucesso"})


    }
    catch(err) 
    {
        console.error(err)
        res.status(500).json({error: "Erro interno no servidor"})
    }

}
export default putColetores