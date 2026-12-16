// Classe representar erros operacionais/HTTP controlados pela aplicação
export class AppErrors extends Error {
    public readonly statusCode: number; // 400 - Bad Request, 401 - Unauthorized, 404 - Not Found, 409 - Conflict, etc.
    public readonly isOperacional: boolean;

    constructor(mensagem: string, statusCode = 400) {
        super(mensagem);

        this.statusCode = statusCode;
        this.isOperacional = true;

        this.name = "AppErrors";

        Error.captureStackTrace(this, this.constructor);
    }
}