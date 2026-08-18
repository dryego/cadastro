import { Funcao } from "../types/Usuario";

export interface CriarUsuarioDTO {
  nome: string;

  matricula: string;

  email: string;

  senha: string;

  funcao: Funcao;
}
