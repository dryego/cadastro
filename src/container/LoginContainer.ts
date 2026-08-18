import { LoginController } from "../modules/login/controller/LoginController";
import { LoginService } from "../modules/login/service/LoginService";
import { UsuarioRepository } from "../modules/usuario/repository/UsuarioRepository";
import { JwtService } from "../security/JwtService";

const repository = new UsuarioRepository();

const jwtService = new JwtService();

const loginService = new LoginService(repository, jwtService);

export const authController = new LoginController(loginService);
