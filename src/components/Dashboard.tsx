import { useState } from 'react';
import { useMedicamentos } from '../hooks/useMedicamentos';
import { MedicationCard } from './MedicationCard';
import { MedicationForm } from './MedicationForm';

export const Dashboard = () => {
  const { 
    medicamentos, 
    agregarMedicamento, 
    eliminarMedicamento, 
    registrarToma 
  } = useMedicamentos();

  const [isAdding, setIsAdding] = useState(false);

  // Stats
  const hasMeds = medicamentos.length > 0;
  const completedCount = medicamentos.filter(m => m.completadoHoy).length;
  const progress = hasMeds ? Math.round((completedCount / medicamentos.length) * 100) : 0;

  return (
    <div className="app-container fade-in">
      <header className="header">
        <h1>Med-Reminder</h1>
        <p>Tu asistente diario de salud</p>
      </header>

      {hasMeds && (
        <div className="progress-wrap">
          <div className="progress-pill">
            <span className={`progress-text ${progress === 100 ? 'is-complete' : ''}`}>
              Progreso de hoy: {completedCount} de {medicamentos.length} ({progress}%)
            </span>
          </div>
        </div>
      )}

      {isAdding ? (
        <MedicationForm 
          onAdd={(nombre, hora) => {
            agregarMedicamento(nombre, hora);
            setIsAdding(false);
          }} 
          onCancel={() => setIsAdding(false)} 
        />
      ) : (
        <div className="add-wrap">
          <button className="btn-primary" onClick={() => setIsAdding(true)}>
            + Agregar Medicamento
          </button>
        </div>
      )}

      <div className="medication-list">
        {medicamentos.length === 0 ? (
          <div className="card empty-state fade-in">
            <svg className="empty-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1">
              <rect x="2" y="6" width="20" height="12" rx="2" ry="2"></rect>
              <path d="M12 6v12M8 12h8"></path>
            </svg>
            <h3>No hay medicamentos registrados</h3>
            <p className="empty-text">Agrega tu primer medicamento usando el botón superior.</p>
          </div>
        ) : (
          medicamentos.map(med => (
            <MedicationCard 
              key={med.id} 
              medicamento={med} 
              onToggle={registrarToma} 
              onDelete={eliminarMedicamento} 
            />
          ))
        )}
      </div>
    </div>
  );
};
