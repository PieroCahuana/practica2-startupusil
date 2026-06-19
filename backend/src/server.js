require("dotenv").config();
const express = require("express");
const cors = require("cors");

const proyectosRouter = require("./routes/proyectos");
const tareasRouter = require("./routes/tareas");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", mensaje: "API del sistema de gestion de tareas activa" });
});

app.use("/api/proyectos", proyectosRouter);
app.use("/api/tareas", tareasRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
