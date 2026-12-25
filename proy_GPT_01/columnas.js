"use strict";

/*==========================================================
    CAMBIAR CANTIDAD DE COLUMNAS
==========================================================*/

const btnColumnas = document.getElementById("btnColumnas");
const galeria = document.getElementById("galeria");

let cantidadColumnas = 1;

btnColumnas.addEventListener("click", function() {

    // Pasar a la siguiente cantidad
    cantidadColumnas++;

    // Después de 4, volver a 1
    if (cantidadColumnas > 4) {
        cantidadColumnas = 1;
    }

    // Aplicar la cantidad de columnas
    galeria.style.gridTemplateColumns =
        `repeat(${cantidadColumnas}, minmax(0, 1fr))`;

});
