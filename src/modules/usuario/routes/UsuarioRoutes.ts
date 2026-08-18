import { Router } from "express";
import { asyncHandler } from "../../../middlewares/asyncHandler";
import { validate } from "../../../middlewares/Validate";
import { criarUsuarioSchema } from "../schemas/UsuarioSchema";
import { usuarioController } from "../../../container/UsuarioContainer";
import { altenticacao } from "../../../middlewares/Altenticacao";
import { autorizacao } from "../../../middlewares/autorizacao";

const router = Router();

router.get(
  "/",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE"]),
  asyncHandler(usuarioController.listar.bind(usuarioController)),
);

router.get(
  "/:id",
  altenticacao,
  autorizacao(["ADMIN", "GERENTE"]),
  asyncHandler(usuarioController.buscar.bind(usuarioController)),
);

router.post(
  "/",
  altenticacao,
  autorizacao(["ADMIN"]),
  validate(criarUsuarioSchema),
  asyncHandler(usuarioController.cadastrar.bind(usuarioController)),
);

router.put(
  "/:id",
  validate(criarUsuarioSchema.partial()),
  autorizacao(["ADMIN"]),
  asyncHandler(usuarioController.atualizar.bind(usuarioController)),
);

router.patch(
  "/:id/status",
  autorizacao(["ADMIN"]),
  asyncHandler(usuarioController.alterarStatus.bind(usuarioController)),
);

router.delete(
  "/:id",
  autorizacao(["ADMIN"]),
  asyncHandler(usuarioController.excluir.bind(usuarioController)),
);

export default router;
