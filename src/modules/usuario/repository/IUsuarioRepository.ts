import { CriarUsuarioDTO } from "../dto/CriarUsuarioDTO";
import { Usuario } from "../types/Usuario";

export interface IUsuarioRepository {
  findAll(): Promise<Usuario[]>;

  findById(id: string): Promise<Usuario | undefined>;

  findByMatricula(matricula: string): Promise<Usuario | undefined>;

  findByEmail(email: string): Promise<Usuario | undefined>;

  create(
    usuario: CriarUsuarioDTO & { id: string; senha: string },
  ): Promise<Usuario>;

  update(id: string, usuario: Partial<Usuario>): Promise<Usuario | undefined>;

  delete(id: string): Promise<boolean>;

  updateStatus(id: string, ativo: boolean): Promise<boolean>;
}
