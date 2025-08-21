const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// GET  "/"
app.get("/", (req, res) => {
  res.status(200).json({
    status: 200,
    mensaje: "Bienvenido a mi primer servicio en NodeJS."
  });
});

//  POST 
app.post("/usuario", (req, res) => {
  try {
    const { nombre, forzarError } = req.body;

    // Simular error 500
    if (forzarError === true) {
      throw new Error("Error forzado para prueba 500");
    }

    // Validar que el nombre exista y no esté vacío
    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({
        status: 400,
        error: "Solicitud incorrecta",
        mensaje: "Debes enviar un nombre válido en el cuerpo de la petición"
      });
    }

    // Usuario creado exitosamente
    return res.status(201).json({
      status: 201,
      mensaje: `Usuario "${nombre}" ha sido creado correctamente`
    });

  } catch (error) {
    console.error("Error en el servidor:", error);

    return res.status(500).json({
      status: 500,
      error: "Error interno del servidor",
      mensaje: "Ha ocurrido un problema inesperado, intenta más tarde"
    });
  }
});

// (404)
app.use((req, res) => {
  res.status(404).json({
    status: 404,
    error: "Ruta no encontrada",
    mensaje: `La ruta ${req.originalUrl} no existe en este servidor`
  });
});

// Arrancamos 
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
