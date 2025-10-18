import type { Facultad, FacultadPayload } from '../models';
import { facultadRepository } from '../repositories/facultad.repository';

function sanitizePayload(payload: FacultadPayload): FacultadPayload {
  return {
    ...payload,
    descripcion: payload.descripcion?.trim() || undefined,
    ubicacion: payload.ubicacion?.trim() || undefined,
    decano: payload.decano?.trim() || undefined,
  };
}

export const facultadService = {
  fetchAll(): Promise<Facultad[]> {
    return facultadRepository.list();
  },
  create(payload: FacultadPayload): Promise<Facultad> {
    return facultadRepository.create(sanitizePayload(payload));
  },
  update(id: number, payload: FacultadPayload): Promise<Facultad> {
    return facultadRepository.update(id, sanitizePayload(payload));
  },
  remove(id: number): Promise<Facultad> {
    return facultadRepository.remove(id);
  },
};
