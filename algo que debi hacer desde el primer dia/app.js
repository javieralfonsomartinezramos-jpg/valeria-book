const steps = [
  {
    id: "inicio", short: "Presentación", kicker: "Carta 01 · presentación", tag: "para ti",
    html: `<p class="kicker-inside">Hola, mi amor</p><h2>Tenía que decírtelo<br><em>desde el primer día.</em></h2><p class="lead">Sé que quizá es un poco tarde para decirte todo lo que siento, pero todavía me quedan ganas, palabras y motivos para hacerlo.</p><p>Quería decírtelo en la cara, mirándote a los ojos y tratando de que no se me notaran los nervios. Pero esta es mi manera de expresarte mi amor: una carta hecha despacio, pensando en ti, para empezar una conversación que debió comenzar desde el primer día.</p><p>Así que respira, ponte cómoda y deja que te cuente lo que muchas veces se me queda atorado cuando te tengo cerca.</p><p class="signature">Con amor, Javi ♡</p>`
  },
  {
    id: "nosotros", short: "Lo que somos", kicker: "Carta 02 · desarrollo", tag: "casi seis meses",
    html: `<p class="kicker-inside">Lo que somos</p><h2>¿Cómo llamarte amiga<br><em>si te pienso a futuro?</em></h2><p class="lead">Hemos pasado casi seis meses siendo algo mucho más grande que amigos.</p><p>Hemos compartido cosas tan íntimas, conversaciones tan nuestras y momentos tan importantes, que ya no me parece coherente llamarnos solamente amigos. ¿Cómo puedo llamar amiga a alguien con quien pienso a futuro? ¿A alguien a quien quiero cuidar, respetar y elegir incluso en los días comunes?</p><p>Eres una mujer hermosa, por fuera y por dentro. Eres la mejor, mi lucero en las noches difíciles, la persona que hace que mis días tengan otro color. Te dedico mis pensamientos, mis planes y cada una de mis respiraciones, porque de alguna forma siempre terminas apareciendo en ellas.</p>`
  },
  {
    id: "recuerdos", short: "Lo que logramos", kicker: "Carta 03 · nuestros recuerdos", tag: "lo nuestro", photos: true,
    html: `<p class="kicker-inside">Mira todo lo que sí logramos</p><h2>Nada fue fácil,<br><em>y aquí seguimos.</em></h2><p class="lead">Quiero que veas las cosas que hemos construido desde mi punto de vista.</p><p>Hemos tenido bajas y altas, días de mucha risa y otros en los que tocó aprender a quedarnos. Nada ha sido perfecto, pero cada momento me enseñó que lo nuestro vale la pena. Me quiero quedar contigo. No quiero ser alguien que puedas olvidar; quiero ser tu persona favorita, ese lugar al que puedas volver cuando el mundo pese demasiado.</p><div class="memory-grid"><figure><img src="./assets/images/recuerdo-1.webp" alt="Recuerdo ilustrado de la carta" decoding="async"><figcaption>Un pedacito de nosotros</figcaption></figure><figure><img src="./assets/images/recuerdo-2.webp" alt="Recuerdo ilustrado de la carta" decoding="async"><figcaption>Lo que guardo</figcaption></figure><figure><img src="./assets/images/recuerdo-3.webp" alt="Recuerdo ilustrado de la carta" decoding="async"><figcaption>Lo que viene</figcaption></figure></div><p>No quiero despedirme de ti ni imaginar una vida en la que no pueda llamarte mi amor. Y si algún día la vida intentara ponernos una pausa, quiero que me recuerdes como tu ex favorito, aunque mi plan real es no convertirme en tu ex jamás.</p>`
  },
  {
    id: "dificil", short: "En lo difícil", kicker: "Carta 04 · permanecer", tag: "te elijo", photos: true,
    html: `<p class="kicker-inside">También te elijo en lo difícil</p><h2>No siempre habrá altas,<br><em>pero sí habrá ganas.</em></h2><p class="lead">Sé que hemos sufrido con la distancia, el mal manejo de la comunicación, el tiempo y esas temporadas en las que nos cuesta darnos amor como antes.</p><p>Pero eso, en vez de darme un bajón, me anima a luchar por usted. Porque a mi punto de vista usted vale cada segundo de mi vida. No quiero perderte, porque eres muy especial para mí; no eres una parte cualquiera de mis días, eres una de las razones por las que quiero que mis días sean mejores.</p><p>Más que mi novia, quiero que seas la mamá de mis hijos y mucho más que eso: quiero que seas la mujer que me acompañe a construir una vida y, si la vida nos da el regalo, la mujer que me acompañe hasta mi tumba. Suena enorme, lo sé. Pero lo que siento por ti también lo es.</p><p class="quote">No prometo una historia sin problemas. Prometo no dejar de buscarte dentro de ella.</p>`
  },
  {
    id: "bts", short: "Tú y BTS", kicker: "Carta 05 · lo que siento", tag: "borahae",
    html: `<p class="kicker-inside">Ahora sí: lo más romántico</p><h2>Te he anhelado y deseado<br><em>desde que nos conocimos.</em></h2><p class="lead">Desde ese momento me has hecho el hombre más feliz. Hay algo en ti que me sigue sorprendiendo: tus ojos, tu forma de mirarme, tu silueta que me deslumbra y esa manera tuya de calentarme las noches frías aunque estés lejos.</p><p>Pienso en tus ojos todos los días y me imagino a nuestros hijos heredándolos, como si el universo ya me hubiera mostrado una escena de la vida que quiero contigo. Quiero amarte y respetarte por siempre, con paciencia cuando haga falta y con toda la intensidad cuando el corazón no me quepa en el pecho.</p><p class="quote">Te amo como amas a los monos y a BTS; te amo mucho más que lo que tú amas a Jimin y J-Hope.</p><p>Y para que quede escrito de una vez: <span class="highlight">te amo un poco más que ayer y un poco menos que mañana.</span> Así que sí, mi amor: borahae, hoy, mañana y en cada versión de nosotros.</p>`
  },
  {
    id: "dias", short: "177 días", kicker: "Carta 06 · mi lugar favorito", tag: "contigo",
    html: `<p class="kicker-inside">177 días contigo</p><h2>Mi lugar favorito<br><em>siempre termina siendo tú.</em></h2><p class="lead">En 177 días me has demostrado que el amor también vive en los detalles pequeños.</p><p>Vive en un mensaje inesperado, en una conversación que se alarga, en extrañarte incluso después de haberte visto. Vive en saber que tu nombre puede aparecer en mi pantalla y cambiarme el ánimo. Eres hermosa, pero lo que más amo es la calma y la alegría que traes contigo.</p><p>Gracias por ser mi persona, por dejarme aprenderte y por permitirme estar en tu vida. Si me preguntas qué quiero para los próximos 177 días, la respuesta es sencilla: más conversaciones, más abrazos, más planes y la oportunidad de seguir demostrando que lo nuestro no fue una casualidad.</p><p class="signature">Ahora tengo una pregunta importante que llevo guardando desde el primer día.</p>`
  },
  {
    id: "promesa", short: "Mi promesa", kicker: "Carta 07 · promesa de amor", tag: "para siempre",
    html: `<p class="kicker-inside">Mi promesa de amor eterno</p><h2>No te prometo días perfectos,<br><em>te prometo quedarme.</em></h2><p class="lead">Te prometo hablarte con verdad, incluso cuando me cueste encontrar las palabras y escucharte con calma, incluso cuando mi orgullo quiera hablar primero.</p><p>Te prometo cuidar lo que sentimos como se cuida una luz en medio de la noche. Voy a aprender tus silencios, tus cambios de ánimo, tus sueños y esas pequeñas cosas que tal vez nadie más nota. Voy a celebrar tus logros como si fueran míos y voy a abrazarte fuerte cuando el mundo no se sienta amable.</p><p>Te prometo que mi amor no va a ser solo una frase bonita escrita en una pantalla. Quiero demostrarlo en mis decisiones, en mi paciencia, en la forma en que te trato y en las veces que vuelva a elegirte sin que tengas que pedírmelo.</p><p class="quote">Si el tiempo me diera mil vidas, en las mil buscaría tu mano.</p>`
  },
  {
    id: "futuro", short: "Nuestro futuro", kicker: "Carta 08 · lo que sueño", tag: "tú y yo",
    html: `<p class="kicker-inside">El futuro que imagino contigo</p><h2>Quiero una casa con tu risa<br><em>y tus ojos en nuestros hijos.</em></h2><p class="lead">Cuando pienso en el futuro no veo una vida perfecta, veo una vida nuestra.</p><p>Veo mañanas en las que tu cabello esté desordenado y aun así seas la mujer más hermosa del mundo. Veo una casa con música, planes improvisados, discusiones que terminan en abrazos y una mesa donde siempre haya un lugar para ti.</p><p>Quiero que nuestros hijos tengan tus ojos, tu fuerza y esa forma tan tuya de hacer que todo parezca más bonito. Quiero que sepan que su mamá fue el amor de mi vida desde mucho antes de que llegaran y que su papá tuvo la suerte de encontrarla.</p><p>Quiero viajar contigo, celebrar tus cumpleaños, acompañarte en tus metas, aprender tus canciones favoritas de BTS y seguir descubriendo por qué cada día me gustas más.</p>`
  },
  {
    id: "eternidad", short: "Sin final", kicker: "Carta 09 · elegirte siempre", tag: "mi hogar",
    html: `<p class="kicker-inside">No quiero un amor de temporada</p><h2>Quiero ser tu hogar<br><em>en todas las versiones de la vida.</em></h2><p class="lead">Te quiero cuando todo sale bien y cuando solo necesitas que alguien se siente a tu lado sin intentar arreglarte.</p><p>Te quiero en tus días brillantes y en tus noches cansadas. Te quiero con tus planes, tus miedos, tus enojos, tus ocurrencias y esa manera de hacerme sonreír cuando yo juraba que no tenía ganas.</p><p>Mi amor por ti no quiere quedarse en una fecha bonita. Quiere atravesar los años, las mudanzas, los cambios y las veces que tengamos que aprendernos de nuevo. Quiero que un día miremos atrás y digamos que valió la pena cuidar esto con las dos manos.</p><p class="signature">Si alguna vez dudas, vuelve a esta página. Aquí está mi respuesta: te elijo.</p>`
  },
  {
    id: "casarnos", short: "La gran pregunta", kicker: "Carta 10 · una promesa", tag: "respira", waitForChoice: true,
    html: `<p class="kicker-inside">Antes de seguir</p><h2>¿Puedo casarme<br><em>contigo?</em></h2><p class="lead">No tienes que responder con prisa. Solo quiero que sepas que cuando pienso en mi futuro, tu sonrisa aparece antes que cualquier otra cosa.</p><p>Quiero una vida contigo, paso a paso, con cuidado, con respeto y con ese amor que se construye incluso cuando toca volver a empezar. Así que te lo pregunto de la manera más honesta que sé:</p><div class="proposal-card"><p class="proposal-question" id="proposal-question">¿Puedo casarme contigo?</p><div class="proposal-actions"><button class="button proposal-no" id="proposal-no" type="button">No, rechazo</button><button class="button button-primary" id="proposal-yes" type="button">Sí, acepto ♡</button></div><p class="proposal-note" id="proposal-note" aria-live="polite"></p></div>`
  },
  {
    id: "principio", short: "Paso a paso", kicker: "Carta 11 · con calma", tag: "comenzamos",
    html: `<p class="kicker-inside">Bueno, comencemos por el principio</p><h2>Tenemos que ser cuidadosos,<br><em>primero paso a paso.</em></h2><p class="lead">Ahora sí comienzo. Una promesa tan grande se cuida con acciones pequeñas, palabras honestas y ganas de encontrarnos incluso cuando el día no ayude.</p><p>Quiero seguir conociéndote en todas tus versiones, aprender a quererte mejor y hacerte sentir segura de que no estoy aquí solo para decir cosas bonitas. Estoy aquí para construirlas contigo.</p><div class="button-row"><button class="button button-primary" id="continue-story" type="button">Continuar historia <span aria-hidden="true">→</span></button></div>`
  },
  {
    id: "novios", short: "Decirlo bien", kicker: "Carta 12 · lo que debí decir", tag: "oficialmente", waitForChoice: true,
    html: `<p class="kicker-inside">Y ahora, la pregunta que debí hacer bien</p><h2>¿Puedo ser<br><em>tu novio?</em></h2><p class="lead">Sí, ya llevamos 177 días. Sí, ya nos elegimos hace rato. Pero quiero decirlo bonito, mirándote a los ojos aunque esta vez sea a través de la pantalla.</p><p>Quiero ser tu novio con todas las letras: el que te respeta, te escucha, te presume, te cuida y también aprende a pedir perdón. El que se queda por amor, no por costumbre. ¿Me dejas decir que sí a lo nuestro una vez más?</p><div class="proposal-card"><p class="proposal-question" id="boyfriend-question">¿Puedo ser tu novio?</p><div class="proposal-actions"><button class="button proposal-no" id="boyfriend-no" type="button">No</button><button class="button button-primary" id="boyfriend-yes" type="button">Sí ♡</button></div><p class="proposal-note" id="boyfriend-note" aria-live="polite"></p></div>`
  },
  {
    id: "pruebas", short: "Pruebas", kicker: "Carta 13 · nuestra cápsula", tag: "queda escrito",
    html: `<p class="kicker-inside">Pruebas de que esto existe</p><h2>Deja aquí unas palabras<br><em>para guardarlas.</em></h2><p class="lead">Escribe una frase, una promesa o una palabra que quieras que forme parte de nuestra historia. Al guardarla, aparecerá aquí como una pequeña prueba de este momento.</p><div class="input-wrap"><label class="sr-only" for="proof-input">Escribe tus palabras</label><input id="proof-input" maxlength="120" placeholder="Ej. Te elijo hoy y mañana" autocomplete="off"><button class="button button-primary" id="save-proof" type="button">Guardar</button></div><div class="proof-list" id="proof-list"></div><div class="button-row"><button class="button button-primary" id="finish-letter" type="button">Ver el final <span aria-hidden="true">→</span></button></div>`
  },
  {
    id: "final", short: "Final", kicker: "Carta final · todavía nosotros", tag: "te amo",
    html: `<p class="kicker-inside">Si llegaste hasta aquí</p><h2>Gracias por leerme<br><em>con el corazón.</em></h2><div class="final-seal">♡</div><p class="lead">No sé si existe una forma perfecta de declararse, pero esta es la mía: con nervios, con BTS de fondo, con 177 días detrás y con muchísimos más que quiero vivir contigo.</p><p>Valeria, eres mi persona favorita. Te amo como eres, como estás siendo y como vamos a seguir creciendo. Quiero que cuando mires esta carta recuerdes algo sencillo: te elegí antes de terminarla y te seguiría eligiendo después de ella.</p><p class="quote">Te amo un poco más que ayer y un poco menos que mañana.</p><p class="signature">Para siempre en construcción,<br>Javi ♡</p>`
  }
];

