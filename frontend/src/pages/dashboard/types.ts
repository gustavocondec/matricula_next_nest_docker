import type { Carrera, Facultad } from '../../models';

export interface FacultadFormState {
  nombre: string;
  descripcion: string;
  ubicacion: string;
  decano: string;
  activo: boolean;
}

export interface CarreraFormState {
  nombre: string;
  descripcion: string;
  duracion_semestres: number;
  titulo_otorgado: string;
  activo: boolean;
  facultad_id: number | null;
}

export interface DashboardState {
  facultades: Facultad[];
  carreras: Carrera[];
  selectedFacultadId: number | null;
  editingFacultadId: number | null;
  editingCarreraId: number | null;
  facultadForm: FacultadFormState;
  carreraForm: CarreraFormState;
  isLoadingFacultades: boolean;
  isLoadingCarreras: boolean;
  feedback: string | null;
  error: string | null;
}
