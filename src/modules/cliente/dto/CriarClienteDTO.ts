import { Endereco } from "../types/cliente";

export interface CriarClienteDTO {
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  endereco: Endereco;
}
