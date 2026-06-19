import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { UserRole } from "../enum/user-role";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "first_name", type: "varchar" })
  firstName: number;

  @Column({ name: "last_name", type: "varchar" })
  lastName: number;

  @Column({ name: "email", type: "varchar", unique: true })
  email: string;

  @Column({ name: "password", type: "varchar" })
  password: string;

  @Column({ name: "cpf", type: "varchar", length: 11, unique: true })
  cpf: string;

  @Column({ name: "role", type: "enum", enum: UserRole })
  role: UserRole;
}
