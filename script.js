// ====================================
// CONFIGURACIÓN
// ====================================

// Cambia a true para probar todos los días.
// Antes de publicar, déjalo en false.

const MODO_PRUEBA = true;


// ====================================
// ELEMENTOS HTML
// ====================================

const calendario = document.getElementById("calendario");

const modal = document.getElementById("modal");

const cerrarModal = document.getElementById("cerrarModal");

const cartaDia = document.getElementById("cartaDia");

const cartaTitulo = document.getElementById("cartaTitulo");

const cartaContenido = document.getElementById("cartaContenido");

const contador = document.getElementById("contador");

const barraRelleno = document.getElementById("barraRelleno");


// ====================================
// GUARDAR PROGRESO
// ====================================

let diasAbiertos = JSON.parse(
    localStorage.getItem("diasAbiertos")
) || [];


// ====================================
// COMPROBAR FECHA
// ====================================

function diaDisponible(numero) {

    if (MODO_PRUEBA) {
        return true;
    }

    const fechaActual = new Date();

    const mes = fechaActual.getMonth();
    const dia = fechaActual.getDate();

    // Día 1 disponible desde el 30 de noviembre.
    if (mes === 10 && dia >= 30 && numero === 1) {
        return true;
    }

    // Diciembre es el mes 11 en JavaScript.
    if (mes === 11 && dia >= numero) {
        return true;
    }

    // Después de diciembre, todos los días están disponibles.
    if (mes > 11) {
        return true;
    }

    return false;
}


// ====================================
// CREAR CALENDARIO
// ====================================

function crearCalendario() {

    calendario.innerHTML = "";

    for (let i = 1; i <= 24; i++) {

        const boton = document.createElement("button");

        boton.classList.add("dia");

        // Decoración especial para el 24 de diciembre.
        if (i === 24) {
            boton.classList.add("dia-especial");
        }

        const abierto = diasAbiertos.includes(i);

        const disponible = diaDisponible(i);

        if (abierto) {
            boton.classList.add("abierto");
        }

        if (!disponible) {
            boton.classList.add("bloqueado");
        }

        boton.innerHTML = `
            <span class="icono-dia">
                ${abierto ? "❤️" : disponible ? "❄" : "🔒"}
            </span>

            <span class="numero">${i}</span>

            <span class="texto-dia">
                ${abierto ? "ABIERTO" : disponible ? "DESCUBRIR" : "ESPERA"}
            </span>
        `;

        // Agregar NAVIDAD debajo del día 24.
        if (i === 24) {

            const textoNavidad = document.createElement("span");

            textoNavidad.textContent = "NAVIDAD";

            textoNavidad.classList.add("texto-navidad");

            boton.appendChild(textoNavidad);

        }

        if (disponible) {

            boton.addEventListener("click", () => {
                abrirCarta(i);
            });

        }

        calendario.appendChild(boton);

    }

    actualizarProgreso();

}


// ====================================
// ABRIR CARTA
// ====================================

function abrirCarta(numero) {

    const carta = cartas[numero - 1];

    cartaDia.textContent = `DÍA ${numero}`;

    cartaTitulo.textContent = carta.titulo;

    cartaContenido.textContent = carta.texto;

    modal.classList.add("activo");

    // Guardar día abierto si todavía no estaba abierto.
    if (!diasAbiertos.includes(numero)) {

        diasAbiertos.push(numero);

        localStorage.setItem(
            "diasAbiertos",
            JSON.stringify(diasAbiertos)
        );

        crearCalendario();

    }

}


// ====================================
// CERRAR CARTA
// ====================================

cerrarModal.addEventListener("click", () => {

    modal.classList.remove("activo");

});


// Cerrar al pulsar fuera de la carta.

modal.addEventListener("click", (evento) => {

    if (evento.target === modal) {

        modal.classList.remove("activo");

    }

});


// Cerrar con ESC.

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        modal.classList.remove("activo");

    }

});


// ====================================
// ACTUALIZAR PROGRESO
// ====================================

function actualizarProgreso() {

    const cantidad = diasAbiertos.length;

    contador.textContent = `${cantidad} / 24 días`;

    const porcentaje = (cantidad / 24) * 100;

    barraRelleno.style.width = `${porcentaje}%`;

}


// ====================================
// GENERAR NIEVE
// ====================================

function crearNieve() {

    const contenedor = document.getElementById("snow");

    for (let i = 0; i < 35; i++) {

        const copo = document.createElement("span");

        copo.classList.add("nieve");

        copo.textContent = "❄";

        copo.style.left = Math.random() * 100 + "%";

        copo.style.animationDuration =
            (Math.random() * 8 + 5) + "s";

        copo.style.animationDelay =
            Math.random() * 5 + "s";

        copo.style.fontSize =
            (Math.random() * 10 + 8) + "px";

        contenedor.appendChild(copo);

    }

}


// ====================================
// INICIAR PÁGINA
// ====================================

crearCalendario();

crearNieve();

document.getElementById("reiniciarProgreso").addEventListener("click", () => {

    const confirmar = confirm("¿Quieres reiniciar todas las cartas abiertas?");

    if (confirmar) {

        diasAbiertos = [];

        localStorage.removeItem("diasAbiertos");

        crearCalendario();

    }

});
