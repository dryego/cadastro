import db from "../../../config/database";
import { CriarClienteDTO } from "../dto/CriarClienteDTO";
import { Cliente } from "../types/cliente";
import { IClienteRepository } from "./IClienteRepository";

export class ClienteRepository implements IClienteRepository {
  private readonly tabela = "clientes";

  async findAll(): Promise<Cliente[]> {
    return db<Cliente>(this.tabela).select("*").orderBy("nome");
  }

  async findById(id: string): Promise<Cliente | undefined> {
    return db<Cliente>(this.tabela).where({ id }).first();
  }

  async findByCpf(cpf: string): Promise<Cliente | undefined> {
    return db<Cliente>(this.tabela).where({ cpf }).first();
  }

  async findByEmail(email: string): Promise<Cliente | undefined> {
    return db<Cliente>(this.tabela).where({ email }).first();
  }

  async create(
    cliente: CriarClienteDTO & {
      id: string;
      ativo: boolean;
    },
  ): Promise<Cliente> {
    await db(this.tabela).insert(cliente);

    return (await this.findById(cliente.id))!;
  }

  async update(
    cpf: string,
    cliente: Partial<Cliente>,
  ): Promise<Cliente | undefined> {
    await db(this.tabela)
      .where({ cpf })
      .update({
        ...cliente,
        updated_at: db.fn.now(),
      });

    return this.findByCpf(cpf);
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
