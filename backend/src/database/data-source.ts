import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entities/users";
import { Guest } from "./entities/guests";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST!,
  port: 3306,
  username: process.env.DB_USER!,
  password: process.env.DB_PASS!,
  database: process.env.DB_DATABASE!,
  logging: true,
  synchronize: true,
  entities: [User, Guest],
});
