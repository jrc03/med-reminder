import { useState, useEffect } from 'react';
import type { Medicamento } from '../types';

const MEDICAMENTOS_KEY = 'medicamentos';
const ULTIMA_SESION_KEY = 'ultimaSesion';

const getTodayLocal = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const loadInitialMedicamentos = (): Medicamento[] => {
  const saved = localStorage.getItem(MEDICAMENTOS_KEY);
  const today = getTodayLocal();
  const ultimaSesion = localStorage.getItem(ULTIMA_SESION_KEY);

  if (!saved) {
    localStorage.setItem(ULTIMA_SESION_KEY, today);
    return [];
  }

  try {
    const parsed = JSON.parse(saved) as Medicamento[];

    if (ultimaSesion !== today) {
      const reiniciados = parsed.map((med) => ({
        ...med,
        completadoHoy: false,
      }));
      localStorage.setItem(ULTIMA_SESION_KEY, today);
      return reiniciados;
    }

    return parsed;
  } catch {
    localStorage.setItem(ULTIMA_SESION_KEY, today);
    return [];
  }
};

export const useMedicamentos = () => {
  const [medicamentos, setMedicamentos] = useState<Medicamento[]>(loadInitialMedicamentos);

  // Persistir cambios
  useEffect(() => {
    localStorage.setItem(MEDICAMENTOS_KEY, JSON.stringify(medicamentos));
  }, [medicamentos]);

  const agregarMedicamento = (nombre: string, hora: string) => {
    const nuevo: Medicamento = {
      id: crypto.randomUUID(),
      nombre,
      hora,
      completadoHoy: false,
      historial: []
    };
    setMedicamentos(prev => {
      const nuevos = [...prev, nuevo];
      // Ordenar por hora
      return nuevos.sort((a, b) => a.hora.localeCompare(b.hora));
    });
  };

  const eliminarMedicamento = (id: string) => {
    setMedicamentos(prev => prev.filter(m => m.id !== id));
  };

  const registrarToma = (id: string) => {
    const hoy = getTodayLocal();
    setMedicamentos(prev => prev.map(med => {
      if (med.id === id) {
        const completadoHoy = !med.completadoHoy;
        let nuevoHistorial = [...med.historial];
        
        if (completadoHoy && !nuevoHistorial.includes(hoy)) {
          nuevoHistorial.push(hoy);
        } else if (!completadoHoy) {
          nuevoHistorial = nuevoHistorial.filter(date => date !== hoy);
        }
        
        return {
          ...med,
          completadoHoy,
          historial: nuevoHistorial
        };
      }
      return med;
    }));
  };

  return {
    medicamentos,
    agregarMedicamento,
    eliminarMedicamento,
    registrarToma
  };
};
