// HOSPITALIA - Servidor principal
const express = require('express');
const path = require('path');
const citasRouter = require('./routes/citas');
const pacientesRouter = require('./routes/pacientes');

const app = express();
app.use(express.json());

// Sirve el frontend estático (HTML/CSS/JS) del módulo de citas
app.use(express.static(path.join(__dirname, '../../frontend/public')));

app.use('/api/citas', citasRouter);
app.use('/api/pacientes', pacientesRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor HOSPITALIA corriendo en puerto ${PORT}`);
});
