document.addEventListener('DOMContentLoaded', () => {
  // --- INICIO BLOQUE HEADER Y MENÚ ---
  const header = document.getElementById('header');
  const menuIcon = document.querySelector(".menu_icon");
  const navMenu = document.querySelector(".navbar-custom");
  // const headerHandle = document.querySelector('.header-handle'); // Eliminado, ya no se usa para minimizar
  const headerLines = document.querySelector('.header-lines');

  let lastScrollY = window.scrollY;
  let ticking = false;

  // Inicialización al cargar (como en scripts.js)
  if (window.scrollY === 0) {
    header.classList.remove('hidden');
    headerLines.style.opacity = '0';
    headerLines.style.pointerEvents = 'none';
  } else {
    header.classList.add('scrolled'); // Asegura que esté scrolled si no está en top
    header.classList.remove('hidden'); // Asegura que no esté hidden al recargar en medio de la página
    headerLines.style.opacity = '0'; // Oculta las líneas si el header está visible
    headerLines.style.pointerEvents = 'none';
  }

  function handleScroll() {
    const currentScrollY = window.scrollY;

    // Ocultar o mostrar header al hacer scroll (como en scripts.js)
    if (currentScrollY === 0) { // Si estamos en la parte superior de la página
      header.classList.remove('hidden');
      headerLines.style.opacity = '0';
      headerLines.style.pointerEvents = 'none';
    } else if (currentScrollY > lastScrollY) { // Scroll hacia abajo
      header.classList.add('hidden');
      headerLines.style.opacity = '1';
      headerLines.style.pointerEvents = 'auto';
    } else { // Scroll hacia arriba
      header.classList.remove('hidden');
      headerLines.style.opacity = '0';
      headerLines.style.pointerEvents = 'none';
    }
    lastScrollY = currentScrollY;

    // Añadir o quitar clase scrolled (como en scripts.js)
    if (currentScrollY < 50) {
      header.classList.remove('scrolled');
    } else {
      header.classList.add('scrolled');
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(handleScroll);
      ticking = true;
    }
  });

  // Event listener para mostrar el header al hacer hover/focus en las líneas (como en scripts.js)
  if (headerLines) {
    const showHeader = () => {
      header.classList.remove('hidden');
      headerLines.style.opacity = '0';
      headerLines.style.pointerEvents = 'none';
    };
    headerLines.addEventListener('click', showHeader);
    headerLines.addEventListener('touchstart', showHeader); // Para dispositivos táctiles
    headerLines.addEventListener('mouseenter', showHeader);
    headerLines.addEventListener('focusin', showHeader); // Para accesibilidad con teclado
  }

  // Menú hamburguesa
  if (menuIcon && navMenu) {
    menuIcon.addEventListener('click', () => {
      menuIcon.classList.toggle('clicked');
      navMenu.classList.toggle('open');
    });
  }

  // Smooth scroll y cierre del menú
  document.querySelectorAll('.menu-list a').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');

      // Si el enlace es a una sección dentro de esta misma página (ej. #seccion)
      // O si es a una sección en index.html (ej. index.html#seccion)
      if (href.startsWith('#') || href.includes('index.html#')) {
        e.preventDefault(); // Previene el comportamiento por defecto para enlaces internos/a secciones

        const targetId = href.split('#').pop(); // Obtiene solo el ID de la sección
        const targetSection = document.getElementById(targetId);

        if (navMenu && menuIcon) {
          navMenu.classList.remove("open");
          menuIcon.classList.remove("clicked");
        }

        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
        } else if (href.includes('index.html#')) {
          // Si la sección no está en la página actual, redirige a index.html y luego hace scroll
          window.location.href = href;
        }
      } else {
        // Para enlaces a otras páginas (ej. quienes_somos.html), permite el comportamiento por defecto
        if (navMenu && menuIcon) {
          navMenu.classList.remove("open");
          menuIcon.classList.remove("clicked");
        }
        // No se necesita e.preventDefault() aquí, el navegador manejará la navegación
      }
    });
  });
  // --- FIN BLOQUE HEADER Y MENÚ ---
});