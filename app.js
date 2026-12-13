const state = {
  course: null,
  activeUnit: null,
  activeNode: null,
  currentExerciseIndex: 0,
  clozeHintLevel: 0,
  spokenText: "",
  isRecording: false,
  activeRecognition: null,
  cantSpeakMode: false,
  cantListenMode: false,
  notebookTab: "vocab",
  notebookSearch: "",
  completedNodes: JSON.parse(localStorage.getItem("lc_completed") || "[]"),
  notebook: JSON.parse(localStorage.getItem("lc_notebook") || "[]"),
  vocabList: JSON.parse(localStorage.getItem("lc_vocab") || "[]"),
  reviewQueue: JSON.parse(localStorage.getItem("lc_reviews") || "[]")
};

const el = {
  langSelector: document.getElementById("language-selector"),
  mainTabs: document.getElementById("main-tabs"),
  tabs: document.querySelectorAll(".tab-btn"),
  tabContents: document.querySelectorAll(".tab-content"),
  roadmapContainer: document.getElementById("roadmap-container"),
  activeLessonView: document.getElementById("active-lesson-view"),
  lessonProgressFill: document.getElementById("lesson-progress-fill"),
  lessonStepLabel: document.getElementById("lesson-step-label"),
  notebookCount: document.getElementById("notebook-count"),
  reviewCount: document.getElementById("review-count"),
  phaseExercise: document.getElementById("phase-exercise"),
  phaseConversation: document.getElementById("phase-conversation"),
  exerciseTypeBadge: document.getElementById("exercise-type-badge"),
  exercisePrompt: document.getElementById("exercise-prompt"),
  introCardArea: document.getElementById("intro-card-area"),
  audioChoiceArea: document.getElementById("audio-choice-area"),
  clozeBox: document.getElementById("cloze-box"),
  clozeSentence: document.getElementById("cloze-sentence"),
  btnClozeHint: document.getElementById("btn-cloze-hint"),
  clozeHintText: document.getElementById("cloze-hint-text"),
  targetSentenceBox: document.getElementById("target-sentence-box"),
  audioControls: document.getElementById("audio-controls"),
  btnPlayNormal: document.getElementById("btn-play-normal"),
  btnPlaySlow: document.getElementById("btn-play-slow"),
  btnCantListen: document.getElementById("btn-cant-listen"),
  moldBox: document.getElementById("mold-box"),
  textInputArea: document.getElementById("text-input-area"),
  userAnswer: document.getElementById("user-answer"),
  speechInputArea: document.getElementById("speech-input-area"),
  btnRecord: document.getElementById("btn-record"),
  btnCantSpeak: document.getElementById("btn-cant-speak"),
  speechTranscript: document.getElementById("speech-transcript"),
  exerciseActionsBar: document.getElementById("exercise-actions-bar"),
  btnCheckAnswer: document.getElementById("btn-check-answer"),
  feedbackPanel: document.getElementById("feedback-panel"),
  feedbackTitle: document.getElementById("feedback-title"),
  diffOutput: document.getElementById("diff-output"),
  feedbackExplanation: document.getElementById("feedback-explanation"),
  nativeBox: document.getElementById("native-box"),
  nativeText: document.getElementById("native-text"),
  btnNextExercise: document.getElementById("btn-next-exercise"),
  chatContextEs: document.getElementById("chat-context-es"),
  chatHistory: document.getElementById("chat-history"),
  chatUserInput: document.getElementById("chat-user-input"),
  btnSendChat: document.getElementById("btn-send-chat"),
  chatFeedback: document.getElementById("chat-feedback"),
  btnFinishNode: document.getElementById("btn-finish-node"),
  nbTabBtns: document.querySelectorAll(".nb-tab-btn"),
  nbSearchWrapper: document.getElementById("nb-search-wrapper"),
  nbSearch: document.getElementById("nb-search"),
  notebookEntries: document.getElementById("notebook-entries"),
  reviewContainer: document.getElementById("review-container"),
  wordTooltip: document.getElementById("word-tooltip"),
  guideModal: document.getElementById("guide-modal"),
  guideModalTitle: document.getElementById("guide-modal-title"),
  guideModalBody: document.getElementById("guide-modal-body")
};

document.addEventListener("DOMContentLoaded", () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
      .then((reg) => reg.update())
      .catch(() => {});

    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
  }
  setupTabs();
  setupEventListeners();
  updateBadges();
  renderNotebook();
  renderReviews();
  loadCourse(el.langSelector.value);
});

function setupTabs() {
  el.tabs.forEach(btn => {
    btn.addEventListener("click", () => {
      hideWordTooltip();
      el.tabs.forEach(b => b.classList.remove("active"));
      el.tabContents.forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  el.nbTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      el.nbTabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.notebookTab = btn.dataset.nbtab;
      el.nbSearchWrapper.classList.toggle("hidden", state.notebookTab !== "vocab");
      renderNotebook();
    });
  });
}

async function loadCourse(path) {
  try {
    const sep = path.includes("?") ? "&" : "?";
    const res = await fetch(`${path}${sep}t=${Date.now()}`, { cache: "no-store" });
    state.course = await res.json();
    renderRoadmap();
  } catch (e) {
    el.roadmapContainer.innerHTML = `<p class="empty-state">No se pudo cargar el paquete de idioma (${path}).</p>`;
  }
}

