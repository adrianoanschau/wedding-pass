import { Router } from "express";
import { AppDataSource } from "../database/data-source";
import { Guest } from "../database/entities/guests";
import { FindOptionsWhere, ILike } from "typeorm";

const guestsRouter = Router();
const guestRepository = AppDataSource.getRepository(Guest);

guestsRouter.get("/", async (req, res) => {
  const { search } = req.query;
  let data: Guest[] = [];
  if (search) {
    data = await guestRepository.find({
      where: [
        { firstName: ILike(`%${search}%`) },
        { lastName: ILike(`%${search}%`) },
      ],
    });
  } else {
    data = await guestRepository.find();
  }
  
  return res.json(data);
});

guestsRouter.post("/", async (req, res) => {
  const data = guestRepository.create(req.body as Guest);
  await guestRepository.save(data);

  return res.json(data);
});

guestsRouter.put("/:id", async (req, res) => {
  const id = Number(req.params);
  const data = await guestRepository.findOneBy({ id });

  if (!data) {
    return res.status(404).json({ message: "Convidado não encontrado!" });
  }

  const body = req.body;

  data.firstName = body.firstName || data.firstName;
  data.lastName = body.lastName || data.lastName;
  data.cpf = body.cpf || data.cpf;
  data.email = body.email || data.email;
  data.tableNumber = body.tableNumber || data.tableNumber;

  await guestRepository.save(data);

  return res.json(data);
});

guestsRouter.patch("/:id/checkin", async (req, res) => {
  const id = Number(req.params.id);
  const data = await guestRepository.findOneBy({ id });

  if (!data) {
    return res.status(404).json({ message: "Convidado não encontrado!" });
  }

  data.checkin = !!req.body.checkin;
  await guestRepository.save(data);

  const message = data.checkin ? "Checkin Realizado!" : "Checkin desfeito.";

  return res.json({ message });
});

guestsRouter.delete("/:id", async (req, res) => {
  const id = Number(req.params);
  const data = await guestRepository.findOneBy({ id });

  if (!data) {
    return res.status(404).json({ message: "Convidado não encontrado!" });
  }

  await guestRepository.delete(id);

  return res.status(204);
});

export default guestsRouter;
