import connection from "../database/conecction.js";
import sql from 'mssql'

const postColetores = async (req, res) => {
    try {       
        const {
            NUMERO_SERIE,
            PATRIMONIO, 
            USUARIO_COL,
            UTILIZADOR,
            AREA_ATUACAO,
            ULTIMA_UTILIZACAO,
            ULTIMA_MANUTENCAO,
            MANUTENCAO,
            UTILIZANDO
        } = req.body
        console.log(req.body)
        const pol = await connection()
       
        const result = await pol.request()
        .input("numero_serie",sql.NVarChar, NUMERO_SERIE )
        .input("patrimonio",sql.NVarChar, PATRIMONIO)
        .input("usuario_col",sql.NVarChar, USUARIO_COL)
        .input("utilizador",sql.NVarChar, UTILIZADOR)
        .input("area_atuacao",sql.NVarChar, AREA_ATUACAO)
        .input("ultima_utilizacao",sql.DateTime, ULTIMA_UTILIZACAO)
        .input("ultima_manutencao",sql.DateTime, ULTIMA_MANUTENCAO)
        .input("manutencao",sql.Bit, MANUTENCAO)
        .input("utilizando", sql.Bit, UTILIZANDO)
        .query(`
               INSERT INTO COLETORES (NUMERO_SERIE, PATRIMONIO, USUARIO_COL, UTILIZADOR, AREA_ATUACAO,
                    ULTIMA_UTILIZACAO, ULTIMA_MANUTENCAO, MANUTENCAO, UTILIZANDO)
                    VALUES (@numero_serie, @patrimonio, @usuario_col, @utilizador, @area_atuacao,
                    @ultima_utilizacao, @ultima_manutencao, @manutencao, @utilizando)
                `)

        return res.status(201).json({Sucess: "Coletor inserido com sucesso"})

    }
    catch(err) {
        console.error(err)
        return res.status(500).json({error: "Erro interno no servidor"})
        

    }
}

export default postColetores