// HOSPITALIA - Módulo de Pacientes
// Autor: Marcos Cárcamo Arroyo (Backend)
// Framework: Express.js

const express = require('express');
const router = express.Router();
const pacienteRepository = require('../repositories/pacienteRepository');

// GET /api/pacientes - lista los pacientes disponibles
router.get('/', async (req, res) => {
  try {
    const pacientes = await pacienteRepository.listarTodos();
    res.json(pacientes);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los pacientes' });
  }
});

module.exports = router;
