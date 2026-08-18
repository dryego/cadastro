import { CriarProdutoDTO } from "../dto/CriarProdutoDTO";
import { Produto } from "../types/Produto";

export interface IProdutoRepository {
  findAll(): Promise<Produto[]>;

  findById(id: string): Promise<Produto | undefined>;

  findByCodigo(codigo: string): Promise<Produto | undefined>;

  findByDescricao(descricao: string): Promise<Produto | undefined>;

  create(
    Produto: CriarProdutoDTO & { id: string; ativo: boolean },
  ): Promise<Produto>;

  update(id: string, Produto: Partial<Produto>): Promise<Produto | undefined>;

  delete(id: string): Promise<boolean>;

  updateStatus(id: string, ativo: boolean): Promise<boolean>;
}
