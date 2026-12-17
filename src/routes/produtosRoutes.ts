//Importa o método router do express
import {Router} from "express";

//Importação do controller de produtos
import ProdutoController from "../controllers/produtoControllers.js";

//IMPORTA O MIDDLEWARE (VALIDAÇÃO DE DADOS)
import { validarDados } from "../middlewares/dataValidator.js";
import { authMiddleware } from "../middlewares/authMiddlewares.js";

// IMPORTA OS SCHEMAS DO ZOD (VALIDADOR)
import { criarProdutoValidator, atualizarProdutoValidator } from "../validators/produtoValidator.js";

// IMPORTA A INTERFACE E OS REPOSITÓRIOS
import type { IProdutoRepository } from "../repositories/IProdutoRepository.js";
import { PostgresProdutoRepository } from "../repositories/PostgresProdutoRepository.js";
import { MongoProdutoRepository } from "../repositories/MongoProdutoRepository.js";


//INJEÇÃO DE DEPENDÊNCIA: INSTANCIA O REPOSITÓRIO E INJETA NO CONTROLER
const produtoRepository: IProdutoRepository =
    process.env.DB_TYPE === "postgres"
    ? new PostgresProdutoRepository()
    : new MongoProdutoRepository();

//Inicilizar o gerenciador de rotas do express
const router = Router();

//1º - ROTAS FIXAS E DE BUSCA
router.get("/produtos", (req, res) => ProdutoController.listar(req, res));
router.get("/produtos/busca", (req, res) => ProdutoController.buscarPorFiltro(req, res));


//2º - ROTAS DE BUSCA COM PARÂMETRO DINÂMICO
router.get("/produtos/:id", (req, res) => ProdutoController.buscarPorId(req, res));


//3º - ROTAS DE ESCRITA E REMOÇÃO (ESTÁTICAS E DINÂMICAS)
router.post("/produtos", authMiddleware,validarDados(criarProdutoValidator), (req, res) => ProdutoController.cadastrar(req, res));
router.put("/produtos/:id", authMiddleware,validarDados(criarProdutoValidator), (req, res) => ProdutoController.atualizar(req as any, res));
router.patch("/produtos/:id", authMiddleware,validarDados(atualizarProdutoValidator), (req, res) => ProdutoController.atualizarParcial(req as any, res));
router.delete("/produtos/:id",authMiddleware, (req, res) => ProdutoController.deletar(req as any, res));

//EXPORTAÇÃO DO GERENCIADOR DE ROTAS PARA APP.TS
export default router;