import { randomUUID } from "crypto";
import { ClienteRespostaDTO } from "../dto/ClienteRespostaDTO";
import { CriarClienteDTO } from "../dto/CriarClienteDTO";
import { ClienteRepository } from "../repository/ClienteRepository";

export class ClienteService {
  constructor(private readonly repository = new ClienteRepository()) {}

  async cadastrar(dto: CriarClienteDTO): Promise<ClienteRespostaDTO> {
    const clienteExistente = await this.repository.findByCpf(dto.cpf);
    if (clienteExistente) {
      throw new Error("Cliente já cadastrado");
    }

    const cliente = await this.repository.create({
      id: randomUUID(),
      ...dto,
      ativo: true,
    });
    return {
      ...cliente,
      ativo: true,
    };
  }

  async listar(): Promise<ClienteRespostaDTO[]> {
    const clientes = await this.repository.findAll();
    return clientes.map((cliente) => ({
      ...cliente,
      ativo: cliente.ativo,
    }));
  }

  async buscarPorId(id: string): Promise<ClienteRespostaDTO> {
    const cliente = await this.repository.findById(id);
    if (!cliente) {
      throw new Error("Cliente não encontrado");
    }
    return {
      ...cliente,
      ativo: cliente.ativo,
    };
  }

  async buscarPorCpf(cpf: string): Promise<ClienteRespostaDTO> {
    const cliente = await this.repository.findByCpf(cpf);
    if (!cliente) {
      throw new Error("Cliente não encontrado");
    }
    return {
      ...cliente,
      ativo: cliente.ativo,
    };
  }

  async alteraStatus(cpf: string, ativo: boolean): Promise<void> {
    const cliente = await this.repository.findByCpf(cpf);
    if (!cliente) {
      throw new Error("Cliente não encontrado");
    }
    await this.repository.updateStatus(cliente.id, ativo);
  }

  async atualizar(
    cpf: string,
    dto: Partial<CriarClienteDTO>,
  ): Promise<ClienteRespostaDTO> {
    const cliente = await this.repository.update(cpf, dto);
    if (!cliente) {
      throw new Error("Cliente não encontrado");
    }
    return {
      ...cliente,
      ativo: cliente.ativo,
    };
  }

  async deletar(id: string): Promise<void> {
    const deletado = await this.repository.delete(id);
    if (!deletado) {
      throw new Error("Cliente não encontrado");
    }
  }
}
