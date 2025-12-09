import sql from "mssql"

const connect = {
    user: "sistema",
    password: "sql@2000",
    database: "APOIO",
    server: "10.10.0.43",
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