// DOM
const listaTareas = document.querySelector("#listaTareas");
const inputTarea = document.querySelector("#nuevaTarea");
const btnAgregar = document.querySelector("#agregarTarea");
const totalTareasSpan = document.querySelector("#total-tareas");
const tareasRealizadasSpan = document.querySelector("#tareas-realizadas");

// 3 tareas iniciales
let tareas = [
  { id: 16, descripcion: "Hacer mercado", completada: true },
  { id: 60, descripcion: "Estudiar para la prueba", completada: false },
  { id: 24, descripcion: "Sacar a pasear a Tobby", completada: false },
];

// Mostrar tareas en tabla
function renderTareas() {
  let html = "";
  for (let tarea of tareas) {
    html += `
      <tr>
        <td>${tarea.id}</td>
        <td>${tarea.descripcion}</td>
        <td>
          <input type="checkbox" ${tarea.completada ? "checked" : ""} 
            onclick="toggleTarea(${tarea.id})">
        </td>
        <td>
          <button class="btn-eliminar" onclick="borrarTarea(${tarea.id})">❌</button>
        </td>
      </tr>
    `;
  }
  listaTareas.innerHTML = html;

  // Actualizar contadores
  totalTareasSpan.textContent = tareas.length;
  tareasRealizadasSpan.textContent = tareas.filter(t => t.completada).length;
}

// Agregar tarea
btnAgregar.addEventListener("click", () => {
  const texto = inputTarea.value.trim();
  if (texto === "") return;

  tareas.push({
    id: Date.now().toString().slice(-2), // Últimos dígitos
    descripcion: texto,
    completada: false
  });

  inputTarea.value = "";
  renderTareas();
});

// Cambiar estado
function toggleTarea(id) {
  const index = tareas.findIndex(t => t.id == id);
  tareas[index].completada = !tareas[index].completada;
  renderTareas();
}

// Eliminar tarea
function borrarTarea(id) {
  const index = tareas.findIndex(t => t.id == id);
  tareas.splice(index, 1);
  renderTareas();
}

// Mostrar inicial
renderTareas();