// === GLOSARIO INTERACTIVO CON FONÉTICA DUAL ===
function renderInteractiveSentence(container, sentence, glosario = {}) {
  container.innerHTML = "";
  const parts = sentence.split(/(\s+)/);

  parts.forEach(part => {
    if (/^\s+$/.test(part)) {
      container.appendChild(document.createTextNode(part));
      return;
    }

    const match = part.match(/^([¿?¡!"'«»().,;:]*)(.*?)([¿?¡!"'«»().,;:]*)$/);
    const leadPunct = match ? match[1] : "";
    const coreWord = match ? match[2] : part;
    const trailPunct = match ? match[3] : "";

    if (leadPunct) container.appendChild(document.createTextNode(leadPunct));

    if (coreWord) {
      const span = document.createElement("span");
      span.className = "word-token";
      span.textContent = coreWord;

      const lookupKey = coreWord.toLowerCase();
      const entry = glosario[lookupKey] || null;

      span.addEventListener("click", (e) => {
        e.stopPropagation();
        showWordTooltip(span, entry, coreWord);
      });

      container.appendChild(span);
    }

    if (trailPunct) container.appendChild(document.createTextNode(trailPunct));
  });
}

function showWordTooltip(targetEl, entry, rawWord) {
  document.querySelectorAll(".word-token.active-word").forEach(n => n.classList.remove("active-word"));
  targetEl.classList.add("active-word");

  if (!entry) {
    el.wordTooltip.innerHTML = `<div class="tt-trans">${rawWord}</div><div class="tt-phon">🔊 Escuchando...</div>`;
  } else if (typeof entry === "string") {
    el.wordTooltip.innerHTML = `<div class="tt-trans">${entry}</div>`;
  } else {
    const phonParts = [];
    if (entry.ipa) phonParts.push(entry.ipa);
    if (entry.aprox) phonParts.push(`"${entry.aprox}"`);
    el.wordTooltip.innerHTML = `
      <div class="tt-trans">${entry.traduccion}</div>
      ${phonParts.length ? `<div class="tt-phon">${phonParts.join(" · ")}</div>` : ""}
    `;
  }

  el.wordTooltip.classList.remove("hidden");

  const rect = targetEl.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const clampedX = Math.max(145, Math.min(centerX, window.innerWidth - 145));

  el.wordTooltip.style.left = `${clampedX}px`;
  el.wordTooltip.style.top = `${rect.top - 10}px`;

  speakText(rawWord, 0.9);
}

function hideWordTooltip() {
  el.wordTooltip.classList.add("hidden");
  document.querySelectorAll(".word-token.active-word").forEach(n => n.classList.remove("active-word"));
}

// === RUTA VISUAL ===
function renderRoadmap() {
  el.roadmapContainer.innerHTML = "";
  let foundFirstIncomplete = false;

  state.course.secciones.forEach(sec => {
    const secDiv = document.createElement("div");
    secDiv.innerHTML = `<div class="section-divider">${sec.titulo}</div>`;

    sec.unidades.forEach(unit => {
      const banner = document.createElement("div");
      banner.className = "unit-banner";
      banner.style.background = unit.color || "#3b82f6";
      banner.innerHTML = `
        <div>
          <h2>${unit.titulo}</h2>
          <p>${unit.descripcion}</p>
        </div>
        <button class="btn-guide">📖 Guía</button>
      `;
      banner.querySelector(".btn-guide").addEventListener("click", () => openUnitGuide(unit));
      secDiv.appendChild(banner);

      const pathDiv = document.createElement("div");
      pathDiv.className = "nodes-path";

      unit.nodos.forEach(node => {
        const isCompleted = state.completedNodes.includes(node.id);
        let status = "locked";
        if (isCompleted) {
          status = "completed";
        } else if (!foundFirstIncomplete) {
          status = "current";
          foundFirstIncomplete = true;
        }

        const wrapper = document.createElement("div");
        wrapper.className = "node-wrapper";
        wrapper.innerHTML = `
          ${status === "current" ? `<div class="node-tooltip">EMPEZAR</div>` : ""}
          <button class="node-btn ${status}" ${status === "locked" ? "disabled" : ""}>
            ${status === "completed" ? "✓" : status === "locked" ? "🔒" : node.icono}
          </button>
          <span class="node-label">${node.titulo}</span>
        `;

        if (status !== "locked") {
          wrapper.querySelector(".node-btn").addEventListener("click", () => startNode(unit, node));
        }
        pathDiv.appendChild(wrapper);
      });

      secDiv.appendChild(pathDiv);
    });

    el.roadmapContainer.appendChild(secDiv);
  });
}

function openUnitGuide(unit) {
  saveUnitToNotebook(unit);
  el.guideModalTitle.textContent = `📐 ${unit.titulo}`;
  el.guideModalBody.innerHTML = `
    <p class="highlight-box">${unit.teoria.regla_clave}</p>
    <h4>Verbo Clave: ${unit.teoria.tabla_verbo.infinitivo.toUpperCase()}</h4>
    <table class="conj-table">
      <thead><tr><th>Persona</th><th>Forma</th><th>Ejemplo</th></tr></thead>
      <tbody>
        ${unit.teoria.tabla_verbo.conjugaciones.map(c => `
          <tr>
            <td>${c.persona}</td>
            <td><span class="root-part">${unit.teoria.tabla_verbo.raiz}</span><span class="ending-part">${c.terminacion}</span></td>
            <td>${c.ejemplo}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
    <h4>🔗 Conectores</h4>
    ${unit.teoria.conectores.map(con => `
      <div style="margin-bottom:0.6rem; padding:0.6rem; background:var(--bg); border-radius:8px;">
        <strong style="color:var(--accent);">${con.palabra}</strong> <small style="color:var(--warning);">(${con.funcion})</small>
        <p style="font-size:0.88rem; color:var(--text-muted);">"${con.uso}"</p>
      </div>
    `).join("")}
  `;
  el.guideModal.classList.remove("hidden");
}

// === GUARDADO AUTOMÁTICO EN CUADERNO VIVO (GRAMÁTICA + VOCABULARIO) ===
function saveUnitToNotebook(unit) {
  const exists = state.notebook.some(item => item.id === unit.id && item.idioma === state.course.idioma_nombre);
  if (!exists) {
    state.notebook.push({
      id: unit.id,
      idioma: state.course.idioma_nombre,
      langCode: state.course.idioma_codigo,
      titulo: unit.titulo,
      teoria: unit.teoria
    });
    localStorage.setItem("lc_notebook", JSON.stringify(state.notebook));
  }

  // Si la unidad tiene vocabulario estructurado, añadirlo también
  if (Array.isArray(unit.vocabulario)) {
    unit.vocabulario.forEach(v => saveVocabItem(v));
  }
  updateBadges();
  renderNotebook();
}

function saveVocabItem(item) {
  if (!item || !item.palabra) return;
  const key = `${state.course.idioma_codigo}::${item.palabra.toLowerCase()}`;
  const exists = state.vocabList.some(v => v.key === key);
  if (!exists) {
    state.vocabList.unshift({
      key,
      idioma: state.course.idioma_nombre,
      langCode: state.course.idioma_codigo,
      palabra: item.palabra,
      traduccion: item.traduccion || "",
      ipa: item.ipa || "",
      aprox: item.aprox || "",
      categoria: item.categoria || "Vocabulario",
      ejemplo: item.ejemplo || "",
      ejemplo_es: item.ejemplo_es || ""
    });
    localStorage.setItem("lc_vocab", JSON.stringify(state.vocabList));
    updateBadges();
    renderNotebook();
  }
}

function startNode(unit, node) {
  saveUnitToNotebook(unit);
  state.activeUnit = unit;
  state.activeNode = node;
  state.currentExerciseIndex = 0;

  document.getElementById("path-view").classList.remove("active");
  el.mainTabs.classList.add("hidden");
  el.activeLessonView.classList.remove("hidden");

  if (node.tipo === "conversacion") {
    updateProgressBar(1, 1);
    startConversationPhase();
  } else {
    el.phaseConversation.classList.add("hidden");
    el.phaseExercise.classList.remove("hidden");
    renderCurrentExercise();
  }
}

function exitLesson() {
  hideWordTooltip();
  stopSpeechRecognition();
  window.speechSynthesis.cancel();
  el.activeLessonView.classList.add("hidden");
  el.mainTabs.classList.remove("hidden");
  document.getElementById("path-view").classList.add("active");
  renderRoadmap();
}

function updateProgressBar(current, total) {
  const pct = Math.round((current / total) * 100);
  el.lessonProgressFill.style.width = `${pct}%`;
  el.lessonStepLabel.textContent = `${current}/${total}`;
}

// === RENDERIZADO DE TODOS LOS TIPOS DE EJERCICIO (A0 -> INTERMEDIO) ===
function renderCurrentExercise() {
  hideWordTooltip();
  stopSpeechRecognition();
  const list = state.activeNode.ejercicios;
  const ex = list[state.currentExerciseIndex];
  state.clozeHintLevel = 0;

  updateProgressBar(state.currentExerciseIndex + 1, list.length);
  el.feedbackPanel.classList.add("hidden");
  el.exerciseActionsBar.classList.remove("hidden");
  el.btnCheckAnswer.classList.remove("hidden");
  el.userAnswer.value = "";
  state.spokenText = "";
  el.speechTranscript.textContent = "Pulsa el micrófono y repite la frase en voz alta...";

  // Ocultar todos los bloques antes de mostrar los necesarios
  el.introCardArea.classList.add("hidden");
  el.audioChoiceArea.classList.add("hidden");
  el.clozeBox.classList.add("hidden");
  el.targetSentenceBox.classList.add("hidden");
  el.audioControls.classList.add("hidden");
  el.moldBox.classList.add("hidden");
  el.textInputArea.classList.add("hidden");
  el.speechInputArea.classList.add("hidden");

  // 1. A0: ANCLAJE SENSORIAL (INTRO CONCEPTO + FONÉTICA)
  if (ex.tipo === "intro_concepto") {
    saveVocabItem(ex);
    el.exerciseTypeBadge.textContent = "🌱 Nueva Pieza + Fonética";
    el.exercisePrompt.textContent = "Escucha, observa cómo suena y guárdala mentalmente antes de practicar:";
    el.exerciseActionsBar.classList.add("hidden");
    el.introCardArea.classList.remove("hidden");

    el.introCardArea.innerHTML = `
      <div class="intro-emoji">${ex.icono || "✨"}</div>
      <div class="intro-word">${ex.palabra}</div>
      <div class="intro-translation">${ex.traduccion}</div>
      <div class="phonetic-pill">
        <span class="ipa-code">${ex.ipa || ""}</span>
        <span>·</span>
        <span class="aprox-sound">Suena: "${ex.aprox || ex.palabra}"</span>
      </div>
      <div class="audio-bar" style="justify-content:center;">
        <button id="btn-intro-normal" class="btn-secondary">🔊 Escuchar</button>
        <button id="btn-intro-slow" class="btn-secondary">🐢 Despacio</button>
      </div>
      ${ex.nota_fonetica ? `<div class="intro-note">🗣️ <strong>Clave de pronunciación:</strong> ${ex.nota_fonetica}</div>` : ""}
      ${ex.ejemplo ? `
        <div class="intro-example">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
            <div>
              <strong>En contexto:</strong> ${ex.ejemplo}<br/>
              <small style="color:var(--text-muted);">${ex.ejemplo_es || ""}</small>
            </div>
            <button id="btn-intro-example-audio" class="btn-audio-mini">🔊</button>
          </div>
        </div>
      ` : ""}
      <button id="btn-intro-continue" class="btn-primary" style="width:100%;">Guardada en Cuaderno · Continuar →</button>
    `;

    document.getElementById("btn-intro-normal").addEventListener("click", () => speakText(ex.palabra, 0.95));
    document.getElementById("btn-intro-slow").addEventListener("click", () => speakText(ex.palabra, 0.65));
    const exBtn = document.getElementById("btn-intro-example-audio");
    if (exBtn) exBtn.addEventListener("click", () => speakText(ex.ejemplo, 0.92));
    document.getElementById("btn-intro-continue").addEventListener("click", nextExercise);

    speakText(ex.palabra, 0.95);
  }
  // 2. A0: DISCRIMINACIÓN AUDITIVA PURA
  else if (ex.tipo === "oido_concepto") {
    el.exerciseTypeBadge.textContent = "👂 Oído Puro (Sin Texto)";
    el.exercisePrompt.textContent = ex.prompt;
    el.btnCheckAnswer.classList.add("hidden");

    if (state.cantListenMode) {
      el.moldBox.innerHTML = `🔇 Modo silencio · Palabra: <strong>${ex.audio_texto}</strong> (${ex.ipa || ""} · "${ex.aprox || ""}")`;
      el.moldBox.classList.remove("hidden");
    } else {
      el.audioControls.classList.remove("hidden");
      speakText(ex.audio_texto, 0.95);
    }

    el.audioChoiceArea.classList.remove("hidden");
    el.audioChoiceArea.innerHTML = ex.opciones.map((op, idx) => `
      <button class="choice-card" data-idx="${idx}">
        <span class="choice-emoji">${op.icono}</span>
        <span class="choice-label">${op.etiqueta}</span>
      </button>
    `).join("");

    el.audioChoiceArea.querySelectorAll(".choice-card").forEach(btn => {
      btn.addEventListener("click", () => handleAudioChoice(ex, Number(btn.dataset.idx)));
    });
  }
  // 3. A0: HUECO ACTIVO (CLOZE) CON PISTA PROGRESIVA
  else if (ex.tipo === "hueco_activo") {
    el.exerciseTypeBadge.textContent = "🧩 Hueco Activo (Memoria)";
    el.exercisePrompt.textContent = ex.prompt;
    el.clozeBox.classList.remove("hidden");
    el.clozeHintText.textContent = "";
    el.clozeSentence.innerHTML = ex.frase_con_hueco.replace("___", `<span class="cloze-blank">_____</span>`);
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = "Escribe solo la palabra que falta (o la frase entera)...";
  }
  // 4. TRADUCCIÓN DESDE IDIOMA OBJETIVO (CON GLOSARIO FONÉTICO)
  else if (ex.tipo === "traduccion_lectura") {
    el.exerciseTypeBadge.textContent = "📖 Comprensión y Traducción";
    el.exercisePrompt.textContent = "Traduce al español (pulsa cualquier palabra para ver traducción + fonética):";
    el.targetSentenceBox.classList.remove("hidden");
    renderInteractiveSentence(el.targetSentenceBox, ex.frase_objetivo, ex.glosario);
    el.audioControls.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = "Escribe la traducción en español...";
    speakText(ex.frase_objetivo, 1.0);
  }
  // 5. DICTADO AUDITIVO
  else if (ex.tipo === "dictado") {
    if (state.cantListenMode) {
      el.exerciseTypeBadge.textContent = "🔇 Modo Silencio";
      el.exercisePrompt.textContent = `Audio desactivado. Completa la frase en ${state.course.idioma_nombre}:`;
      el.moldBox.textContent = `Pista: ${ex.solucion.replace(/[a-záéíóú]/gi, "_")}`;
      el.moldBox.classList.remove("hidden");
      el.textInputArea.classList.remove("hidden");
    } else {
      el.exerciseTypeBadge.textContent = "🎧 Dictado Auditivo";
      el.exercisePrompt.textContent = `Escucha y escribe exactamente lo que oyes en ${state.course.idioma_nombre}:`;
      el.audioControls.classList.remove("hidden");
      el.textInputArea.classList.remove("hidden");
      el.userAnswer.placeholder = `Escribe en ${state.course.idioma_nombre}...`;
      speakText(ex.audio_texto, 1.0);
    }
  }
  // 6. PRONUNCIACIÓN ACTIVA
  else if (ex.tipo === "pronunciacion") {
    el.targetSentenceBox.classList.remove("hidden");
    renderInteractiveSentence(el.targetSentenceBox, ex.audio_texto, ex.glosario);
    if (!state.cantListenMode) el.audioControls.classList.remove("hidden");

    if (state.cantSpeakMode) {
      el.exerciseTypeBadge.textContent = "🙊 Modo Sin Voz";
      el.exercisePrompt.textContent = `Micrófono desactivado. Escribe de memoria la frase en ${state.course.idioma_nombre}:`;
      el.textInputArea.classList.remove("hidden");
    } else {
      el.exerciseTypeBadge.textContent = "🎙️ Pronunciación Activa";
      el.exercisePrompt.textContent = "Pulsa cualquier palabra para oírla y ver su fonética; luego repite la frase en voz alta:";
      el.speechInputArea.classList.remove("hidden");
    }
  }
  // 7. CONSTRUCCIÓN POR MOLDE
  else if (ex.tipo === "molde") {
    el.exerciseTypeBadge.textContent = "🧩 Construcción por Molde";
    el.exercisePrompt.textContent = ex.prompt;
    el.moldBox.textContent = `Estructura: ${ex.molde}`;
    el.moldBox.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = `Construye la frase en ${state.course.idioma_nombre}...`;
  }
}

// Manejo de elección auditiva A0
function handleAudioChoice(ex, pickedIndex) {
  const buttons = el.audioChoiceArea.querySelectorAll(".choice-card");
  const picked = ex.opciones[pickedIndex];

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (ex.opciones[idx].correcta) btn.classList.add("correct-pick");
    else if (idx === pickedIndex) btn.classList.add("wrong-pick");
  });

  el.feedbackPanel.classList.remove("hidden", "correct", "incorrect");
  el.nativeBox.classList.add("hidden");

  if (picked.correcta) {
    el.feedbackPanel.classList.add("correct");
    el.feedbackTitle.textContent = "✅ ¡Oído afinado!";
  } else {
    el.feedbackPanel.classList.add("incorrect");
    el.feedbackTitle.textContent = "❌ Casi — Revisa el sonido:";
    addToReviewQueue({
      prompt: `¿Qué significa "${ex.audio_texto}"?`,
      solucion: `${ex.audio_texto} = ${ex.opciones.find(o => o.correcta).etiqueta}`,
      explicacion_error: ex.explicacion_error
    });
  }

  el.diffOutput.innerHTML = `<strong>${ex.audio_texto}</strong> · <span class="ipa-code">${ex.ipa || ""}</span> · <span class="aprox-sound">"${ex.aprox || ""}"</span>`;
  el.feedbackExplanation.textContent = ex.explicacion_error || "";
}

// Pista progresiva para Hueco Activo
function showClozeHint() {
  const ex = state.activeNode.ejercicios[state.currentExerciseIndex];
  const target = ex.palabra_objetivo || "";
  state.clozeHintLevel++;

  if (state.clozeHintLevel === 1) {
    el.clozeHintText.textContent = `Empieza por "${target[0]}" (${target.length} caracteres).`;
  } else if (state.clozeHintLevel === 2) {
    el.clozeHintText.textContent = `Suena como "${ex.aprox || target}" (${ex.ipa || ""}).`;
    speakText(target, 0.8);
  } else {
    el.clozeHintText.textContent = `Pista completa: "${target}"`;
  }
}

function getCurrentAudioText(ex) {
  return ex.audio_texto || ex.frase_objetivo || ex.palabra || ex.solucion;
}

window.speakCustom = function(text, langCode, rate = 0.92) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = langCode || (state.course ? state.course.idioma_codigo : "en-GB");
  u.rate = rate;
  window.speechSynthesis.speak(u);
};

function speakText(text, rate = 1.0) {
  if (state.cantListenMode || !("speechSynthesis" in window)) return;
  window.speakCustom(text, state.course.idioma_codigo, rate);
}

function toggleSpeechRecognition() {
  if (state.isRecording) { stopSpeechRecognition(); return; }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    el.speechTranscript.innerHTML = `<span style="color:var(--error)">⚠️ Navegador sin soporte de voz. Pulsa "No puedo hablar ahora".</span>`;
    return;
  }
  try {
    if (state.activeRecognition) state.activeRecognition.abort();
    const rec = new SR();
    state.activeRecognition = rec;
    rec.lang = state.course.idioma_codigo;
    rec.interimResults = true;
    rec.onstart = () => {
      state.isRecording = true;
      el.btnRecord.classList.add("recording");
      el.btnRecord.textContent = "🛑 Escuchando...";
      el.speechTranscript.textContent = "Habla ahora...";
    };
    rec.onresult = (e) => {
      let t = "";
      for (let i = e.resultIndex; i < e.results.length; i++) t += e.results[i][0].transcript;
      state.spokenText = t;
      el.speechTranscript.textContent = `Captado: "${t}"`;
    };
    rec.onerror = (e) => {
      state.isRecording = false;
      el.btnRecord.classList.remove("recording");
      el.btnRecord.textContent = "🎤 Reintentar Micrófono";
      el.speechTranscript.textContent = `Error (${e.error}). Usa 'No puedo hablar ahora' si persiste.`;
    };
    rec.onend = () => {
      state.isRecording = false;
      el.btnRecord.classList.remove("recording");
      el.btnRecord.textContent = "🎤 Pulsar y Hablar";
    };
    rec.start();
  } catch (e) {
    state.isRecording = false;
  }
}

function stopSpeechRecognition() {
  if (state.activeRecognition) { try { state.activeRecognition.abort(); } catch (e) {} state.activeRecognition = null; }
  state.isRecording = false;
  el.btnRecord.classList.remove("recording");
  el.btnRecord.textContent = "🎤 Pulsar y Hablar";
}

function normalize(str) {
  let s = str
    .toLowerCase()
    .replace(/[’']/g, "'")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const contractions = {
    "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is",
    "it's": "it is", "we're": "we are", "they're": "they are",
    "don't": "do not", "doesn't": "does not", "didn't": "did not",
    "can't": "cannot", "won't": "will not", "isn't": "is not", "aren't": "are not"
  };

  Object.entries(contractions).forEach(([shortForm, fullForm]) => {
    s = s.replace(new RegExp(`\\b${shortForm}\\b`, "g"), fullForm);
  });

  return s.replace(/[¿?¡!.,;:']/g, "").replace(/\s+/g, " ").trim();
}

function computeWordDiff(userStr, solStr) {
  const userWords = userStr.trim().split(/\s+/);
  const solWords = solStr.trim().split(/\s+/);
  const m = userWords.length, n = solWords.length;

  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = normalize(userWords[i - 1]) === normalize(solWords[j - 1])
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }

  let i = m, j = n;
  const userTokens = [], missingWords = [], extraWords = [];

  while (i > 0 && j > 0) {
    if (normalize(userWords[i - 1]) === normalize(solWords[j - 1])) {
      userTokens.unshift({ word: userWords[i - 1], status: "ok" });
      i--; j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      userTokens.unshift({ word: userWords[i - 1], status: "extra" });
      extraWords.unshift(userWords[i - 1]);
      i--;
    } else {
      missingWords.unshift(solWords[j - 1]);
      j--;
    }
  }
  while (i > 0) { userTokens.unshift({ word: userWords[i - 1], status: "extra" }); extraWords.unshift(userWords[i - 1]); i--; }
  while (j > 0) { missingWords.unshift(solWords[j - 1]); j--; }

  return { userTokens, missingWords, extraWords, matchedCount: dp[m][n] };
}

function buildSmartDiagnosis(rawInput, bestSol, diff, ex) {
  const notes = [];
  const userNorm = normalize(rawInput);
  const solNorm = normalize(bestSol);
  const userNormWords = userNorm.split(" ");
  const solNormWords = solNorm.split(" ");

  const cleanMissing = diff.missingWords.map(w => w.replace(/[¿?¡!.,;:]/g, ""));
  const cleanExtra = diff.extraWords.map(w => w.replace(/[¿?¡!.,;:]/g, ""));

  if ((userNorm.includes("going to") || /\b\w+ing\b/.test(userNorm)) && !solNorm.includes("going to") && !/\b\w+ing\b/.test(solNorm)) {
    notes.push("⏱️ <strong>Tiempo verbal:</strong> Has usado futuro/continuo (<code>going to</code> o <code>-ing</code>), mientras que esta frase pide <strong>Presente Simple</strong>.");
  }

  if (state.course.idioma_codigo.startsWith("en") && ex.tipo !== "hueco_activo") {
    ["i", "you", "he", "she", "it", "we", "they"].forEach(p => {
      const expected = solNormWords.filter(w => w === p).length;
      const actual = userNormWords.filter(w => w === p).length;
      if (expected > 0 && actual === 0) {
        notes.push(`👤 <strong>Sujeto omitido:</strong> En inglés es obligatorio poner el pronombre <code>${p === "i" ? "I" : p}</code>.`);
      } else if (expected > actual && actual > 0) {
        notes.push(`👤 <strong>Segunda cláusula:</strong> Pusiste <code>${p === "i" ? "I" : p}</code> una vez, pero falta repetirlo en la otra parte de la frase.`);
      }
    });
  }

  if (cleanMissing.length > 0 && cleanMissing.length === cleanExtra.length &&
      cleanMissing.map(normalize).sort().join("|") === cleanExtra.map(normalize).sort().join("|")) {
    notes.push("🔀 <strong>Orden de palabras:</strong> Tienes las palabras correctas, pero cambia su posición.");
  } else {
    if (cleanMissing.length > 0) notes.push(`🧩 <strong>Te faltó incluir:</strong> <code>${cleanMissing.join(", ")}</code>`);
    if (cleanExtra.length > 0) notes.push(`✏️ <strong>Sobra o difiere:</strong> <code>${cleanExtra.join(", ")}</code>`);
  }

  const generalRule = ex.nota_gramatical || ex.explicacion_error;
  let html = `<ul class="diag-list">${notes.map(n => `<li>${n}</li>`).join("")}</ul>`;
  if (generalRule) html += `<div class="rule-ref">📌 <strong>Referencia:</strong> ${generalRule}</div>`;
  return html;
}

function checkAnswer() {
  hideWordTooltip();
  stopSpeechRecognition();
  const ex = state.activeNode.ejercicios[state.currentExerciseIndex];
  const isVoice = ex.tipo === "pronunciacion" && !state.cantSpeakMode;
  const rawInput = isVoice ? state.spokenText : el.userAnswer.value;

  if (!rawInput.trim()) return alert("Responde antes de comprobar.");

  const candidates = [ex.solucion, ...(ex.soluciones_alternativas || [])];
  if (ex.tipo === "hueco_activo" && ex.palabra_objetivo) {
    candidates.unshift(ex.palabra_objetivo);
  }

  const userNorm = normalize(rawInput);
  const matchedCandidate = candidates.find(cand => normalize(cand) === userNorm);

  el.btnCheckAnswer.classList.add("hidden");
  el.feedbackPanel.classList.remove("hidden", "correct", "incorrect");

  if (matchedCandidate) {
    el.feedbackPanel.classList.add("correct");
    el.feedbackTitle.textContent = "✅ ¡Exacto!";
    el.diffOutput.innerHTML = `<span class="word-ok">${ex.solucion}</span>`;
    el.feedbackExplanation.innerHTML = ex.nota_gramatical || ex.explicacion_error || "Respuesta correcta.";
    if (ex.tipo === "hueco_activo") speakText(ex.solucion, 0.95);
  } else {
    const compareTarget = ex.tipo === "hueco_activo" && rawInput.trim().split(/\s+/).length <= 2
      ? (ex.palabra_objetivo || ex.solucion)
      : ex.solucion;

    const bestDiff = computeWordDiff(rawInput, compareTarget);
    const userHtml = bestDiff.userTokens
      .map(t => `<span class="${t.status === "ok" ? "word-ok" : "word-err"}">${t.word}</span>`)
      .join(" ");

    el.feedbackPanel.classList.add("incorrect");
    el.feedbackTitle.textContent = "❌ Diagnóstico de tu respuesta:";
    el.diffOutput.innerHTML = `
      <div><strong>Tu respuesta:</strong> ${userHtml}</div>
      <div style="margin-top:6px;"><strong>Solución esperada:</strong> <span class="word-ok">${ex.solucion}</span></div>
    `;
    el.feedbackExplanation.innerHTML = buildSmartDiagnosis(rawInput, compareTarget, bestDiff, ex);
    addToReviewQueue(ex);
  }

  if (ex.version_nativa) {
    el.nativeBox.classList.remove("hidden");
    el.nativeText.textContent = ex.version_nativa;
  } else {
    el.nativeBox.classList.add("hidden");
  }
}

function addToReviewQueue(ex) {
  if (!state.reviewQueue.some(item => item.solucion === ex.solucion)) {
    state.reviewQueue.push({
      prompt: ex.prompt || ex.frase_objetivo || "Construye esta frase:",
      solucion: ex.solucion,
      explicacion: ex.nota_gramatical || ex.explicacion_error || ""
    });
    localStorage.setItem("lc_reviews", JSON.stringify(state.reviewQueue));
    updateBadges();
    renderReviews();
  }
}

function nextExercise() {
  if (state.currentExerciseIndex + 1 < state.activeNode.ejercicios.length) {
    state.currentExerciseIndex++;
    renderCurrentExercise();
  } else {
    completeCurrentNode();
  }
}

function startConversationPhase() {
  el.phaseExercise.classList.add("hidden");
  el.phaseConversation.classList.remove("hidden");
  el.chatFeedback.classList.add("hidden");
  el.btnFinishNode.classList.add("hidden");

  const conv = state.activeNode.conversacion;
  el.chatContextEs.textContent = conv.contexto_es || "Responde usando las estructuras de la unidad.";

  el.chatHistory.innerHTML = "";
  const botBubble = document.createElement("div");
  botBubble.className = "chat-msg bot";
  renderInteractiveSentence(botBubble, conv.pregunta_inicial, conv.glosario || {});
  el.chatHistory.appendChild(botBubble);

  speakText(conv.pregunta_inicial, 1.0);
}

function handleChatSubmit() {
  const msg = el.chatUserInput.value.trim();
  if (!msg) return;
  el.chatHistory.innerHTML += `<div class="chat-msg user">${msg}</div>`;
  el.chatUserInput.value = "";

  const conv = state.activeNode.conversacion;
  const usedConnector = state.activeUnit.teoria.conectores.some(c => normalize(msg).includes(normalize(c.palabra)));

  setTimeout(() => {
    el.chatHistory.innerHTML += `<div class="chat-msg bot">${conv.respuesta_bot}</div>`;
    el.chatFeedback.classList.remove("hidden");
    el.chatFeedback.innerHTML = `
      ${usedConnector ? "✅ Has usado un conector de la unidad para dar cohesión." : "💡 Consejo: Puedes enriquecer tu frase usando conectores como: <strong>" + state.activeUnit.teoria.conectores.map(c => c.palabra).join(", ") + "</strong>"}<br/><br/>
      <strong>Cómo lo diría un nativo:</strong> "${conv.ejemplo_nativo}"
    `;
    el.btnFinishNode.classList.remove("hidden");
  }, 350);
}

function completeCurrentNode() {
  if (!state.completedNodes.includes(state.activeNode.id)) {
    state.completedNodes.push(state.activeNode.id);
    localStorage.setItem("lc_completed", JSON.stringify(state.completedNodes));
  }
  exitLesson();
}

// === RENDERIZADO DEL CUADERNO VIVO ORGANIZADO ===
function renderNotebook() {
  // 1. PESTAÑA VOCABULARIO (Traducción + Doble Fonética + Frase Sencilla + Audio)
  if (state.notebookTab === "vocab") {
    const query = state.notebookSearch.toLowerCase().trim();
    const filtered = state.vocabList.filter(v =>
      !query ||
      v.palabra.toLowerCase().includes(query) ||
      v.traduccion.toLowerCase().includes(query) ||
      (v.aprox && v.aprox.toLowerCase().includes(query))
    );

    if (!filtered.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">${query ? "No hay palabras que coincidan con tu búsqueda." : "Empieza la Unidad 0 para ir llenando tu diccionario personal con fonética y ejemplos."}</p>`;
      return;
    }

    el.notebookEntries.innerHTML = filtered.map(v => `
      <div class="vocab-card">
        <div class="vocab-top">
          <div>
            <span class="tag">${v.idioma} · ${v.categoria}</span>
            <div class="vocab-word">${v.palabra} <span class="vocab-trans">— ${v.traduccion}</span></div>
          </div>
          <button class="btn-audio-mini" title="Escuchar palabra" onclick="speakCustom('${v.palabra.replace(/'/g, "\\'")}', '${v.langCode}', 0.9)">🔊</button>
        </div>

        <div class="vocab-phon-row">
          ${v.ipa ? `<span class="ipa-code">AFI: ${v.ipa}</span>` : ""}
          ${v.aprox ? `<span class="aprox-sound">Suena: "${v.aprox}"</span>` : ""}
        </div>

        ${v.ejemplo ? `
          <div class="vocab-example">
            <div>
              <strong>${v.ejemplo}</strong><br/>
              <small style="color:var(--text-muted);">${v.ejemplo_es || ""}</small>
            </div>
            <button class="btn-audio-mini" title="Escuchar frase" onclick="speakCustom('${v.ejemplo.replace(/'/g, "\\'")}', '${v.langCode}', 0.92)">🔊</button>
          </div>
        ` : ""}
      </div>
    `).join("");
    return;
  }

  // 2. PESTAÑA GRAMÁTICA Y VERBOS
  if (state.notebookTab === "grammar") {
    if (!state.notebook.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">Abre la 📖 Guía de cualquier unidad o empieza una lección para guardar sus reglas y conjugaciones.</p>`;
      return;
    }
    el.notebookEntries.innerHTML = state.notebook.map(entry => `
      <div class="vocab-card">
        <span class="tag">${entry.idioma}</span>
        <h3 style="margin-bottom:0.5rem;">${entry.titulo}</h3>
        <p class="highlight-box">${entry.teoria.regla_clave}</p>
        <p><strong>Verbo clave:</strong> ${entry.teoria.tabla_verbo.infinitivo}</p>
        <table class="conj-table">
          <tbody>
            ${entry.teoria.tabla_verbo.conjugaciones.map(c => `
              <tr>
                <td>${c.persona}</td>
                <td><span class="root-part">${entry.teoria.tabla_verbo.raiz}</span><span class="ending-part">${c.terminacion}</span></td>
                <td>${c.ejemplo}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `).join("");
    return;
  }

  // 3. PESTAÑA CONECTORES
  if (state.notebookTab === "connectors") {
    const allConnectors = [];
    state.notebook.forEach(entry => {
      (entry.teoria.conectores || []).forEach(c => allConnectors.push({ ...c, idioma: entry.idioma, langCode: entry.langCode || "en-GB" }));
    });

    if (!allConnectors.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">Aún no has desbloqueado conectores.</p>`;
      return;
    }

    el.notebookEntries.innerHTML = allConnectors.map(c => `
      <div class="vocab-card">
        <div class="vocab-top">
          <div>
            <span class="tag">${c.idioma} · ${c.funcion}</span>
            <div class="vocab-word" style="color:var(--accent);">${c.palabra}</div>
          </div>
          <button class="btn-audio-mini" onclick="speakCustom('${c.palabra.replace(/'/g, "\\'")}', '${c.langCode}', 0.9)">🔊</button>
        </div>
        <div class="vocab-example" style="margin-top:0.5rem;">
          <span>"${c.uso}"</span>
          <button class="btn-audio-mini" onclick="speakCustom('${c.uso.replace(/'/g, "\\'")}', '${c.langCode}', 0.92)">🔊</button>
        </div>
      </div>
    `).join("");
  }
}