const tracks = [
  { name: "BTS · Boy With Luv", file: "assets/music/BoyWithLuv.mp3", color: "#c79cff" },
  { name: "BTS · Dynamite / TDNKBU", file: "assets/music/BTS-TDNKBU.mp3", color: "#83cfff" },
  { name: "A Mi · para esta historia", file: "assets/music/A-Mi.mp3", color: "#ff91c8" },
  { name: "Turning Page · para lo que viene", file: "assets/music/TurningPageSleepingAtLast.mp3", color: "#f6d18b" },
  { name: "I Wanna Be Yours · para mirarte", file: "assets/music/Arctic Monkeys - I Wanna Be Yours (Lyric Video).mp3", color: "#e6a8ff" },
  { name: "Die With A Smile · para siempre", file: "assets/music/Die-With-A-Smile.mp3", color: "#ff9ea5" },
  { name: "Seven · Jungkook", file: "assets/music/Jungkook-Seven.mp3", color: "#93b7ff" },
  { name: "Love Me Harder · para quererte", file: "assets/music/Ariana Grande, The Weeknd - Love Me Harder (Official Lyric Video).mp3", color: "#ffb8df" },
  { name: "Into You · Ariana Grande", file: "assets/music/Into You - Ariana Grande (Lyrics).mp3", color: "#ff87b8" },
  { name: "Sunsetz · una noche contigo", file: "assets/music/Sunsetz - Cigarettes After Sex (Lyrics).mp3", color: "#a8a5ff" },
  { name: "See You Again · nuestra promesa", file: "assets/music/Tyler, The Creator - See You Again (Lyrics) ft. Kali Uchis.mp3", color: "#9dffc6" },
  { name: "Jungkook · Still With You", file: "assets/music/BTS Jungkook (정국) 'Still With You' Lyrics.mp3", color: "#9dd8ff" },
  { name: "Gongoli (2012) · nuestro momento", file: "assets/music/Gongoli (2012).mp3", color: "#ffd08f" }
];

