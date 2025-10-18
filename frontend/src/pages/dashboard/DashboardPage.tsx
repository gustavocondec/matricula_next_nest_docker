import type { JSX } from 'react';
import { FeedbackBanner } from './components/FeedbackBanner';
import { FacultadForm } from './components/FacultadForm';
import { FacultadList } from './components/FacultadList';
import { CarreraForm } from './components/CarreraForm';
import { CarreraList } from './components/CarreraList';
import { useDashboard } from './hooks/useDashboard';

export function DashboardPage(): JSX.Element {
  const {
    facultades,
    carreras,
    selectedFacultad,
    selectedFacultadId,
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
  } = useDashboard();

  return (
    <div className="dashboard">
      <header>
        <h1>Gestión de Facultades y Carreras</h1>
        <FeedbackBanner feedback={feedback} error={error} />
      </header>

      <section className="panel">
        <div className="panel-header">
          <h2>Facultades</h2>
          {isLoadingFacultades && <span className="status">Cargando...</span>}
        </div>
        <div className="layout">
          <FacultadList
            facultades={facultades}
            selectedId={selectedFacultadId}
            isLoading={isLoadingFacultades}
            onSelect={handleFacultadSelection}
            onEdit={editFacultad}
            onRemove={removeFacultad}
          />
          <FacultadForm
            values={facultadForm}
            isEditing={editingFacultadId !== null}
            onChange={updateFacultadForm}
            onSubmit={handleFacultadSubmit}
            onCancel={resetFacultadForm}
          />
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>Carreras</h2>
          {isLoadingCarreras && <span className="status">Cargando...</span>}
        </div>
        <div className="layout">
          <CarreraList
            carreras={carreras}
            selectedFacultad={selectedFacultad}
            isLoading={isLoadingCarreras}
            onEdit={editCarrera}
            onRemove={removeCarrera}
          />
          <CarreraForm
            values={carreraForm}
            facultades={facultades}
            isEditing={editingCarreraId !== null}
            onChange={updateCarreraForm}
            onSubmit={handleCarreraSubmit}
            onCancel={resetCarreraForm}
          />
        </div>
      </section>
    </div>
  );
}
