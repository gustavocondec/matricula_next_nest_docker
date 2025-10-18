import { httpClient } from "./client";
import type { Carrera, CarreraPayload } from "../types";

export const carreraApi = {
  list: () => httpClient.get<Carrera[]>("/carreras"),
  listByFacultad: (facultad_id: number) =>
    httpClient.get<Carrera[]>(`/carreras/facultad/${facultad_id}`),
  create: (payload: CarreraPayload) =>
    httpClient.post<Carrera>("/carreras", payload),
  update: (id: number, payload: Partial<CarreraPayload>) =>
    httpClient.put<Carrera>(`/carreras/${id}`, payload),
  remove: (id: number) => httpClient.delete<Carrera>(`/carreras/${id}`),
};
