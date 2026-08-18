import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { errorHandler } from "./middlewares/errorHandler";
import routes from "./routes";

const app = express();

app.use(cors());

app.use(helmet());

app.use(morgan("dev"));

app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    mensagem: "API funcionando!",
  });
});

app.use("/api", routes);

app.use(errorHandler);

export default app;
