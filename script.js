// =====================================================
// CONFIGURACIÓN GENERAL
// =====================================================

// false = modo de pruebas: los 24 días están disponibles.
// true  = modo de publicación: se desbloquean según la fecha.

const ENABLE_DATE_LOCK = false;

// =====================================================
// CONFIGURACIÓN DE FECHAS
// =====================================================

const currentDate = new Date();

const currentDay =
    currentDate.getMonth() === 11
        ? currentDate.getDate()
        : 0;

// =====================================================
// CONTENIDO DE LOS 24 DÍAS
// =====================================================

// Los mensajes son provisionales.
// Puedes sustituirlos posteriormente por tus propios textos.

const surprises = {
    1: {
        title: "Bienvenida a diciembre",
        message: "Este mes preparé algo especial para ti. Durante 24 días encontrarás pequeños detalles que espero te hagan sonreír. Cada uno fue pensado con mucho cariño.",
        image: null,
        footer: "Comencemos esta pequeña aventura, porque cada dia es uan sorpresa ♡"
    },

    2: {
        title: "Un recuerdo de nosotros",
        message: "Hay fotografías que guardan mucho más que una imagen. Esta es una de esas. Aquí hay un recuerdo nuestro que siempre quiero conservar en mi corazón.",
        image: "images/dia2.jpg",
        footer: "Una clase, dos personas y un recuerdo ♡"
    },

    3: {
        title: "Lo que admiro de ti",
        message: "Hay muchas cosas que admiro de ti, y hoy quiero dedicar este espacio a recordarte una de ellas. Tu Corazón tan noble que tienes, tan duce y tan lleno de amor.",
        image: null,
        footer: "Nunca dejes de ser tú ♡"
    },

    4: {
        title: "Una canción para ti",
        message: "Hay canciones que se sienten diferentes cuando pensamos en alguien especial.",
        image: null,
        audio: {
            title: "Euphoria",
            artist: "BTS",
            phrase: "Que esta canción te recuerde que también mereces momentos llenos de alegría.",
            src: "music/Euphoria.mp3"
        },
        footer: "Escúchala pensando en este pequeño detalle ♡"
    },

    5: {
        title: "Una razón para elegirte",
        message: "Entre tantas personas y tantos caminos, hay algo especial que me hace elegirte. Y es que no te ocultas tras una mascara, solo eres tu mismas y esa originalidad en tu forma de ser y tu caracter, es lo que me enamora todos los dias de ti.",
        image: null,
        footer: "Mi elección tiene un significado ♡"
    },

    6: {
        title: "Un recuerdo compartido",
        message: "Quiero guardar aquí uno de esos momentos que forman parte de nuestra historia. Recordr ese último dia de TES lleno de diversión, risas y momentos tanto Felices como graciosos.",
        image: "images/dia6.jpg",
        footer: "Los recuerdos también son pequeños tesoros ♡"
    },

    7: {
        title: "Una promesa sincera",
        message: "No quiero prometerte cosas imposibles. Prefiero comprometerme con acciones sinceras, respeto, comunicación y esfuerzo. Pondre cada día de mi vida para demostrarlo para amarte y cuidarte mi bebé.",
        image: null,
        footer: "Que mis acciones acompañen mis palabras ♡"
    },

    8: {
        title: "Una canción para nosotros",
        message: "Hoy toca dejar que la música diga algo por nosotros.",
        image: null,
        audio: {
            title: "A dónde vamos",
            artist: "Morat",
            phrase: "A veces lo más bonito es disfrutar el camino y descubrir juntos lo que viene.",
            src: "music/A Dónde Vamos.mp3"
        },
        footer: "Una canción para acompañar el camino ♡"
    },

    9: {
        title: "Una dedicatoria",
        message: "Este espacio es para decirte algo que quizá no siempre encuentro la manera de expresar. Siempre hablo de mi amor por ti, pero no siempre sé cómo describirlo porque es tan especialy tan grande que no logro encontrar palabras para definirlo pero prometo con mucha certeza que te amaré para siempre o hasta que mi corazón deje de latir.",
        image: null,
        footer: "Con mucho cariño ♡"
    },

    10: {
        title: "Un símbolo especial",
        message: "Este anillo representa un detalle que tiene un significado muy especial para mí. Ya que representa nuestra promesa de amor y de que sin importar lo que suceda, siempre estaré a tu lado y cumplir nuestro sueño de casarnos y ser felices juntos.",
        image: "images/dia10.jpg",
        footer: "Un pequeño símbolo de algo sincero ♡"
    },

    11: {
        title: "Nuestra conexión",
        message: "Hay cosas de nuestra conexión que valoro muchísimo. Como que con una mirada sabemos lo que piensa el otro, que solo con estar juntos y hablar de lo que nos pasa por la cabeza es suficiente para sentirnos completos, que tu caracter complementa al mio, que tu forma de ser es única y me hace quererte aún más, que sin importar lo que sucede siempre estas aquí para mí, que no hay dia que no me des los buenos dias, que siempre me cuentas lo que te pasa en el dia a dia, los chistes por el chat y las bromas y preguntas tontas que nos hacemos cuando nos aburrimos.",
        image: null,
        footer: "Lo especial también está en lo cotidiano ♡"
    },

    12: {
        title: "Un mensaje para ti",
        message: "Hoy quiero que escuches algo directamente de mí.",
        image: null,
        audio: {
            title: "Un mensaje para ti",
            artist: "Mi voz",
            phrase: "Esta vez no será una canción. Será un pequeño mensaje grabado especialmente para ti.",
            src: "music/vozdia12.mp3"
        },
        footer: "Escucha hasta el final ♡"
    },

    13: {
        title: "Gracias por...",
        message: "Hoy quiero agradecerte por algo que quizá parece pequeño, pero significa mucho para mí. Que a pesar de todos los problemas que tuvimos, siempre estuviste ahí para apoyarme y hacerte sentir querido, que nunca te rendiste conmigo y que siempre te esforzaste para hacer que la relación entre nosotros creciera.",
        image: null,
        footer: "Gracias por formar parte de mis días ♡"
    },

    14: {
        title: "Un detalle tierno",
        message: "A veces un pequeño detalle puede transmitir muchísimo. Quiero dejarte aquí uno de esos detalles que te recuerden cuánto aprecio esos momentos.",
        image: "images/dia14.jpg",
        footer: "Para hacerte sonreír ♡"
    },

    15: {
        title: "Lo que deseo construir",
        message: "No se trata solamente de imaginar el futuro, sino de construirlo con paciencia, respeto y esfuerzo. Porque no hay que desea con tanto anhelo que un futuro a tu lado.",
        image: null,
        footer: "Paso a paso, con sinceridad ♡"
    },

    16: {
        title: "Una canción especial",
        message: "Hay canciones que parecen encontrar las palabras que uno necesita.",
        image: null,
        audio: {
            title: "No hay nadie más",
            artist: "Sebastián Yatra",
            phrase: "Una canción que hoy quiero compartir contigo porque tiene un lugar especial en este calendario.",
            src: "music/No hay nadie más.mp3"
        },
        footer: "Una melodía para ti ♡"
    },

    17: {
        title: "Un recuerdo inolvidable",
        message: "Hay momentos que merecen quedarse guardados para siempre. Como cuando nos dimos nuestro primer beso, Tambien cuando pasabamos esos recreos abrazados, Cuando me miras con esos ojos que me enloquecen, Cuando tuviste tu ataque de ternura y me llenaste de besitos.",
        image: null,
        footer: "Hay recuerdos que no necesitan fotografías ♡"
    },

    18: {
        title: "Nuestros sueños",
        message: "Los sueños se construyen con tiempo, decisiones y esfuerzo. Hoy quiero dedicarte unas palabras sobre aquello que me gustaría alcanzar. Y es envejecerte a tu lado, formar una familia contigo y que seamos felices, que podamos cumplir nuestros sueños y metas, que podamos viajar a esos lugares que tanto soñamos, que podamos vivir aventuras y experiencias inolvidables, pero sobre todo hacerlo a tu lado y que podamos disfrutar de la vida Tu y Yo juntos.",
        image: "images/dia18.jpg",
        footer: "Que nunca nos falten sueños ♡"
    },

    19: {
        title: "Lo que significas para mí",
        message: "A veces las palabras se quedan pequeñas cuando intentamos explicar lo que alguien significa en nuestra vida. Pero para mi eres paz, eres la calma que me cuida en mi peores momentos, eres la que me hace sonreir cuando quiero llorar, eres la que cuida mu corazón y sana sus heridas, eres la que me da fuerza en los momentos difíciles, eres mi Reina.",
        image: null,
        footer: "Hay cosas que se sienten más de lo que se explican ♡"
    },

    20: {
        title: "Una canción para mirar las estrellas",
        message: "Hoy quiero compartir contigo una canción que invita a recordar lo maravilloso que puede ser el universo.",
        image: null,
        audio: {
            title: "Mikrokosmos",
            artist: "BTS",
            phrase: "Incluso en un universo enorme, cada pequeña luz tiene su propio valor.",
            src: "music/Mikrokosmos.mp3"
        },
        footer: "Que nunca olvides lo especial que eres ♡"
    },

    21: {
        title: "Una dedicatoria navideña",
        message: "La Navidad es una oportunidad para agradecer, compartir y recordar a las personas importantes. Y te quiero agradecer por dejarme compartir este año a tu lado y por todos los momentos que hemos compartido.",
        image: null,
        footer: "Que esta Navidad te regale muchas sonrisas ♡"
    },

    22: {
        title: "Un pequeño deseo navideño",
        message: "Quiero que esta imagen acompañe un deseo especial para ti. Que cumplas tus metas y todos tus sueños y recuerda que tienes un novio que te ama y esta orgulloso de ti y de todo lo que haz logrado.",
        image: "images/dia22.jpg",
        footer: "Con todo mi cariño ♡"
    },

    23: {
        title: "Con cariño, para ti",
        message: "Mañana será el último día de este pequeño calendario. Hoy quiero dejarte algo que viene directamente de mi voz.",
        image: null,
        audio: {
            title: "Con cariño, para ti",
            artist: "Mi voz",
            phrase: "Un mensaje preparado especialmente para acompañarte antes de Navidad.",
            src: "music/vozdia23.mp3"
        },
        footer: "Un mensaje hecho especialmente para ti ♡"
    },

    24: {
        title: "Feliz Navidad",
        message: "Llegamos al último día de este pequeño calendario. Quiero cerrar estos 24 días con una carta especial para ti.\n\nFeliz Navidad que la magia de esta época llene tu corazón de alegría y amor. Que cada momento esté lleno de risas, abrazos y recuerdos inolvidables. Gracias por ser parte de mi vida y por hacer que cada día sea especial. Que el próximo año nos traiga aún más momentos felices juntos. Te amo con todo mi corazón.",
        image: null,
        footer: "Feliz Navidad. Con mucho cariño Tu Amore ♡"
    }
};

