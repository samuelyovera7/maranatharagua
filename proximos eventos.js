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

  // Smooth scroll y cierre del menú
  document.querySelectorAll('.menu-list a, .nav-desktop a').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');

      // Si el enlace es a una sección dentro de esta misma página (ej. #calendario-eventos)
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
        // Para enlaces a otras páginas (ej. index.html, quienes_somos.html), permite el comportamiento por defecto
        // y cierra el menú si está abierto
        if (navMenu && menuIcon) {
          navMenu.classList.remove("open");
          menuIcon.classList.remove("clicked");
        }
        // No se necesita e.preventDefault() aquí, el navegador manejará la navegación
      }
    });
  });
  // --- FIN: LÓGICA DEL HEADER Y MENÚ DE NAVEGACIÓN ---

  // --- Animaciones variadas para las tarjetas del calendario ---
  // Clases de animación disponibles en tu CSS
  const animationClasses = [
    'anim-up',
    'anim-down',
    'anim-left',
    'anim-right',
    'anim-flip-x',
    'anim-flip-y'
  ];
  const calendarCards = document.querySelectorAll('.calendar-card');

  calendarCards.forEach((card, index) => {
    // Asigna una clase de animación diferente a cada tarjeta de forma cíclica
    const animClass = animationClasses[index % animationClasses.length];
    card.classList.add(animClass);
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2 // Ajusta este valor si quieres que la animación se active antes o después
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Si el elemento entra en la vista, añade la clase 'visible'
        entry.target.classList.add('visible');
      } else {
        // Si el elemento sale de la vista, quita la clase 'visible'
        // Esto permite que la animación se repita cada vez que entra en la vista
        entry.target.classList.remove('visible');
      }
    });
  }, observerOptions);

  // Observa cada tarjeta del calendario
  calendarCards.forEach(card => {
    observer.observe(card);
  });
});