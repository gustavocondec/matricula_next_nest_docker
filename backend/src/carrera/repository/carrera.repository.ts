import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Carrera } from "../models/carrera.entity";
import { CarreraRepositoryPort } from "./carrera.repository.interface";

@Injectable()
export class CarreraRepository implements CarreraRepositoryPort {
  constructor(
    @InjectRepository(Carrera)
    private readonly repository: Repository<Carrera>
  ) {}

  create(data: Partial<Carrera>): Carrera {
    return this.repository.create(data);
  }

  save(entity: Carrera): Promise<Carrera> {
    return this.repository.save(entity);
  }

  findAll(): Promise<Carrera[]> {
    return this.repository.find({
      order: { carrera_id: "ASC" },
      relations: ["facultad"],
    });
  }

  findByFacultadId(facultadId: number): Promise<Carrera[]> {
    return this.repository.find({
      where: { facultad: { facultad_id: facultadId } },
      order: { carrera_id: "ASC" },
      relations: ["facultad"],
    });
  }

  findById(id: number): Promise<Carrera | null> {
    return this.repository.findOne({
      where: { carrera_id: id },
      relations: ["facultad"],
    });
  }

  async updateById(id: number, partial: Partial<Carrera>): Promise<Carrera> {
    const entity = await this.repository.preload({
      carrera_id: id,
      ...partial,
    });
    if (!entity) {
      throw new Error(`Carrera with id ${id} not found for update`);
    }
    return this.repository.save(entity);
  }

  async setActiveStatus(id: number, active: boolean): Promise<Carrera> {
    await this.repository.update({ carrera_id: id }, { activo: active });
    const updated = await this.findById(id);
    if (!updated) {
      throw new Error(`Carrera with id ${id} not found after status change`);
    }
    return updated;
  }
}
