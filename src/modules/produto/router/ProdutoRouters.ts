import { Router } from "express";
import { altenticacao } from "../../../middlewares/Altenticacao";
import { autorizacao } from "../../../middlewares/autorizacao";
import { asyncHandler } from "../../../middlewares/asyncHandler";
import { produtoController } from "../../../container/ProdutoContainer";

const router = Router();

router.get(
  "/",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE", "CAIXA"]),
  asyncHandler(produtoController.listar.bind(produtoController)),
);

router.get(
  "/:codigo",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE", "CAIXA"]),
  asyncHandler(produtoController.buscarPorCodigo.bind(produtoController)),
);

router.get(
  "/:descricao",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE", "CAIXA"]),
  asyncHandler(produtoController.buscarDescricao.bind(produtoController)),
);

router.post(
  "/",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE", "CAIXA"]),
  asyncHandler(produtoController.cadastra.bind(produtoController)),
);

router.put(
  "/:codigo",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE", "CAIXA"]),
  asyncHandler(produtoController.atualizar.bind(produtoController)),
);

router.patch(
  "/:codigo/status",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE"]),
  asyncHandler(produtoController.atualizarStatus.bind(produtoController)),
);

router.delete(
  "/:codigo",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE"]),
  asyncHandler(produtoController.excluir.bind(produtoController)),
);

export default router;
