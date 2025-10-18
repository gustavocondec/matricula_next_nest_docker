import { httpClient } from '../lib/httpClient';
import type { Facultad, FacultadPayload } from '../models';

const baseUrl = '/facultades';

export const facultadRepository = {
  list(): Promise<Facultad[]> {
    return httpClient.get<Facultad[]>(baseUrl);
  },
  create(payload: FacultadPayload): Promise<Facultad> {
    return httpClient.post<Facultad>(baseUrl, payload);
  },
  update(id: number, payload: FacultadPayload): Promise<Facultad> {
    return httpClient.put<Facultad>(`${baseUrl}/${id}`, payload);
  },
  remove(id: number): Promise<Facultad> {
    return httpClient.delete<Facultad>(`${baseUrl}/${id}`);
  },
};