const state = { current: 0, maxUnlocked: 0, proposalNo: 0, boyfriendNo: 0, track: 0 };
const $ = (selector) => document.querySelector(selector);
const cover = $("#cover");
const app = $("#app");
const storyContent = $("#story-content");
const nextButton = $("#next-button");
const backButton = $("#back-button");
const toast = $("#toast");

function escapeHTML(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" };
  return value.replace(/[&<>'"]/g, (character) => entities[character]);
}

function renderRoute() {
  const routeMarkup = steps.map((step, index) => `<button class="route-item ${index === state.current ? "is-current" : ""} ${index > state.maxUnlocked ? "is-locked" : ""}" data-route="${index}" type="button" ${index > state.maxUnlocked ? "disabled" : ""}><span class="route-number">${String(index + 1).padStart(2, "0")}</span><span>${step.short}</span></button>`).join("");
  $("#route-list").innerHTML = routeMarkup;
  $("#drawer-list").innerHTML = steps.map((step, index) => `<button class="drawer-item" data-route="${index}" type="button" ${index > state.maxUnlocked ? "disabled" : ""}><strong>${String(index + 1).padStart(2, "0")}</strong><span>${step.short}</span>${index > state.maxUnlocked ? "<span aria-hidden=\"true\">⌁</span>" : ""}</button>`).join("");
  document.querySelectorAll("[data-route]").forEach((button) => button.addEventListener("click", () => { closeIndex(); renderStep(Number(button.dataset.route)); }));
}

function renderDots() {
  $("#progress-dots").innerHTML = steps.map((_, index) => `<span class="progress-dot ${index === state.current ? "is-current" : ""} ${index < state.current ? "is-done" : ""}" aria-hidden="true"></span>`).join("");
}

function updateNavigation() {
  const currentStep = steps[state.current];
  const isGuidedPause = currentStep.waitForChoice || ["principio", "pruebas"].includes(currentStep.id);
  const isLast = state.current === steps.length - 1;
  backButton.disabled = state.current === 0;
  nextButton.hidden = isGuidedPause || isLast;
  nextButton.querySelector("span").textContent = "Continuar";
  $("#step-count").textContent = `${String(state.current + 1).padStart(2, "0")} / ${String(steps.length).padStart(2, "0")}`;
  $("#progress-label").textContent = `${Math.round(((state.current + 1) / steps.length) * 100)}%`;
}

function renderStep(index, direction = "next") {
  if (index < 0 || index >= steps.length || index > state.maxUnlocked) return;
  const step = steps[index];
  state.current = index;
  storyContent.classList.remove("page-in");
  storyContent.classList.add("page-out");
  window.setTimeout(() => {
    storyContent.innerHTML = step.html;
    storyContent.classList.remove("page-out");
    void storyContent.offsetWidth;
    storyContent.classList.add("page-in");
    $("#chapter-kicker").textContent = step.kicker;
    $("#chapter-tag").textContent = step.tag;
    renderRoute(); renderDots(); updateNavigation(); bindStepActions();
    if (step.photos) storyContent.querySelectorAll("img").forEach((image) => {
      image.addEventListener("click", () => image.classList.toggle("is-zoomed"));
      image.addEventListener("error", () => {
        image.closest("figure")?.classList.add("image-fallback");
        image.alt = "Recuerdo de nuestra historia";
      }, { once: true });
    });
  }, direction === "jump" ? 0 : 160);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goNext() { if (state.current >= steps.length - 1) return; state.maxUnlocked = Math.max(state.maxUnlocked, state.current + 1); renderStep(state.current + 1); }
function goBack() { renderStep(state.current - 1, "back"); }

function bindStepActions() {
  $("#proposal-no")?.addEventListener("click", () => {
    state.proposalNo += 1;
    const messages = ["¿Estás segura? Léelo otra vez, mi amor 💜", "¿De verdad? Puedo preguntártelo con más flores si hace falta ✨", "Última oportunidad de pensarlo, yo sigo aquí, eligiéndote."];
    $("#proposal-note").textContent = messages[Math.min(state.proposalNo - 1, messages.length - 1)];
    $("#proposal-question").textContent = state.proposalNo > 1 ? "¿Estás segura?" : "¿Puedo preguntártelo una vez más?";
    showToast("Esta carta todavía guarda una pregunta para ti");
  });
  $("#proposal-yes")?.addEventListener("click", () => { const nextIndex = steps.findIndex((step) => step.id === "principio"); state.maxUnlocked = Math.max(state.maxUnlocked, nextIndex); showToast("Sí, acepto. Ahora sí, paso a paso ♡"); renderStep(nextIndex); });
  $("#continue-story")?.addEventListener("click", () => { const nextIndex = steps.findIndex((step) => step.id === "novios"); state.maxUnlocked = Math.max(state.maxUnlocked, nextIndex); renderStep(nextIndex); });
  $("#boyfriend-no")?.addEventListener("click", () => { state.boyfriendNo += 1; $("#boyfriend-note").textContent = state.boyfriendNo > 1 ? "Voy a seguir preguntando hasta que el corazón diga que sí 😌" : "Pero si ya llevamos 177 días, piénsalo bonito ♡"; });
  $("#boyfriend-yes")?.addEventListener("click", () => { const nextIndex = steps.findIndex((step) => step.id === "pruebas"); state.maxUnlocked = Math.max(state.maxUnlocked, nextIndex); showToast("Queda dicho: sí, somos nosotros ♡"); renderStep(nextIndex); });
  $("#save-proof")?.addEventListener("click", saveProof);
  $("#proof-input")?.addEventListener("keydown", (event) => { if (event.key === "Enter") saveProof(); });
  $("#finish-letter")?.addEventListener("click", () => { const nextIndex = steps.findIndex((step) => step.id === "final"); state.maxUnlocked = Math.max(state.maxUnlocked, nextIndex); renderStep(nextIndex); });
  if (steps[state.current].id === "pruebas") renderProofs();
}

function getProofs() { try { return JSON.parse(localStorage.getItem("algo-pruebas") || "[]"); } catch { return []; } }
function saveProof() {
  const input = $("#proof-input");
  if (!input || !input.value.trim()) { showToast("Escribe una palabra para guardarla ♡"); input?.focus(); return; }
  const proofs = getProofs(); proofs.unshift({ text: input.value.trim(), date: new Date().toLocaleDateString("es-CO", { day: "numeric", month: "short" }) });
  try { localStorage.setItem("algo-pruebas", JSON.stringify(proofs.slice(0, 8))); } catch { showToast("La frase se verá aquí durante esta visita ♡"); }
  input.value = ""; renderProofs(); showToast("Guardado en nuestras pruebas ✦");
}
function renderProofs() {
  const list = $("#proof-list"); if (!list) return;
  const proofs = getProofs();
  const defaults = [{ text: "177 días que sí cuentan", date: "siempre" }, { text: "Tus ojos en mis pensamientos", date: "cada día" }, { text: "BTS de fondo y tú en mi corazón", date: "borahae" }];
  list.innerHTML = [...proofs, ...defaults].slice(0, 8).map((proof) => `<div class="proof"><span>♡</span><span>${escapeHTML(proof.text)}</span><small>${escapeHTML(proof.date)}</small></div>`).join("");
}

function showToast(message) { toast.textContent = message; toast.classList.add("is-visible"); window.clearTimeout(showToast.timer); showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800); }
function openIndex() { $("#index-drawer").classList.add("is-open"); $("#index-drawer").setAttribute("aria-hidden", "false"); $("#close-index").focus(); }
function closeIndex() { $("#index-drawer").classList.remove("is-open"); $("#index-drawer").setAttribute("aria-hidden", "true"); }

const audio = $("#audio");
const musicPlayer = $("#music-player");
const musicProgress = $("#music-progress");
function formatTime(seconds) { if (!Number.isFinite(seconds)) return "0:00"; const minutes = Math.floor(seconds / 60); const remainder = Math.floor(seconds % 60).toString().padStart(2, "0"); return `${minutes}:${remainder}`; }
function renderTrackList() { $("#track-picker").innerHTML = tracks.map((track, index) => `<option value="${index}">${track.name}</option>`).join(""); }
function setMusicExpanded(expanded) { musicPlayer.classList.toggle("is-expanded", expanded); musicPlayer.classList.toggle("is-collapsed", !expanded); $("#music-expanded").hidden = !expanded; $("#expand-music").setAttribute("aria-expanded", String(expanded)); if (expanded) $("#collapse-music").focus(); }
function loadTrack(index, play = false) {
  state.track = (index + tracks.length) % tracks.length;
  const track = tracks[state.track];
  audio.src = track.file;
  $("#track-name").textContent = track.name;
  $("#expanded-track-name").textContent = track.name;
  $("#track-picker").value = String(state.track);
  $("#music-disc").style.setProperty("--track-color", track.color);
  updateTrackProgress();
  if (play) audio.play().catch(() => showToast("Pulsa reproducir para empezar la música"));
}
function updateTrackProgress() {
  const duration = audio.duration || 0;
  const current = audio.currentTime || 0;
  const percent = duration ? (current / duration) * 100 : 0;
  $("#music-progress-fill").style.width = `${percent}%`;
  $("#music-current-time").textContent = formatTime(current);
  $("#music-duration").textContent = formatTime(duration);
  musicProgress.setAttribute("aria-valuenow", String(Math.round(percent)));
}
function updatePlayer() {
  const isPlaying = !audio.paused;
  $("#play-button").textContent = isPlaying ? "Ⅱ" : "▶";
  $("#mini-play").textContent = isPlaying ? "Ⅱ" : "▶";
  $("#play-button").setAttribute("aria-label", isPlaying ? "Pausar música" : "Reproducir música");
  $("#mini-play").setAttribute("aria-label", isPlaying ? "Pausar música" : "Reproducir música");
  $("#music-disc").classList.toggle("is-playing", isPlaying);
  musicPlayer.classList.toggle("is-playing", isPlaying);
}
function seekMusic(event) { const rect = musicProgress.getBoundingClientRect(); const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)); if (audio.duration) audio.currentTime = ratio * audio.duration; }
function stepMusic(seconds) { if (audio.duration) audio.currentTime = Math.min(audio.duration, Math.max(0, audio.currentTime + seconds)); }