function renderReviews() {
  if (!state.reviewQueue.length) {
    el.reviewContainer.innerHTML = `<p class="empty-state">No tienes errores pendientes. ¡Buen trabajo!</p>`;
    return;
  }
  el.reviewContainer.innerHTML = state.reviewQueue.map((item, idx) => `
    <div class="vocab-card">
      <p><strong>Reto:</strong> ${item.prompt}</p>
      <details style="margin-top:0.6rem;">
        <summary style="cursor:pointer; color: var(--accent);">Ver solución</summary>
        <p style="margin-top:0.4rem; color: var(--success); font-weight:700;">${item.solucion}</p>
        <p style="font-size:0.88rem; color: var(--text-muted);">${item.explicacion}</p>
      </details>
      <button class="btn-outline btn-sm" style="margin-top:0.6rem;" onclick="removeReview(${idx})">✓ Dominada</button>
    </div>
  `).join("");
}

window.removeReview = (idx) => {
  state.reviewQueue.splice(idx, 1);
  localStorage.setItem("lc_reviews", JSON.stringify(state.reviewQueue));
  updateBadges();
  renderReviews();
};

function updateBadges() {
  document.getElementById("btn-force-update")?.addEventListener("click", async () => {
    if ("caches" in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
    if ("serviceWorker" in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.update()));
    }
    window.location.replace(`${window.location.pathname}?r=${Date.now()}`);
  });
  el.notebookCount.textContent = state.vocabList.length + state.notebook.length;
  el.reviewCount.textContent = state.reviewQueue.length;
}

