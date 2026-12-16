const serviceItems = [...document.querySelectorAll('.service-item')];
const serviceImages = [...document.querySelectorAll('.services-image img')];

function loadImage(image) {
    if (image.dataset.src) {
        image.src = image.dataset.src;
        delete image.dataset.src;
    }
    return image.decode().catch(() => {});
}

function setOpen(item, open) {
    item.classList.toggle('active', open);
    item.querySelector('button').setAttribute('aria-expanded', String(open));
}

serviceItems.forEach((item, index) => {
    const button = item.querySelector('button');
    const image = serviceImages[index];

    // La foto empieza a cargar cuando hay intención de abrir el servicio
    button.addEventListener('pointerenter', () => loadImage(image));
    button.addEventListener('focus', () => loadImage(image));

    button.addEventListener('click', async () => {
        const open = !item.classList.contains('active');
        serviceItems.forEach((other) => setOpen(other, other === item && open));
        if (!open) return;

        await loadImage(image);
        // Si mientras cargaba se abrió otro servicio, manda el último
        if (!item.classList.contains('active')) return;
        serviceImages.forEach((other) => other.classList.toggle('active', other === image));
    });
});
