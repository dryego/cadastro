import { UsuarioController } from "../modules/usuario/controller/UsuarioController";
import { UsuarioRepository } from "../modules/usuario/repository/UsuarioRepository";
import { UsuarioService } from "../modules/usuario/service/UsuarioService";

const repository = new UsuarioRepository();

const usuarioService = new UsuarioService(repository);

export const usuarioController = new UsuarioController(usuarioService);
