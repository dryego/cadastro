import db from "../../../config/database";
import { CriarProdutoDTO } from "../dto/CriarProdutoDTO";
import { Produto } from "../types/Produto";
import { IProdutoRepository } from "./IProdutoRepository";

export class ProdutoRepository implements IProdutoRepository {
  private readonly tabela = "produtos";

  async findAll(): Promise<Produto[]> {
    return db<Produto>(this.tabela).select("*").orderBy("nome");
  }

  async findById(id: string): Promise<Produto | undefined> {
    return db<Produto>(this.tabela).where({ id }).first();
  }

  async findByCodigo(codigo: string): Promise<Produto | undefined> {
    return db<Produto>(this.tabela).where({ codigo }).first();
  }

  async findByDescricao(descricao: string): Promise<Produto | undefined> {
    return db<Produto>(this.tabela).where({ descricao }).first();
  }

  async create(
    Produto: Omit<CriarProdutoDTO, "id"> & {
      id: string;
      ativo: boolean;
    },
  ): Promise<Produto> {
    const [produtoCriado] = await db(this.tabela)
      .insert(Produto)
      .returning("*");

    return produtoCriado;
  }

  async update(
    id: string,
    Produto: Partial<Produto>,
  ): Promise<Produto | undefined> {
    await db(this.tabela)
      .where({ id })
      .update({
        ...Produto,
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
