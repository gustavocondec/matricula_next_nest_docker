import type { Carrera, Facultad } from '../../../models';

interface CarreraListProps {
  carreras: Carrera[];
  selectedFacultad: Facultad | null;
  isLoading: boolean;
  onEdit: (carrera: Carrera) => void;
  onRemove: (id: number) => void;
}

export function CarreraList({
  carreras,
  selectedFacultad,
  isLoading,
  onEdit,
  onRemove,
}: CarreraListProps) {
  return (
    <div className="list">
      {selectedFacultad ? (
        <h4 className="list-header">{selectedFacultad.nombre}</h4>
      ) : (
        <p>Seleccione una facultad para ver sus carreras.</p>
      )}

      {selectedFacultad && (
        <>
          {isLoading && carreras.length === 0 ? (
            <p>Cargando carreras...</p>
          ) : carreras.length === 0 ? (
            <p>No hay carreras registradas para esta facultad.</p>
          ) : (
            <ul>
              {carreras.map((carrera) => (
                <li key={carrera.carrera_id}>
                  <div>
                    <span className="title">{carrera.nombre}</span>
                    <span className="subtitle">
                      {carrera.duracion_semestres} semestres ·{' '}
                      {carrera.titulo_otorgado ?? 'Sin título asignado'}
                    </span>
                  </div>
                  <div className="actions">
                    <button
                      type="button"
                      className="edit"
                      onClick={() => onEdit(carrera)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => onRemove(carrera.carrera_id)}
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
  );
}
