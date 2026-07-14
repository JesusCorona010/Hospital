// HOSPITALIA - Módulo de búsqueda de pacientes
// Autor: Marcos Cárcamo Arroyo (Backend)
// Objetivo: ofrecer una búsqueda sencilla por nombre

class PacienteBusquedaRepository {
  constructor() {
    this.pacientes = [
      { id: 1, nombre: 'Ana García', edad: 34, telefono: '555-0101', estado: 'Activo' },
      { id: 2, nombre: 'Luis Pérez', edad: 29, telefono: '555-0102', estado: 'Activo' },
      { id: 3, nombre: 'María López', edad: 47, telefono: '555-0103', estado: 'En seguimiento' },
      { id: 4, nombre: 'Carlos Ruiz', edad: 41, telefono: '555-0104', estado: 'Activo' },
    ];
  }

  async buscarPorNombre(termino = '') {
    const texto = termino.trim().toLowerCase();

    if (!texto) {
      return this.pacientes;
    }

    return this.pacientes.filter((paciente) =>
      paciente.nombre.toLowerCase().includes(texto)
    );
  }
}

module.exports = new PacienteBusquedaRepository();
