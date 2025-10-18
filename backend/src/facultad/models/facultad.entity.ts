import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Carrera } from '../../carrera/models/carrera.entity';

@Entity({ name: 'facultad' })
export class Facultad {
  @PrimaryGeneratedColumn({ name: 'facultad_id' })
  id!: number;

  @Column({ length: 100, unique: true })
  nombre!: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  ubicacion?: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  decano?: string | null;

  @CreateDateColumn({ name: 'fecha_registro' })
  fechaRegistro!: Date;

  @Column({ default: true })
  activo!: boolean;

  @OneToMany(() => Carrera, (carrera) => carrera.facultad)
  carreras!: Carrera[];
}
