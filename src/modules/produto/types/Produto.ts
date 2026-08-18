export enum UnidadeMedida {
  UNIDADE = "UN",
  QUILOGRAMA = "KG",
  LITRO = "L",
  METRO = "M",
  CAIXA = "CX",
}

export interface Produto {
  id: string;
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
  ativo: boolean;
  created_at: Date;
  updated_at: Date;
}
