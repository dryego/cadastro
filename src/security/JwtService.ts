import jwt, {
  JsonWebTokenError,
  SignOptions,
  TokenExpiredError,
} from "jsonwebtoken";
import { env } from "../config/env";
import { JwtPayload } from "./JwtPayload";
import { AppError } from "../erros/AppError";
import { ITokenService } from "../modules/login/service/ITokenService";

export class JwtService implements ITokenService {
  generateToken(payload: JwtPayload): string {
    return jwt.sign({ ...payload }, env.JWT_SECRET, {
      // O cast 'as SignOptions["expiresIn"]' resolve o erro de sobrecarga instantaneamente
      expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
    });
  }

  verifyToken(token: string): JwtPayload {
    try {
      return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    } catch (error) {
      if (error instanceof TokenExpiredError) {
        throw new AppError("Token expirado", 401);
      }
      if (error instanceof JsonWebTokenError) {
        throw new AppError("Token inválido", 401);
      }
      throw new AppError("Erro ao verificar o token", 500);
    }
  }
}
