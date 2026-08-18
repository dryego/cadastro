import { randomUUID } from "crypto";

import { UsuarioRepository } from "../repository/UsuarioRepository";
import { CriarUsuarioDTO } from "../dto/CriarUsuarioDTO";
import { UsuarioRespostaDTO } from "../dto/UsuarioRespostaDTO";
import { gerarHash } from "../../../utils/bcrypt";

import { UsuarioToResponse } from "../../../utils/mapper";

import { AppError } from "../../../erros/AppError";

export class UsuarioService {
  constructor(private readonly repository = new UsuarioRepository()) {}

  async cadastrar(dto: CriarUsuarioDTO): Promise<UsuarioRespostaDTO> {
    const emailExiste = await this.repository.findByEmail(dto.email);

    if (emailExiste) {
      throw new AppError("Email já cadastrado", 409);
    }

    const senhaHash = await gerarHash(dto.senha);
    const usuario = await this.repository.create({
      id: randomUUID(),
      ...dto,
      senha: senhaHash,
    });
    return UsuarioToResponse(usuario);
  }

  async listar(): Promise<UsuarioRespostaDTO[]> {
    const usuario = await this.repository.findAll();
    return usuario.map(UsuarioToResponse);
  }

  async buscarPorMatricula(matricula: string): Promise<UsuarioRespostaDTO> {
    const usuario = await this.repository.findByMatricula(matricula);

    if (!usuario) {
      throw new AppError("Usuário não encontrado", 404);
    }

    return UsuarioToResponse(usuario);
  }

  async buscarPorId(id: string): Promise<UsuarioRespostaDTO> {
    const usuario = await this.repository.findById(id);

    if (!usuario) {
      throw new AppError("Usuário não encontrado", 404);
    }

    return UsuarioToResponse(usuario);
  }

  async atualizar(
    matricula: string,
    dados: Partial<CriarUsuarioDTO>,
  ): Promise<UsuarioRespostaDTO> {
    const usuario = await this.repository.findByMatricula(matricula);

    if (!usuario) {
      throw new AppError("Usuário não encontrado", 404);
    }

    if (dados.email && dados.email !== usuario.email) {
      const emailExiste = await this.repository.findByEmail(dados.email);

      if (emailExiste) {
        throw new AppError("Email já cadastrado", 409);
      }
    }

    const usuarioAtualizado = await this.repository.update(matricula, dados);
    if (!usuarioAtualizado) {
      throw new AppError("Erro ao atualizar usuário", 500);
    }
    return UsuarioToResponse(usuarioAtualizado);
  }

  async alteraStatus(matricula: string, ativo: boolean): Promise<void> {
    const usuario = await this.repository.findByMatricula(matricula);

    if (!usuario) {
      throw new AppError("Usuário não encontrado", 404);
    }

    await this.repository.updateStatus(usuario.id, ativo);
  }

  async deletar(matricula: string): Promise<void> {
    const usuario = await this.repository.findByMatricula(matricula);

    if (!usuario) {
      throw new AppError("Usuário não encontrado", 404);
    }

    await this.repository.delete(usuario.id);
  }
}
