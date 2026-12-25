
"use strict";

(function () {

    const boton = document.getElementById("btnColumnas");
    const contenedor = document.getElementById("galeria");

    if (!boton || !contenedor) {
        console.error("No se encontró el botón o la galería.");
        return;
    }

    let cantidad = 1;

    function aplicarColumnas() {
        contenedor.style.gridTemplateColumns =
            `repeat(${cantidad}, minmax(0, 1fr))`;

        boton.textContent = "Columnas: " + cantidad;
    }

    // Estado inicial
    aplicarColumnas();

    // Cambiar entre 1, 2, 3 y 4 columnas
    boton.addEventListener("click", function () {

        cantidad++;

        if (cantidad > 4) {
            cantidad = 1;
        }

        aplicarColumnas();

    });

})();
