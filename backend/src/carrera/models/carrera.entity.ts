import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
} from "typeorm";
import { Facultad } from "../../facultad/models/facultad.entity";

@Entity({ name: "carrera" })
export class Carrera {
  @PrimaryGeneratedColumn("increment")
  carrera_id!: number;

  @ManyToOne(() => Facultad, (facultad) => facultad.carreras, {
    nullable: false,
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "facultad_id" })
  facultad!: Facultad;

  @RelationId((carrera: Carrera) => carrera.facultad)
  facultad_id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: "text", nullable: true })
  descripcion: string | null;

  @Column({ type: "int" })
  duracion_semestres: number;

  @Column({
    type: "varchar",
    length: 100,
    nullable: true,
  })
  titulo_otorgado?: string | null;

  @CreateDateColumn({ default: () => "CURRENT_TIMESTAMP" })
  fecha_registro!: Date;

  @Column({ default: true })
  activo: boolean;
}
