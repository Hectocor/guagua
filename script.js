// Elementos del carrusel
const slides = document.querySelectorAll('.slide');
const indicadores = document.querySelectorAll('.indicadores button');
let actual = 0;

function mostrarSlide(indice) {
    actual = (indice + slides.length) % slides.length;
    slides.forEach((slide, i) => {
        slide.hidden = i !== actual;
        slide.classList.toggle('activo', i === actual);
        indicadores[i].setAttribute('aria-pressed', String(i === actual));
    });
}

document.querySelector('.anterior').addEventListener('click', () => mostrarSlide(actual - 1));
document.querySelector('.siguiente').addEventListener('click', () => mostrarSlide(actual + 1));
indicadores.forEach((boton, i) => boton.addEventListener('click', () => mostrarSlide(i)));
