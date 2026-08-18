import { AppError } from "../../../erros/AppError";
import { compararHash } from "../../../utils/bcrypt";
import { IUsuarioRepository } from "../../usuario/repository/IUsuarioRepository";
import { LoginDTO } from "../dto/LoginDTO";
import { LoginRespostaDTO } from "../dto/LoginRespostaDTO";
import { ITokenService } from "./ITokenService";

export class LoginService {
  constructor(
    private readonly usuarioRepository: IUsuarioRepository,

    private readonly tokenService: ITokenService,
  ) {}

  async login(dto: LoginDTO): Promise<LoginRespostaDTO> {
    const usuario = await this.usuarioRepository.findByMatricula(dto.matricula);

    if (!usuario) {
      throw new AppError("Usuário ou senha invalida", 401);
    }
    if (!usuario.ativo) {
      throw new AppError("Acesso negado", 403);
    }
    const senhaCorreta = await compararHash(dto.senha, usuario.senha);
    if (!senhaCorreta) {
      throw new AppError("Usuário ou senha invalida", 401);
    }

    const token = this.tokenService.generateToken({
      sub: usuario.id,
      matricula: usuario.matricula,
      nome: usuario.nome,
      funcao: usuario.funcao,
    });

    return {
      token,
      expiraEm: 900,
      usuario: {
        nome: usuario.nome,
        matricula: usuario.matricula,
        funcao: usuario.funcao,
      },
    };
  }
}
