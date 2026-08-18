import { ITokenService } from "../modules/login/service/ITokenService";
import { IUsuarioRepository } from "../modules/usuario/repository/IUsuarioRepository";

export class AltenticacaoMiddleware {
  constructor(
    private readonly jwtService: ITokenService,

    private readonly repository: IUsuarioRepository,
  ) {}
}
