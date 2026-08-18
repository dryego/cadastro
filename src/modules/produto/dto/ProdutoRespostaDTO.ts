import { UnidadeMedida } from "../types/Produto";

export interface ProdutoRespostaDTO {
  codigo: string;
  descricao: string;
  unidadeMedida: UnidadeMedida;
  urlImagem?: string;
  precoCompra: number;
  precoVenda: number;
  margem: number;
  lucro: number;
  estoqueMinimo: number;
  estoqueAtual: number;
  dataValidade?: Date;
}
