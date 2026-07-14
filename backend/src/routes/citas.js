// HOSPITALIA - Módulo de Citas
// Autor: Marcos Cárcamo Arroyo (Backend)
// Framework: Express.js

const express = require('express');
const router = express.Router();
const citaRepository = require('../repositories/citaRepository');

// GET /api/citas/medico/:medicoId - lista citas de un médico
router.get('/medico/:medicoId', async (req, res) => {
  try {
    const citas = await citaRepository.obtenerPorMedico(req.params.medicoId);
    res.json(citas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las citas' });
  }
});

// POST /api/citas - crea una nueva cita, validando disponibilidad del médico
router.post('/', async (req, res) => {
  try {
    const { paciente_id, medico_id, fecha_hora, notas } = req.body;

    const conflicto = await citaRepository.existeConflicto(medico_id, fecha_hora);
    if (conflicto) {
      return res.status(409).json({ error: 'El médico ya tiene una cita en ese horario' });
    }

    const nuevaCita = await citaRepository.crear({ paciente_id, medico_id, fecha_hora, notas });
    res.status(201).json(nuevaCita);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la cita' });
  }
});

module.exports = router;
