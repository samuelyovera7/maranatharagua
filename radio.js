document.addEventListener('DOMContentLoaded', () => {
  // --- INICIO: LÓGICA DEL HEADER Y MENÚ DE NAVEGACIÓN (UNIFICADA CON scripts.js) ---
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
  // --- FIN: LÓGICA DEL HEADER Y MENÚ DE NAVEGACIÓN ---

  // --- ANIMACIONES CON INTERSECTION OBSERVER (SIEMPRE ACTIVAS) ---
  const animatedSections = document.querySelectorAll('.subsection');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      } else {
        // Animaciones siempre activas: quitar clase para que se repitan
        entry.target.classList.remove('visible');
      }
    });
  }, { root: null, rootMargin: '0px', threshold: 0.2 });

  animatedSections.forEach(section => {
    sectionObserver.observe(section);
  });

  // --- ANIMACIONES ADICIONALES SIEMPRE ACTIVAS ---
  // Animación de pulso en botones y enlaces sociales
  const pulseElements = document.querySelectorAll('.pulse');
  pulseElements.forEach(el => {
    el.style.animation = 'pulse 2s infinite';
  });

  // Animación de giro en el logo del hero
  const heroLogo = document.querySelector('.hero-logo-image');
  if (heroLogo) {
    heroLogo.style.animation = 'spin 10s linear infinite';
  }

  // Partículas flotantes (ya definidas en CSS, pero aseguramos que estén activas)
  // (Las partículas se animan automáticamente via CSS)

  // --- LÓGICA DEL REPRODUCTOR DE RADIO ---
  const audio = document.getElementById('radio-audio');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const volumeSlider = document.getElementById('volume-slider');
  const progressBar = document.getElementById('progress-bar');
  const currentTimeDisplay = document.querySelector('.current-time');
  const waveBars = document.querySelectorAll('.wave-bar');

  let isPlaying = false;

  // Función para formatear tiempo (mm:ss)
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  // Actualizar barra de progreso y tiempo
  audio.addEventListener('timeupdate', () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${progress}%`;
    currentTimeDisplay.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration || 0)}`;
  });

  // Play/Pause
  playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
      audio.pause();
      playPauseBtn.textContent = '▶️ Play';
      waveBars.forEach(bar => bar.style.animationPlayState = 'paused');
    } else {
      audio.play();
      playPauseBtn.textContent = '⏸️ Pause';
      waveBars.forEach(bar => bar.style.animationPlayState = 'running');
    }
    isPlaying = !isPlaying;
  });

  // Control de volumen
  volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value;
  });

  // Al finalizar el audio, resetear
  audio.addEventListener('ended', () => {
    isPlaying = false;
    playPauseBtn.textContent = '▶️ Play';
    waveBars.forEach(bar => bar.style.animationPlayState = 'paused');
  });

  // --- CARRUSEL DE BANNERS ROTATIVOS ---
  const banners = document.querySelectorAll('.banner-image');
  const bannerCaption = document.getElementById('current-program');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  const bannersCarousel = document.querySelector('.banners-carousel');

  let currentBannerIndex = 0;
  const bannerInterval = 4000; // 4 segundos por banner
  let bannerTimer;
  let isPaused = false;

  function showBanner(index, direction = 'next') {
    banners.forEach((banner, i) => {
      banner.classList.remove('active', 'prev', 'next');
      if (i === index) {
        banner.classList.add('active');
      } else if (i === (index - 1 + banners.length) % banners.length) {
        banner.classList.add('prev');
      } else if (i === (index + 1) % banners.length) {
        banner.classList.add('next');
      }
    });
    const programName = banners[index].getAttribute('data-program');
    bannerCaption.textContent = `Programa actual: ${programName}`;
  }

  function nextBanner() {
    if (!isPaused) {
      currentBannerIndex = (currentBannerIndex + 1) % banners.length;
      showBanner(currentBannerIndex, 'next');
    }
  }

  function prevBanner() {
    if (!isPaused) {
      currentBannerIndex = (currentBannerIndex - 1 + banners.length) % banners.length;
      showBanner(currentBannerIndex, 'prev');
    }
  }

  function startBannerRotation() {
    bannerTimer = setInterval(nextBanner, bannerInterval);
  }

  function stopBannerRotation() {
    clearInterval(bannerTimer);
  }

  function pauseRotation() {
    isPaused = true;
    stopBannerRotation();
  }

  function resumeRotation() {
    isPaused = false;
    startBannerRotation();
  }

  // Event listeners para botones
  prevBtn.addEventListener('click', () => {
    pauseRotation();
    prevBanner();
    setTimeout(resumeRotation, 2000); // Reanudar después de 2 segundos
  });

  nextBtn.addEventListener('click', () => {
    pauseRotation();
    nextBanner();
    setTimeout(resumeRotation, 2000); // Reanudar después de 2 segundos
  });

  // Pausar al hacer hover
  bannersCarousel.addEventListener('mouseenter', pauseRotation);
  bannersCarousel.addEventListener('mouseleave', resumeRotation);

  // Iniciar rotación automática
  startBannerRotation();

  // Mostrar primer banner al cargar
  showBanner(0);

  // --- ANIMACIONES CSS ADICIONALES (DEFINIDAS INLINE PARA SIMPLICIDAD) ---
  // Pulso para botones
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); }
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
});