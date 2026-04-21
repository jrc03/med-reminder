import type { Medicamento } from '../types';

interface MedicationCardProps {
  medicamento: Medicamento;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const MedicationCard = ({ 
  medicamento, 
  onToggle, 
  onDelete 
}: MedicationCardProps) => {
  const isCompleted = medicamento.completadoHoy;

  return (
    <div className={`card medication-card ${isCompleted ? 'completed' : 'pending'}`}>
      <div className="card-header">
        <div>
          <span className="med-time">{medicamento.hora}</span>
          <h3 className="med-name">{medicamento.nombre}</h3>
        </div>
        
        {/* Delete Button */}
        <button 
          className="btn-icon" 
          onClick={() => onDelete(medicamento.id)}
          aria-label="Eliminar medicamento"
          title="Eliminar"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>

      <div className="card-body">
        <button 
          className={`btn-large ${isCompleted ? 'btn-success' : 'btn-primary'}`} 
          onClick={() => onToggle(medicamento.id)}
        >
          {isCompleted ? '✔ Toma Registrada' : 'Registrar Toma Ahora'}
        </button>
      </div>
    </div>
  );
};
