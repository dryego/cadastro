import { UsuarioRepository } from "../../usuario/repository/UsuarioRepository";

export class AuthRepository {
  constructor(private readonly usuarioRepository = new UsuarioRepository()) {}

  async buscarPorMatricula(matricula: string) {
    return this.usuarioRepository.findByMatricula(matricula);
  }
}
