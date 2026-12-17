
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración del servidor
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    nombre: "RAKION AI",
    version: "3.0",
    estado: "Servidor funcionando",
    proyecto: "Portafolio académico - Base de Datos II",
    universidad: "UPLA"
  });
});

// Verificación de funcionamiento
app.get("/api/estado", (req, res) => {
  res.json({
    correcto: true,
    mensaje: "RAKION AI está listo para conectarse a una IA.",
    servidor: "Node.js + Express",
    inteligenciaArtificial: "Pendiente de integración"
  });
});

// Ruta provisional para recibir preguntas
app.post("/api/chat", (req, res) => {
  const pregunta = req.body?.pregunta;

  if (typeof pregunta !== "string" || !pregunta.trim()) {
    return res.status(400).json({
      error: "Debes escribir una pregunta válida."
    });
  }

  res.json({
    respuesta:
      "El servidor recibió tu pregunta correctamente. " +
      "La inteligencia artificial se integrará en la siguiente fase.",
    pregunta: pregunta.trim()
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log("----------------------------------------");
  console.log("RAKION AI 3.0");
  console.log("Servidor iniciado correctamente");
  console.log(`Dirección: http://localhost:${PORT}`);
  console.log("----------------------------------------");
});
