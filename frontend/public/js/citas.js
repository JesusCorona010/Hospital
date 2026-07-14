// HOSPITALIA - Módulo de Citas
// Autor: Jesús Antonio Sosa Corona (Frontend)
// Tecnología: HTML + CSS + JavaScript (Vanilla)

const btnBuscar = document.getElementById("btnBuscar");
const selectMedico = document.getElementById("medicoId");
const listaCitas = document.getElementById("listaCitas");
const mensajeEstado = document.getElementById("mensajeEstado");

btnBuscar.addEventListener("click", () => {
  const medicoId = selectMedico.value;
  buscarCitas(medicoId);
});

async function buscarCitas(medicoId) {
  mensajeEstado.textContent = "Cargando citas...";
  listaCitas.innerHTML = "";

  try {
    const respuesta = await fetch(`/api/citas/medico/${medicoId}`);

    if (!respuesta.ok) {
      throw new Error("No se pudo obtener la información de citas");
    }

    const citas = await respuesta.json();
    renderizarCitas(citas);
  } catch (error) {
    mensajeEstado.textContent = "Ocurrió un error al cargar las citas.";
    console.error(error);
  }
}

function renderizarCitas(citas) {
  if (citas.length === 0) {
    mensajeEstado.textContent = "No hay citas registradas para este médico.";
    return;
  }

  mensajeEstado.textContent = "";

  citas.forEach((cita) => {
    const item = document.createElement("li");

    const fecha = new Date(cita.fecha_hora).toLocaleString("es-MX", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    item.innerHTML = `
      <span>${cita.paciente} — ${fecha}</span>
      <span class="estado ${cita.estado}">${cita.estado}</span>
    `;

    listaCitas.appendChild(item);
  });
}
