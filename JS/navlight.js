document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('#quien-soy, #gustos, #videojuegos, #redes, #proyectos');
    const navLinks = document.querySelectorAll('.nav-btn');
    const navbar = document.querySelector('.navbar');

    if (!sections.length || !navLinks.length) return;

    function updateActiveNav() {
        if (window.isManualScrolling) return;

        const navbarHeight = navbar ? navbar.offsetHeight : 100;
        const scrollPosition = window.scrollY + navbarHeight + 60;
        let currentSectionId = '';

        // Si el usuario llegó al fondo de la página, activa la última sección (#proyectos)
        const reachedBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 25);

        if (reachedBottom) {
            currentSectionId = sections[sections.length - 1].id;
        } else {
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    currentSectionId = section.id;
                }
            });
        }

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
            });
        }
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    window.addEventListener('resize', updateActiveNav);
    updateActiveNav();
});