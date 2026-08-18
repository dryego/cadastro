import { Request, Response, NextFunction } from "express";
import { AppError } from "../erros/AppError";

export function autorizacao(funcoesPermitidas: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !req.user.funcao) {
      throw new AppError("Acesso não autorizado: usuário não autenticado", 401);
    }

    const temPermissao = funcoesPermitidas.includes(req.user.funcao);

    if (!temPermissao) {
      throw new AppError(
        "Acesso negado: você não tem permissão para acessar este recurso",
        403,
      );
    }

    next();
  };
}
