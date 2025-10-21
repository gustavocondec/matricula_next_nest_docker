import { CreateFacultadDto } from "../dto/create-facultad.dto";
import { UpdateFacultadDto } from "../dto/update-facultad.dto";
import { Facultad } from "../models/facultad.entity";

export const FACULTAD_SERVICE = Symbol("FACULTAD_SERVICE");

export interface FacultadServicePort {
  create(payload: CreateFacultadDto): Promise<Facultad>;
  findAll(): Promise<Facultad[]>;
  findOne(id: number): Promise<Facultad>;
  update(id: number, payload: UpdateFacultadDto): Promise<Facultad>;
  toggleActivo(id: number, activo: boolean): Promise<Facultad>;
  remove(id: number): Promise<Facultad>;
}

