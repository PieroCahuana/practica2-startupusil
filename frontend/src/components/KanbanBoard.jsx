import React, { useEffect, useState } from "react";
import { api } from "../api.js";

const COLUMNAS = [
  { estado: "Pendiente", color: "var(--estado-pendiente)" },
  { estado: "En Proceso", color: "var(--estado-proceso)" },
  { estado: "En Revisión", color: "var(--estado-revision)" },
  { estado: "Finalizado", color: "var(--estado-finalizado)" },
];

export default function KanbanBoard() {
  const [tareas, setTareas] = useState([]);
  const [error, setError] = useState("");

  async function cargarTareas() {
    try {
      const data = await api.getTareas();
      setTareas(data);
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    cargarTareas();
  }, []);

  async function cambiarEstado(idTarea, nuevoEstado) {
    try {
      await api.cambiarEstadoTarea(idTarea, nuevoEstado, "Usuario actual");
      cargarTareas();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div>
      {error && <div className="mensaje-error">{error}</div>}
      <div className="tablero-kanban">
        {COLUMNAS.map((col) => {
          const tareasColumna = tareas.filter((t) => t.estado === col.estado);
          return (
            <div className="columna-kanban" key={col.estado}>
              <h3>
                <span className="punto-estado" style={{ background: col.color }} />
                {col.estado} ({tareasColumna.length})
              </h3>
              {tareasColumna.length === 0 && (
                <p className="mensaje-vacio" style={{ padding: "0 6px" }}>Sin tareas</p>
              )}
              {tareasColumna.map((t) => (
                <div className="tarjeta-tarea" key={t.id_tarea} style={{ borderLeftColor: col.color }}>
                  <div className="titulo-tarea">{t.titulo}</div>
                  <div className="meta-tarea">
                    {t.proyecto_nombre} · {t.responsable_nombre}
                  </div>
                  <select
                    value={t.estado}
                    onChange={(e) => cambiarEstado(t.id_tarea, e.target.value)}
                  >
                    {COLUMNAS.map((c) => (
                      <option key={c.estado} value={c.estado}>
                        Mover a: {c.estado}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
