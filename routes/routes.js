import { Router } from "express";
import authRoutes from "../auth/authRoutes.js";

// GET
import getFuncionarios from "../controllers/getFuncionarios.js";
import getColetores from "../controllers/getColetores.js";
import getUsuarios from "../controllers/getUsuarios.js";
import getColetoresDiponives from "../controllers/getColetoresDisponives.js";
import getColetoresSemManutencao from "../controllers/getColetoresManutencao.js";
import getFuncionariosSemColetor from "../controllers/getFuncionariosSemColetor.js";
import getColetoresUtilizados from "../controllers/getColetoresUtilizados.js";

// POST
import postLogin from "../controllers/postLogin.js";
import postColetores from "../controllers/postColetores.js";
import postFuncionarios from "../controllers/postFuncionarios.js";
import postGeraDelete from "../controllers/postGeraLogDelete.js";

// PUT
import putColetores from '../controllers/putColetores.js';
import putFuncionarios from "../controllers/putFuncionarios.js";
import putColetorAtribuid from "../controllers/putColetorAtribuido.js";
import putFuncionarioAtribuido from "../controllers/putFuncionarioAtribuido.js";
import putGeraManutencao from "../controllers/putGeraManutencao.js";
import putDevolveColetor from "../controllers/putDevolveColetor.js";
import putRemoveColeorFuncionario from "../controllers/putRemoveColeorFuncionario.js";

// DELETE
import deleteFuncionarios from "../controllers/deleFuncionarios.js";
import deleteColetores from "../controllers/deleteColetores.js";

const route = Router();

// 🔓 PUBLIC ROUTE
route.post('/login', postLogin);


route.use(authRoutes);

// GET
route.get('/funcionarios', getFuncionarios);
route.get('/coletores', getColetores);
route.get('/usuarios', getUsuarios);
route.get('/coletoresDisponiveis', getColetoresDiponives);
route.get('/ColetoresSemManutencao', getColetoresSemManutencao);
route.get('/funcionariosSemColetor', getFuncionariosSemColetor);
route.get('/getColetoresUtilizados', getColetoresUtilizados);

// POST
route.post('/coletores', postColetores);
route.post('/funcionarios', postFuncionarios);
route.post('/geralogdelete', postGeraDelete)

// PUT
route.put('/coletores', putColetores);
route.put('/funcionarios', putFuncionarios);
route.put('/coletoresAtribuidos', putColetorAtribuid);
route.put('/putFuncionarioAtribuido', putFuncionarioAtribuido);
route.put('/putGeraManutencao', putGeraManutencao);
route.put('/putDevolveColetor', putDevolveColetor);
route.put('/putRemoveColeorFuncionario', putRemoveColeorFuncionario);

// DELETE
route.delete('/funcionarios/:cpf', deleteFuncionarios);
route.delete('/coletores/:patrimonio', deleteColetores);

export default route;
