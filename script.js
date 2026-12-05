
/* ==========================================
   CONFIGURACIÓN DEL EVENTO
========================================== */

const configuracion = {

    nombre: "Arely",

    fecha: "2026-12-26T16:00:00-06:00",

    // COLOCA AQUÍ EL NÚMERO DE WHATSAPP
    // 52 + número de 10 dígitos
    // Sin espacios ni signo +

    whatsapp: ""

};

const $ = id => document.getElementById(id);


/* ==========================================
   ABRIR INVITACIÓN
========================================== */

const bienvenida = $("bienvenida");
const invitacion = $("invitacion");
const musica = $("musica");
const botonMusica = $("boton-musica");

$("abrir").focus();

$("abrir").addEventListener("click", function() {

    bienvenida.classList.add("ocultar");

    document.body.classList.remove("bloqueado");

    invitacion.inert = false;

    setTimeout(function() {

        bienvenida.hidden = true;

    }, 600);

    botonMusica.hidden = false;

    musica.play().catch(function() {

        botonMusica.textContent = "♫";

    });

    botonMusica.focus();

});


/* ==========================================
   REPRODUCIR Y PAUSAR MÚSICA
========================================== */

botonMusica.addEventListener("click", function() {

    if (musica.paused) {

        musica.play().catch(function() {

            botonMusica.textContent = "♫";

        });

    } else {

        musica.pause();

    }

});

musica.addEventListener("play", function() {

    botonMusica.textContent = "Ⅱ";

    botonMusica.setAttribute("aria-pressed", "true");

    botonMusica.setAttribute("aria-label", "Pausar música");

});

musica.addEventListener("pause", function() {

    botonMusica.textContent = "♫";

    botonMusica.setAttribute("aria-pressed", "false");

    botonMusica.setAttribute("aria-label", "Reproducir música");

});


/* ==========================================
   CUENTA REGRESIVA AUTOMÁTICA
========================================== */

const fechaEvento = new Date(configuracion.fecha).getTime();

function actualizarCuenta() {

    const ahora = Date.now();

    const diferencia = Math.max(0, fechaEvento - ahora);

    const dias = Math.floor(diferencia / 86400000);

    const horas = Math.floor(diferencia / 3600000) % 24;

    const minutos = Math.floor(diferencia / 60000) % 60;

    const segundos = Math.floor(diferencia / 1000) % 60;

    $("dias").textContent = String(dias).padStart(2, "0");

    $("horas").textContent = String(horas).padStart(2, "0");

    $("minutos").textContent = String(minutos).padStart(2, "0");

    $("segundos").textContent = String(segundos).padStart(2, "0");

}

actualizarCuenta();

setInterval(actualizarCuenta, 1000);





$("formulario-firmas").addEventListener("submit", function(e) {

    e.preventDefault();

    const nombre = nombreInvitado.value.trim();

    const mensaje = mensajeInvitado.value.trim();

    if (!nombre || !mensaje) {

        $("estado-firma").textContent =
            "Por favor, completa ambos campos.";

        return;

    }

    const firmas = obtenerFirmas();

    firmas.unshift({

        nombre: nombre,

        mensaje: mensaje

    });

    try {

        localStorage.setItem(
            claveFirmas,
            JSON.stringify(firmas)
        );

        $("estado-firma").textContent =
            "Tu mensaje se guardó en este dispositivo. Gracias por tus buenos deseos.";

        e.target.reset();

        $("contador").textContent = "0/100";

        mostrarFirmas();

    } catch {

        $("estado-firma").textContent =
            "No fue posible guardar tu mensaje.";

    }

});

mostrarFirmas();


/* ==========================================
   CONFIRMACIÓN DE ASISTENCIA
========================================== */

const modal = $("modal-confirmacion");


function cerrarConfirmacion() {

    modal.hidden = true;

    invitacion.inert = false;

    document.body.classList.remove("bloqueado");

    $("confirmar-asistencia").focus();

}


$("confirmar-asistencia").addEventListener("click", function() {

    modal.hidden = false;

    invitacion.inert = true;

    document.body.classList.add("bloqueado");

    $("nombre-confirmacion").focus();

});


$("cerrar-confirmacion").addEventListener(
    "click", cerrarConfirmacion
);


modal.addEventListener("click", function(e) {

    if (e.target === modal) {

        cerrarConfirmacion();

    }

});


document.addEventListener("keydown", function(e) {

    if (e.key === "Escape" && !modal.hidden) {

        cerrarConfirmacion();

    }

});


$("respuesta").addEventListener("change", function() {

    const noAsiste = this.value === "No podré asistir";

    $("campo-personas").hidden = noAsiste;

    $("personas").disabled = noAsiste;

});


/* ==========================================
   ENVIAR CONFIRMACIÓN POR WHATSAPP
========================================== */

$("formulario-confirmacion").addEventListener("submit", function(e) {

    e.preventDefault();

    const nombre = $("nombre-confirmacion").value.trim();

    const respuesta = $("respuesta").value;

    const personas = $("personas").value;

    if (!nombre || !respuesta) return;

    if (!/^52\d{10}$/.test(configuracion.whatsapp)) {

        $("estado-confirmacion").textContent =
            "El número de WhatsApp todavía no está configurado.";

        return;

    }

    let mensaje =
        "¡Hola! Confirmación de asistencia a los XV años de Arely.";

    mensaje += "\n\nNombre: " + nombre;

    mensaje += "\nRespuesta: " + respuesta;

    if (respuesta === "Sí asistiré") {

        mensaje += "\nNúmero de asistentes: " + personas;

    }

    mensaje += "\n\n26 de diciembre de 2026.";

    const enlace =
        "https://wa.me/" +
        configuracion.whatsapp +
        "?text=" +
        encodeURIComponent(mensaje);

    window.open(enlace, "_blank", "noopener,noreferrer");

});
/* ==========================================
   ANIMACIONES AL DESPLAZARSE
   XV ARELY
========================================== */

(function () {

    function iniciarAnimacionesXV() {

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        if (!("IntersectionObserver" in window)) {
            return;
        }

        const elementos = document.querySelectorAll(`

            .titulo-faltan,
            .mensaje-introduccion,
            .tarjeta-familia,
            .contenido-familia h2,
            .nombre-familiar,
            .union,
            .mensaje-familia,
            .seccion-firmas .titulo-caligrafico,
            .formulario-firmas,
            .papel-ceremonia,
            .informacion-ceremonia h2,
            .informacion-ceremonia p,
            .tarjeta-recepcion,
            .informacion-recepcion h2,
            .informacion-recepcion p,
            .seccion-confirmacion .titulo-caligrafico,
            .texto-confirmacion,
            .pie-pagina p,
            .pie-pagina h2,
            .pie-pagina small

        `);

        const observador = new IntersectionObserver(

            function (entradas) {

                entradas.forEach(function (entrada) {

                    if (entrada.isIntersecting) {

                        entrada.target.classList.add(
                            "xv-entrada-visible"
                        );

                        observador.unobserve(
                            entrada.target
                        );

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        elementos.forEach(function (elemento) {

            observador.observe(elemento);

        });

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarAnimacionesXV
        );

    } else {

        iniciarAnimacionesXV();

    }

})();

