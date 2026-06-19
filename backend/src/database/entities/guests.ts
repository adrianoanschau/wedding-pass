import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { UserRole } from "../enum/user-role";

@Entity("guests")
export class Guest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "first_name", type: "varchar" })
  firstName: string;

  @Column({ name: "last_name", type: "varchar" })
  lastName: string;

  @Column({ name: "email", type: "varchar" })
  email: string;

  @Column({ name: "cpf", type: "varchar", length: 11, unique: true })
  cpf: string;

  @Column({ name: "table_number", type: "int" })
  tableNumber: number;

  @Column({ name: "checkin", type: "boolean", default: false })
  checkin: boolean;
}
