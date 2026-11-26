const path = require('path');
const express = require('express');
const { crearSolicitud, listarSolicitudes } = require('./solicitudes');

const app = express();

app.use(express.json());

// Sirve la interfaz web sencilla al abrir http://localhost:3000/
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Si el cliente envía un JSON mal escrito, responde 400 en lugar de caer en 500.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'El JSON enviado no es válido.' });
  }
  return next(err);
});

app.get('/health', (req, res) => {
  res.status(200).json({ ok: true, mensaje: 'API operativa' });
});

app.post('/solicitudes', (req, res) => {
  const resultado = crearSolicitud(req.body);
  if (!resultado.ok) {
    return res.status(resultado.status).json({ error: resultado.error });
  }
  return res.status(201).json(resultado.solicitud);
});

app.get('/solicitudes', (req, res) => {
  const resultado = listarSolicitudes({
    estado: req.query.estado,
    prioridad: req.query.prioridad,
  });
  if (!resultado.ok) {
    return res.status(resultado.status).json({ error: resultado.error });
  }
  return res.status(200).json({
    total: resultado.solicitudes.length,
    solicitudes: resultado.solicitudes,
  });
});

app.use((req, res) => {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor.' });
});

module.exports = app;
