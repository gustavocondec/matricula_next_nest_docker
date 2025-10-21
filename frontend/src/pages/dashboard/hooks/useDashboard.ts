import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { Carrera, Facultad } from '../../../models';
import { carreraService } from '../../../services/carrera.service';
import { facultadService } from '../../../services/facultad.service';
import type {
  CarreraFormState,
  FacultadFormState,
} from '../types';

const initialFacultadForm: FacultadFormState = {
  nombre: '',
  descripcion: '',
  ubicacion: '',
  decano: '',
  activo: true,
};

const initialCarreraForm: CarreraFormState = {
  nombre: '',
  descripcion: '',
  duracion_semestres: 1,
  titulo_otorgado: '',
  activo: true,
  facultad_id: null,
};

function toFacultadPayload(form: FacultadFormState) {
  return {
    nombre: form.nombre,
    descripcion: form.descripcion || undefined,
    ubicacion: form.ubicacion || undefined,
    decano: form.decano || undefined,
    activo: form.activo,
  };
}

function toCarreraPayload(form: CarreraFormState) {
  return {
    nombre: form.nombre,
    descripcion: form.descripcion || undefined,
    duracion_semestres: form.duracion_semestres,
    titulo_otorgado: form.titulo_otorgado || undefined,
    activo: form.activo,
    facultad_id: form.facultad_id ?? 0,
  };
}

