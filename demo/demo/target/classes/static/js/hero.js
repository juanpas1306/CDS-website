const heroVideo = document.querySelector('.hero-shield video');
const heroToggle = document.querySelector('.hero-video-toggle');

// Respeta a quien prefiere menos movimiento
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
}

function updateToggle() {
    heroToggle.textContent = heroVideo.paused ? 'Reproducir video' : 'Pausar video';
}

heroToggle.addEventListener('click', () => {
    if (heroVideo.paused) {
        heroVideo.play();
    } else {
        heroVideo.pause();
    }
});

heroVideo.addEventListener('play', updateToggle);
heroVideo.addEventListener('pause', updateToggle);
updateToggle();
