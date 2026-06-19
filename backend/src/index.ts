import express from "express";
import cors from "cors";
import "dotenv/config";
import pkg from "../package.json";
import { AppDataSource } from "./database/data-source";
import usersRouter from "./users/routes";
import authRouter from "./auth/routes";
import guestsRouter from "./guests/routes";

const app = express();
app.use(cors());
app.use(express.json());

AppDataSource.initialize().then(() => {
  console.log("Banco de Dados conectado!");

  app.get("/", (req, res) => {
    return res.json({
      name: pkg.name,
      version: pkg.version,
    });
  });

  app.use("/auth", authRouter);
  app.use("/users", usersRouter);
  app.use("/guests", guestsRouter);

  app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
  });
});
