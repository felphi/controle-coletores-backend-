import sql from "mssql"

//banco fictiocio - necessario alterar para propria necessidade
const connect = {
    user: "master",
    password: "sql@2000",
    database: "APOIO",
    server: "localhost",
    options: {
         trustServerCertificate: true
    }

}


const connection = async () => {
    try {
       const connectDb = await sql.connect(connect)
        console.log('Conexão bem sucedida')
        return connectDb
    }
    catch(err) {
        console.log("Não foi possivel conectar erro:")
        console.log(err)
    }
}


export default connection
