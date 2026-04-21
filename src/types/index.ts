export interface Medicamento {
  id: string;
  nombre: string;
  hora: string; // Formato "HH:mm"
  completadoHoy: boolean;
  historial: string[]; // Array de fechas en formato "YYYY-MM-DD"
}
