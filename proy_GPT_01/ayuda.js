"use strict";

/*==========================================================
    MOSTRAR / OCULTAR DESCRIPCIONES
==========================================================*/

const btnAyuda = document.getElementById("btnAyuda");

btnAyuda.addEventListener("click", function() {

    document.body.classList.toggle("mostrarDescripciones");

    if (document.body.classList.contains("mostrarDescripciones")) {

        btnAyuda.textContent = "Ocultar ayuda";

    } else {

        btnAyuda.textContent = "Ayuda";

    }

});
