import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("usuarios", (table) => {
    table.uuid("id").primary();

    table.string("nome", 150).notNullable();

    table.string("email", 150).notNullable().unique();

    table.string("matricula", 20).notNullable().unique();

    table.string("senha").notNullable();

    table.string("funcao", 30).notNullable();

    table.boolean("ativo").defaultTo(true);

    table.timestamp("created_at").defaultTo(knex.fn.now());

    table.timestamp("updated_at").defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("usuarios");
}
