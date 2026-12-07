/**
 * Ciudad en Movimiento - Script Principal
 * Funcionalidades:
 * 1. Menú de navegación responsive (móvil).
 * 2. Validación de formulario de contacto (campos obligatorios y formato de correo).
 * 3. Mensaje de confirmación al enviar y actualización automática del año en el footer.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Año dinámico en el footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Control del menú hamburguesa en dispositivos móviles
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
        });

        // Cerrar menú automáticamente al hacer clic en un enlace interno
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 3. Validación del formulario de contacto
    const contactForm = document.getElementById('contact-form');
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const servicioSelect = document.getElementById('servicio');
    const mensajeInput = document.getElementById('mensaje');
    const successBanner = document.getElementById('form-success');

    // Expresión regular estándar para validar formato de correo electrónico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    /**
     * Muestra u oculta el error en un campo específico
     */
    function setFieldError(inputElement, errorElementId, message) {
        const errorElement = document.getElementById(errorElementId);
        if (message) {
            inputElement.classList.add('input-error');
            errorElement.textContent = message;
        } else {
            inputElement.classList.remove('input-error');
            errorElement.textContent = '';
        }
    }

    /**
     * Valida todos los campos del formulario
     * @returns {boolean} true si todo es válido, false si hay errores
     */
    function validateForm() {
        let isValid = true;

        // Validar Nombre completo
        const nombreVal = nombreInput.value.trim();
        if (nombreVal === '') {
            setFieldError(nombreInput, 'error-nombre', 'Por favor, ingresa tu nombre completo.');
            isValid = false;
        } else if (nombreVal.length < 3) {
            setFieldError(nombreInput, 'error-nombre', 'El nombre debe tener al menos 3 caracteres.');
            isValid = false;
        } else {
            setFieldError(nombreInput, 'error-nombre', '');
        }

        // Validar Correo electrónico
        const emailVal = emailInput.value.trim();
        if (emailVal === '') {
            setFieldError(emailInput, 'error-email', 'Por favor, ingresa tu correo electrónico.');
            isValid = false;
        } else if (!emailRegex.test(emailVal)) {
            setFieldError(emailInput, 'error-email', 'Ingresa un formato de correo válido (ej. usuario@dominio.com).');
            isValid = false;
        } else {
            setFieldError(emailInput, 'error-email', '');
        }

        // Validar Servicio de interés
        if (servicioSelect.value === '') {
            setFieldError(servicioSelect, 'error-servicio', 'Selecciona un servicio de interés.');
            isValid = false;
        } else {
            setFieldError(servicioSelect, 'error-servicio', '');
        }

        // Validar Mensaje
        const mensajeVal = mensajeInput.value.trim();
        if (mensajeVal === '') {
            setFieldError(mensajeInput, 'error-mensaje', 'Por favor, escribe tu mensaje o consulta.');
            isValid = false;
        } else if (mensajeVal.length < 10) {
            setFieldError(mensajeInput, 'error-mensaje', 'El mensaje debe contener al menos 10 caracteres.');
            isValid = false;
        } else {
            setFieldError(mensajeInput, 'error-mensaje', '');
        }

        return isValid;
    }

    // Limpiar errores en tiempo real mientras el usuario corrige
    [nombreInput, emailInput, servicioSelect, mensajeInput].forEach(field => {
        if (field) {
            field.addEventListener('input', () => {
                if (field.classList.contains('input-error')) {
                    validateForm();
                }
            });
        }
    });

    // Manejo del evento submit
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            successBanner.hidden = true;

            if (validateForm()) {
                // Mostrar confirmación y limpiar formulario
                successBanner.hidden = false;
                contactForm.reset();

                // Ocultar mensaje de éxito automáticamente después de 6 segundos
                setTimeout(() => {
                    successBanner.hidden = true;
                }, 6000);
            }
        });
    }
});