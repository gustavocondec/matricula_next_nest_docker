import { httpClient } from '../lib/httpClient';
import type { Carrera, CarreraPayload } from '../models';

const baseUrl = '/carreras';

export const carreraRepository = {
  list(): Promise<Carrera[]> {
    return httpClient.get<Carrera[]>(baseUrl);
  },
  listByFacultad(facultadId: number): Promise<Carrera[]> {
    return httpClient.get<Carrera[]>(`${baseUrl}/facultad/${facultadId}`);
  },
  create(payload: CarreraPayload): Promise<Carrera> {
    return httpClient.post<Carrera>(baseUrl, payload);
  },
  update(id: number, payload: Partial<CarreraPayload>): Promise<Carrera> {
    return httpClient.put<Carrera>(`${baseUrl}/${id}`, payload);
  },
  remove(id: number): Promise<Carrera> {
    return httpClient.delete<Carrera>(`${baseUrl}/${id}`);
  },
};
