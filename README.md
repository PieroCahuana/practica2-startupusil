# \# StartupUSIL - Sistema de Gestión de Tareas y Proyectos

# 

# Sistema web full stack para la gestión interna de proyectos y tareas, desarrollado para la Práctica Calificada 2 (Tecnologías Emergentes).

# 

# \## Arquitectura

# \- \*\*Frontend:\*\* React (Vite)

# \- \*\*Backend:\*\* Node.js + Express

# \- \*\*Base de datos relacional:\*\* MySQL (usuarios, proyectos, tareas)

# \- \*\*Base de datos NoSQL:\*\* MongoDB Atlas (historial de actividades)

# 

# \## Requisitos previos

# \- Node.js v18+

# \- MySQL Server instalado y corriendo

# \- Cuenta de MongoDB Atlas (o instancia local de MongoDB)

# 

# \## Instalación y ejecución

# 

# \### 1. Backend

# \\`\\`\\`bash

# cd backend

# npm install

# copy .env.example .env

# \\`\\`\\`

# Edita `.env` con tus credenciales reales de MySQL y MongoDB. Luego:

# \\`\\`\\`bash

# npm start

# \\`\\`\\`

# API disponible en `http://localhost:4000`

# 

# \### 2. Frontend

# \\`\\`\\`bash

# cd frontend

# npm install

# npm run dev

# \\`\\`\\`

# Interfaz disponible en `http://localhost:5173`

# 

# \## Interacción Frontend - Backend - Base de Datos

# El frontend (React) consume la API REST del backend (Express). El backend gestiona las operaciones CRUD de proyectos y tareas contra MySQL, y registra automáticamente cada cambio de estado de una tarea como un documento en MongoDB (colección `historial\_actividades`), permitiendo trazabilidad sin afectar el rendimiento del modelo relacional.

