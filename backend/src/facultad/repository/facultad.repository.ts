import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Facultad } from "../models/facultad.entity";
import { FacultadRepositoryPort } from "./facultad.repository.interface";

@Injectable()
export class FacultadRepository implements FacultadRepositoryPort {
  constructor(
    @InjectRepository(Facultad)
    private readonly repository: Repository<Facultad>
  ) {}

  create(data: Partial<Facultad>): Facultad {
    return this.repository.create(data);
  }

  save(entity: Facultad): Promise<Facultad> {
    return this.repository.save(entity);
  }

  findAll(): Promise<Facultad[]> {
    return this.repository.find({
      order: { facultad_id: "ASC" },
      relations: ["carreras"],
    });
  }

  findById(id: number): Promise<Facultad | null> {
    return this.repository.findOne({
      where: { facultad_id: id },
      relations: ["carreras"],
    });
  }

  async updateById(id: number, partial: Partial<Facultad>): Promise<Facultad> {
    const entity = await this.repository.preload({
      facultad_id: id,
      ...partial,
    });
    if (!entity) {
      throw new Error(`Facultad with id ${id} not found for update`);
    }
    return this.repository.save(entity);
  }

  async setActiveStatus(id: number, active: boolean): Promise<Facultad> {
    await this.repository.update({ facultad_id: id }, { activo: active });
    const updated = await this.findById(id);
    if (!updated) {
      throw new Error(`Facultad with id ${id} not found after status change`);
    }
    return updated;
  }

  async deleteById(id: number): Promise<void> {
    const result = await this.repository.delete({ facultad_id: id });
    if (result.affected === 0) {
      throw new Error(`Facultad with id ${id} not found for deletion`);
    }
  }
}
