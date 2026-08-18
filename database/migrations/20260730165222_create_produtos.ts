import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("produtos", (table) => {
    // ID como UUID padrão do Postgres
    table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));

    // Dados do produto
    table.string("codigo", 50).notNullable().unique();
    table.string("descricao", 255).notNullable();
    table
      .enum("unidade_medida", ["UN", "KG", "L", "M", "CX"])
      .notNullable()
      .defaultTo("UN");
    table.string("url_imagem", 500);

    // Valores financeiros (Precisão padrão para moeda: 10 dígitos, 2 decimais)
    table.decimal("preco_compra", 10, 2).notNullable().defaultTo(0.0);
    table.decimal("preco_venda", 10, 2).notNullable().defaultTo(0.0);
    table.decimal("margem", 10, 2).notNullable().defaultTo(0.0);
    table.decimal("lucro", 10, 2).notNullable().defaultTo(0.0);

    // Controle de estoque (Suporta valores fracionados como 1.5 KG)
    table.decimal("estoque_minimo", 10, 3).notNullable().defaultTo(0.0);
    table.decimal("estoque_atual", 10, 3).notNullable().defaultTo(0.0);

    // Datas e status
    table.date("data_validade");
    table.boolean("ativo").notNullable().defaultTo(true);
    table.timestamps(true, true); // Cria created_at e updated_at automaticamente
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists("produtos");
}