function createHeartField() {
  const field = $("#heart-field");
  if (!field) return;
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 28; index += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = index % 4 === 0 ? "♥" : "♡";
    heart.style.setProperty("--x", `${Math.random() * 100}%`);
    heart.style.setProperty("--delay", `${Math.random() * -18}s`);
    heart.style.setProperty("--duration", `${12 + Math.random() * 15}s`);
    heart.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
    heart.style.setProperty("--size", `${.55 + Math.random() * .75}rem`);
    fragment.appendChild(heart);
  }
  field.appendChild(fragment);
}

renderTrackList();
createHeartField();
$("#open-letter").addEventListener("click", () => { cover.classList.add("is-hidden"); app.hidden = false; renderRoute(); renderDots(); renderStep(0, "jump"); loadTrack(0, false); });
nextButton.addEventListener("click", goNext); backButton.addEventListener("click", goBack); $("#brand-link").addEventListener("click", (event) => { event.preventDefault(); state.maxUnlocked = Math.max(state.maxUnlocked, 0); renderStep(0, "jump"); });
$("#open-index").addEventListener("click", openIndex); $("#close-index").addEventListener("click", closeIndex); $("#drawer-backdrop").addEventListener("click", closeIndex); $("#toggle-theme").addEventListener("click", () => { document.body.classList.toggle("soft-light"); showToast(document.body.classList.contains("soft-light") ? "Ambiente rosado activado ✦" : "Ambiente nocturno activado ✦"); });
$("#expand-music").addEventListener("click", () => setMusicExpanded(true)); $("#collapse-music").addEventListener("click", () => setMusicExpanded(false)); $("#mini-play").addEventListener("click", () => { if (audio.paused) audio.play().catch(() => showToast("El navegador necesita que pulses otra vez para reproducir")); else audio.pause(); }); $("#play-button").addEventListener("click", () => { if (audio.paused) audio.play().catch(() => showToast("El navegador necesita que pulses otra vez para reproducir")); else audio.pause(); }); $("#prev-track").addEventListener("click", () => loadTrack(state.track - 1, true)); $("#next-track").addEventListener("click", () => loadTrack(state.track + 1, true)); $("#track-picker").addEventListener("change", (event) => loadTrack(Number(event.target.value), true)); musicProgress.addEventListener("click", seekMusic); musicProgress.addEventListener("keydown", (event) => { if (event.key === "ArrowRight") stepMusic(5); if (event.key === "ArrowLeft") stepMusic(-5); }); audio.addEventListener("loadedmetadata", updateTrackProgress); audio.addEventListener("timeupdate", updateTrackProgress); audio.addEventListener("play", updatePlayer); audio.addEventListener("pause", updatePlayer); audio.addEventListener("ended", () => loadTrack(state.track + 1, true));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeIndex(); if (event.key === "ArrowRight" && !nextButton.hidden) goNext(); if (event.key === "ArrowLeft") goBack(); });

