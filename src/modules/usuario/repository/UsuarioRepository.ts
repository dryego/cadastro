import db from "../../../config/database";
import { CriarUsuarioDTO } from "../dto/CriarUsuarioDTO";
import { IUsuarioRepository } from "./IUsuarioRepository";
import { Usuario } from "../types/Usuario";

export class UsuarioRepository implements IUsuarioRepository {
  private readonly tabela = "usuarios";

  async findAll(): Promise<Usuario[]> {
    return db<Usuario>(this.tabela).select("*").orderBy("nome");
  }

  async findById(id: string): Promise<Usuario | undefined> {
    return db<Usuario>(this.tabela).where({ id }).first();
  }

  async findByMatricula(matricula: string): Promise<Usuario | undefined> {
    return db<Usuario>(this.tabela).where({ matricula }).first();
  }

  async findByEmail(email: string): Promise<Usuario | undefined> {
    return db<Usuario>(this.tabela).where({ email }).first();
  }

  async create(
    usuario: CriarUsuarioDTO & {
      id: string;
      senha: string;
    },
  ): Promise<Usuario> {
    await db(this.tabela).insert(usuario);

    return (await this.findById(usuario.id))!;
  }

  async update(
    id: string,
    usuario: Partial<Usuario>,
  ): Promise<Usuario | undefined> {
    await db(this.tabela)
      .where({ id })
      .update({
        ...usuario,
        updated_at: db.fn.now(),
      });

    return this.findById(id);
  }

  async delete(id: string): Promise<boolean> {
    const linhas = await db(this.tabela).where({ id }).delete();

    return linhas > 0;
  }

  async updateStatus(id: string, ativo: boolean): Promise<boolean> {
    const linhas = await db(this.tabela).where({ id }).update({
      ativo,
      updated_at: db.fn.now(),
    });

    return linhas > 0;
  }
}
