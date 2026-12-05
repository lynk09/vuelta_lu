
document.addEventListener("DOMContentLoaded", function() {

    // =================================
    // SWEETALERT DE BIENVENIDA
    // =================================

    Swal.fire({

        title: "Le diste la vuelta al mundo",

        html: `
            <div class="contenedor-mundo">
                <div class="mundo"></div>
            </div>
        `,

        confirmButtonText: "Continuar 💗",
        showConfirmButton: true,
        allowOutsideClick: false,
        allowEscapeKey: false,

        background: "#FFF8FA",

        customClass: {
            popup: "alerta-romantica",
            title: "titulo-romantico",
            confirmButton: "boton-romantico"
        }

    });


    // =================================
    // REPRODUCTOR GENERAL
    // =================================

    let audioActual = null;
    let elementoActual = null;


    function reproducirCancion(elemento) {

        const rutaAudio = elemento.dataset.audio;

        // Comprobar que tenga una ruta de audio
        if (!rutaAudio) {
            console.error("Este elemento no tiene una canción asignada");
            return;
        }

        // Si se hace clic en la misma canción que está sonando,
        // se detiene la reproducción
        if (elementoActual === elemento && audioActual && !audioActual.paused) {

            audioActual.pause();
            audioActual.currentTime = 0;

            audioActual = null;
            elementoActual = null;

            return;
        }

        // Detener la canción anterior
        if (audioActual) {

            audioActual.pause();
            audioActual.currentTime = 0;

        }

        // Crear el nuevo audio
        audioActual = new Audio(rutaAudio);

        elementoActual = elemento;

        // Reproducir
        audioActual.play().catch(error => {

            console.error("No se pudo reproducir la canción:", error);

        });

    }


    // =================================
    // REPRODUCCIÓN EN LAS TRES SECCIONES
    // =================================

    const paneles = document.querySelectorAll(".panel");

    paneles.forEach(function(panel) {

        // Al entrar el cursor
        panel.addEventListener("mouseenter", function() {

            reproducirCancion(panel);

        });

        // Al hacer clic
        panel.addEventListener("click", function() {

            reproducirCancion(panel);

        });

        // Al salir el cursor
        panel.addEventListener("mouseleave", function() {

            if (elementoActual === panel && audioActual) {

                audioActual.pause();
                audioActual.currentTime = 0;

                audioActual = null;
                elementoActual = null;

            }

        });

    });


    // =================================
    // REPRODUCCIÓN EN LAS CUATRO CANCIONES DEL FOOTER
    // =================================

    const cancionesExtra = document.querySelectorAll(".cancion");

    cancionesExtra.forEach(function(cancion) {

        cancion.addEventListener("click", function() {

            reproducirCancion(cancion);

        });

    });

});
