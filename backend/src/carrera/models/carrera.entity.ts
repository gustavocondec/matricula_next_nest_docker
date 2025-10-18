import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
} from 'typeorm';
import { Facultad } from '../../facultad/models/facultad.entity';

@Entity({ name: 'carrera' })
export class Carrera {
  @PrimaryGeneratedColumn({ name: 'carrera_id' })
  id!: number;

  @ManyToOne(() => Facultad, (facultad) => facultad.carreras, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'facultad_id' })
  facultad!: Facultad;

  @RelationId((carrera: Carrera) => carrera.facultad)
  facultadId!: number;

  @Column({ length: 100 })
  nombre!: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string | null;

  @Column({ name: 'duracion_semestres', type: 'int' })
  duracionSemestres!: number;

  @Column({ name: 'titulo_otorgado', type: 'varchar', length: 100, nullable: true })
  tituloOtorgado?: string | null;

  @CreateDateColumn({ name: 'fecha_registro' })
  fechaRegistro!: Date;

  @Column({ default: true })
  activo!: boolean;
}
