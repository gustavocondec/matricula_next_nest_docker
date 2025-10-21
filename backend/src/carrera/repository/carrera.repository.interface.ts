import { Carrera } from "../models/carrera.entity";

export const CARRERA_REPOSITORY = Symbol("CARRERA_REPOSITORY");

export interface CarreraRepositoryPort {
  create(data: Partial<Carrera>): Carrera;
  save(entity: Carrera): Promise<Carrera>;
  findAll(): Promise<Carrera[]>;
  findByFacultadId(facultadId: number): Promise<Carrera[]>;
  findById(id: number): Promise<Carrera | null>;
  updateById(id: number, partial: Partial<Carrera>): Promise<Carrera>;
  setActiveStatus(id: number, active: boolean): Promise<Carrera>;
}

