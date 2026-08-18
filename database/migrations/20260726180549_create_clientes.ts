import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("clientes", (table) => {
    // ID como UUID padrão do Postgres
    table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));

    // Dados pessoais
    table.string("nome", 255).notNullable();
    table.string("cpf", 14).notNullable().unique();
    table.string("telefone", 20);
    table.string("email", 255);

    // Endereço (Campos desmembrados)
    table.string("logradouro", 255);
    table.string("numero", 20);
    table.string("complemento", 100);
    table.string("bairro", 100);
    table.string("cidade", 100);
    table.string("estado", 2);
    table.string("cep", 10);

    // Status e auditoria
    table.boolean("ativo").notNullable().defaultTo(true);
    table.timestamps(true, true); // Cria created_at e updated_at automaticamente com TIMESTAMP WITH TIME ZONE
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists("clientes");
}
