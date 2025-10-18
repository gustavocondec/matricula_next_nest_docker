import type { Carrera, CarreraPayload } from '../models';
import { carreraRepository } from '../repositories/carrera.repository';

function sanitizePayload(
  payload: Partial<CarreraPayload>,
): Partial<CarreraPayload> {
  return {
    ...payload,
    descripcion: payload.descripcion?.trim() || undefined,
    titulo_otorgado: payload.titulo_otorgado?.trim() || undefined,
  };
}

export const carreraService = {
  fetchAll(): Promise<Carrera[]> {
    return carreraRepository.list();
  },
  fetchByFacultad(facultadId: number): Promise<Carrera[]> {
    return carreraRepository.listByFacultad(facultadId);
  },
  create(payload: CarreraPayload): Promise<Carrera> {
    return carreraRepository.create(sanitizePayload(payload) as CarreraPayload);
  },
  update(id: number, payload: Partial<CarreraPayload>): Promise<Carrera> {
    return carreraRepository.update(id, sanitizePayload(payload));
  },
  remove(id: number): Promise<Carrera> {
    return carreraRepository.remove(id);
  },
};
