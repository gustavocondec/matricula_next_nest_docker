export interface Facultad {
  facultad_id: number;
  nombre: string;
  descripcion?: string | null;
  ubicacion?: string | null;
  decano?: string | null;
  fecha_registro: string;
  activo: boolean;
}

export type FacultadPayload = Omit<
  Facultad,
  'facultad_id' | 'fecha_registro' | 'activo'
> & { activo?: boolean };
