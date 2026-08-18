import { z } from "zod";

export const loginSchema = z.object({
  matricula: z.string().max(4),

  senha: z.string().min(6),
});
