import { Endereco } from "../types/cliente";

export interface ClienteRespostaDTO {
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  endereco: Endereco;
  ativo: boolean;
}
