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

    // --- Animaciones con Intersection Observer (específico de donaciones.js) ---
    // Observamos todas las secciones con la clase 'subsection'
    const sectionsToAnimate = document.querySelectorAll('.subsection');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // La sección se considera visible cuando el 20% de ella está en el viewport
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Cuando la sección es visible, añadimos la clase 'visible'
                entry.target.classList.add('visible');
            } else {
                // Cuando la sección sale del viewport, removemos la clase 'visible'
                // Esto permite que la animación se repita cada vez que entra
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    // Observar cada sección con la clase 'subsection'
    sectionsToAnimate.forEach(section => {
        observer.observe(section);
    });

    // --- Lógica para mostrar imagen grande al hacer clic en el botón ---
    const customButtons = document.querySelectorAll('.custom-button');
    const imageOverlay = document.getElementById('image-overlay');
    const overlayImage = document.getElementById('overlay-image');
    const closeButton = document.querySelector('.close-button');

    customButtons.forEach(button => {
        button.addEventListener('click', () => {
            const imageUrl = button.getAttribute('data-image-src');
            if (imageUrl) {
                overlayImage.src = imageUrl;
                imageOverlay.classList.add('active');
                document.body.style.overflow = 'hidden'; // Evita el scroll del body
            }
        });
    });

    closeButton.addEventListener('click', () => {
        imageOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restaura el scroll del body
    });

    // Cerrar overlay al hacer clic fuera de la imagen
    imageOverlay.addEventListener('click', (e) => {
        if (e.target === imageOverlay) {
            imageOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Cerrar overlay con la tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && imageOverlay.classList.contains('active')) {
            imageOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});