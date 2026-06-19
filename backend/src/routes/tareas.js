const express = require("express");
const pool = require("../db/mysql");
const { getMongoDB } = require("../db/mongo");

const router = express.Router();

// GET /api/tareas - listar todas las tareas con proyecto y responsable
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT t.*, p.nombre AS proyecto_nombre, u.nombre AS responsable_nombre
       FROM tareas t
       JOIN proyectos p ON t.id_proyecto = p.id_proyecto
       JOIN usuarios u ON t.id_responsable = u.id_usuario
       ORDER BY t.id_tarea DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/tareas - crear tarea
router.post("/", async (req, res) => {
  const { titulo, descripcion, fecha_creacion, fecha_limite, id_proyecto, id_responsable } = req.body;
  if (!titulo || !id_proyecto || !id_responsable) {
    return res.status(400).json({ error: "titulo, id_proyecto e id_responsable son obligatorios" });
  }
  try {
    const [result] = await pool.query(
      `INSERT INTO tareas (titulo, descripcion, estado, fecha_creacion, fecha_limite, id_proyecto, id_responsable)
       VALUES (?, ?, 'Pendiente', ?, ?, ?, ?)`,
      [titulo, descripcion || null, fecha_creacion || new Date(), fecha_limite || null, id_proyecto, id_responsable]
    );
    res.status(201).json({ id_tarea: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/tareas/:id/estado - cambiar el estado de una tarea (mueve la tarjeta en el Kanban)
// Cada cambio se registra como evento en la coleccion historial_actividades de MongoDB.
router.put("/:id/estado", async (req, res) => {
  const { estado_nuevo, usuario } = req.body;
  const estadosValidos = ["Pendiente", "En Proceso", "En Revisión", "Finalizado"];
  if (!estadosValidos.includes(estado_nuevo)) {
    return res.status(400).json({ error: "Estado no valido" });
  }
  try {
    const [rows] = await pool.query("SELECT estado FROM tareas WHERE id_tarea = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: "Tarea no encontrada" });
    const estado_anterior = rows[0].estado;

    await pool.query("UPDATE tareas SET estado = ? WHERE id_tarea = ?", [estado_nuevo, req.params.id]);

    const mongoDb = await getMongoDB();
    await mongoDb.collection("historial_actividades").insertOne({
      id_tarea: Number(req.params.id),
      usuario: usuario || "Sistema",
      accion: "Cambio de estado",
      estado_anterior,
      estado_nuevo,
      fecha: new Date(),
    });

    res.json({ message: "Estado actualizado", estado_anterior, estado_nuevo });
  } catch (err) {
    console.error("Error al cambiar estado / guardar historial:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/tareas/:id/historial - leer el historial de una tarea (desde MongoDB)
router.get("/:id/historial", async (req, res) => {
  try {
    const mongoDb = await getMongoDB();
    const historial = await mongoDb
      .collection("historial_actividades")
      .find({ id_tarea: Number(req.params.id) })
      .sort({ fecha: -1 })
      .toArray();
    res.json(historial);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/tareas/:id - eliminar tarea
router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM tareas WHERE id_tarea = ?", [req.params.id]);
    res.json({ message: "Tarea eliminada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
