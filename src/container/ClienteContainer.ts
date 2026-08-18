import { ClienteController } from "../modules/cliente/controller/ClienteController";
import { ClienteRepository } from "../modules/cliente/repository/ClienteRepository";
import { ClienteService } from "../modules/cliente/service/ClienteService";

const repository = new ClienteRepository();

const clienteService = new ClienteService(repository);

export const clienteController = new ClienteController(clienteService);
