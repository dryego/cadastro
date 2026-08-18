import { Request, Response, NextFunction } from "express";

import { JwtService } from "../security/JwtService";
import { UsuarioRepository } from "../modules/usuario/repository/UsuarioRepository";
import { AppError } from "../erros/AppError";

const jwtService = new JwtService();

const repository = new UsuarioRepository();

export async function altenticacao(
  req: Request,

  res: Response,

  next: NextFunction,
) {
  const auth = req.headers.authorization;

  if (!auth) {
    throw new AppError(
      "Token não informado",

      401,
    );
  }

  const [tipo, token] = auth.split(" ");

  if (tipo !== "Bearer" || !token) {
    throw new AppError(
      "Token inválido",

      401,
    );
  }

  const payload = jwtService.verifyToken(token);

  const usuario = await repository.findById(payload.sub);

  if (!usuario) {
    throw new AppError(
      "Usuário não encontrado",

      401,
    );
  }

  if (!usuario.ativo) {
    throw new AppError(
      "Usuário desativado",

      403,
    );
  }

  req.user = {
    matricula: usuario.matricula,

    nome: usuario.nome,

    funcao: usuario.funcao,
  };

  next();
}
