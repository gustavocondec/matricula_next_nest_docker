import { useEffect, useMemo, useState } from 'react';
import type { FormEvent, JSX } from 'react';
import { carreraApi } from '../api/carrera';
import { facultadApi } from '../api/facultad';
import type { Carrera, Facultad } from '../types';

interface FacultadFormState {
  nombre: string;
  descripcion: string;
  ubicacion: string;
  decano: string;
  activo: boolean;
}

interface CarreraFormState {
  nombre: string;
  descripcion: string;
  duracionSemestres: number;
  tituloOtorgado: string;
  activo: boolean;
  facultadId: number | null;
}

const initialFacultadState: FacultadFormState = {
  nombre: '',
  descripcion: '',
  ubicacion: '',
  decano: '',
  activo: true,
};

const initialCarreraState: CarreraFormState = {
  nombre: '',
  descripcion: '',
  duracionSemestres: 1,
  tituloOtorgado: '',
  activo: true,
  facultadId: null,
};

export function Dashboard(): JSX.Element {
  const [facultades, setFacultades] = useState<Facultad[]>([]);
  const [carreras, setCarreras] = useState<Carrera[]>([]);
  const [selectedFacultadId, setSelectedFacultadId] = useState<number | null>(null);

  const [facultadForm, setFacultadForm] = useState<FacultadFormState>(initialFacultadState);
  const [carreraForm, setCarreraForm] = useState<CarreraFormState>(initialCarreraState);

  const [editingFacultadId, setEditingFacultadId] = useState<number | null>(null);
  const [editingCarreraId, setEditingCarreraId] = useState<number | null>(null);

  const [isLoadingFacultades, setIsLoadingFacultades] = useState<boolean>(false);
  const [isLoadingCarreras, setIsLoadingCarreras] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedFacultad = useMemo(
    () => facultades.find((item) => item.id === selectedFacultadId) ?? null,
    [facultades, selectedFacultadId],
  );

  useEffect(() => {
    void loadFacultades();
  }, []);

  useEffect(() => {
    if (selectedFacultadId !== null) {
      void loadCarreras(selectedFacultadId);
    } else {
      setCarreras([]);
    }
  }, [selectedFacultadId]);

  const showTemporaryMessage = (message: string, isError = false) => {
    if (isError) {
      setError(message);
      setFeedback(null);
    } else {
      setFeedback(message);
      setError(null);
    }
    window.setTimeout(() => {
      setFeedback(null);
      setError(null);
    }, 3000);
  };

  const loadFacultades = async () => {
    try {
      setIsLoadingFacultades(true);
      const data = await facultadApi.list();
      setFacultades(data);
      if (selectedFacultadId === null && data.length > 0) {
        setSelectedFacultadId(data[0].id);
        setCarreraForm((prev) => ({ ...prev, facultadId: data[0].id }));
      }
    } catch (err) {
      showTemporaryMessage((err as Error).message, true);
    } finally {
      setIsLoadingFacultades(false);
    }
  };

  const loadCarreras = async (facultadId: number) => {
    try {
      setIsLoadingCarreras(true);
      const data = await carreraApi.listByFacultad(facultadId);
      setCarreras(data);
    } catch (err) {
      showTemporaryMessage((err as Error).message, true);
    } finally {
      setIsLoadingCarreras(false);
    }
  };

  const handleFacultadSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      if (editingFacultadId !== null) {
        const updated = await facultadApi.update(editingFacultadId, facultadForm);
        setFacultades((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item)),
        );
        showTemporaryMessage('Facultad actualizada exitosamente.');
      } else {
        const created = await facultadApi.create(facultadForm);
        setFacultades((prev) => [...prev, created]);
        if (selectedFacultadId === null) {
          setSelectedFacultadId(created.id);
        }
        showTemporaryMessage('Facultad creada exitosamente.');
      }
      resetFacultadForm();
    } catch (err) {
      showTemporaryMessage((err as Error).message, true);
    }
  };

  const handleCarreraSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!carreraForm.facultadId) {
      showTemporaryMessage('Seleccione una facultad antes de crear una carrera.', true);
      return;
    }

    const payload = {
      nombre: carreraForm.nombre,
      descripcion: carreraForm.descripcion || undefined,
      duracionSemestres: carreraForm.duracionSemestres,
      tituloOtorgado: carreraForm.tituloOtorgado || undefined,
      activo: carreraForm.activo,
      facultadId: carreraForm.facultadId,
    };

    try {
      if (editingCarreraId !== null) {
        const updated = await carreraApi.update(editingCarreraId, payload);
        setCarreras((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item)),
        );
        showTemporaryMessage('Carrera actualizada exitosamente.');
      } else {
        const created = await carreraApi.create(payload);
        setCarreras((prev) => [...prev, created]);
        showTemporaryMessage('Carrera creada exitosamente.');
      }
      resetCarreraForm();
    } catch (err) {
      showTemporaryMessage((err as Error).message, true);
    }
  };

  const editFacultad = (facultad: Facultad) => {
    setEditingFacultadId(facultad.id);
    setFacultadForm({
      nombre: facultad.nombre,
      descripcion: facultad.descripcion ?? '',
      ubicacion: facultad.ubicacion ?? '',
      decano: facultad.decano ?? '',
      activo: facultad.activo,
    });
  };

  const editCarrera = (carrera: Carrera) => {
    setEditingCarreraId(carrera.id);
    setCarreraForm({
      nombre: carrera.nombre,
      descripcion: carrera.descripcion ?? '',
      duracionSemestres: carrera.duracionSemestres,
      tituloOtorgado: carrera.tituloOtorgado ?? '',
      activo: carrera.activo,
      facultadId: carrera.facultadId,
    });
  };

  const removeFacultad = async (id: number) => {
    try {
      await facultadApi.remove(id);
      setFacultades((prev) => prev.filter((item) => item.id !== id));
      if (selectedFacultadId === id) {
        setSelectedFacultadId(null);
        setCarreras([]);
      }
      showTemporaryMessage('Facultad eliminada (marcada como inactiva).');
    } catch (err) {
      showTemporaryMessage((err as Error).message, true);
    }
  };

  const removeCarrera = async (id: number) => {
    try {
      await carreraApi.remove(id);
      setCarreras((prev) => prev.filter((item) => item.id !== id));
      showTemporaryMessage('Carrera eliminada (marcada como inactiva).');
    } catch (err) {
      showTemporaryMessage((err as Error).message, true);
    }
  };

  const resetFacultadForm = () => {
    setEditingFacultadId(null);
    setFacultadForm(initialFacultadState);
  };

  const resetCarreraForm = () => {
    setEditingCarreraId(null);
    setCarreraForm((prev) => ({
      ...initialCarreraState,
      facultadId: selectedFacultadId ?? prev.facultadId,
    }));
  };

  const handleFacultadSelection = (id: number) => {
    setSelectedFacultadId(id);
    setCarreraForm((prev) => ({ ...prev, facultadId: id }));
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Gestión de Facultades y Carreras</h1>
        {feedback && <span className="badge success">{feedback}</span>}
        {error && <span className="badge error">{error}</span>}
      </header>

      <section className="panel">
        <div className="panel-header">
          <h2>Facultades</h2>
          {isLoadingFacultades && <span className="status">Cargando...</span>}
        </div>
        <div className="layout">
          <div className="list">
            {facultades.length === 0 ? (
              <p>No hay facultades registradas.</p>
            ) : (
              <ul>
                {facultades.map((facultad) => (
                  <li key={facultad.id} className={selectedFacultadId === facultad.id ? 'selected' : ''}>
                    <button type="button" onClick={() => handleFacultadSelection(facultad.id)}>
                      <span className="title">{facultad.nombre}</span>
                      <span className="subtitle">{facultad.decano ?? 'Sin decano'}</span>
                    </button>
                    <div className="actions">
                      <button type="button" onClick={() => editFacultad(facultad)}>Editar</button>
                      <button type="button" className="danger" onClick={() => removeFacultad(facultad.id)}>
                        Eliminar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="form-container">
            <h3>{editingFacultadId ? 'Editar facultad' : 'Crear nueva facultad'}</h3>
            <form onSubmit={handleFacultadSubmit} className="form">
              <label>
                Nombre
                <input
                  required
                  type="text"
                  value={facultadForm.nombre}
                  onChange={(event) =>
                    setFacultadForm((prev) => ({ ...prev, nombre: event.target.value }))
                  }
                />
              </label>
              <label>
                Descripción
                <textarea
                  value={facultadForm.descripcion}
                  onChange={(event) =>
                    setFacultadForm((prev) => ({ ...prev, descripcion: event.target.value }))
                  }
                />
              </label>
              <label>
                Ubicación
                <input
                  type="text"
                  value={facultadForm.ubicacion}
                  onChange={(event) =>
                    setFacultadForm((prev) => ({ ...prev, ubicacion: event.target.value }))
                  }
                />
              </label>
              <label>
                Decano
                <input
                  type="text"
                  value={facultadForm.decano}
                  onChange={(event) =>
                    setFacultadForm((prev) => ({ ...prev, decano: event.target.value }))
                  }
                />
              </label>
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={facultadForm.activo}
                  onChange={(event) =>
                    setFacultadForm((prev) => ({ ...prev, activo: event.target.checked }))
                  }
                />
                Activa
              </label>
              <div className="form-actions">
                <button type="submit">{editingFacultadId ? 'Actualizar' : 'Crear'}</button>
                {editingFacultadId !== null && (
                  <button type="button" className="secondary" onClick={resetFacultadForm}>
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>Carreras</h2>
          {isLoadingCarreras && <span className="status">Cargando...</span>}
        </div>
        <div className="layout">
          <div className="list">
            {selectedFacultad ? (
              <h4 className="list-header">{selectedFacultad.nombre}</h4>
            ) : (
              <p>Seleccione una facultad para ver sus carreras.</p>
            )}
            {selectedFacultad && (
              <>
                {carreras.length === 0 ? (
                  <p>No hay carreras registradas para esta facultad.</p>
                ) : (
                  <ul>
                    {carreras.map((carrera) => (
                      <li key={carrera.id}>
                        <div>
                          <span className="title">{carrera.nombre}</span>
                          <span className="subtitle">
                            {carrera.duracionSemestres} semestres · {carrera.tituloOtorgado ?? 'Sin título asignado'}
                          </span>
                        </div>
                        <div className="actions">
                          <button type="button" onClick={() => editCarrera(carrera)}>Editar</button>
                          <button type="button" className="danger" onClick={() => removeCarrera(carrera.id)}>
                            Eliminar
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
          <div className="form-container">
            <h3>{editingCarreraId ? 'Editar carrera' : 'Crear nueva carrera'}</h3>
            <form onSubmit={handleCarreraSubmit} className="form">
              <label>
                Facultad
                <select
                  required
                  value={carreraForm.facultadId ?? ''}
                  onChange={(event) =>
                    setCarreraForm((prev) => ({
                      ...prev,
                      facultadId: event.target.value ? Number.parseInt(event.target.value, 10) : null,
                    }))
                  }
                >
                  <option value="">Seleccione una facultad</option>
                  {facultades.map((facultad) => (
                    <option key={facultad.id} value={facultad.id}>
                      {facultad.nombre}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Nombre
                <input
                  required
                  type="text"
                  value={carreraForm.nombre}
                  onChange={(event) =>
                    setCarreraForm((prev) => ({ ...prev, nombre: event.target.value }))
                  }
                />
              </label>
              <label>
                Descripción
                <textarea
                  value={carreraForm.descripcion}
                  onChange={(event) =>
                    setCarreraForm((prev) => ({ ...prev, descripcion: event.target.value }))
                  }
                />
              </label>
              <label>
                Duración (semestres)
                <input
                  required
                  min={1}
                  type="number"
                  value={carreraForm.duracionSemestres}
                  onChange={(event) =>
                    setCarreraForm((prev) => ({
                      ...prev,
                      duracionSemestres: Number.parseInt(event.target.value, 10) || 1,
                    }))
                  }
                />
              </label>
              <label>
                Título otorgado
                <input
                  type="text"
                  value={carreraForm.tituloOtorgado}
                  onChange={(event) =>
                    setCarreraForm((prev) => ({ ...prev, tituloOtorgado: event.target.value }))
                  }
                />
              </label>
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={carreraForm.activo}
                  onChange={(event) =>
                    setCarreraForm((prev) => ({ ...prev, activo: event.target.checked }))
                  }
                />
                Activa
              </label>
              <div className="form-actions">
                <button type="submit">{editingCarreraId ? 'Actualizar' : 'Crear'}</button>
                {editingCarreraId !== null && (
                  <button type="button" className="secondary" onClick={resetCarreraForm}>
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
