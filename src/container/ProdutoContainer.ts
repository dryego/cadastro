import { ProdutoRepository } from "../modules/produto/repository/ProdutoRepository";
import { ProdutoService } from "../modules/produto/service/ProdutoService";
import { ProdutoController } from "../modules/produto/controller/ProdutoController";

const repository = new ProdutoRepository();

const produtoService = new ProdutoService(repository);

export const produtoController = new ProdutoController(produtoService);
