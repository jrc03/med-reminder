import { useState, useEffect } from 'react';
import type { Medicamento } from '../types';

export const useMedicamentos = () => {
  const [medicamentos, setMedicamentos] = useState<Medicamento[]>(() => {
    const saved = localStorage.getItem('medicamentos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Efecto inicial: verificar cambio de día
  useEffect(() => {
    const hoy = new Date().toISOString().split('T')[0];
    const ultimaSesion = localStorage.getItem('ultimaSesion');

    // Si la última sesión no es hoy, entonces cambiamos de día y reiniciamos
    if (ultimaSesion !== hoy) {
      setMedicamentos(prev => {
        const reiniciados = prev.map(med => ({
          ...med,
          completadoHoy: false
        }));
        // Solo guardamos si realmente hubo medicamentos modificados
        if (prev.length > 0) {
          localStorage.setItem('medicamentos', JSON.stringify(reiniciados));
        }
        return reiniciados;
      });
      localStorage.setItem('ultimaSesion', hoy);
    }
  }, []); // Solo al montar

  // Persistir cambios
  useEffect(() => {
    localStorage.setItem('medicamentos', JSON.stringify(medicamentos));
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
    const hoy = new Date().toISOString().split('T')[0];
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
