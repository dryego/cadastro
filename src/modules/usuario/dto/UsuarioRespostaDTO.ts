import { Funcao } from "../types/Usuario";

export interface UsuarioRespostaDTO {
  id: string;

  nome: string;

  matricula: string;

  email: string;

  funcao: Funcao;

  ativo: boolean;
}