// =====================================================
// ELEMENTOS DEL HTML
// =====================================================

const calendar = document.getElementById("calendar");

const modal = document.getElementById("surprise-modal");
const modalBackdrop = document.getElementById("modal-backdrop");

const closeModalButton = document.getElementById("close-modal");

const surpriseDay = document.getElementById("surprise-day");
const surpriseTitle = document.getElementById("surprise-title");
const surpriseContent = document.getElementById("surprise-content");
const surpriseFooter = document.getElementById("surprise-footer");

// Audio que está reproduciéndose actualmente.
let activeAudio = null;

// =====================================================
// GENERAR LOS 24 DÍAS
// =====================================================

function createCalendar() {
    calendar.innerHTML = "";

    for (let day = 1; day <= 24; day++) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "day-card";

        button.innerHTML = `
            <span class="day-decoration">✦</span>
            <span class="day-number">${day}</span>
            <span class="day-label">Diciembre</span>
        `;

        const isLocked = ENABLE_DATE_LOCK && day > currentDay;

       if (isLocked) {
    button.classList.add("locked");

    button.setAttribute(
        "aria-label",
        `Día ${day}, todavía no disponible`
    );

    button.addEventListener("click", () => {
        showLockedMessage(day);
    });

} else {
    button.addEventListener("click", () => {
        openSurprise(day);
    });

    button.setAttribute(
        "aria-label",
        `Abrir sorpresa del día ${day}`
    );
}

        calendar.appendChild(button);
    }
}

