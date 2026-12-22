
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

const fecha = document.getElementById("fecha");
const hora = document.getElementById("hora");

// Completar fecha y hora actuales.
const ahora = new Date();

const fechaLocal = new Date(
    ahora.getTime() - ahora.getTimezoneOffset() * 60000
);

fecha.value = fechaLocal.toISOString().slice(0, 10);
hora.value = fechaLocal.toISOString().slice(11, 16);

// Esta primera versión solo permite comprobar el formulario.
// Todavía no almacena datos.
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const registro = {
        fecha: fecha.value,
        hora: hora.value,
        valor: document.getElementById("valor").value,
        momento: document.getElementById("momento").value,
        observaciones: document.getElementById("observaciones").value
    };

    mensaje.textContent =
        "¡Formulario funcionando! La opción seleccionada es " +
        registro.momento +
        ". Esta versión todavía no guarda mediciones.";
});

