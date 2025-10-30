document.addEventListener('DOMContentLoaded', () => {
    // --- INICIO: LÓGICA DEL HEADER Y MENÚ DE NAVEGACIÓN (UNIFICADA - IDÉNTICA A scripts.js) ---
    const header = document.getElementById('header');
    const menuIcon = document.querySelector(".menu_icon");
    const navMenu = document.querySelector(".navbar-custom");
    const headerLines = document.querySelector('.header-lines');

    let lastScrollTop = 0; // Para detectar la dirección del scroll

    // Función para manejar el scroll del header
    function handleHeaderScroll() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop === 0) { // Si estamos en la parte superior de la página
            header.classList.remove('hidden');
            headerLines.style.opacity = '0';
            headerLines.style.pointerEvents = 'none';
        } else if (scrollTop > lastScrollTop) {
            // Scroll hacia abajo
            header.classList.add('hidden');
            headerLines.style.opacity = '1';
            headerLines.style.pointerEvents = 'auto';
        } else {
            // Scroll hacia arriba
            header.classList.remove('hidden');
            headerLines.style.opacity = '0';
            headerLines.style.pointerEvents = 'none';
        }
        lastScrollTop = scrollTop;

        // Añadir/quitar clase 'scrolled' para cambiar el fondo del header
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // Event listener para el scroll
    window.addEventListener('scroll', handleHeaderScroll);

    // Event listener para mostrar el header al hacer hover/focus en las líneas
    if (headerLines) {
        headerLines.addEventListener('mouseenter', () => {
            header.classList.remove('hidden');
            headerLines.style.opacity = '0';
            headerLines.style.pointerEvents = 'none';
        });
        headerLines.addEventListener('focusin', () => {
            header.classList.remove('hidden');
            headerLines.style.opacity = '0';
            headerLines.style.pointerEvents = 'none';
        });
    }

    // Lógica para abrir y cerrar el menú hamburguesa
    if (menuIcon && navMenu) {
        menuIcon.addEventListener("click", () => {
            navMenu.classList.toggle("open");
            menuIcon.classList.toggle("clicked");
        });
    }

    // Cerrar menú al hacer click en enlace y smooth scroll
    document.querySelectorAll('.menu-list a, .nav-desktop a').forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');

            // Si el enlace es a una sección dentro de esta misma página
            if (href.startsWith('#')) {
                e.preventDefault(); // Previene el comportamiento por defecto solo para enlaces internos
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);

                if (navMenu && menuIcon) {
                    navMenu.classList.remove("open");
                    menuIcon.classList.remove("clicked");
                }

                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                // Para enlaces a otras páginas, permite el comportamiento por defecto
                if (navMenu && menuIcon) {
                    navMenu.classList.remove("open");
                    menuIcon.classList.remove("clicked");
                }
                // No se necesita e.preventDefault() aquí, el navegador manejará la navegación
            }
        });
    });
    // --- FIN: LÓGICA DEL HEADER Y MENÚ DE NAVEGACIÓN (UNIFICADA - IDÉNTICA A scripts.js) ---

    // --- Animaciones con Intersection Observer (siempre activas) ---
    // Observamos todas las secciones y elementos con la clase 'subsection'
    const sectionsToAnimate = document.querySelectorAll('.subsection');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // El elemento se considera visible cuando el 20% de él está en el viewport
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Cuando el elemento es visible, añadimos la clase 'visible'
                entry.target.classList.add('visible');
            } else {
                // Cuando el elemento sale del viewport, removemos la clase 'visible'
                // Esto permite que la animación se repita cada vez que entra
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    // Observar cada elemento con la clase 'subsection'
    sectionsToAnimate.forEach(section => {
        observer.observe(section);
    });

    // --- MÁS COSAS EN JS: Efecto Parallax en el Hero Section ---
    const heroSection = document.querySelector('.evangelismo-hero');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            let scrollPosition = window.pageYOffset;
            // Ajusta la velocidad del parallax (0.5 es la mitad de la velocidad de scroll)
            heroSection.style.backgroundPositionY = -scrollPosition * 0.3 + 'px';
        });
    }

    // --- MÁS COSAS EN JS: Animación de los logos en las tarjetas de evangelismo al cargar ---
    const evangelismCards = document.querySelectorAll('.evangelism-card');
    evangelismCards.forEach(card => {
        const logo = card.querySelector('img');
        if (logo) {
            // Añadir un pequeño efecto de "bounce" o "pulse" al cargar
            logo.style.animation = 'logoPulse 2s infinite alternate ease-in-out';
        }
    });

    // Definir la animación CSS para el logoPulse (se puede añadir al CSS o inyectar aquí)
    const styleSheet = document.styleSheets[0];
    styleSheet.insertRule(`
        @keyframes logoPulse {
            0% { transform: scale(1); opacity: 0.8; }
            100% { transform: scale(1.05); opacity: 1; }
        }
    `, styleSheet.cssRules.length);

    // --- MÁS COSAS EN JS: Efecto de "Tilt" en las photo-block al pasar el mouse ---
    const photoBlocks = document.querySelectorAll('.photo-block');
    photoBlocks.forEach(block => {
        block.addEventListener('mousemove', (e) => {
            const rect = block.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * 10; // Max 10 degrees
            const rotateY = ((x - centerX) / centerX) * -10; // Max -10 degrees

            block.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            block.style.boxShadow = `0 15px 40px rgba(0, 0, 0, 0.5), ${-rotateY / 2}px ${rotateX / 2}px 15px rgba(0, 123, 255, 0.3)`;
        });

        block.addEventListener('mouseleave', () => {
            block.style.transform = 'translateY(0)';
            block.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
        });
    });

});