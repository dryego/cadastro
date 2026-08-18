import { Funcao } from "../modules/usuario/types/Usuario";

export interface JwtPayload {
  sub: string;

  matricula: string;

  nome: string;

  funcao: Funcao;
}
