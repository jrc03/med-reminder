import { useState } from 'react';
import type { FormEvent } from 'react';

interface MedicationFormProps {
  onAdd: (nombre: string, hora: string) => void;
  onCancel: () => void;
}

export const MedicationForm = ({ onAdd, onCancel }: MedicationFormProps) => {
  const [nombre, setNombre] = useState('');
  const [hora, setHora] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (nombre.trim() && hora) {
      onAdd(nombre.trim(), hora);
      setNombre('');
      setHora('');
    }
  };

  return (
    <form className="card form-container fade-in" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="nombre">Nombre del Medicamento / Suplemento</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej. Paracetamol 500mg"
            autoFocus
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="hora">Hora Estimada</label>
          <input
            type="time"
            id="hora"
            value={hora}
            onChange={(e) => setHora(e.target.value)}
            required
          />
        </div>
      </div>
      
      <div className="form-actions">
        <button type="submit" className="btn-primary form-submit-btn">
          Guardar Medicamento
        </button>
        <button 
          type="button" 
          onClick={onCancel}
          className="btn-secondary"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};
