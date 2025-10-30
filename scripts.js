document.addEventListener('DOMContentLoaded', () => {
    // --- Menú Hamburguesa ---
    const menuIcon = document.querySelector(".menu_icon");
    const navMenu = document.querySelector(".navbar-custom");

    if (menuIcon && navMenu) {
        menuIcon.addEventListener("click", () => {
            navMenu.classList.toggle("open");
            menuIcon.classList.toggle("clicked");
        });
    }

    // --- Animaciones de Secciones al Scroll (Intersection Observer) ---
    const animatedSections = document.querySelectorAll('.subsection');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                // CAMBIO: Si quieres que la animación se repita cada vez que la sección entra en el viewport, descomenta la línea de abajo.
                entry.target.classList.remove('visible'); // Animaciones siempre activas
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.2 }); // Opciones directamente aquí

    animatedSections.forEach(section => {
        sectionObserver.observe(section);
    });

    // --- Contadores Animados (Ministerio Mundial Maranatha) ---
    const counters = document.querySelectorAll('.counter');
    const statsSection = document.getElementById('ministerio-mundial');

    // Función para formatear números grandes
    function formatNumber(num) { // Eliminamos 'showPlus' de aquí, se maneja en animateCounter
        if (num >= 1000000) {
            const millions = num / 1000000;
            // Asegurarse de que si es un número entero (ej. 4.0M), se muestre como 4M
            return (millions % 1 === 0 ? millions.toString() : millions.toFixed(1)) + 'M';
        } else if (num >= 1000 && num !== 1250) { // Excluir 1250 de la abreviación a K
            const thousands = num / 1000;
            return (thousands % 1 === 0 ? thousands.toString() : thousands.toFixed(1)) + 'K';
        } else {
            return num.toString();
        }
    }

    function animateCounter(counter) {
        const target = +counter.getAttribute('data-target');
        const showPlus = counter.getAttribute('data-show-plus') === 'true';
        const start = 0;
        const duration = 3000; // Duración de la animación en milisegundos
        let startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1); // Asegura que no exceda 1

            // Calcula el valor actual interpolado
            const currentValue = Math.floor(start + (target - start) * percentage);

            if (percentage < 1) {
                // Durante la animación, muestra el número sin formato final, con '+' si aplica
                counter.innerText = (showPlus ? '+' : '') + currentValue;
            } else {
                // Al finalizar, aplica el formato y el '+' según corresponda
                let finalValue = formatNumber(target); // Usa la función formatNumber para el valor final
                if (showPlus) {
                    finalValue = '+' + finalValue;
                }
                counter.innerText = finalValue;
            }

            // Continúa la animación si no ha terminado
            if (percentage < 1) {
                requestAnimationFrame(step);
            }
        }
        // Inicia la animación
        requestAnimationFrame(step);
    }

    // Observer para los contadores (inicia la animación cuando la sección entra en vista)
    const observerCounters = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(counter => {
                    // Reinicia el contador a 0 antes de animar si ya se había animado antes
                    counter.innerText = counter.getAttribute('data-show-plus') === 'true' ? '+0' : '0';
                    animateCounter(counter);
                });
                // Desactivar la observación para que no se reanime cada vez que se hace scroll
                observer.unobserve(statsSection);
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.2 }); // threshold: 0.2 significa que el 20% del elemento debe ser visible

    if (statsSection) {
        observerCounters.observe(statsSection);
    }

    // --- Lógica del Header al Scroll (Ocultar/Mostrar) ---
    let lastScrollTop = 0;
    const header = document.getElementById('header');
    const headerLines = document.querySelector('.header-lines'); // Las rayitas

    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop === 0) {
            // Al estar en la parte superior (inicio de la página), mostrar header
            header.classList.remove('hidden');
            if (headerLines) { // Asegurarse de que headerLines existe
                headerLines.style.opacity = '0';
                headerLines.style.pointerEvents = 'none';
            }
        } else if (scrollTop > lastScrollTop) {
            // Scroll hacia abajo: ocultar header y mostrar rayitas
            header.classList.add('hidden');
            if (headerLines) {
                headerLines.style.opacity = '1';
                headerLines.style.pointerEvents = 'auto';
            }
        } else {
            // Scroll hacia arriba: mostrar header
            header.classList.remove('hidden');
            if (headerLines) {
                headerLines.style.opacity = '0';
                headerLines.style.pointerEvents = 'none';
            }
        }
        lastScrollTop = scrollTop;

        // Clase 'scrolled' para efectos visuales (cambio de fondo, etc.)
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Event listeners para mostrar header al hover/focus en rayitas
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

    // --- Juego de la Biblia (Quiz) ---
    const quizContainer = document.getElementById('quiz-container');
    const questionElement = document.getElementById('question');
    const optionsContainer = document.getElementById('options-container');
    const answerInput = document.getElementById('answer-input');
    const submitAnswerBtn = document.getElementById('submit-answer');
    const nextQuestionBtn = document.getElementById('next-question');
    const restartQuizBtn = document.getElementById('restart-quiz');
    const exitQuizBtn = document.getElementById('exit-quiz');
    const chooseLevelBtn = document.getElementById('choose-level');
    const quizFeedback = document.getElementById('quiz-feedback');
    const currentScoreElement = document.getElementById('current-score');
    const incorrectAttemptsElement = document.getElementById('incorrect-attempts');
    const difficultyButtons = document.querySelectorAll('.btn-difficulty');
    const quizLevelTitle = document.getElementById('quiz-level-title');

    let currentQuestionIndex = 0;
    let currentScore = 0;
    let incorrectAttempts = 0;
    const maxIncorrectAttempts = 3;
    let questions = []; // Preguntas para la partida actual
    let quizLevel = ''; // Nivel de dificultad seleccionado
    const QUESTIONS_PER_QUIZ = 5; // Número de preguntas por partida

    // Objeto difficultyLevels COMPLETO (30 preguntas por nivel)
    const difficultyLevels = {
        facil: [
            // Preguntas básicas con opciones múltiples (1-26)
            { question: "¿Cuántos días duró la creación según Génesis?", type: "options", options: ["6", "7", "8"], answer: "7" },
            { question: "¿Cuál de estos personajes se salvó del diluvio en el arca?", type: "options", options: ["Caín", "Noé", "Abel"], answer: "Noé" },
            { question: "Jesús multiplicó los panes y los...", type: "options", options: ["Peces", "Vino", "Uvas"], answer: "Peces" },
            { question: "¿Quién fue el primer hombre creado por Dios?", type: "options", options: ["Adán", "Noé", "Abraham"], answer: "Adán" },
            { question: "¿Quién fue el primer pastor mencionado en la Biblia?", type: "options", options: ["Caín", "Abel", "Set"], answer: "Abel" },
            { question: "¿Cuál es el primer libro de la Biblia que describe la creación?", type: "options", options: ["Éxodo", "Génesis", "Levítico"], answer: "Génesis" },
            { question: "La esposa de Abraham se llamaba...", type: "options", options: ["Sara", "Rebeca", "Raquel"], answer: "Sara" },
            { question: "¿Qué construyó Noé por orden de Dios?", type: "options", options: ["Un templo", "Un arca", "Una torre"], answer: "Un arca" },
            { question: "¿Quién fue el padre del rey David?", type: "options", options: ["Saúl", "Isaí", "Jonatán"], answer: "Isaí" },
            { question: "¿Quién sirvió fielmente en la casa de Dios toda su vida?", type: "options", options: ["Pedro", "Zacarías", "Josué"], answer: "Zacarías" },
            { question: "¿Qué profeta fue alimentado por cuervos?", type: "options", options: ["Elías", "Eliseo", "Moisés"], answer: "Elías" },
            { question: "¿Cuál fue la primera plaga en Egipto?", type: "options", options: ["Moscas", "Langostas", "Agua convertida en sangre"], answer: "Agua convertida en sangre" },
            { question: "¿Qué profeta fue tragado por un gran pez?", type: "options", options: ["Jeremías", "Isaías", "Jonás"], answer: "Jonás" },
            { question: "¿Qué rey destruyó Jerusalén y llevó a Israel al exilio?", type: "options", options: ["David", "Nabucodonosor", "Salomón"], answer: "Nabucodonosor" },
            { question: "¿Quién fue el esposo de Rut en el libro de Rut?", type: "options", options: ["Boaz", "Orfa", "Noemí"], answer: "Boaz" },
            { question: "¿En qué ciudad nació Jesús?", type: "options", options: ["Jerusalén", "Nazaret", "Belén"], answer: "Belén" },
            { question: "¿Qué animal habló con el profeta Balaam?", type: "options", options: ["León", "Asna (burra)", "Águila"], answer: "Asna (burra)" },
            { question: "¿En qué libro se narra la historia de la reina Ester?", type: "options", options: ["Ester", "Daniel", "Esdras"], answer: "Ester" },
            { question: "¿Cuántos hermanos tenía José en total (incluyéndolo a él)?", type: "options", options: ["10", "11", "12"], answer: "12" },
            { question: "La madre del profeta Samuel se llamaba...", type: "options", options: ["Ana", "Elkana", "Penina"], answer: "Ana" },
            { question: "¿Quién ungió a David como rey?", type: "options", options: ["Saúl", "Samuel", "Natán"], answer: "Samuel" },
            { question: "¿Cuántos mandamientos dio Dios a Moisés en el Sinaí?", type: "options", options: ["7", "10", "12"], answer: "10" },
            { question: "¿Qué ciudad fue destruida por fuego y azufre junto con Gomorra?", type: "options", options: ["Nínive", "Sodoma", "Babilonia"], answer: "Sodoma" },
            { question: "¿Quién fue el hermano de Caín y Abel?", type: "options", options: ["Set", "Enoc", "Lamec"], answer: "Set" },
            { question: "¿Qué instrumento tocaba David para adorar a Dios?", type: "options", options: ["Flauta", "Arpa", "Tambor"], answer: "Arpa" },
            { question: "Lee este versículo: 'En el principio creó Dios los cielos y la tierra.' ¿De qué libro es?", type: "options", options: ["Génesis", "Juan", "Salmos"], answer: "Génesis" },
            { question: "'No matarás.' ¿En qué mandamiento está esto?", type: "options", options: ["6to", "5to", "7mo"], answer: "6to" },
            { question: "'El Señor es mi pastor, nada me faltará.' ¿Libro?", type: "options", options: ["Salmos", "Proverbios", "Eclesiastés"], answer: "Salmos" },
            { question: "Lee: 'Y vio Dios que era bueno.' ¿Capítulo de la creación?", type: "options", options: ["Génesis 1", "Éxodo 1", "Levítico 1"], answer: "Génesis 1" }
        ],
        medio: [
            { question: "¿Cuántos libros tiene el Antiguo Testamento?", type: "options", options: ["27", "39", "66"], answer: "39" },
            { question: "¿Cuántos apóstoles eligió Jesús?", type: "options", options: ["10", "12", "14"], answer: "12" },
            { question: "¿Quién traicionó a Jesús por 30 monedas de plata?", type: "options", options: ["Pedro", "Judas Iscariote", "Tomás"], answer: "Judas Iscariote" },
            { question: "¿Quién escribió la mayoría de las cartas del Nuevo Testamento?", type: "options", options: ["Pedro", "Pablo", "Juan"], answer: "Pablo" },
            { question: "¿Qué profeta ascendió al cielo en un carro de fuego?", type: "options", options: ["Moisés", "Elías", "Enoch"], answer: "Elías" },
            { question: "¿Quién cortó el cabello de Sansón y lo debilitó?", type: "options", options: ["Jehosafat", "Dalila", "Mical"], answer: "Dalila" },
            { question: "¿Qué nombre recibió Jacob después de luchar con Dios?", type: "options", options: ["Israel", "Jacobo", "Esau"], answer: "Israel" },
            { question: "¿Qué pidió Dios a Abraham como prueba de fe?", type: "options", options: ["Sacrificar su esposa", "Sacrificar a su hijo Isaac", "Construir un altar"], answer: "Sacrificar a su hijo Isaac" },
            { question: "¿Cuántos años vivió Matusalén, el hombre más longevo?", type: "options", options: ["900", "969", "1000"], answer: "969" },
            { question: "¿Cuál fue el primer milagro de Jesús en Caná?", type: "options", options: ["Curar a un ciego", "Convertir agua en vino", "Resucitar a Lázaro"], answer: "Convertir agua en vino" },
            { question: "¿Quién gobernó Israel por 40 años como rey?", type: "options", options: ["Saúl", "Salomón", "David"], answer: "David" },
            { question: "¿Qué profeta vio un valle de huesos secos revivir?", type: "options", options: ["Jeremías", "Ezequiel", "Daniel"], answer: "Ezequiel" },
            { question: "¿Quién fue el padre de Moisés?", type: "options", options: ["Aarón", "Amram", "Miriam"], answer: "Amram" },
            { question: "¿Qué rey vio una mano escribiendo en la pared durante un banquete?", type: "options", options: ["Nabucodonosor", "Belsasar", "Ciro"], answer: "Belsasar" },
            { question: "¿Qué profeta sobrevivió en el foso de los leones?", type: "options", options: ["Jeremías", "Daniel", "Amós"], answer: "Daniel" },
            { question: "¿Quién construyó el primer templo en Jerusalén?", type: "options", options: ["David", "Salomón", "Roboam"], answer: "Salomón" },
            { question: "¿Quién fue el hermano mayor de Moisés?", type: "options", options: ["Aarón", "Isaac", "Josué"], answer: "Aarón" },
            { question: "¿Qué profeta lloró por Jerusalén y fue perseguido?", type: "options", options: ["Isaías", "Jeremías", "Oseas"], answer: "Jeremías" },
            { question: "¿Quién desafió a 450 profetas de Baal en el Monte Carmelo?", type: "options", options: ["Eliseo", "Elías", "Natán"], answer: "Elías" },
            { question: "¿En qué libro se narra la paciencia de Job ante el sufrimiento?", type: "options", options: ["Proverbios", "Job", "Eclesiastés"], answer: "Job" },
            { question: "¿Qué gigante derrotó David con una honda?", type: "options", options: ["Saúl", "Goliat", "Filisteo"], answer: "Goliat" },
            { question: "¿Qué apóstol negó tres veces conocer a Jesús?", type: "options", options: ["Juan", "Pedro", "Mateo"], answer: "Pedro" },
            { question: "¿Por dónde cruzó Moisés el pueblo de Israel?", type: "options", options: ["Mar Muerto", "Mar Rojo", "Río Jordán"], answer: "Mar Rojo" },
            { question: "¿Qué libro contiene el Cantar de los Cantares?", type: "options", options: ["Proverbios", "Cantares", "Eclesiastés"], answer: "Cantares" },
            { question: "¿Quién fue el primer rey de Israel?", type: "options", options: ["David", "Saúl", "Salomón"], answer: "Saúl" },
            { question: "Lee: 'Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito...' ¿Libro y capítulo?", type: "options", options: ["Juan 3", "Mateo 5", "Lucas 2"], answer: "Juan 3" },
            { question: "'Ama a tu prójimo como a ti mismo.' ¿De qué libro?", type: "options", options: ["Levítico", "Deuteronomio", "Salmos"], answer: "Levítico" },
            { question: "Lee: 'El que no ama no ha conocido a Dios, porque Dios es amor.' ¿Libro?", type: "options", options: ["1 Juan", "Romanos", "Corintios"], answer: "1 Juan" },
            { question: "'Bienaventurados los pobres en espíritu...' ¿Capítulo del Sermón del Monte?", type: "options", options : ["Mateo 4", "Mateo 5", "Mateo 6"], answer: "Mateo 5" }
        ],
        dificil: [
            { question: "¿Cuántos libros tiene la Biblia completa (AT + NT)?", type: "options", options: ["66", "73", "80"], answer: "66" },
            { question: "¿Cuál es el libro más corto del Antiguo Testamento?", type: "options", options: ["Malaquías", "Abdías", "Filemón"], answer: "Abdías" },
            { question: "¿Cuál es el libro con más capítulos en la Biblia?", type: "options", options: ["Isaías", "Salmos", "Génesis"], answer: "Salmos" },
            { question: "¿En qué libro se describe el fin de los tiempos y el Apocalipsis?", type: "options", options: ["Daniel", "Apocalipsis", "Zacarías"], answer: "Apocalipsis" },
            { question: "¿Qué rey ordenó matar a los niños en Belén por miedo al Mesías?", type: "options", options: ["Herodes", "Pilato", "César Augusto"], answer: "Herodes" },
            { question: "¿Quién fue la primera mujer mencionada en la Biblia?", type: "options", options: ["Sara", "Eva", "María"], answer: "Eva" },
            { question: "¿En qué libro se narra la liberación de Egipto y las plagas?", type: "options", options: ["Génesis", "Éxodo", "Números"], answer: "Éxodo" },
            { question: "¿Quién fue el rey más sabio, conocido por su templo y proverbios?", type: "options", options: ["David", "Salomón", "Josías"], answer: "Salomón" },
            { question: "¿Cuál es la primera palabra del Antiguo Testamento en español?", type: "options", options: ["Dios", "En", "Cielo"], answer: "En" },
            { question: "¿Cuántos libros tiene el Nuevo Testamento?", type: "options", options: ["21", "27", "39"], answer: "27" },
            { question: "¿Quién escribió el libro de Lamentaciones por la destrucción de Jerusalén?", type: "options", options: ["Ezequiel", "Jeremías", "Nehemías"], answer: "Jeremías" },
            { question: "¿Dónde fue crucificado Jesús?", type: "options", options: ["Getsemaní", "Gólgota", "Calvario"], answer: "Gólgota" },
            { question: "¿En qué libro se menciona 'la bestia' y el número 666?", type: "options", options: ["Daniel", "Apocalipsis", "Isaías"], answer: "Apocalipsis" },
            { question: "¿Quién sucedió a Moisés como líder de Israel?", type: "options", options: ["Caleb", "Josué", "Aarón"], answer: "Josué" },
            { question: "¿Cuál de estos fue un profeta mayor (largo)?", type: "options", options: ["Jonás", "Isaías", "Amós"], answer: "Isaías" },
            { question: "¿Qué profeta fue vendido por sus hermanos como esclavo?", type: "options", options: ["Moisés", "José", "Daniel"], answer: "José" },
            { question: "¿Quién escribió el libro de Apocalipsis desde la isla de Patmos?", type: "options", options: ["Pedro", "Pablo", "Juan"], answer: "Juan" },
            { question: "¿En qué libro está el Sermón del Monte completo?", type: "options", options: ["Marcos", "Lucas", "Mateo"], answer: "Mateo" },
            { question: "¿Qué profeta fue llevado al cielo en un torbellino?", type: "options", options: ["Enoch", "Elías", "Moisés"], answer: "Elías" },
            { question: "¿Qué ángel anunció a María el nacimiento de Jesús?", type: "options", options: ["Miguel", "Gabriel", "Rafael"], answer: "Gabriel" },
            { question: "¿Qué convirtió Jesús en vino en las bodas de Caná?", type: "options", options: ["Aceite", "Agua", "Leche"], answer: "Agua" },
            { question: "¿Quién fue el primer mártir cristiano, apedreado por su fe?", type: "options", options: ["Pablo", "Esteban", "Bernabé"], answer: "Esteban" },
            { question: "¿Qué profeta fue arrojado a un pozo por sus enemigos?", type: "options", options: ["Jeremías", "Isaías", "Ezequiel"], answer: "Jeremías" },
            { question: "¿Cuál es el nombre del monte donde Moisés recibió los Diez Mandamientos?", type: "options", options: ["Monte de los Olivos", "Monte Sinaí", "Monte Carmelo"], answer: "Monte Sinaí" },
            { question: "¿Qué apóstol era conocido como 'el discípulo amado'?", type: "options", options: ["Pedro", "Juan", "Santiago"], answer: "Juan" },
            { question: "Lee: 'Todo lo puedo en Cristo que me fortalece.' ¿Libro y capítulo?", type: "options", options: ["Filipenses 4", "Romanos 8", "Efesios 6"], answer: "Filipenses 4" },
            { question: "'Porque donde están dos o tres congregados en mi nombre, allí estoy yo en medio de ellos.' ¿Libro y capítulo?", type: "options", options: ["Mateo 18", "Juan 14", "Hechos 2"], answer: "Mateo 18" },
            { question: "Lee: 'La fe es la certeza de lo que se espera, la convicción de lo que no se ve.' ¿Libro y capítulo?", type: "options", options : ["Hebreos 11", "Romanos 10", "Gálatas 3"], answer: "Hebreos 11" },
            { question: "'El amor es sufrido, es benigno; el amor no tiene envidia...' ¿Libro y capítulo?", type: "options", options:["1 Corintios 13", "Romanos 12", "Efesios 4"], answer: "1 Corintios 13" }
        ]
    };

    // Función para mezclar un array (Fisher-Yates shuffle)
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // Iniciar el quiz con un nivel de dificultad
    function startQuiz(level) {
        quizLevel = level;
        const allQuestionsForLevel = [...difficultyLevels[level]]; // Copiar todas las preguntas del nivel
        shuffleArray(allQuestionsForLevel); // Mezclar todas las preguntas
        questions = allQuestionsForLevel.slice(0, QUESTIONS_PER_QUIZ); // Seleccionar solo 5

        currentQuestionIndex = 0;
        currentScore = 0;
        incorrectAttempts = 0;
        quizContainer.style.display = 'block';
        document.querySelector('.difficulty-selection').style.display = 'none';
        nextQuestionBtn.style.display = 'none';
        restartQuizBtn.style.display = 'none';
        chooseLevelBtn.style.display = 'none';
        exitQuizBtn.style.display = 'inline-block';
        quizLevelTitle.textContent = `Nivel: ${level.charAt(0).toUpperCase() + level.slice(1)}`;
        loadQuestion();
    }

    // Cargar la pregunta actual
    function loadQuestion() {
        answerInput.classList.remove('correct-input', 'wrong-input');

        if (currentQuestionIndex >= QUESTIONS_PER_QUIZ || incorrectAttempts >= maxIncorrectAttempts) {
            endQuiz();
            return;
        }

        const questionData = questions[currentQuestionIndex];
        questionElement.textContent = `Pregunta ${currentQuestionIndex + 1} de ${QUESTIONS_PER_QUIZ}: ${questionData.question}`;
        quizFeedback.textContent = '';
        nextQuestionBtn.style.display = 'none';
        currentScoreElement.textContent = currentScore;
        incorrectAttemptsElement.textContent = incorrectAttempts;

        optionsContainer.innerHTML = ''; // Limpiar opciones anteriores
        if (questionData.type === "options") {
            answerInput.style.display = 'none';
            submitAnswerBtn.style.display = 'none';
            optionsContainer.style.display = 'flex'; // Mostrar contenedor de opciones
            shuffleArray(questionData.options); // Mezclar las opciones de la pregunta
            questionData.options.forEach(option => {
                const button = document.createElement('button');
                button.textContent = option;
                button.classList.add('btn', 'option-btn');
                button.addEventListener('click', () => checkAnswer(option, button));
                optionsContainer.appendChild(button);
            });
        } else if (questionData.type === "text") { // Si hubiera preguntas de texto libre
            optionsContainer.style.display = 'none';
            answerInput.style.display = 'block';
            answerInput.value = '';
            submitAnswerBtn.style.display = 'inline-block';
        }
        disableControls(false); // Habilitar controles
    }

    // Verificar la respuesta del usuario
    function checkAnswer(userAnswer, clickedButton = null) {
        const questionData = questions[currentQuestionIndex];
        const correctAnswer = questionData.answer.toLowerCase().trim();
        const isCorrect = (userAnswer.toLowerCase().trim() === correctAnswer);

        if (isCorrect) {
            currentScore += 10;
            quizFeedback.textContent = '¡Correcto!';
            quizFeedback.classList.remove('text-danger');
            quizFeedback.classList.add('text-success');
            if (clickedButton) clickedButton.classList.add('correct');
            if (questionData.type === "text") answerInput.classList.add('correct-input');
        } else {
            incorrectAttempts++;
            quizFeedback.textContent = `Incorrecto. La respuesta correcta era: ${questionData.answer}`;
            quizFeedback.classList.remove('text-success');
            quizFeedback.classList.add('text-danger');
            if (clickedButton) clickedButton.classList.add('wrong');
            if (questionData.type === "text") answerInput.classList.add('wrong-input');

            // Resaltar la respuesta correcta si es de opciones
            if (questionData.type === "options") {
                const optionButtons = document.querySelectorAll('.option-btn');
                optionButtons.forEach(btn => {
                    if (btn.textContent.toLowerCase().trim() === correctAnswer) {
                        btn.classList.add('correct');
                    }
                });
            }
        }

        disableControls(true); // Deshabilitar controles después de responder
        currentScoreElement.textContent = currentScore;
        incorrectAttemptsElement.textContent = incorrectAttempts;

        // Comprobar si el quiz debe terminar
        if (currentQuestionIndex + 1 >= QUESTIONS_PER_QUIZ || incorrectAttempts >= maxIncorrectAttempts) {
            endQuiz();
        } else {
            nextQuestionBtn.style.display = 'inline-block'; // Mostrar botón para siguiente pregunta
        }
    }

    // Deshabilitar/Habilitar controles del quiz
    function disableControls(disabled) {
        const optionButtons = document.querySelectorAll('.option-btn');
        optionButtons.forEach(btn => btn.disabled = disabled);
        submitAnswerBtn.disabled = disabled;
        answerInput.disabled = disabled;
    }

    // Pasar a la siguiente pregunta
    function goToNextQuestion() {
        currentQuestionIndex++;
        loadQuestion();
    }

    // Finalizar el quiz
    function endQuiz() {
        const maxPossibleScore = QUESTIONS_PER_QUIZ * 10;
        const percentage = (currentScore / maxPossibleScore) * 100;

        let finalMessage = `Juego Terminado. Tu puntuación final es: ${currentScore} / ${maxPossibleScore} (${percentage.toFixed(0)}%).`;
        if (incorrectAttempts >= maxIncorrectAttempts) {
            finalMessage += ` Has agotado tus ${maxIncorrectAttempts} intentos incorrectos.`;
        }

        quizFeedback.textContent = finalMessage;
        questionElement.textContent = '¡Gracias por jugar!';
        optionsContainer.innerHTML = '';
        nextQuestionBtn.style.display = 'none';
        submitAnswerBtn.style.display = 'none';
        optionsContainer.style.display = 'none';
        answerInput.style.display = 'none';

        restartQuizBtn.style.display = 'inline-block';
        chooseLevelBtn.style.display = 'inline-block';
        exitQuizBtn.style.display = 'none';
    }

    // --- Event Listeners del Quiz ---
    if (difficultyButtons) {
        difficultyButtons.forEach(button => {
            button.addEventListener('click', (e) => startQuiz(e.target.dataset.level));
        });
    }

    if (submitAnswerBtn) {
        submitAnswerBtn.addEventListener('click', () => {
            checkAnswer(answerInput.value);
        });
    }

    if (nextQuestionBtn) {
        nextQuestionBtn.addEventListener('click', goToNextQuestion);
    }

    if (restartQuizBtn) {
        restartQuizBtn.addEventListener('click', () => {
            startQuiz(quizLevel); // Reiniciar con el mismo nivel
        });
    }

    if (exitQuizBtn) {
        exitQuizBtn.addEventListener('click', () => {
            quizContainer.style.display = 'none';
            document.querySelector('.difficulty-selection').style.display = 'flex';
            quizFeedback.textContent = '';
            quizLevelTitle.textContent = '';
            currentScoreElement.textContent = '0';
            incorrectAttemptsElement.textContent = '0';
        });
    }

    if (chooseLevelBtn) {
        chooseLevelBtn.addEventListener('click', () => {
            quizContainer.style.display = 'none';
            document.querySelector('.difficulty-selection').style.display = 'flex';
            quizFeedback.textContent = '';
            quizLevelTitle.textContent = '';
            currentScoreElement.textContent = '0';
            incorrectAttemptsElement.textContent = '0';
        });
    }

    // --- Inicialización al Cargar la Página ---
    // Esto asegura que el header esté visible desde el principio
    if (header) {
        header.classList.remove('hidden');
        if (headerLines) {
            headerLines.style.opacity = '0';
            headerLines.style.pointerEvents = 'none';
        }
    }
});