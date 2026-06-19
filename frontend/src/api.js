const API_URL = "http://localhost:4000/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Error en la solicitud");
  }
  return res.json();
}

export const api = {
  getProyectos: () => request("/proyectos"),
  crearProyecto: (data) =>
    request("/proyectos", { method: "POST", body: JSON.stringify(data) }),
  eliminarProyecto: (id) => request(`/proyectos/${id}`, { method: "DELETE" }),

  getTareas: () => request("/tareas"),
  crearTarea: (data) =>
    request("/tareas", { method: "POST", body: JSON.stringify(data) }),
  cambiarEstadoTarea: (id, estado_nuevo, usuario) =>
    request(`/tareas/${id}/estado`, {
      method: "PUT",
      body: JSON.stringify({ estado_nuevo, usuario }),
    }),
  eliminarTarea: (id) => request(`/tareas/${id}`, { method: "DELETE" }),
  getHistorialTarea: (id) => request(`/tareas/${id}/historial`),
};
