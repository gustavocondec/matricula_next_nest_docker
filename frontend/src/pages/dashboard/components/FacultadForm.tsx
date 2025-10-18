import type { FormEvent } from 'react';
import type { FacultadFormState } from '../types';

interface FacultadFormProps {
  values: FacultadFormState;
  isEditing: boolean;
  onChange: (changes: Partial<FacultadFormState>) => void;
  onSubmit: () => Promise<void> | void;
  onCancel: () => void;
}

export function FacultadForm({
  values,
  isEditing,
  onChange,
  onSubmit,
  onCancel,
}: FacultadFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void onSubmit();
  };

  return (
    <div className="form-container">
      <h3>{isEditing ? 'Editar facultad' : 'Crear nueva facultad'}</h3>
      <form onSubmit={handleSubmit} className="form">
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
          Ubicación
          <input
            type="text"
            value={values.ubicacion}
            onChange={(event) =>
              onChange({ ubicacion: event.target.value })
            }
          />
        </label>
        <label>
          Decano
          <input
            type="text"
            value={values.decano}
            onChange={(event) =>
              onChange({ decano: event.target.value })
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
