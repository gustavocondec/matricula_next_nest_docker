import type { FormEvent } from 'react';
import type { CarreraFormState } from '../types';
import type { Facultad } from '../../../models';

interface CarreraFormProps {
  values: CarreraFormState;
  facultades: Facultad[];
  isEditing: boolean;
  onChange: (changes: Partial<CarreraFormState>) => void;
  onSubmit: () => Promise<void> | void;
  onCancel: () => void;
}

export function CarreraForm({
  values,
  facultades,
  isEditing,
  onChange,
  onSubmit,
  onCancel,
}: CarreraFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void onSubmit();
  };

  return (
    <div className="form-container">
      <h3>{isEditing ? 'Editar carrera' : 'Crear nueva carrera'}</h3>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Facultad
          <select
            required
            value={values.facultad_id ?? ''}
            onChange={(event) =>
              onChange({
                facultad_id: event.target.value
                  ? Number.parseInt(event.target.value, 10)
                  : null,
              })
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
            value={values.nombre}
            onChange={(event) =>
              onChange({ nombre: event.target.value })
            }
          />
        </label>
        <label>
          Descripción
          <textarea
            value={values.descripcion}
            onChange={(event) =>
              onChange({ descripcion: event.target.value })
            }
          />
        </label>
        <label>
          Duración (semestres)
          <input
            required
            min={1}
            type="number"
            value={values.duracion_semestres}
            onChange={(event) =>
              onChange({
                duracion_semestres:
                  Number.parseInt(event.target.value, 10) || 1,
              })
            }
          />
        </label>
        <label>
          Título otorgado
          <input
            type="text"
            value={values.titulo_otorgado}
            onChange={(event) =>
              onChange({ titulo_otorgado: event.target.value })
            }
          />
        </label>
        <label className="checkbox">
          <input
            type="checkbox"
            checked={values.activo}
            onChange={(event) =>
              onChange({ activo: event.target.checked })
            }
          />
          Activa
        </label>
        <div className="form-actions">
          <button type="submit">{isEditing ? 'Actualizar' : 'Crear'}</button>
          {isEditing && (
            <button
              type="button"
              className="secondary"
              onClick={onCancel}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
