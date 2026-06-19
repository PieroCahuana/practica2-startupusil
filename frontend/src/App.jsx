import React, { useState } from "react";
import ProyectoForm from "./components/ProyectoForm.jsx";
import TareaForm from "./components/TareaForm.jsx";
import KanbanBoard from "./components/KanbanBoard.jsx";

const PESTANIAS = [
  { id: "proyectos", etiqueta: "Proyectos" },
  { id: "tareas", etiqueta: "Nueva tarea" },
  { id: "tablero", etiqueta: "Tablero Kanban" },
];

export default function App() {
  const [pestaniaActiva, setPestaniaActiva] = useState("tablero");

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>StartupUSIL · Gestión de Proyectos y Tareas</h1>
          <div className="subtitulo">Sistema interno de planificación de equipo</div>
        </div>
        <nav className="tabs">
          {PESTANIAS.map((p) => (
            <button
              key={p.id}
              className={pestaniaActiva === p.id ? "activo" : ""}
              onClick={() => setPestaniaActiva(p.id)}
            >
              {p.etiqueta}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {pestaniaActiva === "proyectos" && (
          <>
            <h2 className="titulo-seccion">Proyectos</h2>
            <p className="descripcion-seccion">Registra los proyectos del equipo y consulta los existentes.</p>
            <ProyectoForm />
          </>
        )}

        {pestaniaActiva === "tareas" && (
          <>
            <h2 className="titulo-seccion">Crear tarea</h2>
            <p className="descripcion-seccion">Toda tarea nueva se crea en estado "Pendiente".</p>
            <TareaForm />
          </>
        )}

        {pestaniaActiva === "tablero" && (
          <>
            <h2 className="titulo-seccion">Tablero Kanban</h2>
            <p className="descripcion-seccion">
              Cambia el estado de una tarea desde el selector de cada tarjeta. Cada cambio se registra
              automáticamente en el historial de actividades (MongoDB).
            </p>
            <KanbanBoard />
          </>
        )}
      </main>
    </div>
  );
}
