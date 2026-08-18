import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../erros/AppError";
import { Resposta } from "../utils/Resposta";

export function errorHandler(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // 1. Erros conhecidos da aplicação (ex: 404 Not Found, 401 Unauthorized)
  if (error instanceof AppError) {
    return res
      .status(error.statusCode)
      .json(Resposta.erroInterno(error.message));
  }

  // 2. Erros de validação do Zod (Campos inválidos, faltando, etc)
  if (error instanceof ZodError) {
    return res
      .status(400)
      .json(Resposta.erroRequisicao("Erro de validação", error.flatten()));
  }

  // 3. Log do erro real no console para o desenvolvedor ver o que quebrou
  console.error(error);

  // 4. Resposta genérica para o cliente (segurança: não expõe detalhes do servidor)
  return res.status(500).json(Resposta.erroInterno("Erro interno do servidor"));
}
