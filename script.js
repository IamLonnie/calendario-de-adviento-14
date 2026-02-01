const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
let activeDayElement = null;

const today = new Date();
let unlockedDay = 0;

// Febrero es el mes 1 (enero = 0)
if (today.getMonth() === 1) {
        unlockedDay = today.getDate();
}

// Limitar máximo al día 14
if (unlockedDay > 14) {
        unlockedDay = 14;
}



/* 💌 MENSAJES POR DÍA */
const dayMessages = {
    1: `
Holi mi amor, espero que te guste este pequeño regalo de febrero, cada dia veras
algo nuevo que te he preparado con mucho cariño :3, espero que te guste mucho
y que podamos seguir compartiendo momentos juntos...
`,
    2: ` 
Otro día más para decirte lo mucho que te amo mi vida :3, cada dia contigo, es
algo grandioso que me hace muy feliz, gracias por estar siempre conmigo.
`,
    3: `
En solo pensar que, la importancia que tienes en mi vida, es algo que me llena
de felicidad y amor, gracias mi bb por lo hermoso que haces tener mis dias al
hablarte y por estar a mi lado siempre :3.
    `,
    4: `
te imaginas pasarla bien en un dia de la playa :3, seria lo mas hermoso del mundo
poder compartir un dia muy hermoso como el atardecer en la playa contigo, algun dia
lo haremos realidad mi amor <3
    `,
    5: `
Mi niña hermosa, te recuerdo una vez mas que, eres una gran persona lleno de amor.
Siempre esforzandote por ser mejor cada dia, y eso me encanta de ti, nunca cambies
esa forma de ser tan linda que tienes :3

Y recuerda, pase lo que pase en la obra de teatro, siempre estare orgulloso de ti,
porque valoro el esfuerzo que dedicastes al hacerlo, y es algo muy bueno de ti <3.
    `,
    6: `
Antes del dia especial, quisiera compartir algunas fotos hermosas que siempre me traen
buenos recuerdos de los momentos que hemos pasado juntos :3, espero que te gusten
mucho mi amor <3.
    `,
    /* 💜 CARTA ESPECIAL – DÍA 7 */
    7: `
Hay personas
que no llegan haciendo ruido,
llegan como llegan las cosas buenas:
despacio,
sin aviso,
pero quedándose.

No cambian el mundo entero,
cambian los días.
Y eso, a veces,
es mucho más.

Desde que estás,
febrero se siente distinto,
los silencios no pesan
y las sonrisas aparecen
sin pedir permiso.

No sé en qué momento pasó,
pero me gusta
cómo tu preciencia y tus fotos
se volvió parte de mis pensamientos
más bonitos.
`,

    8: `
Cada recuerdo, cada momento vivido, sera la anecdota de nuestra historia,
y cada vez que lo recordemos, sera un motivo mas para sonreir y sentirnos
afortunados de tenernos el uno al otro, y pensarlo que, al momento de tener
nuestro propi@ hij@, sera algo hermoso y grandioso en contarselos a ellos.
    `,
    9: `
Que afortunado me siento de tenerte en mi vida, cada recuerdo, cada mirada,
cada momento a tu lado, es un tesoro que guardo con mucho cariño y amor.
    `,
    10: `
Algo lindo y caracteristico de ti, es tu pelito rizado, no se como explicarlo,
pero es algo que me encanta de ti, cada vez que lo veo, lo acaricio y lo siento,
se siente tan bien y suave, la sensacion es unica y especial. Y fue una de las
razones por las que empeze a hacerte cariñitos en tu cabecita cuando empezamos a
hablar mas :3.
    `,
    11: `
Mi hermosa niña, mi princesa hermosa, mi leonsita linda, mi todo :3, quiero que
sepas que eres lo mas hermoso que me ha pasado en la vida, y que cada dia a tu
lado es un regalo que valoro mucho, gracias por hacerme sentir amado y por
hacerme tan feliz cada dia :3.
    `,
    12: `
Aveces malos momentos pasan en la vida, pero lo importante es saber
superarlos juntos, y eso es lo que me gusta de nuestra relacion, que
siempre estamos ahi el uno para el otro, apoyandonos y ayudandonos
a salir adelante. <3
    `,
    13: `
¿Recuerdas estos dias cuando jugamos al servidor de Minecraft? la verdad
fue muy diverido al poder pasar el tiempo juntos jugando esos minijuegos 
y haberlo pasado muy bonito, aqui te muestro un par de capturas para que
lo recuerdes mejor :3 
`,
    14: `❤️ Feliz San Valentín ❤️

Hoy no quiero hablar de flores
ni de promesas grandes,
quiero hablar de lo simple
que se volvió especial
cuando apareciste.

De las miradas que dicen más
que mil palabras,
de los momentos tranquilos
que se sienten completos
solo por compartirlos.

Si el amor existe en gestos pequeños,
en risas sinceras
y en ganas de quedarse,
entonces aquí hay algo muy real.

Hoy, y ojalá muchos días más,
gracias por ser
una de las partes más bonitas
de este camino que se va formando 
`
};

