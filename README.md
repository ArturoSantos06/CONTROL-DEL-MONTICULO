# Control del montículo

Este repositorio es una pequeña aplicación para el control de lanzamientos de pitchers.

- Componentes principales separados: `Sidebar`, `Header`, `Card`, `UserPanel`, `StatsPanel`, `ActivityList`, `Dashboard`.
- Lógica central encapsulada en un custom hook: `usePitchDashboard.js`.
- Implementa tema claro/oscuro, contador interactivo, lista dinámica y filtrado.

Estructura:

- `usePitchDashboard.js`: custom hook que contiene el estado global del dashboard, el reducer (casos `selectUser`, `toggleTheme`, `logPitch`, `resetCount`) y los valores derivados. Aquí se calcula `strikeRate` (efectividad) con `useMemo`.
- `Sidebar.jsx`: lista de pitchers y cambio de `activeUser` (ejecuta `selectUser`).
- `Header.jsx`: título, descripción y botón para cambiar tema (ejecuta `toggleTheme`).
- `Card.jsx`: componente contenedor reutilizable.
- `UserPanel.jsx`: botones para registrar `Strike`, `Bola` y `Reiniciar` (ejecuta `logPitch` y `resetCount`).
- `StatsPanel.jsx`: muestra `Strikes`, `Bolas`, contador central y la tarjeta `Efectividad` (centrada, calculada en el hook).
- `ActivityList.jsx`: lista dinámica de eventos con filtro (select) que ejecuta `setFilter`.
