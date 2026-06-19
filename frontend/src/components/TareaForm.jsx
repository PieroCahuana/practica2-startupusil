import React, { useEffect, useState } from "react";
import { api } from "../api.js";

export default function TareaForm() {
  const [proyectos, setProyectos] = useState([]);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    fecha_limite: "",
    id_proyecto: "",
    id_responsable: "",
  });

  useEffect(() => {
    api.getProyectos().then(setProyectos).catch((e) => setError(e.message));
  }, []);

  function actualizarCampo(campo, valor) {
    setForm((f) => ({ ...f, [campo]: valor }));
  }

  async function manejarEnvio(e) {
    e.preventDefault();
    setError("");
    setMensaje("");
    try {
      await api.crearTarea({
        ...form,
        id_proyecto: Number(form.id_proyecto),
        id_responsable: Number(form.id_responsable),
        fecha_creacion: new Date().toISOString().slice(0, 10),
      });
      setMensaje("Tarea creada. Revísala en el Tablero Kanban.");
      setForm({ titulo: "", descripcion: "", fecha_limite: "", id_proyecto: "", id_responsable: "" });
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="tarjeta" style={{ maxWidth: 480 }}>
      <h2 className="titulo-seccion" style={{ fontSize: 18 }}>Nueva tarea</h2>
      {error && <div className="mensaje-error">{error}</div>}
      {mensaje && <p style={{ color: "#2f9e63", fontSize: 13 }}>{mensaje}</p>}
      <form className="formulario" onSubmit={manejarEnvio}>
        <label htmlFor="titulo">Título de la tarea</label>
        <input
          id="titulo"
          value={form.titulo}
          onChange={(e) => actualizarCampo("titulo", e.target.value)}
          required
        />

        <label htmlFor="descripcion-tarea">Descripción</label>
        <textarea
          id="descripcion-tarea"
          rows={3}
          value={form.descripcion}
          onChange={(e) => actualizarCampo("descripcion", e.target.value)}
        />

        <label htmlFor="id_proyecto">Proyecto</label>
        <select
          id="id_proyecto"
          value={form.id_proyecto}
          onChange={(e) => actualizarCampo("id_proyecto", e.target.value)}
          required
        >
          <option value="">Selecciona un proyecto</option>
          {proyectos.map((p) => (
            <option key={p.id_proyecto} value={p.id_proyecto}>
              {p.nombre}
            </option>
          ))}
        </select>

        <label htmlFor="id_responsable_tarea">ID del usuario responsable</label>
        <input
          id="id_responsable_tarea"
          type="number"
          min="1"
          value={form.id_responsable}
          onChange={(e) => actualizarCampo("id_responsable", e.target.value)}
          required
        />

        <label htmlFor="fecha_limite_tarea">Fecha límite</label>
        <input
          id="fecha_limite_tarea"
          type="date"
          value={form.fecha_limite}
          onChange={(e) => actualizarCampo("fecha_limite", e.target.value)}
        />

        <button className="boton-primario" type="submit">Crear tarea</button>
      </form>
    </div>
  );
}
