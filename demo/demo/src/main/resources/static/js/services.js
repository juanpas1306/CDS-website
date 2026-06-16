const serviceItems = document.querySelectorAll('.service-item');

const serviceImage = document.getElementById('serviceImage');
const serviceTitle = document.getElementById('serviceTitle');
const serviceDescription = document.getElementById('serviceDescription');
const serviceNumber = document.getElementById('serviceNumber');

serviceItems.forEach((item) => {
    item.addEventListener('click', () => {
        serviceItems.forEach((button) => button.classList.remove('active'));
        item.classList.add('active');

        serviceImage.style.opacity = '0';

        setTimeout(() => {
            serviceImage.src = item.dataset.image;
            serviceTitle.textContent = item.dataset.title;
            serviceDescription.textContent = item.dataset.description;
            serviceNumber.textContent = item.querySelector('span').textContent;

            serviceImage.style.opacity = '1';
            serviceImage.style.transform = 'scale(1.03)';

            setTimeout(() => {
                serviceImage.style.transform = 'scale(1)';
            }, 300);
        }, 180);
    });
});