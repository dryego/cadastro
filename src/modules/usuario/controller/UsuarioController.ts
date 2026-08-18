import { Request, Response } from "express";
import { UsuarioService } from "../service/UsuarioService";
import { Resposta } from "../../../utils/Resposta";

export class UsuarioController {
  constructor(private readonly service: UsuarioService) {}

  listar = async (req: Request, res: Response) => {
    const usuarios = await this.service.listar();

    return res
      .status(200)
      .json(Resposta.sucesso("Usuários encontrados", usuarios));
  };

  buscar = async (req: Request<{ id: string }>, res: Response) => {
    const usuario = await this.service.buscarPorId(req.params.id);

    return res
      .status(200)
      .json(Resposta.sucesso("Usuário encontrado", usuario));
  };

  cadastrar = async (req: Request, res: Response) => {
    const usuario = await this.service.cadastrar(req.body);

    return res
      .status(201)
      .json(Resposta.sucesso("Usuário cadastrado", usuario));
  };

  atualizar = async (req: Request<{ id: string }>, res: Response) => {
    const usuario = await this.service.atualizar(req.params.id, req.body);

    return res
      .status(200)
      .json(Resposta.sucesso("Usuário atualizado", usuario));
  };

  alterarStatus = async (req: Request<{ id: string }>, res: Response) => {
    await this.service.alteraStatus(req.params.id, req.body.ativo);

    return res.status(200).json(Resposta.sucessoSemData("Status atualizado"));
  };

  excluir = async (req: Request<{ id: string }>, res: Response) => {
    await this.service.deletar(req.params.id);

    return res.status(204).send();
  };
}
