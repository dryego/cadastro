import { z } from "zod";

export const UnidadeMedidaEnum = z.enum(["UN", "KG", "L", "M", "CX"]);

export const ProdutoSchema = z.object({
  id: z.string().uuid(),
  codigo: z.string().min(1).max(50),
  descricao: z.string().min(3).max(255),
  unidadeMedida: UnidadeMedidaEnum,
  urlImagem: z.string().url().optional(),
  precoCompra: z.number().min(0),
  precoVenda: z.number().min(0),
  margem: z.number(),
  lucro: z.number(),
  estoqueMinimo: z.number().min(0),
  estoqueAtual: z.number().min(0),
  dataValidade: z.coerce.date().optional(),
  ativo: z.boolean(),
});

export type Produto = z.infer<typeof ProdutoSchema>;
export type UnidadeMedida = z.infer<typeof UnidadeMedidaEnum>;
