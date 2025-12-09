import express from 'express'
import routes from './routes/routes.js'
import cors from 'cors'
import dotenv from 'dotenv'


const server = express()
server.use(express.json())
server.use(cors())

server.listen('3000')
console.log("Servidor rodando na porta 3000")

server.use(routes)
dotenv.config()