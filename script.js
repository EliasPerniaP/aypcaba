const slides = document.querySelectorAll('.slide');
let currentIndex = 0;

function changeSlide(direction) {
    // Quitamos la clase activa al producto actual
    slides[currentIndex].classList.remove('active');

    if (direction === 'next') {
        // Avanza uno. Si llega al final (4), vuelve a 0
        currentIndex = (currentIndex + 1) % slides.length;
    } else if (direction === 'prev') {
        // Retrocede uno. Si llega a menos de 0, vuelve al último (3)
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    }

    // Le ponemos la clase activa al nuevo producto elegido
    slides[currentIndex].classList.add('active');
}

// Escuchamos los clics en los botones de navegación
document.addEventListener('click', function (e) {
    if (e.target.closest('.next')) {
        changeSlide('next');
    }
    if (e.target.closest('.prev')) {
        changeSlide('prev');
    }
});
