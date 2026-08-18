import { Request, Response } from "express";
import { LoginService } from "../service/LoginService";
import { Resposta } from "../../../utils/Resposta";

export class LoginController {
  constructor(private readonly loginService: LoginService) {}

  async login(
    req: Request,

    res: Response,
  ) {
    const resultado = await this.loginService.login(req.body);

    return res

      .status(200)

      .json(
        Resposta.sucesso(
          "Login realizado com sucesso",

          resultado,
        ),
      );
  }
}
