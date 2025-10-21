import { Facultad } from "../models/facultad.entity";

export const FACULTAD_REPOSITORY = Symbol("FACULTAD_REPOSITORY");

export interface FacultadRepositoryPort {
  create(data: Partial<Facultad>): Facultad;
  save(entity: Facultad): Promise<Facultad>;
  findAll(): Promise<Facultad[]>;
  findById(id: number): Promise<Facultad | null>;
  updateById(id: number, partial: Partial<Facultad>): Promise<Facultad>;
  setActiveStatus(id: number, active: boolean): Promise<Facultad>;
  deleteById(id: number): Promise<void>;
}
