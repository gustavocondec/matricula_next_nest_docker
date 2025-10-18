import type { Facultad } from './facultad';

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

export type CarreraPayload = Omit<
  Carrera,
  'id' | 'fecha_registro' | 'activo' | 'facultad_id' | 'facultad'
> & { activo?: boolean; facultad_id: number };
