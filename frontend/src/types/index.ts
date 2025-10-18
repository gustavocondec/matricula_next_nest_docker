export interface Facultad {
  id: number;
  nombre: string;
  descripcion?: string | null;
  ubicacion?: string | null;
  decano?: string | null;
  fechaRegistro: string;
  activo: boolean;
}

export interface Carrera {
  id: number;
  nombre: string;
  descripcion?: string | null;
  duracionSemestres: number;
  tituloOtorgado?: string | null;
  fechaRegistro: string;
  activo: boolean;
  facultadId: number;
  facultad?: Facultad;
}

export type FacultadPayload = Omit<
  Facultad,
  'id' | 'fechaRegistro' | 'activo'
> & { activo?: boolean };

export type CarreraPayload = Omit<
  Carrera,
  'id' | 'fechaRegistro' | 'activo' | 'facultadId'
> & { activo?: boolean; facultadId: number };