/* CREAR CALENDARIO */
for (let day = 1; day <= 14; day++) {
		const box = document.createElement("div");
		box.classList.add("day");

		/* 🔒 BLOQUEO */
		if (day > unlockedDay) {
				box.classList.add("locked");
		}

		/* ⭐ DÍA ACTUAL (SOLO MARCA, NO ABRE) */
		if (day === unlockedDay) {
				box.classList.add("today");
		}

		
		if (day === 7 || day === 14) {
				box.classList.add("special");
				box.innerHTML = `
						<div class="heart-wrapper">
								<div class="heart">
										<span class="heart-number">${day}</span>
								</div>
						</div>
				`;
		} else {
				box.innerText = day;
		}

		/* 🖱️ CLICK MANUAL */
		box.onclick = () => {
				if (day > unlockedDay) return;
				openDay(day, box);
		};

		calendar.appendChild(box);
}

const albumDays = {
        1: 2,
        3: 3,
        6: 4,
        9: 3,
        10: 2,
        12: 2,
        13: 3
};

const jpgDay = 13; // 👈 el último día


function openDay(day, element) {

        if (activeDayElement) {
                activeDayElement.classList.remove("active");
        }

        activeDayElement = element;
        activeDayElement.classList.add("active");

        document.getElementById("modal-title").innerText = `Día ${day} 💜`;
        document.getElementById("modal-text").innerText = dayMessages[day];
        const album = document.getElementById("photo-album");
        album.innerHTML = "";
        album.style.display = "none";
        album.classList.remove("horizontal");

        if (albumDays[day]) {
                album.style.display = "flex";

                if (day === 6) {
                        album.classList.add("horizontal");
                }

                const extension = (day === jpgDay) ? "jpg" : "jpeg";
                for (let i = 1; i <= albumDays[day]; i++) {
                        const img = document.createElement("img");
                        img.src = `img/day${day}/foto${i}.${extension}`;
                        album.appendChild(img);
            }
        }

        modal.style.display = "flex";
        modal.classList.add("show");

        const modalContent = modal.querySelector(".modal-content");

        modalContent.classList.add("hidden");
        modalContent.style.transform = "scale(0.85)";

        modalContent.offsetHeight;

        modalContent.classList.remove("hidden");
        modalContent.style.transform = "scale(1)";
}

/* MÚSICA DE FONDO */
const music = document.getElementById("bg-music");
let soundEnabled = false;

/* Volumen inicial */
music.volume = 0.4;

/* Activar sonido en la primera interacción */
document.addEventListener("click", (e) => {
    if (!soundEnabled) {
        music.muted = false;
        soundEnabled = true;
    }
}, { once: true });

function toggleMusic() {
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

function restartMusic() {
    music.currentTime = 0;
    music.play();
}

function setVolume(value) {
    music.volume = value;
}

function closeModal() {

        const modalContent = modal.querySelector(".modal-content");

        modalContent.classList.add("hidden");
        modalContent.style.transform = "scale(0.85)";

        modal.classList.remove("show");

        setTimeout(() => {

                modal.style.display = "none";

                if (activeDayElement) {
                        activeDayElement.classList.remove("active");
                        activeDayElement = null;
                }

                modalContent.style.transform = "scale(1)";
        }, 800);
}


modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

