const serviceItems = document.querySelectorAll('.service-item');
const serviceImage = document.getElementById('serviceImage');

serviceItems.forEach((item) => {
    item.querySelector('button').addEventListener('click', () => {
        serviceItems.forEach((other) => {
            const isSelected = other === item;
            other.classList.toggle('active', isSelected);
            other.querySelector('button').setAttribute('aria-expanded', String(isSelected));
        });

        serviceImage.src = item.dataset.image;
    });
});
