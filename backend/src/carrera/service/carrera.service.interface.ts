import { CreateCarreraDto } from "../dto/create-carrera.dto";
import { UpdateCarreraDto } from "../dto/update-carrera.dto";
import { Carrera } from "../models/carrera.entity";

export const CARRERA_SERVICE = Symbol("CARRERA_SERVICE");

export interface CarreraServicePort {
  create(payload: CreateCarreraDto): Promise<Carrera>;
  findAll(): Promise<Carrera[]>;
  findByFacultad(facultadId: number): Promise<Carrera[]>;
  findOne(id: number): Promise<Carrera>;
  update(id: number, payload: UpdateCarreraDto): Promise<Carrera>;
  remove(id: number): Promise<Carrera>;
}

