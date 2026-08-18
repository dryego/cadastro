import type { Knex } from "knex";
import dotenv from "dotenv";
import path from "path";
import { knexSnakeCaseMappers } from "objection";

dotenv.config({ path: path.resolve(__dirname, ".env") });

const config: Knex.Config = {
  client: "pg",

  connection: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  },

  ...knexSnakeCaseMappers(),

  migrations: {
    directory: "./database/migrations",
    extension: "ts",
  },

  seeds: {
    directory: "./database/seeds",
    extension: "ts",
  },
};

export default config;
