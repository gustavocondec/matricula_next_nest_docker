import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CarreraRepository } from "../repository/carrera.repository";
import { CreateCarreraDto } from "../dto/create-carrera.dto";
import { UpdateCarreraDto } from "../dto/update-carrera.dto";
import { Carrera } from "../models/carrera.entity";
import { FacultadService } from "../../facultad/service/facultad.service";

@Injectable()
export class CarreraService {
  constructor(
    private readonly carreraRepository: CarreraRepository,
    private readonly facultadService: FacultadService
  ) {}

  async create(payload: CreateCarreraDto): Promise<Carrera> {
    const facultad = await this.facultadService.findOne(payload.facultad_id);
    if (!facultad.activo) {
      throw new BadRequestException(
        "No se puede registrar una carrera en una facultad inactiva."
      );
    }

    const { facultad_id: _facultad_id, ...rest } = payload;
    const entity = this.carreraRepository.create({
      ...rest,
      facultad,
    });

    try {
      return await this.carreraRepository.save(entity);
    } catch (error: unknown) {
      throw new BadRequestException(
        "No se pudo crear la carrera. Revise que el nombre sea único.",
        {
          cause: error instanceof Error ? error : undefined,
        }
      );
    }
  }

  findAll(): Promise<Carrera[]> {
    return this.carreraRepository.findAll();
  }

  async findByFacultad(facultad_id: number): Promise<Carrera[]> {
    await this.facultadService.findOne(facultad_id);
    return this.carreraRepository.findByfacultad_id(facultad_id);
  }

  async findOne(id: number): Promise<Carrera> {
    const carrera = await this.carreraRepository.findById(id);
    if (!carrera) {
      throw new NotFoundException(`Carrera con id ${id} no encontrada`);
    }
    return carrera;
  }

  async update(id: number, payload: UpdateCarreraDto): Promise<Carrera> {
    const existing = await this.findOne(id);
    let facultad = existing.facultad;

    if (payload.facultad_id && payload.facultad_id !== existing.facultad_id) {
      facultad = await this.facultadService.findOne(payload.facultad_id);
      if (!facultad.activo) {
        throw new BadRequestException(
          "No se puede asignar la carrera a una facultad inactiva."
        );
      }
    }

    const { facultad_id: _facultad_id, ...rest } = payload;
    const updateData: Partial<Carrera> = {
      ...rest,
      facultad,
    };

    try {
      return await this.carreraRepository.updateById(id, updateData);
    } catch (error: unknown) {
      throw new BadRequestException(
        "No se pudo actualizar la carrera. Revise que el nombre sea único.",
        {
          cause: error instanceof Error ? error : undefined,
        }
      );
    }
  }

  async remove(id: number): Promise<Carrera> {
    await this.findOne(id);
    return this.carreraRepository.setActiveStatus(id, false);
  }
}
