export enum Funcao {
  ADMIN = "ADMIN",

  GERENTE = "GERENTE",

  OPERADOR = "OPERADOR",
}

export interface Usuario {
  id: string;

  nome: string;

  matricula: string;

  email: string;

  senha: string;

  funcao: Funcao;

  ativo: boolean;

  created_at: Date;

  updated_at: Date;
}
