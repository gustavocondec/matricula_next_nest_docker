import type { Facultad } from '../../../models';

interface FacultadListProps {
  facultades: Facultad[];
  selectedId: number | null;
  isLoading: boolean;
  onSelect: (id: number) => void;
  onEdit: (facultad: Facultad) => void;
  onRemove: (id: number) => void;
}

export function FacultadList({
  facultades,
  selectedId,
  isLoading,
  onSelect,
  onEdit,
  onRemove,
}: FacultadListProps) {
  if (isLoading && facultades.length === 0) {
    return (
      <div className="list">
        <p>Cargando facultades...</p>
      </div>
    );
  }

  return (
    <div className="list">
      {facultades.length === 0 ? (
        <p>No hay facultades registradas.</p>
      ) : (
        <ul>
          {facultades.map((facultad) => (
            <li
              key={facultad.facultad_id}
              className={
                selectedId === facultad.facultad_id ? 'selected' : ''
              }
            >
              <button
                type="button"
                className="item-trigger"
                onClick={() => onSelect(facultad.facultad_id)}
              >
                <span className="title">{facultad.nombre}</span>
                <span className="subtitle">
                  {facultad.decano ?? 'Sin decano'}
                </span>
              </button>
              <div className="actions">
                <button
                  type="button"
                  className="edit"
                  onClick={() => onEdit(facultad)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="danger"
                  onClick={() => onRemove(facultad.facultad_id)}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
