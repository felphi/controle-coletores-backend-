import connection from "../database/conecction.js";
import sql from 'mssql'

const postGeraDelete = async (req, res) => {
    const {usuario, usuario_col, patrimonio, numero_serie} = req.body

    const pol = await connection()

    await pol.request()
    .input("USUARIO", sql.NVarChar, usuario)
    .input("USUARIO_COL", sql.NVarChar, usuario_col)
    .input("PATRIMONIO", sql.NVarChar, patrimonio)
    .input("NUMERO_SERIE", sql.NVarChar,numero_serie )
    .query(`
        INSERT INTO LOG_ALTERACAO_COLETOR
        (USUARIO, USUARIO_COL, PATRIMONIO, NUMERO_SERIE, ACAO, DT_ACAO)
        VALUES 
        (@USUARIO, @USUARIO_COL, @PATRIMONIO, @NUMERO_SEIRE,'DELETE', GETDATE())
    `)
}
export default postGeraDelete