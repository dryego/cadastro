import { Funcao } from "../modules/usuario/types/Usuario";

declare global {
  namespace Express {
    interface Request {
      user?: {
        matricula: string;

        nome: string;

        funcao: Funcao;
      };
    }
  }
}
