import express from "express";
import type {Request, Response} from "express";
import Produto, { type InterfaceProduto } from "./models/Produto.js";
import produtosRoutes from "./routes/produtosRoutes.js"
import authRoutes from "./routes/authRoutes.js";
import { swaggerDocument } from "./docs/swagger.js";
import swaggerUi from "swagger-ui-express";
import cors from "cors";
import helmet from "helmet";
import { notFoundHandler, errorHandler } from "./middlewares/errorHandler.js";


const app = express();

//PROTEÇÃO DO CABEÇALHO HTTP NA CAMADA DE ENTRADA
app.use(helmet());

//CORS: LIBERAÇÃO CONTROLADA DE CONSUMO EXTERNO
const allowedOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim()): "*";

app.use(
    cors({
        origin: allowedOrigins,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorizatio"],
    })
);

// MIDDLEWARE
app.use(express.json());
app.set("json spaces", 2);

//ROTA DA DOCUMENTAÇÃO INTERFACE
app.use("docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

//ROTA BASE
app.get("/", (req: Request, res: Response) => {
    res.status(200).send("ReVeste - Roupas Seminovas");
});

//REGISTRAR AS ROTAS DE "PRODUTOS" NA APLICAÇÃO
app.use(produtosRoutes);
app.use(authRoutes);


// REGISTRAR AS ROTAS DE ERROS
app.use(notFoundHandler);
app.use(errorHandler);

export default app;