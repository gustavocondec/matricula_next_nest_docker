export interface Facultad {
  facultad_id: number;
  nombre: string;
  descripcion?: string | null;
  ubicacion?: string | null;
  decano?: string | null;
  fecha_registro: string;
  activo: boolean;
}

export interface Carrera {
  id: number;
  nombre: string;
  descripcion?: string | null;
  duracion_semestres: number;
  titulo_otorgado?: string | null;
  fecha_registro: string;
  activo: boolean;
  facultad_id: number;
  facultad?: Facultad;
}

export type FacultadPayload = Omit<
  Facultad,
  "facultad_id" | "fecha_registro" | "activo"
> & { activo?: boolean };

export type CarreraPayload = Omit<
  Carrera,
  "id" | "fecha_registro" | "activo" | "facultad_id"
> & { activo?: boolean; facultad_id: number };
