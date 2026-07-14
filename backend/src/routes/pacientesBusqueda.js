// HOSPITALIA - Módulo de búsqueda de pacientes
// Autor: Marcos Cárcamo Arroyo (Backend)
// Framework: Express.js

const express = require('express');
const router = express.Router();
const pacienteBusquedaRepository = require('../repositories/pacienteBusquedaRepository');

// GET /api/pacientes/buscar?q=ana
router.get('/', async (req, res) => {
  try {
    const termino = req.query.q || '';
    const pacientes = await pacienteBusquedaRepository.buscarPorNombre(termino);
    res.json(pacientes);
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar pacientes' });
  }
});

module.exports = router;
