// ===============================
// ESTADO DEL JUEGO
// ===============================

console.log("JS cargado correctamente");




// ===============================
// INICIO DEL JUEGO (PÁGINA 1)
// ===============================

alert("JS FUNCIONA");

// ===============================
// INICIO DEL JUEGO (PÁGINA 1)
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const botonInicio = document.getElementById("btn-iniciar");

    if (botonInicio) {

        botonInicio.addEventListener("click", () => {

            alert("🔥 HAS INICIADO EL JUEGO");

            const estadoInicial = {
                tiempo: 60,
                errores: 0,
                decisiones: 0,
                progreso: 0
            };

            localStorage.setItem("gameState", JSON.stringify(estadoInicial));

        });

    }

});

document.addEventListener("DOMContentLoaded", () => {

    // 🔥 Estado del juego (o lo creamos si no existe)
    let estado = JSON.parse(localStorage.getItem("gameState")) || {
        decisiones: 0,
        progreso: 0,
        errores: 0
    };

    // =========================
    // OPCIÓN 1: Hablar con Ricky
    // =========================
    const opcion1 = document.getElementById("opcion1");
    if (opcion1) {
        opcion1.addEventListener("click", () => {

            estado.decisiones++;
            estado.progreso += 5;

            localStorage.setItem("gameState", JSON.stringify(estado));

            mostrarMensaje("Hablas con Ricky... parece saber algo.");

            window.location.href = "ricky3.html";
        });
    }

    // =========================
    // OPCIÓN 2: Ir al ordenador
    // =========================
    const opcion2 = document.getElementById("opcion2");
    if (opcion2) {
        opcion2.addEventListener("click", () => {

            estado.decisiones++;
            estado.progreso += 10;

            localStorage.setItem("gameState", JSON.stringify(estado));

            mostrarMensaje("Accedes al ordenador y al BBS.");

            window.location.href = "ordenador4.html";
        });
    }

    // =========================
    // OPCIÓN 3: Inspeccionar sala
    // =========================
    const opcion3 = document.getElementById("opcion3");
    if (opcion3) {
        opcion3.addEventListener("click", () => {

            estado.decisiones++;
            estado.progreso += 7;

            localStorage.setItem("gameState", JSON.stringify(estado));

            mostrarMensaje("Exploras la sala y encuentras pistas.");

            window.location.href = "sala5.html";
        });
    }

    // =========================
    // OPCIÓN 4: Probar el arcade
    // =========================
    const opcion4 = document.getElementById("opcion4");
    if (opcion4) {
        opcion4.addEventListener("click", () => {

            estado.decisiones++;
            estado.progreso += 12;
            estado.errores++;

            localStorage.setItem("gameState", JSON.stringify(estado));

            mostrarMensaje("El arcade responde... pero algo raro ocurre.");

            window.location.href = "arcade6.html";
        });
    }

});


// diseno de opciones para los botones
function mostrarMensaje(texto) {
    const mensaje = document.getElementById("mensaje-juego");

    mensaje.textContent = texto;
    mensaje.style.display = "block";

    setTimeout(() => {
        mensaje.style.display = "none";
    }, 2000);
}