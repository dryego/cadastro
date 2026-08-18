// resposta.dto.ts
export class Resposta<T> {
  constructor(
    public readonly status: number,
    public readonly sucesso: boolean,
    public readonly mensagem: string,
    public readonly data: T | null,
    public readonly erro: any,
    public readonly dataHora: Date,
  ) {}

  static sucesso<T>(mensagem: string, data: T): Resposta<T> {
    return new Resposta<T>(200, true, mensagem, data, null, new Date());
  }

  static sucessoSemData<T>(mensagem: string): Resposta<T> {
    return new Resposta<T>(200, true, mensagem, null, null, new Date());
  }

  static criado<T>(mensagem: string, data: T): Resposta<T> {
    return new Resposta<T>(201, true, mensagem, data, null, new Date());
  }

  static venda<T>(mensagem: string, data: T, cupom: any): Resposta<T> {
    return new Resposta<T>(201, true, mensagem, data, cupom, new Date());
  }

  static erroRequisicao<T>(mensagem: string, erro: any): Resposta<T> {
    return new Resposta<T>(400, false, mensagem, null, erro, new Date());
  }

  static erroManual<T>(mensagem: string): Resposta<T> {
    return new Resposta<T>(400, false, mensagem, null, null, new Date());
  }

  static naoAutorizado<T>(mensagem: string): Resposta<T> {
    return new Resposta<T>(401, false, mensagem, null, null, new Date());
  }

  static acessoNegado<T>(mensagem: string): Resposta<T> {
    return new Resposta<T>(403, false, mensagem, null, null, new Date());
  }

  static naoEncontrado<T>(mensagem: string): Resposta<T> {
    return new Resposta<T>(404, false, mensagem, null, null, new Date());
  }

  static conflito<T>(mensagem: string): Resposta<T> {
    return new Resposta<T>(409, false, mensagem, null, null, new Date());
  }

  static erroInterno<T>(mensagem: string): Resposta<T> {
    return new Resposta<T>(500, false, mensagem, null, null, new Date());
  }

  static excluido<T>(mensagem: string): Resposta<T> {
    return new Resposta<T>(204, false, mensagem, null, null, new Date());
  }
}
