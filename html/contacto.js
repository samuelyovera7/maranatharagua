document.addEventListener('DOMContentLoaded', () => {
    // Constantes para formularios
    const btnNuevos = document.getElementById('btnNuevos');
    const btnMiembros = document.getElementById('btnMiembros');
    const formNuevos = document.getElementById('formNuevos');
    const formMiembros = document.getElementById('formMiembros');
    const peticionOtroRadio = document.getElementById('peticionOtro');
    const peticionTexto = document.getElementById('peticionTexto');
    const comoEnterasteSelect = document.getElementById('comoEnteraste');
    const comoEnterasteOtro = document.getElementById('comoEnterasteOtro');

    // --- Llenar dinámicamente el select de prefijo de país (solo para nuevos usuarios) ---
    const prefijoSelect = document.getElementById('prefijoPais');
    const paises = [
        { nombre: "Estados Unidos", codigo: "+1", bandera: "🇺🇸" },
        { nombre: "Venezuela", codigo: "+58", bandera: "🇻🇪" },
        // Añade más países si es necesario, pero por simplicidad solo estos dos
    ];
    paises.forEach(pais => {
        const option = document.createElement('option');
        option.value = pais.codigo;
        option.innerHTML = `<span class="flag">${pais.bandera}</span> ${pais.codigo} (${pais.nombre})`;
        if (pais.nombre === "Estados Unidos") option.selected = true;
        prefijoSelect.appendChild(option);
    });

    // --- Lógica del header y menú de navegación (de scripts.js) ---
    const header = document.getElementById('header');
    const menuIcon = document.querySelector(".menu_icon");
    const navMenu = document.querySelector(".navbar-custom");
    const headerLines = document.querySelector('.header-lines');

    let lastScrollTop = 0;

    function handleHeaderScroll() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop === 0) {
            header.classList.remove('hidden');
            headerLines.style.opacity = '0';
            headerLines.style.pointerEvents = 'none';
        } else if (scrollTop > lastScrollTop) {
            header.classList.add('hidden');
            headerLines.style.opacity = '1';
            headerLines.style.pointerEvents = 'auto';
        } else {
            header.classList.remove('hidden');
            headerLines.style.opacity = '0';
            headerLines.style.pointerEvents = 'none';
        }
        lastScrollTop = scrollTop;

        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleHeaderScroll);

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

    if (menuIcon && navMenu) {
        menuIcon.addEventListener("click", () => {
            navMenu.classList.toggle("open");
            menuIcon.classList.toggle("clicked");
        });
    }

    document.querySelectorAll('.menu-list a, .nav-desktop a').forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');

            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);

                if (navMenu && menuIcon) {
                    navMenu.classList.remove("open");
                    menuIcon.classList.remove("clicked");
                }

                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // --- Mostrar/ocultar formularios ---
    if (btnNuevos) {
        btnNuevos.addEventListener('click', () => {
            formNuevos.classList.remove('d-none');
            formMiembros.classList.add('d-none');
        });
    }
    if (btnMiembros) {
        btnMiembros.addEventListener('click', () => {
            formMiembros.classList.remove('d-none');
            formNuevos.classList.add('d-none');
        });
    }

    // --- Mostrar/ocultar campos dinámicos (solo para nuevos usuarios) ---
    if (peticionOtroRadio) {
        peticionOtroRadio.addEventListener('change', () => {
            peticionTexto.classList.toggle('d-none', !peticionOtroRadio.checked);
        });
    }
    if (comoEnterasteSelect) {
        comoEnterasteSelect.addEventListener('change', () => {
            comoEnterasteOtro.classList.toggle('d-none', comoEnterasteSelect.value !== 'Otros');
        });
    }

    // --- Validación y envío del formulario (para ambos) ---
    const forms = [document.getElementById('formNuevosForm'), document.getElementById('formMiembrosForm')];
    forms.forEach(form => {
        if (form) {
            form.addEventListener('submit', (e) => {
                // Validaciones básicas
                const nombre = form.querySelector('[name="nombreApellido"]').value.trim();
                const edad = parseInt(form.querySelector('[name="edad"]').value);
                const telefono = form.querySelector('[name="telefono"]').value.trim();

                if (!nombre || !edad || !telefono) {
                    alert('Por favor, completa todos los campos obligatorios.');
                    e.preventDefault();
                    return;
                }

                if (edad < 1 || edad > 120) {
                    alert('Edad inválida.');
                    e.preventDefault();
                    return;
                }

                // Para nuevos usuarios, validar teléfono con prefijo
                if (form.id === 'formNuevosForm') {
                    const prefijo = prefijoSelect.value;
                    const telefonoCompleto = prefijo + telefono;
                    if (!/^[+\d\s-]{6,15}$/.test(telefonoCompleto)) {
                        alert('Teléfono inválido.');
                        e.preventDefault();
                        return;
                    }
                } else {
                    // Para miembros, teléfono solo Venezuela
                    if (!/^\d{10,15}$/.test(telefono)) {
                        alert('Teléfono inválido (solo números, 10-15 dígitos).');
                        e.preventDefault();
                        return;
                    }
                }

                // Si pasa validaciones, permite envío directo a procesar_contacto.php
            });
        }
    });
});