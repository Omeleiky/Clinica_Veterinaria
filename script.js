document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('contactForm');
    const modal = new bootstrap.Modal(document.getElementById('successModal'));

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('email').value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                alert('Por favor escribe un correo electrónico válido.');
                return;
            }

            // Simulación de envío exitoso
            modal.show();
            form.reset();
        });
    }

});