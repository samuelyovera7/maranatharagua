document.addEventListener('DOMContentLoaded', () => {
  // --- INICIO: LÓGICA DEL HEADER Y MENÚ DE NAVEGACIÓN (UNIFICADA) ---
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
  // --- FIN: LÓGICA DEL HEADER Y MENÚ DE NAVEGACIÓN (UNIFICADA) ---

  // --- Animaciones con Intersection Observer (específico de quienes_somos.js) ---
  const animatedElements = document.querySelectorAll('.subsection, .pastor-card');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      } else {
        // Quitar la clase 'visible' cuando el elemento salga de la vista para que la animación se pueda repetir
        entry.target.classList.remove('visible');
      }
    });
  }, observerOptions);

  animatedElements.forEach(element => {
    observer.observe(element);
  });
});