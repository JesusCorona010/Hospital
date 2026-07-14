// HOSPITALIA - Módulo de Pacientes
// Autor: Jesús Antonio Sosa Corona (Frontend)
// Tecnología: HTML + JavaScript (Vanilla)

const btnBuscar = document.getElementById('btnBuscar');
const listaPacientes = document.getElementById('listaPacientes');
const mensajeEstado = document.getElementById('mensajeEstado');

btnBuscar.addEventListener('click', cargarPacientes);
window.addEventListener('DOMContentLoaded', cargarPacientes);

async function cargarPacientes() {
  mensajeEstado.textContent = 'Cargando pacientes...';
  listaPacientes.innerHTML = '';

  try {
    const respuesta = await fetch('/api/pacientes');

    if (!respuesta.ok) {
      throw new Error('No se pudo obtener la información de pacientes');
    }

    const pacientes = await respuesta.json();
    renderizarPacientes(pacientes);
  } catch (error) {
    mensajeEstado.textContent = 'Ocurrió un error al cargar los pacientes.';
    console.error(error);
  }
}

function renderizarPacientes(pacientes) {
  if (pacientes.length === 0) {
    mensajeEstado.textContent = 'No hay pacientes registrados.';
    return;
  }

  mensajeEstado.textContent = '';

  pacientes.forEach((paciente) => {
    const item = document.createElement('li');
    item.innerHTML = `
      <strong>${paciente.nombre}</strong><br />
      Edad: ${paciente.edad} años<br />
      Teléfono: ${paciente.telefono}<br />
      Estado: ${paciente.estado}
    `;
    listaPacientes.appendChild(item);
  });
}
