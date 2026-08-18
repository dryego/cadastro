import { CriarClienteDTO } from "../dto/CriarClienteDTO";
import { Cliente } from "../types/cliente";

export interface IClienteRepository {
  findAll(): Promise<Cliente[]>;

  findById(id: string): Promise<Cliente | undefined>;

  findByCpf(cpf: string): Promise<Cliente | undefined>;

  findByEmail(email: string): Promise<Cliente | undefined>;

  create(
    cliente: CriarClienteDTO & { id: string; ativo: boolean },
  ): Promise<Cliente>;

  update(id: string, cliente: Partial<Cliente>): Promise<Cliente | undefined>;

  delete(id: string): Promise<boolean>;

  updateStatus(id: string, ativo: boolean): Promise<boolean>;
}
