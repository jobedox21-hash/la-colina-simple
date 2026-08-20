/* ========================================
   MENÚ PARA CELULAR
======================================== */

const botonMenu = document.getElementById("botonMenu");
const menuMovil = document.getElementById("menuMovil");
const enlacesMenuMovil = document.querySelectorAll(".menu-movil nav a");


function abrirCerrarMenu() {

    const menuEstaAbierto =
        menuMovil.classList.contains("activo");

    if (menuEstaAbierto) {
        cerrarMenu();
    } else {
        abrirMenu();
    }

}


function abrirMenu() {

    menuMovil.classList.add("activo");
    botonMenu.classList.add("activo");

    document.body.classList.add("menu-abierto");

    botonMenu.setAttribute("aria-expanded", "true");

}


function cerrarMenu() {

    menuMovil.classList.remove("activo");
    botonMenu.classList.remove("activo");

    document.body.classList.remove("menu-abierto");

    botonMenu.setAttribute("aria-expanded", "false");

}


botonMenu.addEventListener("click", abrirCerrarMenu);


enlacesMenuMovil.forEach((enlace) => {

    enlace.addEventListener("click", cerrarMenu);

});


/* ========================================
   ANIMACIONES AL HACER SCROLL
======================================== */

const elementosAnimados =
    document.querySelectorAll(".animar");


const observador = new IntersectionObserver(

    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visible");

                observador.unobserve(entrada.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


elementosAnimados.forEach((elemento) => {

    observador.observe(elemento);

});


/* ========================================
   GALERÍA
======================================== */

const fotos =
    document.querySelectorAll(".foto-galeria");

const lightbox =
    document.getElementById("lightbox");

const imagenGrande =
    document.getElementById("imagenGrande");

const cerrarLightbox =
    document.getElementById("cerrarLightbox");

const anteriorFoto =
    document.getElementById("anteriorFoto");

const siguienteFoto =
    document.getElementById("siguienteFoto");

const contadorFotos =
    document.getElementById("contadorFotos");

let fotoActual = 0;


/* ABRIR FOTO */

fotos.forEach((foto, indice) => {

    foto.addEventListener("click", () => {

        fotoActual = indice;

        abrirLightbox();

    });

});


function abrirLightbox() {

    actualizarFoto();

    lightbox.classList.add("activo");

    document.body.classList.add("lightbox-abierto");

}


/* CERRAR */

function cerrarGaleria() {

    lightbox.classList.remove("activo");

    document.body.classList.remove("lightbox-abierto");

}


cerrarLightbox.addEventListener(
    "click",
    cerrarGaleria
);


lightbox.addEventListener("click", (evento) => {

    if (evento.target === lightbox) {

        cerrarGaleria();

    }

});


/* SIGUIENTE FOTO */

function avanzarFoto() {

    fotoActual++;

    if (fotoActual >= fotos.length) {
        fotoActual = 0;
    }

    actualizarFoto();

}


siguienteFoto.addEventListener(
    "click",
    avanzarFoto
);


/* FOTO ANTERIOR */

function retrocederFoto() {

    fotoActual--;

    if (fotoActual < 0) {
        fotoActual = fotos.length - 1;
    }

    actualizarFoto();

}


anteriorFoto.addEventListener(
    "click",
    retrocederFoto
);


/* ACTUALIZAR FOTO */

function actualizarFoto() {

    imagenGrande.src =
        fotos[fotoActual].src;

    imagenGrande.alt =
        fotos[fotoActual].alt;

    contadorFotos.textContent =
        (fotoActual + 1) +
        " / " +
        fotos.length;

}


/* ========================================
   TECLADO
======================================== */

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        if (menuMovil.classList.contains("activo")) {
            cerrarMenu();
        }

        if (lightbox.classList.contains("activo")) {
            cerrarGaleria();
        }

    }


    if (!lightbox.classList.contains("activo")) {
        return;
    }


    if (evento.key === "ArrowRight") {
        avanzarFoto();
    }


    if (evento.key === "ArrowLeft") {
        retrocederFoto();
    }

});


/* ========================================
   DESLIZAR EN CELULAR
======================================== */

let inicioTouch = 0;
let finTouch = 0;


lightbox.addEventListener(
    "touchstart",
    (evento) => {

        inicioTouch =
            evento.changedTouches[0].screenX;

    },
    { passive: true }
);


lightbox.addEventListener(
    "touchend",
    (evento) => {

        finTouch =
            evento.changedTouches[0].screenX;

        detectarDeslizamiento();

    },
    { passive: true }
);


function detectarDeslizamiento() {

    const distancia =
        inicioTouch - finTouch;

    const distanciaMinima = 50;


    if (distancia > distanciaMinima) {
        avanzarFoto();
    }


    if (distancia < -distanciaMinima) {
        retrocederFoto();
    }

}