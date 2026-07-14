// HOSPITALIA - Módulo de Pacientes
// Autor: Jesús Antonio Sosa Corona (Frontend)
// Tecnología: HTML + JavaScript (Vanilla)

const btnBuscar = document.getElementById('btnBuscar');
const btnMostrarTodos = document.getElementById('btnMostrarTodos');
const inputBusqueda = document.getElementById('inputBusqueda');
const listaPacientes = document.getElementById('listaPacientes');
const mensajeEstado = document.getElementById('mensajeEstado');

btnBuscar.addEventListener('click', buscarPacientes);
btnMostrarTodos.addEventListener('click', cargarPacientes);
inputBusqueda.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    buscarPacientes();
  }
});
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
    renderizarPacientes(pacientes, 'No hay pacientes registrados.');
  } catch (error) {
    mensajeEstado.textContent = 'Ocurrió un error al cargar los pacientes.';
    console.error(error);
  }
}

async function buscarPacientes() {
  const termino = inputBusqueda.value.trim();

  if (!termino) {
    cargarPacientes();
    return;
  }

  mensajeEstado.textContent = `Buscando pacientes con "${termino}"...`;
  listaPacientes.innerHTML = '';

  try {
    const respuesta = await fetch(`/api/pacientes/buscar?q=${encodeURIComponent(termino)}`);

    if (!respuesta.ok) {
      throw new Error('No se pudo realizar la búsqueda de pacientes');
    }

    const pacientes = await respuesta.json();
    renderizarPacientes(pacientes, 'No se encontraron pacientes para esa búsqueda.');
  } catch (error) {
    mensajeEstado.textContent = 'Ocurrió un error al buscar los pacientes.';
    console.error(error);
  }
}

function renderizarPacientes(pacientes, mensajeVacio) {
  if (pacientes.length === 0) {
    mensajeEstado.textContent = mensajeVacio;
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
