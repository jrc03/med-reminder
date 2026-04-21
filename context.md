# Informe de Proyecto: Pastillero Digital (Med-Reminder)

**Tecnologías:** React, TypeScript, LocalStorage API.

**Objetivo:** Crear una solución sencilla y funcional para la gestión de tomas de medicamentos diarios, enfocada en la facilidad de uso para pacientes crónicos o personas con múltiples suplementos.

---

## 1. Arquitectura de Datos con TypeScript

Para garantizar la robustez del proyecto, definiremos interfaces claras que representen la estructura de nuestra información.

```typescript
interface Medicamento {
  id: string;
  nombre: string;
  hora: string; // Formato "HH:mm"
  completadoHoy: boolean;
  historial: string[]; // Array de fechas en formato ISO "YYYY-MM-DD"
}
```

---

## 2. Funcionalidades Principales

| Módulo | Descripción Técnica |
|---|---|
| **Panel de Control (Dashboard)** | Muestra los medicamentos del día. Utiliza un filtro sobre el estado `completadoHoy`. |
| **Sistema de Registro** | Un botón de gran tamaño que, al ser presionado, añade la fecha actual al array `historial` y cambia `completadoHoy` a `true`. |
| **Persistencia de Datos** | Uso de `useEffect` para sincronizar el estado de la aplicación con `localStorage`, permitiendo que los datos sobrevivan al cierre del navegador. |

---

## 3. Lógica de Negocio en React

- **Custom Hook (`useMedicamentos`):** Centralizará la lógica de agregar, eliminar y marcar como completado.
- **Reinicio Diario:** Al cargar la app, una función verificará si la última fecha de acceso es diferente a la actual para resetear los estados `completadoHoy` de todos los medicamentos.

---

## 4. Interfaz de Usuario (UI)

Se recomienda un diseño minimalista con colores de alto contraste:

- 🟢 **Verde:** Para acciones completadas con éxito.
- 🔵 **Azul:** Para información y recordatorios.
- 🔴 **Rojo:** Para acciones de borrado o alertas de olvido.

---

## 5. Ventajas de usar React + TypeScript

1. **Tipado Estático:** Evita errores comunes al manejar las fechas y los objetos de medicamentos.
2. **Componentización:** Permite reutilizar elementos como el botón de "Completado" o las tarjetas de medicación.
3. **Rápido Despliegue:** Al no requerir un backend complejo inicialmente, se puede alojar en servicios gratuitos como Vercel o Netlify.
