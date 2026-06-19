import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../database/data-source";
import { User } from "../database/entities/users";

const authRouter = Router();
const userRepository = AppDataSource.getRepository(User);

authRouter.post("/login", async (req, res) => {
  const user = await userRepository.findOneBy({ email: req.body.email });

  if (!user || !bcrypt.compareSync(req.body.password, user.password)) {
    return res.status(401).json({ message: "Credenciais Inválidas" });
  }

  const { password, ...data } = user;

  const token = jwt.sign(
    { id: data.id, email: data.email },
    process.env.JWT_SECRET!,
  );

  return res.json({ token, user: data });
});

export default authRouter;
