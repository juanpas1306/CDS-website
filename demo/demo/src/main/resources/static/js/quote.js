const quoteForm = document.querySelector('.quote-form');
const submitButton = quoteForm.querySelector('[type="submit"]');
const submitLabel = submitButton.textContent;
const requiredFields = [...quoteForm.querySelectorAll('[required]')];

const emptyMessages = {
    nombre: 'Escribe tu nombre.',
    telefono: 'Escribe un teléfono para contactarte.',
    correo: 'Escribe tu correo electrónico.',
    tipoSeguro: 'Elige un tipo de seguro.',
};

// Los errores se muestran junto a cada campo, no en el globo del navegador
quoteForm.noValidate = true;

function validate(field) {
    let message = '';
    if (!field.value.trim()) message = emptyMessages[field.name];
    else if (!field.validity.valid) message = 'Revisa el correo. Ejemplo: nombre@empresa.com';

    document.getElementById(`${field.name}-error`).textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !message;
}

requiredFields.forEach((field) => {
    // Solo se corrige en vivo un campo que ya tenía error
    field.addEventListener('input', () => {
        if (field.hasAttribute('aria-invalid')) validate(field);
    });
});

quoteForm.addEventListener('submit', (event) => {
    const invalid = requiredFields.filter((field) => !validate(field));
    if (invalid.length) {
        event.preventDefault();
        invalid[0].focus();
        return;
    }
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando…';
});

// Al volver atrás, el navegador puede restaurar el botón deshabilitado
window.addEventListener('pageshow', () => {
    submitButton.disabled = false;
    submitButton.textContent = submitLabel;
});
