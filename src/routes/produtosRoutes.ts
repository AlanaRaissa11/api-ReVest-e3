//Importa o método router do express
import {Router} from "express";

//Importação do controller de produtos
import ProdutoController from "../controllers/produtoControllers.js";

//IMPORTA O MIDDLEWARE (VALIDAÇÃO DE DADOS)
import { validarDados } from "../middlewares/dataValidator.js";

// IMPORTA OS SCHEMAS DO ZOD (VALIDADOR)
import { criarProdutoValidator, atualizarProdutoValidator } from "../validators/produtoValidator.js";

//Inicilizar o gerenciador de rotas do express
const router = Router();

//1º - ROTAS FIXAS E DE BUSCA
router.get("/produtos", (req, res) => ProdutoController.listar(req, res));
router.get("/produtos/busca", (req, res) => ProdutoController.buscarPorFiltro(req, res));


//2º - ROTAS DE BUSCA COM PARÂMETRO DINÂMICO
router.get("/produtos/:id", (req, res) => ProdutoController.buscarPorId(req, res));


//3º - ROTAS DE ESCRITA E REMOÇÃO (ESTÁTICAS E DINÂMICAS)
router.post("/produtos", validarDados(criarProdutoValidator), (req, res) => ProdutoController.cadastrar(req, res));
router.put("/produtos/:id", validarDados(criarProdutoValidator), (req, res) => ProdutoController.atualizar(req as any, res));
router.patch("/produtos/:id", validarDados(atualizarProdutoValidator), (req, res) => ProdutoController.atualizarParcial(req as any, res));
router.delete("/produtos/:id", (req, res) => ProdutoController.deletar(req, res));

//EXPORTÇÃO DO GERENCIADOR DE ROTAS PARA APP.TS
export default router;