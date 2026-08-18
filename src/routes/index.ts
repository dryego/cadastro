import { Router } from "express";
import UsuarioRoutes from "../modules/usuario/routes/UsuarioRoutes";
import LoginRoutes from "../modules/login/routes/LoginRoutes";
import ClienteRoutes from "../modules/cliente/router/ClienteRoutes";
import ProdutoRouters from "../modules/produto/router/ProdutoRouters";

const router = Router();

router.use("/", LoginRoutes);
router.use("/usuarios", UsuarioRoutes);
router.use("/clientes", ClienteRoutes);
router.use("/produtos", ProdutoRouters);

export default router;
