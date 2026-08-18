import { Request, Response } from "express";
import { ProdutoService } from "../service/ProdutoService";
import { Resposta } from "../../../utils/Resposta";

export class ProdutoController {
  constructor(private readonly service: ProdutoService) {}

  listar = async (req: Request, res: Response) => {
    const produto = await this.service.listar();

    return res
      .status(200)
      .json(Resposta.sucesso("Produtos encontrados", produto));
  };

  buscarPorCodigo = async (req: Request, res: Response) => {
    const { codigo } = req.body;
    const produto = await this.service.buscarPorCodigo(codigo);

    return res
      .status(200)
      .json(Resposta.sucesso("Produto encontrado", produto));
  };

  buscarDescricao = async (req: Request, res: Response) => {
    const { descricao } = req.body;
    const produto = await this.service.buscarPorDescricao(descricao);

    return res
      .status(200)
      .json(Resposta.sucesso("Produto encontrado", produto));
  };

  cadastra = async (req: Request, res: Response) => {
    const produto = await this.service.criar(req.body);

    return res.status(201).json(Resposta.criado("Produto cadastrado", produto));
  };

  atualizar = async (req: Request<{ codigo: string }>, res: Response) => {
    const produto = await this.service.atualizar(req.params.codigo, req.body);

    return res
      .status(200)
      .json(Resposta.sucesso("Produto atualizado", produto));
  };

  atualizarStatus = async (req: Request<{ codigo: string }>, res: Response) => {
    const produto = await this.service.alterarStatus(
      req.params.codigo,
      req.body,
    );

    return res.status(200).json(Resposta.sucessoSemData("Status atualizado"));
  };

  excluir = async (req: Request<{ codigo: string }>, res: Response) => {
    const produto = await this.service.deleter(req.params.codigo);

    return res.status(200).json(Resposta.excluido("Produto Excluido"));
  };
}