// =====================================================
// ABRIR UNA SORPRESA
// =====================================================

function openSurprise(day) {
    const surprise = surprises[day];

    if (!surprise) {
        console.error(`No existe contenido para el día ${day}.`);
        return;
    }

    // Detener cualquier audio anterior.
    stopActiveAudio();

    surpriseDay.textContent = `DÍA ${day} · DICIEMBRE`;
    surpriseTitle.textContent = surprise.title;
    surpriseFooter.textContent = surprise.footer || "Con cariño ♡";

    surpriseContent.innerHTML = "";

    // Mensaje de texto.
    if (surprise.message) {
        const paragraph = document.createElement("p");

        paragraph.className = "surprise-message";
        paragraph.textContent = surprise.message;

        surpriseContent.appendChild(paragraph);
    }

    // Imagen local.
    if (surprise.image) {
        const image = document.createElement("img");

        image.className = "surprise-image";
        image.src = surprise.image;
        image.alt = `Fotografía del día ${day}`;
        image.loading = "lazy";

        image.onerror = () => {
            image.remove();
            console.warn(`No se encontró la imagen: ${surprise.image}`);
        };

        surpriseContent.appendChild(image);
    }

    // Reproductor de audio.
    if (surprise.audio) {
        createAudioPlayer(surprise.audio);
    }

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

// =====================================================
// CREAR REPRODUCTOR DE AUDIO FUNCIONAL
// =====================================================

function createAudioPlayer(audioData) {
    const player = document.createElement("div");

    player.className = "audio-player";

    player.innerHTML = `
        <div class="audio-top">
            <div class="audio-art" aria-hidden="true">♫</div>

            <div class="audio-information">
                <h3 class="audio-title"></h3>
                <p class="audio-artist"></p>
            </div>
        </div>

        <p class="audio-phrase"></p>

        <audio class="audio-element" preload="metadata"></audio>

        <input
            class="audio-progress"
            type="range"
            min="0"
            max="100"
            value="0"
            step="0.1"
            aria-label="Progreso de reproducción"
        >

        <div class="audio-times">
            <span class="audio-current-time">0:00</span>
            <span class="audio-duration">0:00</span>
        </div>

        <div class="audio-controls">
            <button
                class="audio-play"
                type="button"
                aria-label="Reproducir audio"
            >▶</button>
        </div>

        <p class="audio-status">Preparando audio...</p>
    `;

    const title = player.querySelector(".audio-title");
    const artist = player.querySelector(".audio-artist");
    const phrase = player.querySelector(".audio-phrase");

    const audio = player.querySelector(".audio-element");
    const progress = player.querySelector(".audio-progress");

    const currentTime = player.querySelector(".audio-current-time");
    const duration = player.querySelector(".audio-duration");

    const playButton = player.querySelector(".audio-play");
    const status = player.querySelector(".audio-status");

    title.textContent = audioData.title;
    artist.textContent = audioData.artist;
    phrase.textContent = audioData.phrase;

    audio.src = audioData.src;

    // Formato minutos:segundos.
    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) {
            return "0:00";
        }

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
    }

    // Actualizar duración cuando el archivo esté disponible.
    audio.addEventListener("loadedmetadata", () => {
        duration.textContent = formatTime(audio.duration);
        status.textContent = "Listo para reproducir";
    });

    // Actualizar progreso.
    audio.addEventListener("timeupdate", () => {
        if (!audio.duration) return;

        const percentage = (audio.currentTime / audio.duration) * 100;

        progress.value = percentage;
        currentTime.textContent = formatTime(audio.currentTime);
    });

    // Reproducir o pausar.
    playButton.addEventListener("click", async () => {
        if (audio.paused) {
            stopActiveAudio(audio);

            try {
                await audio.play();

                activeAudio = audio;

                playButton.textContent = "Ⅱ";
                playButton.setAttribute("aria-label", "Pausar audio");

                status.textContent = "Reproduciendo...";
            } catch (error) {
                status.textContent = "No se pudo reproducir. Comprueba el archivo de audio.";
                console.error("Error al reproducir audio:", error);
            }
        } else {
            audio.pause();

            playButton.textContent = "▶";
            playButton.setAttribute("aria-label", "Reproducir audio");

            status.textContent = "En pausa";
        }
    });

    // Permitir mover la barra de progreso.
    progress.addEventListener("input", () => {
        if (!Number.isFinite(audio.duration)) return;

        audio.currentTime = (Number(progress.value) / 100) * audio.duration;
    });

    // Cuando termina la canción.
    audio.addEventListener("ended", () => {
        playButton.textContent = "▶";
        playButton.setAttribute("aria-label", "Reproducir audio");

        progress.value = 0;
        currentTime.textContent = "0:00";

        status.textContent = "Reproducción finalizada";

        if (activeAudio === audio) {
            activeAudio = null;
        }
    });

    // Si el archivo no existe o no puede cargarse.
    audio.addEventListener("error", () => {
        status.textContent = "No se encontró el audio. Comprueba su nombre y ubicación.";
        console.warn(`No se pudo cargar: ${audioData.src}`);
    });

    surpriseContent.appendChild(player);
}

