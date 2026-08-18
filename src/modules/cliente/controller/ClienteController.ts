import { Request, Response } from "express";
import { Resposta } from "../../../utils/Resposta";
import { ClienteService } from "../service/ClienteService";

export class ClienteController {
  constructor(private readonly service: ClienteService) {}

  listar = async (req: Request, res: Response) => {
    const clientes = await this.service.listar();

    return res
      .status(200)
      .json(Resposta.sucesso("Clientes encontrados", clientes));
  };

  buscarId = async (req: Request<{ id: string }>, res: Response) => {
    const cliente = await this.service.buscarPorId(req.params.id);

    return res
      .status(200)
      .json(Resposta.sucesso("Cliente encontrado", cliente));
  };

  buscarCpf = async (req: Request<{ cpf: string }>, res: Response) => {
    const cliente = await this.service.buscarPorCpf(req.params.cpf);

    return res
      .status(200)
      .json(Resposta.sucesso("Cliente encontrado", cliente));
  };

  cadastrar = async (req: Request, res: Response) => {
    const cliente = await this.service.cadastrar(req.body);

    return res
      .status(201)
      .json(Resposta.sucesso("Cliente cadastrado", cliente));
  };

  atualizar = async (req: Request<{ cpf: string }>, res: Response) => {
    const cliente = await this.service.atualizar(req.params.cpf, req.body);

    return res
      .status(200)
      .json(Resposta.sucesso("Cliente atualizado", cliente));
  };

  alterarStatus = async (req: Request<{ cpf: string }>, res: Response) => {
    await this.service.alteraStatus(req.params.cpf, req.body.ativo);

    return res.status(200).json(Resposta.sucessoSemData("Status atualizado"));
  };

  excluir = async (req: Request<{ cpf: string }>, res: Response) => {
    await this.service.deletar(req.params.cpf);

    return res.status(204).send();
  };
}
