const formulario = document.getElementById("formulario");
const mensajes = document.getElementById("mensajes");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    let valido = true;
    mensajes.textContent = "";
    mensajes.className = "mensaje";

    limpiarErrores();

    const nombre = document.getElementById("nombre");
    if (nombre.value.length < 3) {
        mostrarError("errorNombre", nombre, "El nombre debe tener al menos 3 caracteres");
        valido = false;
    }

    const correo = document.getElementById("correo");
    if (!correo.value.includes("@")) {
        mostrarError("errorCorreo", correo, "El correo no es válido");
        valido = false;
    }

    const edad = document.getElementById("edad");
    if (edad.value < 18) {
        mostrarError("errorEdad", edad, "Debes ser mayor de 18 años");
        valido = false;
    }

    const fecha = document.getElementById("fecha");
    const hoy = new Date().toISOString().split("T")[0];
    if (fecha.value < hoy) {
        mostrarError("errorFecha", fecha, "La fecha no puede ser anterior a hoy");
        valido = false;
    }

    const nivel = document.getElementById("nivel");
    if (nivel.value === "") {
        mostrarError("errorNivel", nivel, "Selecciona un nivel");
        valido = false;
    }

    const condiciones = document.getElementById("condiciones");
    if (!condiciones.checked) {
        document.getElementById("errorCondiciones").textContent =
            "Debes aceptar las condiciones";
        valido = false;
    }

    if (valido) {
        mensajes.textContent = "Inscripción realizada correctamente";
        mensajes.classList.add("mensaje-ok");
        formulario.reset();
    } else {
        mensajes.textContent = "Revisa los errores del formulario";
        mensajes.classList.add("mensaje-error");
    }
});

function mostrarError(idError, input, mensaje) {
    document.getElementById(idError).textContent = mensaje;
    input.classList.add("input-error");
}

function limpiarErrores() {
    document.querySelectorAll(".texto-error").forEach(e => e.textContent = "");
    document.querySelectorAll("input, select").forEach(e => {
        e.classList.remove("input-error", "input-ok");
    });
}