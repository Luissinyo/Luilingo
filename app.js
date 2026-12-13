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
  aiKey: localStorage.getItem("lc_gemini_key") || "",
  aiModel: localStorage.getItem("lc_gemini_model") || "gemini-3.5-flash-lite",
  completedNodes: JSON.parse(localStorage.getItem("lc_completed") || "[]"),
  notebook: JSON.parse(localStorage.getItem("lc_notebook") || "[]"),
  vocabList: JSON.parse(localStorage.getItem("lc_vocab") || "[]"),
  reviewQueue: JSON.parse(localStorage.getItem("lc_reviews") || "[]")
};

// Diccionario base de respaldo para explicar sustituciones frecuentes
const CORE_GLOSSARY = {
  "i": "yo", "you": "tú / vosotros", "he": "él", "she": "ella", "it": "ello / esto",
  "we": "nosotros", "they": "ellos", "want": "querer", "wants": "quiere (3ª pers.)",
  "work": "trabajar / trabajo", "works": "trabaja (3ª pers.)", "have": "tener", "has": "tiene (3ª pers.)",
  "walk": "caminar", "walks": "camina (3ª pers.)", "water": "agua", "coffee": "café",
  "today": "hoy", "tomorrow": "mañana", "yesterday": "ayer", "every": "cada", "day": "día",
  "busy": "ocupado/a", "tired": "cansado/a", "late": "tarde", "cold": "frío",
  "although": "aunque", "because": "porque", "so": "así que", "but": "pero",
  "and": "y", "or": "o", "not": "no", "no": "no", "don't": "no (auxiliar presente)",
  "doesn't": "no (auxiliar 3ª pers.)", "didn't": "no (auxiliar pasado)",
  "am": "soy / estoy", "is": "es / está", "are": "eres / estás / son",
  "was": "era / estaba (pasado)", "were": "eras / estaban (pasado)",
  "will": "(auxiliar de futuro)", "can": "poder", "project": "proyecto", "raining": "lloviendo",
  "yo": "I", "tu": "you", "el": "he", "ella": "she", "nosotros": "we", "ellos": "they",
  "agua": "water", "cafe": "coffee", "aunque": "although", "porque": "because", "hoy": "today"
};

