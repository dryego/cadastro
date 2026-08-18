import { z } from "zod";

export const ClienteSchema = z.object({
  id: z.string().uuid(),
  nome: z.string().min(3).max(150),
  cpf: z.string().length(11),
  telefone: z.string().min(10).max(11),
  email: z.string().email(),
  endereco: z.object({
    logradouro: z.string().min(3).max(150),
    numero: z.string().min(1).max(10),
    complemento: z.string().optional(),
    bairro: z.string().min(3).max(100),
    cidade: z.string().min(3).max(100),
    estado: z.string().length(2),
    cep: z.string().length(8),
  }),
  ativo: z.boolean(),
});
