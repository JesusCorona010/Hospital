// HOSPITALIA - Módulo de Pacientes
// Autor: Marcos Cárcamo Arroyo (Backend)
// Patrón: Repository (similar al módulo de citas)
// Objetivo: aislar la lógica de acceso a datos de los pacientes

class PacienteRepository {
  // Obtiene la lista de pacientes de forma simple (datos simulados)
  async listarTodos() {
    return [
      {
        id: 1,
        nombre: 'Ana García',
        edad: 34,
        telefono: '555-0101',
        estado: 'Activo',
      },
      {
        id: 2,
        nombre: 'Luis Pérez',
        edad: 29,
        telefono: '555-0102',
        estado: 'Activo',
      },
      {
        id: 3,
        nombre: 'María López',
        edad: 47,
        telefono: '555-0103',
        estado: 'En seguimiento',
      },
    ];
  }
}

module.exports = new PacienteRepository();