function setupEventListeners() {
  document.addEventListener("click", hideWordTooltip);
  el.langSelector.addEventListener("change", () => loadCourse(el.langSelector.value));

  el.nbSearch.addEventListener("input", (e) => {
    state.notebookSearch = e.target.value;
    renderNotebook();
  });

  document.getElementById("btn-exit-lesson").addEventListener("click", exitLesson);
  el.btnPlayNormal.addEventListener("click", () => {
    const ex = state.activeNode.ejercicios[state.currentExerciseIndex];
    speakText(getCurrentAudioText(ex), 1.0);
  });
  el.btnPlaySlow.addEventListener("click", () => {
    const ex = state.activeNode.ejercicios[state.currentExerciseIndex];
    speakText(getCurrentAudioText(ex), 0.72);
  });
  el.btnCantListen.addEventListener("click", () => { state.cantListenMode = true; window.speechSynthesis.cancel(); renderCurrentExercise(); });
  el.btnCantSpeak.addEventListener("click", () => { state.cantSpeakMode = true; stopSpeechRecognition(); renderCurrentExercise(); });
  el.btnClozeHint.addEventListener("click", showClozeHint);
  el.btnRecord.addEventListener("click", toggleSpeechRecognition);
  el.btnCheckAnswer.addEventListener("click", checkAnswer);
  el.btnNextExercise.addEventListener("click", nextExercise);
  el.btnSendChat.addEventListener("click", handleChatSubmit);
  el.btnFinishNode.addEventListener("click", completeCurrentNode);

  document.getElementById("btn-toggle-notebook-peek").addEventListener("click", () => openUnitGuide(state.activeUnit));
  document.getElementById("btn-close-guide").addEventListener("click", () => el.guideModal.classList.add("hidden"));

  document.getElementById("btn-clear-data").addEventListener("click", () => {
    if (confirm("¿Reiniciar todo el progreso, vocabulario y cuaderno?")) {
      localStorage.clear();
      state.completedNodes = [];
      state.notebook = [];
      state.vocabList = [];
      state.reviewQueue = [];
      updateBadges();
      renderNotebook();
      renderReviews();
      renderRoadmap();
    }
  });
}