const el = {
  langSelector: document.getElementById("language-selector"),
  btnAiSettings: document.getElementById("btn-ai-settings"),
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
  guideModalBody: document.getElementById("guide-modal-body"),
  aiModal: document.getElementById("ai-modal"),
  aiApiKeyInput: document.getElementById("ai-api-key"),
  aiModelSelect: document.getElementById("ai-model-select"),
  aiStatusMsg: document.getElementById("ai-status-msg")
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
  updateAiButtonUI();
  updateBadges();
  renderNotebook();
  renderReviews();
  loadCourse(el.langSelector.value);
});

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function updateAiButtonUI() {
  if (!el.btnAiSettings) return;
  if (state.aiKey) {
    el.btnAiSettings.classList.add("ai-active-btn");
    el.btnAiSettings.textContent = "🤖 IA ✓";
  } else {
    el.btnAiSettings.classList.remove("ai-active-btn");
    el.btnAiSettings.textContent = "⚙️ IA";
  }
}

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
    el.roadmapContainer.innerHTML = `<p class="empty-state">No se pudo cargar el paquete de idioma (${escapeHtml(path)}).</p>`;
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
    el.wordTooltip.innerHTML = `<div class="tt-trans">${escapeHtml(rawWord)}</div><div class="tt-phon">🔊 Escuchando...</div>`;
  } else if (typeof entry === "string") {
    el.wordTooltip.innerHTML = `<div class="tt-trans">${escapeHtml(entry)}</div>`;
  } else {
    const phonParts = [];
    if (entry.ipa) phonParts.push(escapeHtml(entry.ipa));
    if (entry.aprox) phonParts.push(`"${escapeHtml(entry.aprox)}"`);
    el.wordTooltip.innerHTML = `
      <div class="tt-trans">${escapeHtml(entry.traduccion)}</div>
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
    secDiv.innerHTML = `<div class="section-divider">${escapeHtml(sec.titulo)}</div>`;

    sec.unidades.forEach(unit => {
      const banner = document.createElement("div");
      banner.className = "unit-banner";
      banner.style.background = unit.color || "#3b82f6";
      banner.innerHTML = `
        <div>
          <h2>${escapeHtml(unit.titulo)}</h2>
          <p>${escapeHtml(unit.descripcion)}</p>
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
          <span class="node-label">${escapeHtml(node.titulo)}</span>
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
    <p class="highlight-box">${escapeHtml(unit.teoria.regla_clave)}</p>
    <h4>Verbo Clave: ${escapeHtml(unit.teoria.tabla_verbo.infinitivo.toUpperCase())}</h4>
    <table class="conj-table">
      <thead><tr><th>Persona</th><th>Forma</th><th>Ejemplo</th></tr></thead>
      <tbody>
        ${unit.teoria.tabla_verbo.conjugaciones.map(c => `
          <tr>
            <td>${escapeHtml(c.persona)}</td>
            <td><span class="root-part">${escapeHtml(unit.teoria.tabla_verbo.raiz)}</span><span class="ending-part">${escapeHtml(c.terminacion)}</span></td>
            <td>${escapeHtml(c.ejemplo)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
    <h4>🔗 Conectores</h4>
    ${unit.teoria.conectores.map(con => `
      <div style="margin-bottom:0.6rem; padding:0.6rem; background:var(--bg); border-radius:8px;">
        <strong style="color:var(--accent);">${escapeHtml(con.palabra)}</strong> <small style="color:var(--warning);">(${escapeHtml(con.funcion)})</small>
        <p style="font-size:0.88rem; color:var(--text-muted);">"${escapeHtml(con.uso)}"</p>
      </div>
    `).join("")}
  `;
  el.guideModal.classList.remove("hidden");
}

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
  el.btnCheckAnswer.disabled = false;
  el.btnCheckAnswer.textContent = "Comprobar";
  el.userAnswer.value = "";
  state.spokenText = "";
  el.speechTranscript.textContent = "Pulsa el micrófono y repite la frase en voz alta...";

  el.introCardArea.classList.add("hidden");
  el.audioChoiceArea.classList.add("hidden");
  el.clozeBox.classList.add("hidden");
  el.targetSentenceBox.classList.add("hidden");
  el.audioControls.classList.add("hidden");
  el.moldBox.classList.add("hidden");
  el.textInputArea.classList.add("hidden");
  el.speechInputArea.classList.add("hidden");

  if (ex.tipo === "intro_concepto") {
    saveVocabItem(ex);
    el.exerciseTypeBadge.textContent = "🌱 Nueva Pieza + Fonética";
    el.exercisePrompt.textContent = "Escucha, observa cómo suena y guárdala mentalmente antes de practicar:";
    el.exerciseActionsBar.classList.add("hidden");
    el.introCardArea.classList.remove("hidden");

    el.introCardArea.innerHTML = `
      <div class="intro-emoji">${ex.icono || "✨"}</div>
      <div class="intro-word">${escapeHtml(ex.palabra)}</div>
      <div class="intro-translation">${escapeHtml(ex.traduccion)}</div>
      <div class="phonetic-pill">
        <span class="ipa-code">${escapeHtml(ex.ipa || "")}</span>
        <span>·</span>
        <span class="aprox-sound">Suena: "${escapeHtml(ex.aprox || ex.palabra)}"</span>
      </div>
      <div class="audio-bar" style="justify-content:center;">
        <button id="btn-intro-normal" class="btn-secondary">🔊 Escuchar</button>
        <button id="btn-intro-slow" class="btn-secondary">🐢 Despacio</button>
      </div>
      ${ex.nota_fonetica ? `<div class="intro-note">🗣️ <strong>Clave de pronunciación:</strong> ${escapeHtml(ex.nota_fonetica)}</div>` : ""}
      ${ex.ejemplo ? `
        <div class="intro-example">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
            <div>
              <strong>En contexto:</strong> ${escapeHtml(ex.ejemplo)}<br/>
              <small style="color:var(--text-muted);">${escapeHtml(ex.ejemplo_es || "")}</small>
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
  } else if (ex.tipo === "oido_concepto") {
    el.exerciseTypeBadge.textContent = "👂 Oído Puro (Sin Texto)";
    el.exercisePrompt.textContent = ex.prompt;
    el.btnCheckAnswer.classList.add("hidden");

    if (state.cantListenMode) {
      el.moldBox.innerHTML = `🔇 Modo silencio · Palabra: <strong>${escapeHtml(ex.audio_texto)}</strong> (${escapeHtml(ex.ipa || "")} · "${escapeHtml(ex.aprox || "")}")`;
      el.moldBox.classList.remove("hidden");
    } else {
      el.audioControls.classList.remove("hidden");
      speakText(ex.audio_texto, 0.95);
    }

    el.audioChoiceArea.classList.remove("hidden");
    el.audioChoiceArea.innerHTML = ex.opciones.map((op, idx) => `
      <button class="choice-card" data-idx="${idx}">
        <span class="choice-emoji">${op.icono}</span>
        <span class="choice-label">${escapeHtml(op.etiqueta)}</span>
      </button>
    `).join("");

    el.audioChoiceArea.querySelectorAll(".choice-card").forEach(btn => {
      btn.addEventListener("click", () => handleAudioChoice(ex, Number(btn.dataset.idx)));
    });
  } else if (ex.tipo === "hueco_activo") {
    el.exerciseTypeBadge.textContent = "🧩 Hueco Activo (Memoria)";
    el.exercisePrompt.textContent = ex.prompt;
    el.clozeBox.classList.remove("hidden");
    el.clozeHintText.textContent = "";
    el.clozeSentence.innerHTML = escapeHtml(ex.frase_con_hueco).replace("___", `<span class="cloze-blank">_____</span>`);
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = "Escribe solo la palabra que falta (o la frase entera)...";
  } else if (ex.tipo === "traduccion_lectura") {
    el.exerciseTypeBadge.textContent = "📖 Comprensión y Traducción";
    el.exercisePrompt.textContent = "Traduce al español (pulsa cualquier palabra para ver traducción + fonética):";
    el.targetSentenceBox.classList.remove("hidden");
    renderInteractiveSentence(el.targetSentenceBox, ex.frase_objetivo, ex.glosario);
    el.audioControls.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = "Escribe la traducción en español...";
    speakText(ex.frase_objetivo, 1.0);
  } else if (ex.tipo === "dictado") {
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
  } else if (ex.tipo === "pronunciacion") {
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
  } else if (ex.tipo === "molde") {
    el.exerciseTypeBadge.textContent = "🧩 Construcción por Molde";
    el.exercisePrompt.textContent = ex.prompt;
    el.moldBox.textContent = `Estructura: ${ex.molde}`;
    el.moldBox.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = `Construye la frase en ${state.course.idioma_nombre}...`;
  }
}

function handleAudioChoice(ex, pickedIndex) {
  const buttons = el.audioChoiceArea.querySelectorAll(".choice-card");
  const picked = ex.opciones[pickedIndex];

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (ex.opciones[idx].correcta) btn.classList.add("correct-pick");
    else if (idx === pickedIndex) btn.classList.add("wrong-pick");
  });

  el.feedbackPanel.classList.remove("hidden", "correct", "almost", "incorrect");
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

  el.diffOutput.innerHTML = `<strong>${escapeHtml(ex.audio_texto)}</strong> · <span class="ipa-code">${escapeHtml(ex.ipa || "")}</span> · <span class="aprox-sound">"${escapeHtml(ex.aprox || "")}"</span>`;
  el.feedbackExplanation.textContent = ex.explicacion_error || "";
}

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

