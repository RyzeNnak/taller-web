// Simulamos una base de datos de estudiantes
const estudiantes = [
    { id: "101", nombre: "Ana Gómez" },
    { id: "102", nombre: "Carlos Ruiz" },
    { id: "103", nombre: "Lucía Méndez" },
    { id: "104", nombre: "David Silva" }
];

// --- FUNCIONALIDAD DE PESTAÑAS ---
function cambiarPestana(pestanaId) {
    // Quitamos la clase 'activo' de todos los botones y paneles
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('activo'));
    document.querySelectorAll('.panel').forEach(panel => panel.classList.remove('activo'));

    // Activamos el botón clickeado
    event.currentTarget.classList.add('activo');
    
    // Mostramos el panel correspondiente
    document.getElementById('sec-' + pestanaId).classList.add('activo');
}

// --- CARGAR DATOS EN LAS TABLAS ---
function cargarTablas() {
    const tbodyAsistencia = document.getElementById('lista-asistencia');
    const tbodyNotas = document.getElementById('lista-notas');
    
    // Ponemos la fecha de hoy por defecto en asistencia
    document.getElementById('fecha-asistencia').valueAsDate = new Date();

    estudiantes.forEach(est => {
        // Generar filas para Asistencia
        let filaAsistencia = `
            <tr>
                <td>${est.id}</td>
                <td>${est.nombre}</td>
                <td>
                    <select class="estado-asistencia" data-id="${est.id}">
                        <option value="presente">Presente</option>
                        <option value="ausente">Ausente</option>
                        <option value="excusa">Excusa</option>
                    </select>
                </td>
            </tr>
        `;
        tbodyAsistencia.innerHTML += filaAsistencia;

        // Generar filas para Notas
        let filaNotas = `
            <tr>
                <td>${est.id}</td>
                <td>${est.nombre}</td>
                <td><input type="number" min="0" max="5" step="0.1" class="nota-1" data-id="${est.id}" placeholder="0.0"></td>
                <td><input type="number" min="0" max="5" step="0.1" class="nota-2" data-id="${est.id}" placeholder="0.0"></td>
                <td><input type="number" min="0" max="5" step="0.1" class="nota-3" data-id="${est.id}" placeholder="0.0"></td>
            </tr>
        `;
        tbodyNotas.innerHTML += filaNotas;
    });
}

// --- SIMULAR GUARDADO DE DATOS ---
function guardarAsistencia() {
    const fecha = document.getElementById('fecha-asistencia').value;
    const selectores = document.querySelectorAll('.estado-asistencia');
    
    let resumen = `Asistencia para la fecha: ${fecha}\n\n`;
    selectores.forEach(select => {
        resumen += `Estudiante ID: ${select.getAttribute('data-id')} - Estado: ${select.value}\n`;
    });

    console.log(resumen); // Abre la consola del navegador (F12) para ver esto
    alert("¡Asistencia guardada con éxito! (Revisa la consola)");
}

function guardarNotas() {
    // Aquí podrías capturar todas las notas y calcular el promedio final
    alert("¡Notas guardadas temporalmente en el sistema!");
}

// Inicializar la aplicación cuando cargue la página
window.onload = cargarTablas;