export function useDashboard() {
  const [facultades, setFacultades] = useState<Facultad[]>([]);
  const [carreras, setCarreras] = useState<Carrera[]>([]);
  const [selectedFacultadId, setSelectedFacultadId] = useState<number | null>(
    null,
  );
  const [facultadForm, setFacultadForm] =
    useState<FacultadFormState>(initialFacultadForm);
  const [carreraForm, setCarreraForm] =
    useState<CarreraFormState>(initialCarreraForm);
  const [editingFacultadId, setEditingFacultadId] = useState<number | null>(
    null,
  );
  const [editingCarreraId, setEditingCarreraId] = useState<number | null>(null);
  const [isLoadingFacultades, setIsLoadingFacultades] =
    useState<boolean>(false);
  const [isLoadingCarreras, setIsLoadingCarreras] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const messageTimeoutRef = useRef<number | null>(null);

  const clearMessages = useCallback(() => {
    setFeedback(null);
    setError(null);
  }, []);

  useEffect(() => {
    return () => {
      if (messageTimeoutRef.current) {
        window.clearTimeout(messageTimeoutRef.current);
      }
    };
  }, []);

  const showMessage = useCallback(
    (message: string, type: 'success' | 'error' = 'success') => {
      if (messageTimeoutRef.current) {
        window.clearTimeout(messageTimeoutRef.current);
      }

      if (type === 'error') {
        setError(message);
        setFeedback(null);
      } else {
        setFeedback(message);
        setError(null);
      }

      messageTimeoutRef.current = window.setTimeout(() => {
        clearMessages();
        messageTimeoutRef.current = null;
      }, 3000);
    },
    [clearMessages],
  );

  const selectedFacultad = useMemo(
    () =>
      facultades.find((item) => item.facultad_id === selectedFacultadId) ??
      null,
    [facultades, selectedFacultadId],
  );

  const loadFacultades = useCallback(async () => {
    try {
      setIsLoadingFacultades(true);
      const data = await facultadService.fetchAll();
      setFacultades(data);

      if (selectedFacultadId === null && data.length > 0) {
        const firstFacultad = data[0].facultad_id;
        setSelectedFacultadId(firstFacultad);
        setCarreraForm((prev) => ({
          ...prev,
          facultad_id: firstFacultad,
        }));
      }
    } catch (err) {
      showMessage((err as Error).message, 'error');
    } finally {
      setIsLoadingFacultades(false);
    }
  }, [selectedFacultadId, showMessage]);

  const loadCarreras = useCallback(
    async (facultadId: number) => {
      try {
        setIsLoadingCarreras(true);
        const data = await carreraService.fetchByFacultad(facultadId);
        setCarreras(data);
      } catch (err) {
        showMessage((err as Error).message, 'error');
      } finally {
        setIsLoadingCarreras(false);
      }
    },
    [showMessage],
  );

  useEffect(() => {
    void loadFacultades();
  }, [loadFacultades]);

  useEffect(() => {
    if (selectedFacultadId !== null) {
      void loadCarreras(selectedFacultadId);
    } else {
      setCarreras([]);
    }
  }, [loadCarreras, selectedFacultadId]);

  const resetFacultadForm = useCallback(() => {
    setEditingFacultadId(null);
    setFacultadForm(initialFacultadForm);
  }, []);

  const resetCarreraForm = useCallback(() => {
    setEditingCarreraId(null);
    setCarreraForm((prev) => ({
      ...initialCarreraForm,
      facultad_id: selectedFacultadId ?? prev.facultad_id,
    }));
  }, [selectedFacultadId]);

  const updateFacultadForm = useCallback(
    (changes: Partial<FacultadFormState>) => {
      setFacultadForm((prev) => ({ ...prev, ...changes }));
    },
    [],
  );

  const updateCarreraForm = useCallback(
    (changes: Partial<CarreraFormState>) => {
      setCarreraForm((prev) => ({ ...prev, ...changes }));
    },
    [],
  );

  const handleFacultadSelection = useCallback((id: number) => {
    setSelectedFacultadId(id);
    setCarreraForm((prev) => ({ ...prev, facultad_id: id }));
  }, []);

  const handleFacultadSubmit = useCallback(async () => {
    try {
      if (editingFacultadId !== null) {
        const updated = await facultadService.update(
          editingFacultadId,
          toFacultadPayload(facultadForm),
        );
        setFacultades((prev) =>
          prev.map((item) =>
            item.facultad_id === updated.facultad_id ? updated : item,
          ),
        );
        showMessage('Facultad actualizada exitosamente.');
      } else {
        const created = await facultadService.create(
          toFacultadPayload(facultadForm),
        );
        setFacultades((prev) => [...prev, created]);
        if (selectedFacultadId === null) {
          setSelectedFacultadId(created.facultad_id);
        }
        showMessage('Facultad creada exitosamente.');
      }
      resetFacultadForm();
    } catch (err) {
      showMessage((err as Error).message, 'error');
    }
  }, [
    editingFacultadId,
    facultadForm,
    resetFacultadForm,
    selectedFacultadId,
    showMessage,
  ]);

  const handleCarreraSubmit = useCallback(async () => {
    if (!carreraForm.facultad_id) {
      showMessage('Seleccione una facultad antes de crear una carrera.', 'error');
      return;
    }

    const payload = toCarreraPayload(carreraForm);

    try {
      if (editingCarreraId !== null) {
        const updated = await carreraService.update(editingCarreraId, payload);
        setCarreras((prev) =>
          prev.map((item) =>
            item.carrera_id === updated.carrera_id ? updated : item,
          ),
        );
        showMessage('Carrera actualizada exitosamente.');
      } else {
        const created = await carreraService.create(payload);
        setCarreras((prev) => [...prev, created]);
        showMessage('Carrera creada exitosamente.');
      }
      resetCarreraForm();
    } catch (err) {
      showMessage((err as Error).message, 'error');
    }
  }, [carreraForm, editingCarreraId, resetCarreraForm, showMessage]);

  const editFacultad = useCallback((facultad: Facultad) => {
    setEditingFacultadId(facultad.facultad_id);
    setFacultadForm({
      nombre: facultad.nombre,
      descripcion: facultad.descripcion ?? '',
      ubicacion: facultad.ubicacion ?? '',
      decano: facultad.decano ?? '',
      activo: facultad.activo,
    });
  }, []);

  const editCarrera = useCallback((carrera: Carrera) => {
    setEditingCarreraId(carrera.carrera_id);
    setCarreraForm({
      nombre: carrera.nombre,
      descripcion: carrera.descripcion ?? '',
      duracion_semestres: carrera.duracion_semestres,
      titulo_otorgado: carrera.titulo_otorgado ?? '',
      activo: carrera.activo,
      facultad_id: carrera.facultad_id,
    });
  }, []);

  const removeFacultad = useCallback(
    async (id: number) => {
      try {
        await facultadService.remove(id);
        setFacultades((prev) =>
          prev.filter((item) => item.facultad_id !== id),
        );
        if (selectedFacultadId === id) {
          setSelectedFacultadId(null);
          setCarreras([]);
        }
        showMessage('Facultad eliminada (marcada como inactiva).');
      } catch (err) {
        showMessage((err as Error).message, 'error');
      }
    },
    [selectedFacultadId, showMessage],
  );

  const removeCarrera = useCallback(
    async (id: number) => {
      try {
        await carreraService.remove(id);
        setCarreras((prev) =>
          prev.filter((item) => item.carrera_id !== id),
        );
        showMessage('Carrera eliminada (marcada como inactiva).');
      } catch (err) {
        showMessage((err as Error).message, 'error');
      }
    },
    [showMessage],
  );

  return {
    facultades,
    carreras,
    selectedFacultadId,
    selectedFacultad,
    facultadForm,
    carreraForm,
    editingFacultadId,
    editingCarreraId,
    isLoadingFacultades,
    isLoadingCarreras,
    feedback,
    error,
    handleFacultadSubmit,
    handleCarreraSubmit,
    handleFacultadSelection,
    editFacultad,
    editCarrera,
    removeFacultad,
    removeCarrera,
    resetFacultadForm,
    resetCarreraForm,
    updateFacultadForm,
    updateCarreraForm,
  };
}
