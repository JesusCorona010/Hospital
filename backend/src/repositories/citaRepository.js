// HOSPITALIA - Módulo de Citas
// Autor: Marcos Cárcamo Arroyo (Backend)
// Patrón: Repository (justificado en Producto 1)
// Objetivo: aislar la lógica de negocio del acceso a datos (PostgreSQL)

const pool = require('../db'); // conexión a PostgreSQL

class CitaRepository {
  // Obtiene todas las citas de un médico específico
  async obtenerPorMedico(medicoId) {
    const query = `
      SELECT c.*, p.nombre AS paciente
      FROM citas c
      JOIN pacientes p ON p.id = c.paciente_id
      WHERE c.medico_id = $1
      ORDER BY c.fecha_hora ASC;
    `;
    const { rows } = await pool.query(query, [medicoId]);
    return rows;
  }

  // Verifica si un médico ya tiene una cita en esa fecha/hora
  async existeConflicto(medicoId, fechaHora) {
    const query = `
      SELECT 1 FROM citas
      WHERE medico_id = $1 AND fecha_hora = $2 AND estado != 'cancelada';
    `;
    const { rows } = await pool.query(query, [medicoId, fechaHora]);
    return rows.length > 0;
  }

  // Crea una nueva cita
  async crear(citaData) {
    const { paciente_id, medico_id, fecha_hora, notas } = citaData;
    const query = `
      INSERT INTO citas (paciente_id, medico_id, fecha_hora, notas)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const { rows } = await pool.query(query, [paciente_id, medico_id, fecha_hora, notas]);
    return rows[0];
  }
}

module.exports = new CitaRepository();
