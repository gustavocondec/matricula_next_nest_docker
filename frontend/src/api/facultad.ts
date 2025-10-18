import { httpClient } from './client';
import type { Facultad, FacultadPayload } from '../types';

export const facultadApi = {
  list: () => httpClient.get<Facultad[]>('/facultades'),
  create: (payload: FacultadPayload) => httpClient.post<Facultad>('/facultades', payload),
  update: (id: number, payload: FacultadPayload) =>
    httpClient.put<Facultad>(`/facultades/${id}`, payload),
  remove: (id: number) => httpClient.delete<Facultad>(`/facultades/${id}`),
};
