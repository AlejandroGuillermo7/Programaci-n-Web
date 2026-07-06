const manejarTareas = (function () {
    const CLAVE = 'tareas'; 

    function obtenerTareas() {
        const datos = localStorage.getItem(CLAVE);
        return datos ? JSON.parse(datos) : [];
    }

    function agregarTarea(texto) {
        const tareas = obtenerTareas();
        tareas.push(texto);
        localStorage.setItem(CLAVE, JSON.stringify(tareas));
    }

    function eliminarTarea(indice) {
        const tareas = obtenerTareas();
        tareas.splice(indice, 1);
        localStorage.setItem(CLAVE, JSON.stringify(tareas));
    }

    return { obtenerTareas, agregarTarea, eliminarTarea };
})()


function renderizarTareas() {
    const lista = document.getElementById('lista-tareas');
    lista.innerHTML = '';

    manejarTareas.obtenerTareas().forEach((tarea, indice) => {
        const li = document.createElement('li');
        li.className = 'tarea-item';
        li.innerHTML = `<span>${tarea}</span>
            <button class="boton-eliminar" onclick="confirmarEliminar(${indice})">Eliminar</button>`;
        lista.appendChild(li);
    });
}


function agregarNuevaTarea() {
    const input = document.getElementById('nueva-tarea');
    const texto = input.value.trim();

    if (texto === '') {
        Swal.fire({ icon: 'warning', title: 'Escribe una tarea antes de agregar' });
        return;
    }

    manejarTareas.agregarTarea(texto);
    input.value = '';
    renderizarTareas();
}


function confirmarEliminar(indice) {
    Swal.fire({
        title: '¿Eliminar esta tarea?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Si eliminar',
        cancelButtonText: 'Cancelarlo'
    }).then((resultado) => {
        if (resultado.isConfirmed) {
            manejarTareas.eliminarTarea(indice);
            renderizarTareas();
            Swal.fire({ icon: 'success', title: 'Tarea eliminada' });
        }
    });
}

document.addEventListener('DOMContentLoaded', renderizarTareas);