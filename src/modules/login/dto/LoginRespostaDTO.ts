export interface LoginRespostaDTO {
  token: string;
  expiraEm: number;
  usuario: {
    matricula: string;
    nome: string;
    funcao: string;
  };
}
