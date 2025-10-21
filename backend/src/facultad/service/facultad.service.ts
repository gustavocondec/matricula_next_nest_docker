import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateFacultadDto } from '../dto/create-facultad.dto';
import { UpdateFacultadDto } from '../dto/update-facultad.dto';
import { Facultad } from '../models/facultad.entity';
import {
  FACULTAD_REPOSITORY,
  FacultadRepositoryPort,
} from '../repository/facultad.repository.interface';
import { FacultadServicePort } from './facultad.service.interface';

@Injectable()
export class FacultadService implements FacultadServicePort {
  constructor(
    @Inject(FACULTAD_REPOSITORY)
    private readonly facultadRepository: FacultadRepositoryPort,
  ) {}

  async create(payload: CreateFacultadDto): Promise<Facultad> {
    const entity = this.facultadRepository.create({
      ...payload,
    });

    try {
      return await this.facultadRepository.save(entity);
    } catch (error: unknown) {
      throw new BadRequestException(
        'No se pudo crear la facultad. Revise que el nombre sea único.',
        {
          cause: error instanceof Error ? error : undefined,
        },
      );
    }
  }

  findAll(): Promise<Facultad[]> {
    return this.facultadRepository.findAll();
  }

  async findOne(id: number): Promise<Facultad> {
    const result = await this.facultadRepository.findById(id);
    if (!result) {
      throw new NotFoundException(`Facultad con id ${id} no encontrada`);
    }
    return result;
  }

  async update(id: number, payload: UpdateFacultadDto): Promise<Facultad> {
    await this.findOne(id);
    try {
      return await this.facultadRepository.updateById(id, payload);
    } catch (error: unknown) {
      throw new BadRequestException(
        'No se pudo actualizar la facultad. Revise que el nombre sea único.',
        {
          cause: error instanceof Error ? error : undefined,
        },
      );
    }
  }

  async toggleActivo(id: number, activo: boolean): Promise<Facultad> {
    await this.findOne(id);
    return this.facultadRepository.setActiveStatus(id, activo);
  }

  async remove(id: number): Promise<Facultad> {
    const facultad = await this.findOne(id);

    const carreras = facultad.carreras ?? [];
    if (carreras.length > 0) {
      throw new BadRequestException(
        'No se puede eliminar una facultad con carreras asociadas.',
      );
    }

    await this.facultadRepository.deleteById(id);
    return facultad;
  }
}
