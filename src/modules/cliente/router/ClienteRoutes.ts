import { Router } from "express";
import { altenticacao } from "../../../middlewares/Altenticacao";
import { autorizacao } from "../../../middlewares/autorizacao";
import { asyncHandler } from "../../../middlewares/asyncHandler";
import { clienteController } from "../../../container/ClienteContainer";

const router = Router();

router.get(
  "/",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE", "CAIXA"]),
  asyncHandler(clienteController.listar.bind(clienteController)),
);

router.get(
  "/:cpf",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE", "CAIXA"]),
  asyncHandler(clienteController.buscarCpf.bind(clienteController)),
);

router.get(
  "/:id",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE", "CAIXA"]),
  asyncHandler(clienteController.buscarId.bind(clienteController)),
);

router.post(
  "/",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE", "CAIXA"]),
  asyncHandler(clienteController.cadastrar.bind(clienteController)),
);

router.put(
  "/:cpf",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE", "CAIXA"]),
  asyncHandler(clienteController.atualizar.bind(clienteController)),
);

router.patch(
  "/:cpf/status",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE"]),
  asyncHandler(clienteController.alterarStatus.bind(clienteController)),
);

router.delete(
  "/:cpf",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE"]),
  asyncHandler(clienteController.excluir.bind(clienteController)),
);

export default router;
