import { Usuario } from "../../usuario/types/Usuario";

export interface IAuthRepository {
  buscarPorEmail(email: string): Promise<Usuario | undefined>;
}
