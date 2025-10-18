import { useEffect, useMemo, useState } from "react";
import type { FormEvent, JSX } from "react";
import { carreraApi } from "../api/carrera";
import { facultadApi } from "../api/facultad";
import type { Carrera, Facultad } from "../types";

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
  duracion_semestres: number;
  titulo_otorgado: string;
  activo: boolean;
  facultad_id: number | null;
}

const initialFacultadState: FacultadFormState = {
  nombre: "",
  descripcion: "",
  ubicacion: "",
  decano: "",
  activo: true,
};

const initialCarreraState: CarreraFormState = {
  nombre: "",
  descripcion: "",
  duracion_semestres: 1,
  titulo_otorgado: "",
  activo: true,
  facultad_id: null,
};

export function Dashboard(): JSX.Element {
  const [facultades, setFacultades] = useState<Facultad[]>([]);
  const [carreras, setCarreras] = useState<Carrera[]>([]);
  const [selectedfacultad_id, setSelectedfacultad_id] = useState<number | null>(
    null
  );

  const [facultadForm, setFacultadForm] =
    useState<FacultadFormState>(initialFacultadState);
  const [carreraForm, setCarreraForm] =
    useState<CarreraFormState>(initialCarreraState);

  const [editingfacultad_id, setEditingfacultad_id] = useState<number | null>(
    null
  );
  const [editingCarreraId, setEditingCarreraId] = useState<number | null>(null);

  const [isLoadingFacultades, setIsLoadingFacultades] =
    useState<boolean>(false);
  const [isLoadingCarreras, setIsLoadingCarreras] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedFacultad = useMemo(
    () =>
      facultades.find((item) => item.facultad_id === selectedfacultad_id) ??
      null,
    [facultades, selectedfacultad_id]
  );

  useEffect(() => {
    void loadFacultades();
  }, []);

  useEffect(() => {
    if (selectedfacultad_id !== null) {
      void loadCarreras(selectedfacultad_id);
    } else {
      setCarreras([]);
    }
  }, [selectedfacultad_id]);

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
      if (selectedfacultad_id === null && data.length > 0) {
        setSelectedfacultad_id(data[0].facultad_id);
        setCarreraForm((prev) => ({
          ...prev,
          facultad_id: data[0].facultad_id,
        }));
      }
    } catch (err) {
      showTemporaryMessage((err as Error).message, true);
    } finally {
      setIsLoadingFacultades(false);
    }
  };

  const loadCarreras = async (facultad_id: number) => {
    try {
      setIsLoadingCarreras(true);
      const data = await carreraApi.listByFacultad(facultad_id);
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
      if (editingfacultad_id !== null) {
        const updated = await facultadApi.update(
          editingfacultad_id,
          facultadForm
        );
        setFacultades((prev) =>
          prev.map((item) =>
            item.facultad_id === updated.facultad_id ? updated : item
          )
        );
        showTemporaryMessage("Facultad actualizada exitosamente.");
      } else {
        const created = await facultadApi.create(facultadForm);
        setFacultades((prev) => [...prev, created]);
        if (selectedfacultad_id === null) {
          setSelectedfacultad_id(created.facultad_id);
        }
        showTemporaryMessage("Facultad creada exitosamente.");
      }
      resetFacultadForm();
    } catch (err) {
      showTemporaryMessage((err as Error).message, true);
    }
  };

  const handleCarreraSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!carreraForm.facultad_id) {
      showTemporaryMessage(
        "Seleccione una facultad antes de crear una carrera.",
        true
      );
      return;
    }

    const payload = {
      nombre: carreraForm.nombre,
      descripcion: carreraForm.descripcion || undefined,
      duracion_semestres: carreraForm.duracion_semestres,
      titulo_otorgado: carreraForm.titulo_otorgado || undefined,
      activo: carreraForm.activo,
      facultad_id: carreraForm.facultad_id,
    };

    try {
      if (editingCarreraId !== null) {
        const updated = await carreraApi.update(editingCarreraId, payload);
        setCarreras((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item))
        );
        showTemporaryMessage("Carrera actualizada exitosamente.");
      } else {
        const created = await carreraApi.create(payload);
        setCarreras((prev) => [...prev, created]);
        showTemporaryMessage("Carrera creada exitosamente.");
      }
      resetCarreraForm();
    } catch (err) {
      showTemporaryMessage((err as Error).message, true);
    }
  };

  const editFacultad = (facultad: Facultad) => {
    setEditingfacultad_id(facultad.facultad_id);
    setFacultadForm({
      nombre: facultad.nombre,
      descripcion: facultad.descripcion ?? "",
      ubicacion: facultad.ubicacion ?? "",
      decano: facultad.decano ?? "",
      activo: facultad.activo,
    });
  };

  const editCarrera = (carrera: Carrera) => {
    setEditingCarreraId(carrera.id);
    setCarreraForm({
      nombre: carrera.nombre,
      descripcion: carrera.descripcion ?? "",
      duracion_semestres: carrera.duracion_semestres,
      titulo_otorgado: carrera.titulo_otorgado ?? "",
      activo: carrera.activo,
      facultad_id: carrera.facultad_id,
    });
  };

  const removeFacultad = async (id: number) => {
    try {
      await facultadApi.remove(id);
      setFacultades((prev) => prev.filter((item) => item.facultad_id !== id));
      if (selectedfacultad_id === id) {
        setSelectedfacultad_id(null);
        setCarreras([]);
      }
      showTemporaryMessage("Facultad eliminada (marcada como inactiva).");
    } catch (err) {
      showTemporaryMessage((err as Error).message, true);
    }
  };

  const removeCarrera = async (id: number) => {
    try {
      await carreraApi.remove(id);
      setCarreras((prev) => prev.filter((item) => item.id !== id));
      showTemporaryMessage("Carrera eliminada (marcada como inactiva).");
    } catch (err) {
      showTemporaryMessage((err as Error).message, true);
    }
  };

  const resetFacultadForm = () => {
    setEditingfacultad_id(null);
    setFacultadForm(initialFacultadState);
  };

  const resetCarreraForm = () => {
    setEditingCarreraId(null);
    setCarreraForm((prev) => ({
      ...initialCarreraState,
      facultad_id: selectedfacultad_id ?? prev.facultad_id,
    }));
  };

  const handleFacultadSelection = (id: number) => {
    setSelectedfacultad_id(id);
    setCarreraForm((prev) => ({ ...prev, facultad_id: id }));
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
                  <li
                    key={facultad.facultad_id}
                    className={
                      selectedfacultad_id === facultad.facultad_id
                        ? "selected"
                        : ""
                    }
                  >
                    <button
                      type="button"
                      onClick={() =>
                        handleFacultadSelection(facultad.facultad_id)
                      }
                    >
                      <span className="title">{facultad.nombre}</span>
                      <span className="subtitle">
                        {facultad.decano ?? "Sin decano"}
                      </span>
                    </button>
                    <div className="actions">
                      <button
                        type="button"
                        onClick={() => editFacultad(facultad)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => removeFacultad(facultad.facultad_id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="form-container">
            <h3>
              {editingfacultad_id ? "Editar facultad" : "Crear nueva facultad"}
            </h3>
            <form onSubmit={handleFacultadSubmit} className="form">
              <label>
                Nombre
                <input
                  required
                  type="text"
                  value={facultadForm.nombre}
                  onChange={(event) =>
                    setFacultadForm((prev) => ({
                      ...prev,
                      nombre: event.target.value,
                    }))
                  }
                />
              </label>
              <label>
                Descripción
                <textarea
                  value={facultadForm.descripcion}
                  onChange={(event) =>
                    setFacultadForm((prev) => ({
                      ...prev,
                      descripcion: event.target.value,
                    }))
                  }
                />
              </label>
              <label>
                Ubicación
                <input
                  type="text"
                  value={facultadForm.ubicacion}
                  onChange={(event) =>
                    setFacultadForm((prev) => ({
                      ...prev,
                      ubicacion: event.target.value,
                    }))
                  }
                />
              </label>
              <label>
                Decano
                <input
                  type="text"
                  value={facultadForm.decano}
                  onChange={(event) =>
                    setFacultadForm((prev) => ({
                      ...prev,
                      decano: event.target.value,
                    }))
                  }
                />
              </label>
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={facultadForm.activo}
                  onChange={(event) =>
                    setFacultadForm((prev) => ({
                      ...prev,
                      activo: event.target.checked,
                    }))
                  }
                />
                Activa
              </label>
              <div className="form-actions">
                <button type="submit">
                  {editingfacultad_id ? "Actualizar" : "Crear"}
                </button>
                {editingfacultad_id !== null && (
                  <button
                    type="button"
                    className="secondary"
                    onClick={resetFacultadForm}
                  >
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
                            {carrera.duracion_semestres} semestres ·{" "}
                            {carrera.titulo_otorgado ?? "Sin título asignado"}
                          </span>
                        </div>
                        <div className="actions">
                          <button
                            type="button"
                            onClick={() => editCarrera(carrera)}
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            className="danger"
                            onClick={() => removeCarrera(carrera.id)}
                          >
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
            <h3>
              {editingCarreraId ? "Editar carrera" : "Crear nueva carrera"}
            </h3>
            <form onSubmit={handleCarreraSubmit} className="form">
              <label>
                Facultad
                <select
                  required
                  value={carreraForm.facultad_id ?? ""}
                  onChange={(event) =>
                    setCarreraForm((prev) => ({
                      ...prev,
                      facultad_id: event.target.value
                        ? Number.parseInt(event.target.value, 10)
                        : null,
                    }))
                  }
                >
                  <option value="">Seleccione una facultad</option>
                  {facultades.map((facultad) => (
                    <option
                      key={facultad.facultad_id}
                      value={facultad.facultad_id}
                    >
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
                    setCarreraForm((prev) => ({
                      ...prev,
                      nombre: event.target.value,
                    }))
                  }
                />
              </label>
              <label>
                Descripción
                <textarea
                  value={carreraForm.descripcion}
                  onChange={(event) =>
                    setCarreraForm((prev) => ({
                      ...prev,
                      descripcion: event.target.value,
                    }))
                  }
                />
              </label>
              <label>
                Duración (semestres)
                <input
                  required
                  min={1}
                  type="number"
                  value={carreraForm.duracion_semestres}
                  onChange={(event) =>
                    setCarreraForm((prev) => ({
                      ...prev,
                      duracion_semestres:
                        Number.parseInt(event.target.value, 10) || 1,
                    }))
                  }
                />
              </label>
              <label>
                Título otorgado
                <input
                  type="text"
                  value={carreraForm.titulo_otorgado}
                  onChange={(event) =>
                    setCarreraForm((prev) => ({
                      ...prev,
                      titulo_otorgado: event.target.value,
                    }))
                  }
                />
              </label>
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={carreraForm.activo}
                  onChange={(event) =>
                    setCarreraForm((prev) => ({
                      ...prev,
                      activo: event.target.checked,
                    }))
                  }
                />
                Activa
              </label>
              <div className="form-actions">
                <button type="submit">
                  {editingCarreraId ? "Actualizar" : "Crear"}
                </button>
                {editingCarreraId !== null && (
                  <button
                    type="button"
                    className="secondary"
                    onClick={resetCarreraForm}
                  >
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
