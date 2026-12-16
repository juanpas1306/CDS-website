const heroVideo = document.getElementById('hero-video');
const heroToggle = document.getElementById('hero-video-toggle');

// El video pesa 20 MB: solo se descarga en pantallas grandes,
// sin ahorro de datos y si la persona acepta movimiento.
const wantsVideo = window.matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)').matches
    && !navigator.connection?.saveData;

if (wantsVideo) {
    const syncToggle = () => {
        heroToggle.classList.toggle('paused', heroVideo.paused);
        heroToggle.setAttribute('aria-label', heroVideo.paused ? 'Reproducir video' : 'Pausar video');
    };

    heroVideo.addEventListener('play', syncToggle);
    heroVideo.addEventListener('pause', syncToggle);
    heroVideo.addEventListener('playing', () => { heroToggle.hidden = false; }, { once: true });

    heroToggle.addEventListener('click', () => {
        if (heroVideo.paused) heroVideo.play();
        else heroVideo.pause();
    });

    // Primero carga la página; después, el video
    window.addEventListener('load', () => {
        heroVideo.src = heroVideo.dataset.src;
        heroVideo.play().catch(() => { heroToggle.hidden = false; syncToggle(); });
    });
}