// =====================================================
// DETENER EL AUDIO ANTERIOR
// =====================================================

function stopActiveAudio(exceptAudio = null) {
    if (!activeAudio || activeAudio === exceptAudio) {
        return;
    }

    activeAudio.pause();
    activeAudio.currentTime = 0;

    activeAudio = null;

    document.querySelectorAll(".audio-play").forEach(button => {
        button.textContent = "▶";
        button.setAttribute("aria-label", "Reproducir audio");
    });

    document.querySelectorAll(".audio-progress").forEach(progress => {
        progress.value = 0;
    });

    document.querySelectorAll(".audio-current-time").forEach(time => {
        time.textContent = "0:00";
    });
}


// =====================================================
// MENSAJE PARA LOS DÍAS BLOQUEADOS
// =====================================================

function showLockedMessage(day) {
    const messages = [
        "No te adelantes, bebé, todavía no es el día. ♡",
        "¡Epa! Un poquito de paciencia, mi niña. ♡",
        "Las sorpresas también necesitan su momento. ♡",
        "Todavía no, preciosa. Todo llega a su tiempo. ♡",
        "¡Qué curiosita! Tendrás que esperar un poquito más. ♡"
    ];

    const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];

    alert(randomMessage);
}


// =====================================================
// CERRAR LA VENTANA
// =====================================================

function closeSurprise() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    stopActiveAudio();

    document.body.style.overflow = "";
}

closeModalButton.addEventListener("click", closeSurprise);
modalBackdrop.addEventListener("click", closeSurprise);

// Cerrar con Escape.
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
        closeSurprise();
    }
});

// =====================================================
// INICIAR CALENDARIO
// =====================================================

createCalendar();
