const express = require("express");
const pool = require("../db/mysql");

const router = express.Router();

// GET /api/proyectos - listar todos los proyectos con su responsable
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, u.nombre AS responsable_nombre
       FROM proyectos p
       JOIN usuarios u ON p.id_responsable = u.id_usuario
       ORDER BY p.id_proyecto DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/proyectos/:id - obtener un proyecto
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM proyectos WHERE id_proyecto = ?",
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: "Proyecto no encontrado" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/proyectos - crear proyecto
router.post("/", async (req, res) => {
  const { nombre, descripcion, fecha_inicio, fecha_limite, id_responsable } = req.body;
  if (!nombre || !id_responsable) {
    return res.status(400).json({ error: "nombre e id_responsable son obligatorios" });
  }
  try {
    const [result] = await pool.query(
      `INSERT INTO proyectos (nombre, descripcion, fecha_inicio, fecha_limite, id_responsable)
       VALUES (?, ?, ?, ?, ?)`,
      [nombre, descripcion || null, fecha_inicio || null, fecha_limite || null, id_responsable]
    );
    res.status(201).json({ id_proyecto: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/proyectos/:id - actualizar proyecto
router.put("/:id", async (req, res) => {
  const { nombre, descripcion, fecha_inicio, fecha_limite, id_responsable } = req.body;
  try {
    await pool.query(
      `UPDATE proyectos
       SET nombre = ?, descripcion = ?, fecha_inicio = ?, fecha_limite = ?, id_responsable = ?
       WHERE id_proyecto = ?`,
      [nombre, descripcion, fecha_inicio, fecha_limite, id_responsable, req.params.id]
    );
    res.json({ message: "Proyecto actualizado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/proyectos/:id - eliminar proyecto
router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM proyectos WHERE id_proyecto = ?", [req.params.id]);
    res.json({ message: "Proyecto eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
