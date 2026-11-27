let scrollTimeout;
window.isManualScrolling = false;
let manualScrollTimer;

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-btn');

    // Scroll suave dinámico al hacer clic en los enlaces del menú
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();

            // Ilumina inmediatamente el botón presionado
            if (this.classList.contains('nav-btn')) {
                navLinks.forEach(link => link.classList.remove('active'));
                this.classList.add('active');
            }

            // Pausa temporalmente el detector automático mientras dura el desplazamiento
            window.isManualScrolling = true;
            clearTimeout(manualScrollTimer);
            manualScrollTimer = setTimeout(() => {
                window.isManualScrolling = false;
            }, 850);

            const currentNavbarHeight = navbar ? navbar.offsetHeight : 0;
            const offsetTop = target.getBoundingClientRect().top + window.scrollY - currentNavbarHeight + 2;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        });
    });

    // Soporte táctil para alternar la imagen en "¿Quién Soy?" en móviles
    const imagenHover = document.querySelector('.imagen-hover');
    if (imagenHover) {
        imagenHover.addEventListener('click', () => {
            const original = imagenHover.querySelector('.img-original');
            const hover = imagenHover.querySelector('.img-hover');
            const isToggled = imagenHover.classList.toggle('tapped');
            if (original && hover) {
                original.style.opacity = isToggled ? '0' : '';
                hover.style.opacity = isToggled ? '1' : '';
            }
        });
    }
});

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        if (window.scrollY > 120) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, 10);
});