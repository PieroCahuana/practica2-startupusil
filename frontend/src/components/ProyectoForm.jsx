import React, { useEffect, useState } from "react";
import { api } from "../api.js";

export default function ProyectoForm() {
  const [proyectos, setProyectos] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    fecha_inicio: "",
    fecha_limite: "",
    id_responsable: "",
  });

  async function cargarProyectos() {
    try {
      const data = await api.getProyectos();
      setProyectos(data);
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    cargarProyectos();
  }, []);

  function actualizarCampo(campo, valor) {
    setForm((f) => ({ ...f, [campo]: valor }));
  }

  async function manejarEnvio(e) {
    e.preventDefault();
    setError("");
    try {
      await api.crearProyecto({ ...form, id_responsable: Number(form.id_responsable) });
      setForm({ nombre: "", descripcion: "", fecha_inicio: "", fecha_limite: "", id_responsable: "" });
      cargarProyectos();
    } catch (e) {
      setError(e.message);
    }
  }

  async function eliminar(id) {
    try {
      await api.eliminarProyecto(id);
      cargarProyectos();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="layout-dos-columnas">
      <div className="tarjeta">
        <h2 className="titulo-seccion" style={{ fontSize: 18 }}>Nuevo proyecto</h2>
        {error && <div className="mensaje-error">{error}</div>}
        <form className="formulario" onSubmit={manejarEnvio}>
          <label htmlFor="nombre">Nombre del proyecto</label>
          <input
            id="nombre"
            value={form.nombre}
            onChange={(e) => actualizarCampo("nombre", e.target.value)}
            required
          />

          <label htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            rows={3}
            value={form.descripcion}
            onChange={(e) => actualizarCampo("descripcion", e.target.value)}
          />

          <label htmlFor="fecha_inicio">Fecha de inicio</label>
          <input
            id="fecha_inicio"
            type="date"
            value={form.fecha_inicio}
            onChange={(e) => actualizarCampo("fecha_inicio", e.target.value)}
          />

          <label htmlFor="fecha_limite">Fecha límite</label>
          <input
            id="fecha_limite"
            type="date"
            value={form.fecha_limite}
            onChange={(e) => actualizarCampo("fecha_limite", e.target.value)}
          />

          <label htmlFor="id_responsable">ID del usuario responsable</label>
          <input
            id="id_responsable"
            type="number"
            min="1"
            value={form.id_responsable}
            onChange={(e) => actualizarCampo("id_responsable", e.target.value)}
            required
          />

          <button className="boton-primario" type="submit">Guardar proyecto</button>
        </form>
      </div>

      <div className="tarjeta">
        <h2 className="titulo-seccion" style={{ fontSize: 18 }}>Proyectos registrados</h2>
        {proyectos.length === 0 && <p className="mensaje-vacio">Aún no hay proyectos registrados.</p>}
        <div className="lista-items">
          {proyectos.map((p) => (
            <div className="item-fila" key={p.id_proyecto}>
              <div>
                <div className="nombre">{p.nombre}</div>
                <div className="meta">
                  Responsable: {p.responsable_nombre} · Límite: {p.fecha_limite ? p.fecha_limite.slice(0, 10) : "—"}
                </div>
              </div>
              <button className="boton-secundario" onClick={() => eliminar(p.id_proyecto)}>
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
