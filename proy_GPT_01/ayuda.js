"use strict";


/*==========================================================
    MOSTRAR / OCULTAR DESCRIPCIONES
==========================================================*/

const btnAyuda = document.getElementById("btnAyuda");

/* if (!window.matchMedia(
    "(pointer: coarse) and (max-width: 900px)").matches) {
    return;
} */
 

btnAyuda.addEventListener("click", function() {

    document.body.classList.toggle("mostrarDescripciones");

    if (document.body.classList.contains("mostrarDescripciones")) {

        btnAyuda.textContent = "Ocultar Info";

    } else {

        btnAyuda.textContent = "Info";

    }

});