// =========================================================================
// MOTOR DE EVALUACIÓN PEDAGÓGICA (CAPA 1 LOCAL + CAPA 2 TUTOR IA OPCIONAL)
// =========================================================================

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

function cleanToken(w) {
  return w.replace(/^[¿?¡!"'«»().,;:]+|[¿?¡!"'«»().,;:]+$/g, "");
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

// Busca la traducción de una palabra en el glosario del ejercicio, curso o diccionario base
function lookupMeaning(word, ex) {
  const key = cleanToken(word).toLowerCase();
  if (!key) return null;

  if (ex && ex.glosario && ex.glosario[key]) {
    const entry = ex.glosario[key];
    return typeof entry === "string" ? entry : entry.traduccion;
  }

  const fromVocab = state.vocabList.find(v => v.palabra.toLowerCase() === key);
  if (fromVocab && fromVocab.traduccion) return fromVocab.traduccion;

  if (state.course) {
    for (const sec of state.course.secciones || []) {
      for (const u of sec.unidades || []) {
        const hit = (u.vocabulario || []).find(v => v.palabra.toLowerCase() === key);
        if (hit) return hit.traduccion;
      }
    }
  }

  return CORE_GLOSSARY[key] || null;
}

function formatWordWithMeaning(word, ex) {
  const clean = cleanToken(word);
  const meaning = lookupMeaning(clean, ex);
  return meaning
    ? `<code>${escapeHtml(clean)}</code> (<em>${escapeHtml(meaning)}</em>)`
    : `<code>${escapeHtml(clean)}</code>`;
}

// Alineación LCS por bloques (hunks) para saber exactamente qué sustituyó a qué
function alignWordHunks(userStr, solStr) {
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

  // Reconstruir operaciones elementales
  const ops = [];
  let i = m, j = n;
  while (i > 0 && j > 0) {
    if (normalize(userWords[i - 1]) === normalize(solWords[j - 1])) {
      ops.unshift({ op: "eq", u: userWords[i - 1], s: solWords[j - 1] });
      i--; j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      ops.unshift({ op: "ins", u: userWords[i - 1] });
      i--;
    } else {
      ops.unshift({ op: "del", s: solWords[j - 1] });
      j--;
    }
  }
  while (i > 0) { ops.unshift({ op: "ins", u: userWords[i - 1] }); i--; }
  while (j > 0) { ops.unshift({ op: "del", s: solWords[j - 1] }); j--; }

  // Agrupar inserciones y borrados contiguos en bloques emparejados (replace / extra / missing)
  const hunks = [];
  let curU = [], curS = [];
  const flushDiff = () => {
    if (!curU.length && !curS.length) return;
    if (curU.length && curS.length && normalize(curU.join(" ")) === normalize(curS.join(" "))) {
      hunks.push({ type: "equal", user: curU, sol: curS });
    } else if (curU.length && curS.length) {
      hunks.push({ type: "replace", user: curU, sol: curS });
    } else if (curU.length) {
      hunks.push({ type: "extra", user: curU, sol: [] });
    } else {
      hunks.push({ type: "missing", user: [], sol: curS });
    }
    curU = []; curS = [];
  };

  ops.forEach(item => {
    if (item.op === "eq") {
      flushDiff();
      hunks.push({ type: "equal", user: [item.u], sol: [item.s] });
    } else if (item.op === "ins") {
      curU.push(item.u);
    } else {
      curS.push(item.s);
    }
  });
  flushDiff();

  return { hunks, matchedCount: dp[m][n] };
}

function isMorphologicalVerbPair(uNorm, sNorm) {
  if (sNorm === uNorm + "s" || sNorm === uNorm + "es" || uNorm === sNorm + "s" || uNorm === sNorm + "es") return true;
  const pairs = [
    ["have", "has"], ["do", "does"], ["go", "goes"], ["am", "is"], ["am", "are"],
    ["is", "are"], ["was", "were"], ["do not", "does not"], ["i", "he"], ["he", "she"]
  ];
  return pairs.some(([a, b]) => (uNorm === a && sNorm === b) || (uNorm === b && sNorm === a));
}

function isTypo(uWord, sWord) {
  const u = normalize(uWord);
  const s = normalize(sWord);
  if (!u || !s || u === s) return false;
  if (isMorphologicalVerbPair(u, s)) return false;
  const dist = levenshtein(u, s);
  const maxLen = Math.max(u.length, s.length);
  return (maxLen >= 4 && dist === 1) || (maxLen >= 7 && dist === 2);
}

// CAPA 1: Evaluador Pedagógico Local (devuelve veredicto, HTML de diff y tarjetas de diagnóstico)
function runLocalPedagogicalEval(rawInput, bestSol, ex) {
  const { hunks } = alignWordHunks(rawInput, bestSol);
  const answerLang = ex.tipo === "traduccion_lectura" ? "es" : state.course.idioma_codigo.slice(0, 2);
  const userNorm = normalize(rawInput);
  const solNorm = normalize(bestSol);

  const items = [];
  const diffHtmlParts = [];
  let onlyMinorTypos = true;
  let hasAnyDiff = false;

  // 1. Analizar tiempo verbal global (en inglés)
  if (answerLang === "en") {
    const userHasFuture = /\b(going to|will)\b/.test(userNorm);
    const solHasFuture = /\b(going to|will)\b/.test(solNorm);
    const userHasIng = /\b\w+ing\b/.test(userNorm);
    const solHasIng = /\b\w+ing\b/.test(solNorm);
    const userHasPast = /\b(did|was|were|\w+ed)\b/.test(userNorm) && !/\b(tired|interested|bored)\b/.test(userNorm);
    const solHasPast = /\b(did|was|were|\w+ed)\b/.test(solNorm) && !/\b(tired|interested|bored)\b/.test(solNorm);

    if (userHasFuture && !solHasFuture) {
      items.push({
        cls: "cat-tense",
        badge: "⏱️ Tiempo verbal incorrecto",
        text: "Has expresado <strong>futuro</strong> (<code>going to</code> / <code>will</code>), pero la frase pedía <strong>Presente Simple</strong> para expresar una acción o hecho directo."
      });
      onlyMinorTypos = false;
    } else if (userHasIng && !solHasIng) {
      items.push({
        cls: "cat-tense",
        badge: "⏱️ Tiempo verbal (Continuo vs. Simple)",
        text: "Has usado una forma en <code>-ing</code> (acción en progreso), mientras que aquí corresponde <strong>Presente Simple</strong>."
      });
      onlyMinorTypos = false;
    } else if (userHasPast && !solHasPast) {
      items.push({
        cls: "cat-tense",
        badge: "⏱️ Tiempo verbal (Pasado vs. Presente)",
        text: "Has escrito la oración en <strong>pasado</strong>, pero el enunciado pide <strong>presente</strong>."
      });
      onlyMinorTypos = false;
    }
  }

  // 2. Detectar si es puramente un problema de orden de palabras
  const allExtra = hunks.filter(h => h.type !== "equal").flatMap(h => h.user).map(normalize).filter(Boolean);
  const allMissing = hunks.filter(h => h.type !== "equal").flatMap(h => h.sol).map(normalize).filter(Boolean);
  const isPureOrderError = allExtra.length > 0 && allExtra.length === allMissing.length &&
    [...allExtra].sort().join("|") === [...allMissing].sort().join("|");

  if (isPureOrderError) {
    items.push({
      cls: "cat-grammar",
      badge: "🔀 Orden de palabras",
      text: "Tienes todas las palabras correctas, pero en otro orden. Revisa la posición habitual de sujeto, verbo y complementos."
    });
    onlyMinorTypos = false;
  }

  // 3. Analizar cada bloque emparejado (sustituciones, omisiones y excesos)
  const pronounsEn = ["i", "you", "he", "she", "it", "we", "they"];
  const articlesEn = ["a", "an", "the"];
  const prepsEn = ["to", "in", "on", "at", "for", "of", "with", "from"];

  hunks.forEach(h => {
    if (h.type === "equal") {
      diffHtmlParts.push(h.user.map(w => `<span class="word-ok">${escapeHtml(w)}</span>`).join(" "));
      return;
    }

    hasAnyDiff = true;

    if (h.type === "replace") {
      // Caso 1 a 1: comparación precisa palabra contra palabra
      if (h.user.length === 1 && h.sol.length === 1) {
        const uRaw = h.user[0], sRaw = h.sol[0];
        const uNorm = normalize(uRaw), sNorm = normalize(sRaw);

        if (isTypo(uRaw, sRaw)) {
          diffHtmlParts.push(`<span class="word-typo">${escapeHtml(uRaw)}</span>`);
          items.push({
            cls: "cat-typo",
            badge: "🔤 Pequeña errata de ortografía",
            text: `Has escrito <code>${escapeHtml(cleanToken(uRaw))}</code> en lugar de <code>${escapeHtml(cleanToken(sRaw))}</code>. La idea está bien; solo hay un fallo leve de escritura.`
          });
          return;
        }

        onlyMinorTypos = false;
        diffHtmlParts.push(`<span class="word-err">${escapeHtml(uRaw)}</span>`);
        if (isPureOrderError) return;

        // Calco de negación española: "no" en vez de "don't" / "doesn't"
        if (answerLang === "en" && uNorm === "no" && (sNorm === "do not" || sNorm === "does not")) {
          items.push({
            cls: "cat-grammar",
            badge: "🧱 Negación (calco del español)",
            text: `Has escrito <code>no</code> cuando debe ir <code>${escapeHtml(cleanToken(sRaw))}</code>. En inglés no se niega un verbo con <em>no</em>; se usa el auxiliar <code>don't</code> / <code>doesn't</code> delante del verbo.`
          });
          return;
        }

        // Conjugación 3ª persona -s / irregular
        if (answerLang === "en" && (sNorm === uNorm + "s" || sNorm === uNorm + "es")) {
          items.push({
            cls: "cat-grammar",
            badge: "📐 Conjugación (3ª persona)",
            text: `Has puesto <code>${escapeHtml(cleanToken(uRaw))}</code> cuando correspondía <code>${escapeHtml(cleanToken(sRaw))}</code>. En Presente Simple con <em>he / she / it</em> el verbo lleva <code>-s</code> al final.`
          });
          return;
        }

        if (answerLang === "en" && uNorm === "have" && sNorm === "has") {
          items.push({
            cls: "cat-grammar",
            badge: "📐 Verbo irregular (3ª persona)",
            text: `Has escrito <code>have</code>, pero con <em>he / she / it</em> el verbo <em>to have</em> cambia a <code>has</code>.`
          });
          return;
        }

        // Cambio de pronombre
        if (answerLang === "en" && pronounsEn.includes(uNorm) && pronounsEn.includes(sNorm)) {
          items.push({
            cls: "cat-vocab",
            badge: "👤 Persona gramatical distinta",
            text: `Has usado ${formatWordWithMeaning(uRaw, ex)} cuando la frase pedía ${formatWordWithMeaning(sRaw, ex)}.`
          });
          return;
        }

        // Sustitución léxica general con significado
        items.push({
          cls: "cat-vocab",
          badge: "🔄 Palabra distinta a la esperada",
          text: `Has escrito ${formatWordWithMeaning(uRaw, ex)} en el hueco donde correspondía ${formatWordWithMeaning(sRaw, ex)}.`
        });
      } else {
        // Bloque multipalabra
        onlyMinorTypos = false;
        diffHtmlParts.push(h.user.map(w => `<span class="word-err">${escapeHtml(w)}</span>`).join(" "));
        if (!isPureOrderError) {
          items.push({
            cls: "cat-vocab",
            badge: "🔄 Expresión diferente",
            text: `Has escrito <code>${escapeHtml(h.user.join(" "))}</code> donde el modelo esperado era <code>${escapeHtml(h.sol.join(" "))}</code>.`
          });
        }
      }
    } else if (h.type === "extra") {
      onlyMinorTypos = false;
      diffHtmlParts.push(h.user.map(w => `<span class="word-err">${escapeHtml(w)}</span>`).join(" "));
      if (!isPureOrderError) {
        items.push({
          cls: "cat-grammar",
          badge: "✏️ Sobran palabras",
          text: `Has añadido <code>${escapeHtml(h.user.join(" "))}</code>, que no hace falta en esta estructura.`
        });
      }
    } else if (h.type === "missing") {
      onlyMinorTypos = false;
      if (!isPureOrderError) {
        const missingClean = h.sol.map(cleanToken);
        const firstNorm = normalize(missingClean[0] || "");

        if (answerLang === "en" && missingClean.length === 1 && pronounsEn.includes(firstNorm) && ex.tipo !== "hueco_activo") {
          items.push({
            cls: "cat-grammar",
            badge: "👤 Sujeto obligatorio omitido",
            text: `Te faltó el pronombre ${formatWordWithMeaning(missingClean[0], ex)}. En inglés el sujeto nunca se omite como en español.`
          });
        } else if (answerLang === "en" && missingClean.length === 1 && articlesEn.includes(firstNorm)) {
          items.push({
            cls: "cat-grammar",
            badge: "🧱 Artículo omitido",
            text: `Falta el artículo <code>${escapeHtml(missingClean[0])}</code> delante del sustantivo.`
          });
        } else if (answerLang === "en" && missingClean.length === 1 && prepsEn.includes(firstNorm)) {
          items.push({
            cls: "cat-grammar",
            badge: "🔗 Preposición omitida",
            text: `Falta la preposición <code>${escapeHtml(missingClean[0])}</code> para conectar correctamente la estructura.`
          });
        } else {
          items.push({
            cls: "cat-vocab",
            badge: "🧩 Faltan palabras",
            text: `Te faltó incluir: ${missingClean.map(w => formatWordWithMeaning(w, ex)).join(", ")}.`
          });
        }
      }
    }
  });

  const verdict = !hasAnyDiff ? "correcto" : (onlyMinorTypos ? "casi" : "incorrecto");
  return { verdict, userDiffHtml: diffHtmlParts.join(" "), items };
}

// CAPA 2: Evaluador con Tutor IA (Gemini API - opcional con clave propia)
async function evaluateWithGeminiAI(rawInput, ex) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(state.aiModel)}:generateContent?key=${encodeURIComponent(state.aiKey)}`;

  const systemPrompt = `Eres un profesor experto en adquisición de idiomas que explica errores en español de forma breve, clara, pedagógica y directa.
Evalúa la respuesta de un estudiante de ${state.course.idioma_nombre} (idioma base: español).
Reglas:
1. Si la frase del estudiante es gramaticalmente correcta y transmite exactamente el mismo significado pedido (aunque use sinónimos o una estructura alternativa válida distinta a la solución modelo), marca "veredicto": "correcto".
2. Si solo hay 1 pequeña errata ortográfica sin error de concepto, marca "veredicto": "casi".
3. Si hay fallos de tiempo verbal, vocabulario incorrecto, gramática o faltan ideas, marca "veredicto": "incorrecto" y explica EXACTAMENTE qué escribió el alumno, por qué no encaja (tiempo verbal, significado real de la palabra que usó frente a la pedida, estructura, etc.) y cómo debería ser.
Responde ÚNICAMENTE con JSON válido con esta estructura:
{
  "veredicto": "correcto" | "casi" | "incorrecto",
  "resumen": "Resumen de 1 frase en español",
  "errores": [
    { "categoria": "Tiempo verbal | Vocabulario | Gramática | Ortografía | Orden", "explicacion": "Explicación concreta en español" }
  ],
  "correccion": "Frase corregida manteniendo en lo posible la intención del alumno",
  "version_nativa": "Cómo lo diría un nativo de forma natural"
}`;

  const userPayload = `Tipo de ejercicio: ${ex.tipo}
Consigna dada al alumno: ${ex.prompt || ex.frase_objetivo || ex.audio_texto || ""}
Solución modelo esperada: ${ex.solucion}
Respuesta del alumno: ${rawInput}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\n${userPayload}` }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.2 }
    })
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const cleaned = rawText.replace(/^```json\s*|\s*```$/g, "").trim();
  return JSON.parse(cleaned);
}

// === FASE 3: COMPROBACIÓN Y RENDERIZADO DEL DIAGNÓSTICO ===
async function checkAnswer() {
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
  el.feedbackPanel.classList.remove("hidden", "correct", "almost", "incorrect");

  // Coincidencia exacta inmediata (0 latencia, no gasta API)
  if (matchedCandidate) {
    el.feedbackPanel.classList.add("correct");
    el.feedbackTitle.textContent = "✅ ¡Exacto!";
    el.diffOutput.innerHTML = `<span class="word-ok">${escapeHtml(ex.solucion)}</span>`;
    el.feedbackExplanation.innerHTML = `<div class="diag-card"><div class="diag-item cat-ok"><span class="diag-badge">✓ Dominado</span><div>${escapeHtml(ex.nota_gramatical || ex.explicacion_error || "Estructura y vocabulario correctos.")}</div></div></div>`;
    if (ex.tipo === "hueco_activo") speakText(ex.solucion, 0.95);
    renderNativeBox(ex.version_nativa);
    return;
  }

  // Elegir la alternativa más cercana para el diff visual
  const compareTarget = ex.tipo === "hueco_activo" && rawInput.trim().split(/\s+/).length <= 2
    ? (ex.palabra_objetivo || ex.solucion)
    : candidates.reduce((best, cand) =>
        alignWordHunks(rawInput, cand).matchedCount > alignWordHunks(rawInput, best).matchedCount ? cand : best,
      candidates[0]);

  const localEval = runLocalPedagogicalEval(rawInput, compareTarget, ex);

  // Si el usuario tiene activado el Tutor IA, consultar primero a Gemini para explicación profunda
  if (state.aiKey) {
    el.feedbackTitle.textContent = "🤖 Analizando tu respuesta con Tutor IA...";
    el.diffOutput.innerHTML = `<div><strong>Tu respuesta:</strong> ${escapeHtml(rawInput)}</div>`;
    el.feedbackExplanation.innerHTML = "";
    el.nativeBox.classList.add("hidden");

    try {
      const ai = await evaluateWithGeminiAI(rawInput, ex);
      const verdictClass = ai.veredicto === "correcto" ? "correct" : ai.veredicto === "casi" ? "almost" : "incorrect";
      el.feedbackPanel.classList.add(verdictClass);

      if (ai.veredicto === "correcto") {
        el.feedbackTitle.textContent = "✅ ¡Correcto! (Alternativa válida)";
        el.diffOutput.innerHTML = `
          <div><strong>Tu respuesta:</strong> <span class="word-ok">${escapeHtml(rawInput)}</span></div>
          <div style="margin-top:4px;"><small style="color:var(--text-muted);">Modelo base: ${escapeHtml(ex.solucion)}</small></div>
        `;
      } else {
        el.feedbackTitle.textContent = ai.veredicto === "casi"
          ? "⚠️ ¡Casi! Pequeño detalle a pulir"
          : "❌ Diagnóstico detallado de tus errores:";
        el.diffOutput.innerHTML = `
          <div><strong>Tu respuesta:</strong> ${localEval.userDiffHtml}</div>
          <div style="margin-top:6px;"><strong>Corrección:</strong> <span class="word-ok">${escapeHtml(ai.correccion || ex.solucion)}</span></div>
        `;
        if (ai.veredicto === "incorrecto") addToReviewQueue(ex);
      }

      const cardsHtml = (ai.errores && ai.errores.length)
        ? ai.errores.map(err => {
            const catLow = (err.categoria || "").toLowerCase();
            const cls = catLow.includes("ortog") ? "cat-typo"
              : catLow.includes("tiempo") ? "cat-tense"
              : catLow.includes("vocab") ? "cat-vocab" : "cat-grammar";
            return `<div class="diag-item ${cls}"><span class="diag-badge">${escapeHtml(err.categoria || "Explicación")}</span><div>${escapeHtml(err.explicacion)}</div></div>`;
          }).join("")
        : `<div class="diag-item cat-ok"><span class="diag-badge">Análisis</span><div>${escapeHtml(ai.resumen || "Bien construido.")}</div></div>`;

      const generalRule = ex.nota_gramatical || ex.explicacion_error;
      el.feedbackExplanation.innerHTML = `
        <div class="diag-card">${cardsHtml}</div>
        ${generalRule ? `<div class="rule-ref">📌 <strong>Regla de la unidad:</strong> ${escapeHtml(generalRule)}</div>` : ""}
        <div class="engine-tag">Evaluado por Tutor IA (${escapeHtml(state.aiModel)})</div>
      `;

      renderNativeBox(ai.version_nativa || ex.version_nativa);
      return;
    } catch (err) {
      // Fallo de red o clave -> caer silenciosamente a Capa 1 Local
      console.warn("Tutor IA no disponible, usando motor local:", err);
    }
  }

  // Renderizado de Capa 1 (Motor Pedagógico Local)
  if (localEval.verdict === "casi") {
    el.feedbackPanel.classList.add("almost");
    el.feedbackTitle.textContent = "⚠️ ¡Casi! Tienes una pequeña errata:";
  } else {
    el.feedbackPanel.classList.add("incorrect");
    el.feedbackTitle.textContent = "❌ Diagnóstico de tu respuesta:";
    addToReviewQueue(ex);
  }

  el.diffOutput.innerHTML = `
    <div><strong>Tu respuesta:</strong> ${localEval.userDiffHtml}</div>
    <div style="margin-top:6px;"><strong>Solución esperada:</strong> <span class="word-ok">${escapeHtml(ex.solucion)}</span></div>
  `;

  const generalRule = ex.nota_gramatical || ex.explicacion_error;
  el.feedbackExplanation.innerHTML = `
    <div class="diag-card">
      ${localEval.items.map(it => `<div class="diag-item ${it.cls}"><span class="diag-badge">${it.badge}</span><div>${it.text}</div></div>`).join("")}
    </div>
    ${generalRule ? `<div class="rule-ref">📌 <strong>Referencia de la unidad:</strong> ${escapeHtml(generalRule)}</div>` : ""}
    <div class="engine-tag">Motor Pedagógico Local · Activa ⚙️ IA para evaluar frases libres</div>
  `;

  renderNativeBox(ex.version_nativa);
}

function renderNativeBox(text) {
  if (text) {
    el.nativeBox.classList.remove("hidden");
    el.nativeText.textContent = text;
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

// === FASE 4: CONVERSACIÓN (LOCAL O POTENCIADA CON IA) ===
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

async function handleChatSubmit() {
  const msg = el.chatUserInput.value.trim();
  if (!msg) return;
  el.chatHistory.innerHTML += `<div class="chat-msg user">${escapeHtml(msg)}</div>`;
  el.chatUserInput.value = "";

  const conv = state.activeNode.conversacion;

  if (state.aiKey) {
    el.btnSendChat.disabled = true;
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(state.aiModel)}:generateContent?key=${encodeURIComponent(state.aiKey)}`;
      const prompt = `Actúa como interlocutor nativo de ${state.course.idioma_nombre} y tutor amable.
Contexto: ${conv.contexto_es}
Pregunta que hiciste: "${conv.pregunta_inicial}"
Respuesta del alumno: "${msg}"
Devuelve JSON válido:
{
  "respuesta_bot": "Respuesta natural corta en ${state.course.idioma_nombre} continuando la conversación",
  "analisis_es": "Explicación breve en español sobre si su frase fue correcta o qué error cometió y por qué",
  "version_nativa": "Cómo habría respondido un nativo esa misma idea"
}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.4 }
        })
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      const parsed = JSON.parse((data?.candidates?.[0]?.content?.parts?.[0]?.text || "").replace(/^```json\s*|\s*```$/g, "").trim());

      el.chatHistory.innerHTML += `<div class="chat-msg bot">${escapeHtml(parsed.respuesta_bot)}</div>`;
      speakText(parsed.respuesta_bot, 0.98);
      el.chatFeedback.classList.remove("hidden");
      el.chatFeedback.innerHTML = `
        <strong>🤖 Análisis del Tutor IA:</strong><br/>
        ${escapeHtml(parsed.analisis_es)}<br/><br/>
        <strong>💡 Versión nativa:</strong> "${escapeHtml(parsed.version_nativa)}"
      `;
      el.btnFinishNode.classList.remove("hidden");
      el.btnSendChat.disabled = false;
      return;
    } catch (e) {
      el.btnSendChat.disabled = false;
    }
  }

  const usedConnector = state.activeUnit.teoria.conectores.some(c => normalize(msg).includes(normalize(c.palabra)));
  setTimeout(() => {
    el.chatHistory.innerHTML += `<div class="chat-msg bot">${escapeHtml(conv.respuesta_bot)}</div>`;
    el.chatFeedback.classList.remove("hidden");
    el.chatFeedback.innerHTML = `
      ${usedConnector ? "✅ Has usado un conector de la unidad para dar cohesión." : "💡 Consejo: Puedes enriquecer tu frase usando conectores como: <strong>" + state.activeUnit.teoria.conectores.map(c => escapeHtml(c.palabra)).join(", ") + "</strong>"}<br/><br/>
      <strong>Cómo lo diría un nativo:</strong> "${escapeHtml(conv.ejemplo_nativo)}"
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

// === CUADERNO VIVO ORGANIZADO ===
function renderNotebook() {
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
            <span class="tag">${escapeHtml(v.idioma)} · ${escapeHtml(v.categoria)}</span>
            <div class="vocab-word">${escapeHtml(v.palabra)} <span class="vocab-trans">— ${escapeHtml(v.traduccion)}</span></div>
          </div>
          <button class="btn-audio-mini" title="Escuchar palabra" onclick="speakCustom('${v.palabra.replace(/'/g, "\\'")}', '${v.langCode}', 0.9)">🔊</button>
        </div>

        <div class="vocab-phon-row">
          ${v.ipa ? `<span class="ipa-code">AFI: ${escapeHtml(v.ipa)}</span>` : ""}
          ${v.aprox ? `<span class="aprox-sound">Suena: "${escapeHtml(v.aprox)}"</span>` : ""}
        </div>

        ${v.ejemplo ? `
          <div class="vocab-example">
            <div>
              <strong>${escapeHtml(v.ejemplo)}</strong><br/>
              <small style="color:var(--text-muted);">${escapeHtml(v.ejemplo_es || "")}</small>
            </div>
            <button class="btn-audio-mini" title="Escuchar frase" onclick="speakCustom('${v.ejemplo.replace(/'/g, "\\'")}', '${v.langCode}', 0.92)">🔊</button>
          </div>
        ` : ""}
      </div>
    `).join("");
    return;
  }

  if (state.notebookTab === "grammar") {
    if (!state.notebook.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">Abre la 📖 Guía de cualquier unidad o empieza una lección para guardar sus reglas y conjugaciones.</p>`;
      return;
    }
    el.notebookEntries.innerHTML = state.notebook.map(entry => `
      <div class="vocab-card">
        <span class="tag">${escapeHtml(entry.idioma)}</span>
        <h3 style="margin-bottom:0.5rem;">${escapeHtml(entry.titulo)}</h3>
        <p class="highlight-box">${escapeHtml(entry.teoria.regla_clave)}</p>
        <p><strong>Verbo clave:</strong> ${escapeHtml(entry.teoria.tabla_verbo.infinitivo)}</p>
        <table class="conj-table">
          <tbody>
            ${entry.teoria.tabla_verbo.conjugaciones.map(c => `
              <tr>
                <td>${escapeHtml(c.persona)}</td>
                <td><span class="root-part">${escapeHtml(entry.teoria.tabla_verbo.raiz)}</span><span class="ending-part">${escapeHtml(c.terminacion)}</span></td>
                <td>${escapeHtml(c.ejemplo)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `).join("");
    return;
  }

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
            <span class="tag">${escapeHtml(c.idioma)} · ${escapeHtml(c.funcion)}</span>
            <div class="vocab-word" style="color:var(--accent);">${escapeHtml(c.palabra)}</div>
          </div>
          <button class="btn-audio-mini" onclick="speakCustom('${c.palabra.replace(/'/g, "\\'")}', '${c.langCode}', 0.9)">🔊</button>
        </div>
        <div class="vocab-example" style="margin-top:0.5rem;">
          <span>"${escapeHtml(c.uso)}"</span>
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
      <p><strong>Reto:</strong> ${escapeHtml(item.prompt)}</p>
      <details style="margin-top:0.6rem;">
        <summary style="cursor:pointer; color: var(--accent);">Ver solución</summary>
        <p style="margin-top:0.4rem; color: var(--success); font-weight:700;">${escapeHtml(item.solucion)}</p>
        <p style="font-size:0.88rem; color: var(--text-muted);">${escapeHtml(item.explicacion)}</p>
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
  el.notebookCount.textContent = state.vocabList.length + state.notebook.length;
  el.reviewCount.textContent = state.reviewQueue.length;
}

function setupEventListeners() {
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

  // Modal de configuración Tutor IA
  el.btnAiSettings?.addEventListener("click", () => {
    el.aiApiKeyInput.value = state.aiKey;
    el.aiModelSelect.value = state.aiModel;
    el.aiStatusMsg.textContent = state.aiKey
      ? "✅ Tutor IA activo en este dispositivo."
      : "ℹ️ Actualmente estás usando el Motor Pedagógico Local.";
    el.aiModal.classList.remove("hidden");
  });

  document.getElementById("btn-close-ai")?.addEventListener("click", () => el.aiModal.classList.add("hidden"));

  document.getElementById("btn-save-ai")?.addEventListener("click", () => {
    const key = el.aiApiKeyInput.value.trim();
    const model = el.aiModelSelect.value;
    if (!key) {
      el.aiStatusMsg.textContent = "⚠️ Pega una API Key válida o pulsa 'Desactivar IA'.";
      return;
    }
    state.aiKey = key;
    state.aiModel = model;
    localStorage.setItem("lc_gemini_key", key);
    localStorage.setItem("lc_gemini_model", model);
    updateAiButtonUI();
    el.aiModal.classList.add("hidden");
  });

  document.getElementById("btn-remove-ai")?.addEventListener("click", () => {
    state.aiKey = "";
    localStorage.removeItem("lc_gemini_key");
    el.aiApiKeyInput.value = "";
    updateAiButtonUI();
    el.aiModal.classList.add("hidden");
  });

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
    if (confirm("¿Reiniciar todo el progreso, vocabulario y cuaderno? (Tu clave de IA se mantendrá).")) {
      const savedKey = state.aiKey;
      const savedModel = state.aiModel;
      localStorage.clear();
      if (savedKey) localStorage.setItem("lc_gemini_key", savedKey);
      if (savedModel) localStorage.setItem("lc_gemini_model", savedModel);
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