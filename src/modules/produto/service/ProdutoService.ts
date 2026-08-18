
import { AppError } from "../../../erros/appError";
import { AtualizarProdutoDTO } from "../dto/AtualizarProduto";
import { CriarProdutoDTO } from "../dto/CriarProdutoDTO";
import { ProdutoRespostaDTO } from "../dto/ProdutoRespostaDTO";
import { IProdutoRepository } from "../repository/IProdutoRepository";
import { Produto } from "../types/Produto";

export class ProdutoService {
  constructor(private produtoRepository: IProdutoRepository) {}

  async listar(): Promise<Produto[]> {
    return this.produtoRepository.findAll();
  }

  async buscarPorId(id: string): Promise<Produto | undefined> {
    return this.produtoRepository.findById(id);
  }

  async buscarPorCodigo(codigo: string): Promise<Produto | undefined> {
    return this.produtoRepository.findByCodigo(codigo);
  }

  async buscarPorDescricao(descricao: string): Promise<Produto | undefined> {
    return this.produtoRepository.findByDescricao(descricao);
  }

  async criar(
    produto: CriarProdutoDTO & { id: string; ativo: boolean },
  ): Promise<ProdutoRespostaDTO> {
    const produtoExistente = await this.produtoRepository.findByCodigo(
      produto.codigo,
    );

    if (produtoExistente) {
      throw new AppError("Produto já cadastrado.");
    }

    const { precoCompra, precoVenda, margem } = produto;

    let precoVendaFinal = precoVenda;
    let margemFinal = margem;
    let lucroFinal = 0;

    // Cenario 1: Tem Preço de Compra e Margem -> Calcula Preço de Venda e Lucro
    if (precoCompra && margem && !precoVenda) {
      precoVendaFinal = this.calcularPrecoVenda(precoCompra, margem);
      lucroFinal = this.calcularLucro(precoCompra, precoVendaFinal);
    }
    // Cenario 2: Tem Preço de Compra e Preço de Venda -> Calcula Margem e Lucro
    else if (precoCompra && precoVenda) {
      margemFinal = this.calcularMargem(precoCompra, precoVenda);
      lucroFinal = this.calcularLucro(precoCompra, precoVenda);
    }

    const produtoSalvo = {
      ...produto,
      precoVenda: precoVendaFinal,
      margem: margemFinal,
      lucro: lucroFinal,
    };

    return await this.produtoRepository.create(produtoSalvo);
  }

  async atualizar(
    codigo: string,
    dto: Partial<AtualizarProdutoDTO>,
  ): Promise<ProdutoRespostaDTO> {
    const produto = await this.produtoRepository.update(codigo, dto);
    if (!produto) {
      throw new AppError("Produto não encontrado");
    }

    return {
      ...produto,
    };
  }

  async deleter(codigo: string): Promise<void> {
    const deletado = await this.produtoRepository.delete(codigo);
    if (!deletado) {
      throw new AppError("Produto não encontrado");
    }
  }

  async alterarStatus(codigo: string, ativo: boolean): Promise<void> {
    const produto = await this.produtoRepository.findByCodigo(codigo);
    if (!produto) {
      throw new AppError("Produto não encontrado");
    }

    await this.produtoRepository.updateStatus(produto.id, ativo);
  }

  private calcularPrecoVenda(precoCompra: number, margem: number): number {
    if (margem >= 100) {
      throw new Error("A margem de lucro deve ser menor que 100%.");
    }

    // Fórmula de Margem de Lucro sobre a venda
    const precoVenda = precoCompra / (1 - margem / 100);

    const precoArredondado = Math.ceil(precoVenda * 20) / 20;

    // Arredonda para 2 casas decimais
    return Number(precoArredondado.toFixed(2));
  }

  private calcularLucro(precoCompra: number, precoVenda: number): number {
    const lucro = precoVenda - precoCompra;
    return Number(lucro.toFixed(2));
  }

  private calcularMargem(precoCompra: number, precoVenda: number): number {
    if (precoVenda === 0) return 0;

    // Calcula a margem real sobre o preço de venda
    const margem = ((precoVenda - precoCompra) / precoVenda) * 100;
    return Number(margem.toFixed(2));
  }
}
