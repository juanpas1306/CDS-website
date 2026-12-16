const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

function setMenu(open) {
    navMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.textContent = open ? 'Cerrar' : 'Menú';
}

navToggle.addEventListener('click', () => {
    setMenu(!navMenu.classList.contains('open'));
});

navMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('open')) {
        setMenu(false);
        navToggle.focus();
    }
});

// Respeta a quien prefiere menos movimiento
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video').forEach((video) => {
        video.removeAttribute('autoplay');
        video.pause();
    });
}
