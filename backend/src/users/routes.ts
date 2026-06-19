import { Router } from "express";
import bcrypt from "bcrypt";
import { AppDataSource } from "../database/data-source";
import { User } from "../database/entities/users";

const usersRouter = Router();
const userRepository = AppDataSource.getRepository(User);

usersRouter.get("/", async (req, res) => {
  const data = await userRepository.find();
  return res.json(data);
});

usersRouter.post("/", async (req, res) => {
  req.body.password = bcrypt.hashSync(req.body.password, 10);
  const user = userRepository.create(req.body as User);
  await userRepository.save(user);

  const { password, ...data } = user;

  return res.json(data);
});

export default usersRouter;
