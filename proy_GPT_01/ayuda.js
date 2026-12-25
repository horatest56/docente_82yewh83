"use strict";

/* if !(window.matchMedia("(pointer: coarse)").matches && window.innerWidth <= 768) return ; */

if !(window.matchMedia("(pointer: coarse)").matches) return ;


/*==========================================================
    MOSTRAR / OCULTAR DESCRIPCIONES
==========================================================*/

const btnAyuda = document.getElementById("btnAyuda");

btnAyuda.addEventListener("click", function() {

    document.body.classList.toggle("mostrarDescripciones");

    if (document.body.classList.contains("mostrarDescripciones")) {

        btnAyuda.textContent = "Ocultar Info";

    } else {

        btnAyuda.textContent = "Info";

    }

});
