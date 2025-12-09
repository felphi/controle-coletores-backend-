import connection from "../database/conecction.js";
import sql from 'mssql'

const putDevolveColetor = async(req, res) => {
    try{
        const {PATRIMONIO} = req.body

        const pol = await connection()

        await pol.request()
        .input('patrimonio', sql.NVarChar, PATRIMONIO)
        .query(`
            UPDATE COLETORES SET UTILIZANDO = 0, UTILIZADOR = 'Sem usuario', CPF = NULL, MANUTENCAO = 0
            WHERE PATRIMONIO = @patrimonio    
        `)
            console.log(PATRIMONIO)
        res.status(200).json({sucess: "Coletor atualizado com sucesso"})

    }
    catch(err){
        res.status(500).json({eror: "Houve um erro interno no servidor ", msg: err})
    }
}
export default putDevolveColetor