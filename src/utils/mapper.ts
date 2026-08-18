import { Usuario } from "../modules/usuario/types/Usuario";
import { UsuarioRespostaDTO } from "../modules/usuario/dto/UsuarioRespostaDTO";

export function UsuarioToResponse(usuario: Usuario): UsuarioRespostaDTO {
  return {
    id: usuario.id,

    nome: usuario.nome,

    matricula: usuario.matricula,

    email: usuario.email,

    funcao: usuario.funcao,

    ativo: usuario.ativo,
  };
}
