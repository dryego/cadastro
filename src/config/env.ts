import { config } from "dotenv";
import { z } from "zod";

config();

const envSchema = z.object({
  PORT: z.string(),

  DB_HOST: z.string(),

  DB_PORT: z.coerce.number(),

  DB_USER: z.string(),

  DB_PASSWORD: z.string(),

  DB_NAME: z.string(),

  JWT_SECRET: z
    .string()
    .min(32, "A chave secreta deve ter no mínimo 32 caracteres"),
  JWT_EXPIRES_IN: z.string(),
});

export const env = envSchema.parse(process.env);
