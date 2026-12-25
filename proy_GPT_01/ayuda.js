"use strict";

// Detectar si es una pantalla pequeña
function esCelular() {
    return window.matchMedia("(max-width: 600px)").matches;
}

/*==========================================================
    MOSTRAR / OCULTAR DESCRIPCIONES
==========================================================*/

const btnAyuda = document.getElementById("btnAyuda");

    // En notebook no hacer nada
    if (!esCelular()) {
        return;
    }

btnAyuda.addEventListener("click", function() {

    document.body.classList.toggle("mostrarDescripciones");

    if (document.body.classList.contains("mostrarDescripciones")) {

        btnAyuda.textContent = "Ocultar Info";

    } else {

        btnAyuda.textContent = "Info";

    }

});
