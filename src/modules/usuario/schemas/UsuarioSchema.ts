import { z } from "zod";

export const criarUsuarioSchema = z.object({
  matricula: z.string().min(2).max(4),
  nome: z.string().min(3).max(150),
  email: z.email(),
  senha: z.string().min(6),
  funcao: z.enum(["ADMIN", "GERENTE", "OPERADOR"]),
});
