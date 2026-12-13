const SRS_INTERVALS_MS = {
  1: 24 * 3600 * 1000,       // Caja 1: 1 día
  2: 3 * 24 * 3600 * 1000,   // Caja 2: 3 días
  3: 7 * 24 * 3600 * 1000,   // Caja 3: 7 días
  4: 15 * 24 * 3600 * 1000   // Caja 4: 15 días
};

const state = {
  course: null,
  activeLangKey: "",
  activeUnit: null,
  activeNode: null,
  activeExercises: [],
  sessionMode: "node", // "node" | "infinite" | "placement"
  returnTab: "path-view",
  infiniteFocus: "mixto",
  placementTargetSection: -1,
  sessionHits: 0,
  sessionErrors: 0,
  currentExerciseIndex: 0,
  rafagaStepIndex: 0,
  clozeHintLevel: 0,
  spokenText: "",
  isRecording: false,
  isChatRecording: false,
  activeRecognition: null,
  cantSpeakMode: false,
  cantListenMode: false,
  notebookTab: "vocab",
  notebookSearch: "",
  chatLog: [],
  completedMissions: [],
  localChatTurn: 0,
  srsIndex: 0,
  srsPracticeAll: false,
  aiKey: localStorage.getItem("lc_gemini_key") || "",
  aiModel: localStorage.getItem("lc_gemini_model") || "gemini-3.5-flash-lite",
  selectedVoicesByLang: JSON.parse(localStorage.getItem("lc_voices_by_lang") || "{}"),
  // Estado aislado del idioma activo
  completedNodes: [],
  notebook: [],
  vocabList: [],
  srsCards: []
};

const CORE_GLOSSARY = {
  "i": "yo", "you": "tú / vosotros", "he": "él", "she": "ella", "it": "ello / esto",
  "we": "nosotros", "they": "ellos", "want": "querer", "wants": "quiere (3ª pers.)",
  "need": "necesitar", "needs": "necesita", "work": "trabajar / trabajo", "works": "trabaja (3ª pers.)",
  "have": "tener", "has": "tiene (3ª pers.)", "walk": "caminar", "walks": "camina (3ª pers.)",
  "water": "agua", "coffee": "café", "time": "tiempo", "today": "hoy", "tomorrow": "mañana",
  "every": "cada", "day": "día", "busy": "ocupado/a", "tired": "cansado/a", "late": "tarde",
  "although": "aunque", "because": "porque", "so": "así que", "but": "pero",
  "and": "y", "or": "o", "not": "no", "no": "no", "don't": "no (auxiliar presente)",
  "doesn't": "no (auxiliar 3ª pers.)", "didn't": "no (auxiliar pasado)",
  "am": "soy / estoy", "is": "es / está", "are": "eres / estás / son",
  "do": "(auxiliar de pregunta)", "does": "(auxiliar 3ª pers.)", "will": "(auxiliar de futuro)",
  "can": "poder", "project": "proyecto", "raining": "lloviendo", "person": "persona",
  "people": "personas / gente", "book": "libro", "books": "libros", "friend": "amigo/a",
  "friends": "amigos/as", "one": "uno", "two": "dos", "many": "muchos/as", "please": "por favor"
};

const el = {
  langSelector: document.getElementById("language-selector"),
  btnAiSettings: document.getElementById("btn-ai-settings"),
  mainTabs: document.getElementById("main-tabs"),
  tabs: document.querySelectorAll(".tab-btn"),
  tabContents: document.querySelectorAll(".tab-content"),
  roadmapContainer: document.getElementById("roadmap-container"),
  infiniteFocusChips: document.querySelectorAll(".focus-chip"),
  infiniteRecipeNote: document.getElementById("infinite-recipe-note"),
  infiniteEngineHint: document.getElementById("infinite-engine-hint"),
  btnStartInfinite: document.getElementById("btn-start-infinite"),
  activeLessonView: document.getElementById("active-lesson-view"),
  lessonLoading: document.getElementById("lesson-loading"),
  lessonLoadingText: document.getElementById("lesson-loading-text"),
  lessonProgressFill: document.getElementById("lesson-progress-fill"),
  lessonStepLabel: document.getElementById("lesson-step-label"),
  notebookCount: document.getElementById("notebook-count"),
  reviewCount: document.getElementById("review-count"),
  phaseExercise: document.getElementById("phase-exercise"),
  phaseSummary: document.getElementById("phase-summary"),
  phaseConversation: document.getElementById("phase-conversation"),
  exerciseTypeBadge: document.getElementById("exercise-type-badge"),
  exercisePrompt: document.getElementById("exercise-prompt"),
  introCardArea: document.getElementById("intro-card-area"),
  audioChoiceArea: document.getElementById("audio-choice-area"),
  clozeBox: document.getElementById("cloze-box"),
  clozeSentence: document.getElementById("cloze-sentence"),
  btnClozeHint: document.getElementById("btn-cloze-hint"),
  clozeHintText: document.getElementById("cloze-hint-text"),
  transformBox: document.getElementById("transform-box"),
  transformBadge: document.getElementById("transform-badge"),
  transformBase: document.getElementById("transform-base"),
  rafagaBox: document.getElementById("rafaga-box"),
  rafagaStepLabel: document.getElementById("rafaga-step-label"),
  rafagaDots: document.getElementById("rafaga-dots"),
  rafagaPrompt: document.getElementById("rafaga-prompt"),
  rafagaHint: document.getElementById("rafaga-hint"),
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
  btnToggleNotebookPeek: document.getElementById("btn-toggle-notebook-peek"),
  feedbackPanel: document.getElementById("feedback-panel"),
  feedbackTitle: document.getElementById("feedback-title"),
  diffOutput: document.getElementById("diff-output"),
  feedbackExplanation: document.getElementById("feedback-explanation"),
  nativeBox: document.getElementById("native-box"),
  nativeText: document.getElementById("native-text"),
  btnPlayNative: document.getElementById("btn-play-native"),
  btnNextExercise: document.getElementById("btn-next-exercise"),
  chatContextEs: document.getElementById("chat-context-es"),
  chatMissionsBar: document.getElementById("chat-missions-bar"),
  chatHistory: document.getElementById("chat-history"),
  chatControlsRow: document.getElementById("chat-controls-row"),
  btnChatMic: document.getElementById("btn-chat-mic"),
  chatUserInput: document.getElementById("chat-user-input"),
  btnSendChat: document.getElementById("btn-send-chat"),
  chatFeedback: document.getElementById("chat-feedback"),
  btnFinishNode: document.getElementById("btn-finish-node"),
  nbTabBtns: document.querySelectorAll(".nb-tab-btn"),
  nbSearchWrapper: document.getElementById("nb-search-wrapper"),
  nbSearch: document.getElementById("nb-search"),
  notebookEntries: document.getElementById("notebook-entries"),
  btnClearData: document.getElementById("btn-clear-data"),
  reviewSessionArea: document.getElementById("review-session-area"),
  wordTooltip: document.getElementById("word-tooltip"),
  guideModal: document.getElementById("guide-modal"),
  guideModalTitle: document.getElementById("guide-modal-title"),
  guideModalBody: document.getElementById("guide-modal-body"),
  aiModal: document.getElementById("ai-modal"),
  ttsVoiceSelect: document.getElementById("tts-voice-select"),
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

  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = populateVoiceSelector;
  }

  migrateToIsolatedLanguages();
  setupTabs();
  setupEventListeners();
  updateAiButtonUI();

  const savedCoursePath = localStorage.getItem("lc_active_course");
  if (savedCoursePath && Array.from(el.langSelector.options).some(opt => opt.value === savedCoursePath)) {
    el.langSelector.value = savedCoursePath;
  }

  loadCourse(el.langSelector.value);
});

// =========================================================================
// ALMACENAMIENTO AISLADO POR IDIOMA
// =========================================================================

function getLangBucketKey(langCode) {
  return `lc_progress_${langCode}`;
}

function readLangBucket(langCode) {
  try {
    const raw = localStorage.getItem(getLangBucketKey(langCode));
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        completedNodes: Array.isArray(parsed.completedNodes) ? parsed.completedNodes : [],
        notebook: Array.isArray(parsed.notebook) ? parsed.notebook : [],
        vocabList: Array.isArray(parsed.vocabList) ? parsed.vocabList : [],
        srsCards: Array.isArray(parsed.srsCards) ? parsed.srsCards : []
      };
    }
  } catch (e) {}
  return { completedNodes: [], notebook: [], vocabList: [], srsCards: [] };
}

function writeLangBucket(langCode, bucket) {
  if (!langCode) return;
  localStorage.setItem(getLangBucketKey(langCode), JSON.stringify(bucket));
}

function loadLanguageState(langCode) {
  state.activeLangKey = langCode;
  const bucket = readLangBucket(langCode);
  state.completedNodes = bucket.completedNodes;
  state.notebook = bucket.notebook;
  state.vocabList = bucket.vocabList;
  state.srsCards = bucket.srsCards;
}

function saveLanguageState() {
  if (!state.activeLangKey) return;
  writeLangBucket(state.activeLangKey, {
    completedNodes: state.completedNodes,
    notebook: state.notebook,
    vocabList: state.vocabList,
    srsCards: state.srsCards
  });
}

function migrateToIsolatedLanguages() {
  const oldCompleted = JSON.parse(localStorage.getItem("lc_completed") || "[]");
  const oldNotebook = JSON.parse(localStorage.getItem("lc_notebook") || "[]");
  const oldVocab = JSON.parse(localStorage.getItem("lc_vocab") || "[]");
  const oldSrs = JSON.parse(localStorage.getItem("lc_srs") || "[]");
  const oldReviews = JSON.parse(localStorage.getItem("lc_reviews") || "[]");

  const hasLegacy = oldCompleted.length || oldNotebook.length || oldVocab.length || oldSrs.length || oldReviews.length;
  if (!hasLegacy) return;

  const inferLang = (item, fallbackId = "") => {
    if (item && item.langCode) return item.langCode;
    const name = (item?.idioma || "").toLowerCase();
    if (name.startsWith("español") || fallbackId.startsWith("es-") || fallbackId.startsWith("es-ES::")) return "es-ES";
    return "en-GB";
  };

  const buckets = {};
  const ensureBucket = (code) => {
    if (!buckets[code]) buckets[code] = readLangBucket(code);
    return buckets[code];
  };

  oldCompleted.forEach(nodeId => {
    const code = nodeId.startsWith("es-") ? "es-ES" : "en-GB";
    const b = ensureBucket(code);
    if (!b.completedNodes.includes(nodeId)) b.completedNodes.push(nodeId);
  });

  oldNotebook.forEach(entry => {
    const code = inferLang(entry, entry.id);
    const b = ensureBucket(code);
    if (!b.notebook.some(x => x.id === entry.id)) b.notebook.push({ ...entry, langCode: code });
  });

  oldVocab.forEach(v => {
    const code = inferLang(v, v.key);
    const b = ensureBucket(code);
    if (!b.vocabList.some(x => x.key === v.key)) b.vocabList.push({ ...v, langCode: code });
  });

  oldSrs.forEach(c => {
    const code = inferLang(c, c.id);
    const b = ensureBucket(code);
    if (!b.srsCards.some(x => x.id === c.id)) b.srsCards.push({ ...c, langCode: code });
  });

  Object.entries(buckets).forEach(([code, data]) => writeLangBucket(code, data));
  ["lc_completed", "lc_notebook", "lc_vocab", "lc_srs", "lc_reviews"].forEach(k => localStorage.removeItem(k));
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateAiButtonUI() {
  if (!el.btnAiSettings) return;
  if (state.aiKey) {
    el.btnAiSettings.classList.add("ai-active-btn");
    el.btnAiSettings.textContent = "🤖";
  } else {
    el.btnAiSettings.classList.remove("ai-active-btn");
    el.btnAiSettings.textContent = "⚙️";
  }
  updateInfiniteHint();
}

function updateInfiniteHint() {
  if (!el.infiniteEngineHint) return;
  const knownCount = state.vocabList.length;
  el.infiniteEngineHint.textContent = state.aiKey
    ? `🤖 Motor IA activo (${state.aiModel}) · ${knownCount} palabras en tu cuaderno`
    : `⚙️ Motor combinatorio local · ${knownCount} palabras en tu cuaderno (activa IA en ⚙️ para variedad ilimitada)`;
}

// === SELECTOR INTELIGENTE DE VOZ TTS (POR IDIOMA) ===
function getVoicesForLang(langCode) {
  if (!("speechSynthesis" in window)) return [];
  const all = window.speechSynthesis.getVoices();
  const base = (langCode || "en").slice(0, 2).toLowerCase();
  return all.filter(v => v.lang.replace("_", "-").toLowerCase().startsWith(base));
}

function getBestVoice(langCode) {
  const voices = getVoicesForLang(langCode);
  if (!voices.length) return null;

  const base = (langCode || "en").slice(0, 2).toLowerCase();
  const savedURI = state.selectedVoicesByLang[base];
  if (savedURI) {
    const manual = voices.find(v => v.voiceURI === savedURI);
    if (manual) return manual;
  }

  const normalizedTarget = (langCode || "").replace("_", "-").toLowerCase();
  let best = voices[0];
  let bestScore = -99;

  voices.forEach(v => {
    const vLang = v.lang.replace("_", "-").toLowerCase();
    let score = 0;
    if (vLang === normalizedTarget) score += 15;
    if (base === "es" && vLang === "es-es") score += 12;
    if (base === "es" && vLang === "es-us") score -= 5;
    if (/google|natural|neural|enhanced|premium|helena|alvaro|elvira|jorge|monica|lucia|daniel|libby|sonia/i.test(v.name)) score += 8;
    if (/espeak|compact/i.test(v.name)) score -= 8;
    if (score > bestScore) { bestScore = score; best = v; }
  });
  return best;
}

function populateVoiceSelector() {
  if (!el.ttsVoiceSelect) return;
  const langCode = state.course ? state.course.idioma_codigo : "en-GB";
  const base = langCode.slice(0, 2).toLowerCase();
  const voices = getVoicesForLang(langCode);

  el.ttsVoiceSelect.innerHTML = `<option value="">Automática (Nativa del dispositivo)</option>` +
    voices.map(v => `<option value="${escapeHtml(v.voiceURI)}">${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`).join("");
  el.ttsVoiceSelect.value = state.selectedVoicesByLang[base] || "";
}

function speakCustom(text, langCode, rate = 0.92) {
  if (!("speechSynthesis" in window) || !text) return;
  const targetLang = langCode || (state.course ? state.course.idioma_codigo : "en-GB");

  const runSpeak = () => {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = targetLang;
    const voice = getBestVoice(targetLang);
    if (voice) u.voice = voice;
    u.rate = rate;
    window.speechSynthesis.speak(u);
  };

  if (!window.speechSynthesis.getVoices().length) setTimeout(runSpeak, 120);
  else runSpeak();
}

function speakText(text, rate = 1.0) {
  if (state.cantListenMode) return;
  speakCustom(text, state.course ? state.course.idioma_codigo : "en-GB", rate);
}

// === NAVEGACIÓN DE PESTAÑAS ===
function activateMainTab(tabId) {
  el.tabs.forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  el.tabContents.forEach(c => c.classList.toggle("active", c.id === tabId));
  if (tabId === "review-view") {
    state.srsPracticeAll = false;
    renderSRSView();
  }
  if (tabId === "infinite-view") {
    updateInfiniteHint();
  }
}

function setupTabs() {
  el.tabs.forEach(btn => {
    btn.addEventListener("click", () => {
      hideWordTooltip();
      activateMainTab(btn.dataset.tab);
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

  el.infiniteFocusChips.forEach(chip => {
    chip.addEventListener("click", () => {
      el.infiniteFocusChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      state.infiniteFocus = chip.dataset.focus;
    });
  });
}

async function loadCourse(path) {
  localStorage.setItem("lc_active_course", path);
  try {
    const sep = path.includes("?") ? "&" : "?";
    const res = await fetch(`${path}${sep}t=${Date.now()}`, { cache: "no-store" });
    state.course = await res.json();

    const langKey = state.course.idioma_codigo || path;
    loadLanguageState(langKey);

    state.notebookSearch = "";
    if (el.nbSearch) el.nbSearch.value = "";
    state.srsPracticeAll = false;
    state.srsIndex = 0;

    if (el.btnClearData) {
      el.btnClearData.textContent = `Reiniciar progreso de ${state.course.idioma_nombre}`;
    }

    if (!el.activeLessonView.classList.contains("hidden")) {
      exitLesson();
    }

    populateVoiceSelector();
    updateBadges();
    updateInfiniteHint();
    renderNotebook();
    renderSRSView();
    renderRoadmap();
  } catch (e) {
    el.roadmapContainer.innerHTML = `<p class="empty-state">No se pudo cargar el idioma.</p>`;
  }
}

// === UTILIDADES DE BASE DE DATOS DEL CURSO ===
function getAllCourseUnits() {
  if (!state.course) return [];
  const units = [];
  state.course.secciones.forEach((sec, secIdx) => {
    (sec.unidades || []).forEach(u => units.push({ ...u, sectionIndex: secIdx, sectionTitle: sec.titulo }));
  });
  return units;
}

function getAllCourseVocab() {
  const map = new Map();
  getAllCourseUnits().forEach(u => {
    (u.vocabulario || []).forEach(v => {
      const k = v.palabra.toLowerCase();
      if (!map.has(k)) map.set(k, { ...v, unitId: u.id, sectionIndex: u.sectionIndex });
    });
  });
  return Array.from(map.values());
}

function getAllCourseTransformations(maxSectionIndex = 999) {
  const list = [];
  getAllCourseUnits().forEach(u => {
    if (u.sectionIndex <= maxSectionIndex && Array.isArray(u.transformaciones)) {
      u.transformaciones.forEach(t => list.push({ tipo: "transformacion", ...t, unitId: u.id }));
    }
  });
  return list;
}

function buildGlossaryForSentence(sentence) {
  const allVocab = getAllCourseVocab();
  const glosario = {};
  sentence.split(/\s+/).forEach(tok => {
    const clean = cleanToken(tok).toLowerCase();
    if (!clean) return;
    const hit = allVocab.find(v => v.palabra.toLowerCase() === clean);
    if (hit) {
      glosario[clean] = { traduccion: hit.traduccion, ipa: hit.ipa || "", aprox: hit.aprox || "" };
    } else if (CORE_GLOSSARY[clean]) {
      glosario[clean] = { traduccion: CORE_GLOSSARY[clean] };
    }
  });
  return glosario;
}

// === GLOSARIO INTERACTIVO PALABRA POR PALABRA ===
function renderInteractiveSentence(container, sentence, glosario = {}) {
  container.innerHTML = "";
  const mergedGlossary = { ...buildGlossaryForSentence(sentence), ...(glosario || {}) };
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
      const entry = mergedGlossary[lookupKey] || null;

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
    const fallback = CORE_GLOSSARY[rawWord.toLowerCase()];
    el.wordTooltip.innerHTML = fallback
      ? `<div class="tt-trans">${escapeHtml(fallback)}</div>`
      : `<div class="tt-trans">${escapeHtml(rawWord)}</div><div class="tt-phon">🔊</div>`;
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
  const clampedX = Math.max(140, Math.min(rect.left + rect.width / 2, window.innerWidth - 140));
  el.wordTooltip.style.left = `${clampedX}px`;
  el.wordTooltip.style.top = `${rect.top - 10}px`;

  speakText(rawWord, 0.9);
}

function hideWordTooltip() {
  el.wordTooltip.classList.add("hidden");
  document.querySelectorAll(".word-token.active-word").forEach(n => n.classList.remove("active-word"));
}

// === RUTA VISUAL CONTINUA + BOTÓN SALTAR ETAPA ===
function renderRoadmap() {
  el.roadmapContainer.innerHTML = "";
  let foundFirstIncomplete = false;

  state.course.secciones.forEach((sec, secIdx) => {
    const secDiv = document.createElement("div");

    // Comprobar si toda la etapa está todavía bloqueada (ningún nodo completado y ya hay uno "current" antes)
    const sectionNodeIds = sec.unidades.flatMap(u => u.nodos.map(n => n.id));
    const hasAnyCompletedInSec = sectionNodeIds.some(id => state.completedNodes.includes(id));
    const isStageLocked = secIdx > 0 && foundFirstIncomplete && !hasAnyCompletedInSec;

    const headerBar = document.createElement("div");
    headerBar.className = "section-header-bar";
    headerBar.innerHTML = `<div class="section-divider">${escapeHtml(sec.titulo)}</div>`;

    if (isStageLocked) {
      const skipBtn = document.createElement("button");
      skipBtn.className = "btn-skip-stage";
      skipBtn.textContent = "⚡ Saltar hasta aquí";
      skipBtn.addEventListener("click", () => startStagePlacement(secIdx));
      headerBar.appendChild(skipBtn);
    }
    secDiv.appendChild(headerBar);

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
          wrapper.querySelector(".node-btn").addEventListener("click", () => startNode(unit, node, secIdx));
        }
        pathDiv.appendChild(wrapper);
      });

      secDiv.appendChild(pathDiv);
    });

    el.roadmapContainer.appendChild(secDiv);
  });
}

function openUnitGuide(unit) {
  if (!unit) return;
  saveUnitToNotebook(unit);
  el.guideModalTitle.textContent = unit.titulo;
  el.guideModalBody.innerHTML = `
    <p class="modal-desc">${escapeHtml(unit.teoria.regla_clave)}</p>
    <h4 style="font-size:0.85rem; color:var(--accent); margin-bottom:0.4rem;">Verbo clave: ${escapeHtml(unit.teoria.tabla_verbo.infinitivo)}</h4>
    <table class="conj-table">
      <tbody>
        ${unit.teoria.tabla_verbo.conjugaciones.map(c => `
          <tr>
            <td style="color:var(--text-muted);">${escapeHtml(c.persona)}</td>
            <td><strong>${escapeHtml(unit.teoria.tabla_verbo.raiz)}</strong><span class="ending-part">${escapeHtml(c.terminacion)}</span></td>
            <td>${escapeHtml(c.ejemplo)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
    <h4 style="font-size:0.85rem; color:var(--accent); margin:1rem 0 0.4rem;">Conectores</h4>
    ${(unit.teoria.conectores || []).map(con => `
      <div style="padding:0.5rem 0; border-bottom:1px solid var(--border); font-size:0.88rem;">
        <strong>${escapeHtml(con.palabra)}</strong> <span style="color:var(--text-muted);">(${escapeHtml(con.funcion)})</span> — "${escapeHtml(con.uso)}"
      </div>
    `).join("")}
  `;
  el.guideModal.classList.remove("hidden");
}

// === GUARDADO EN CUADERNO Y EN SRS ===
function saveUnitToNotebook(unit, initialSrsBox = 1) {
  const exists = state.notebook.some(item => item.id === unit.id);
  if (!exists && unit.teoria) {
    state.notebook.push({
      id: unit.id,
      idioma: state.course.idioma_nombre,
      langCode: state.course.idioma_codigo,
      titulo: unit.titulo,
      teoria: unit.teoria
    });
  }

  if (Array.isArray(unit.vocabulario)) {
    unit.vocabulario.forEach(v => saveVocabItem(v, false, initialSrsBox));
  }

  saveLanguageState();
  updateBadges();
  updateInfiniteHint();
  renderNotebook();
}

function saveVocabItem(item, shouldPersist = true, initialSrsBox = 1) {
  if (!item || !item.palabra) return;
  const langCode = state.course ? state.course.idioma_codigo : state.activeLangKey;
  const key = `${langCode}::${item.palabra.toLowerCase()}`;
  const exists = state.vocabList.some(v => v.key === key);
  if (!exists) {
    state.vocabList.unshift({
      key,
      idioma: state.course ? state.course.idioma_nombre : "",
      langCode,
      palabra: item.palabra,
      traduccion: item.traduccion || "",
      ipa: item.ipa || "",
      aprox: item.aprox || "",
      categoria: item.categoria || "Vocabulario",
      plural: item.plural || "",
      genero: item.genero || "",
      ejemplo: item.ejemplo || "",
      ejemplo_es: item.ejemplo_es || ""
    });
  }

  upsertSRSCard({
    id: key,
    tipo: "vocab",
    langCode,
    target: item.palabra,
    spanish: item.traduccion || "",
    ipa: item.ipa || "",
    aprox: item.aprox || "",
    ejemplo: item.ejemplo || "",
    ejemplo_es: item.ejemplo_es || "",
    box: initialSrsBox,
    dueNow: false
  }, false, false);

  if (shouldPersist) {
    saveLanguageState();
    updateBadges();
    updateInfiniteHint();
    renderNotebook();
  }
}

function upsertSRSCard(cardData, resetToBox1 = false, shouldPersist = true) {
  const idx = state.srsCards.findIndex(c => c.id === cardData.id);
  if (idx >= 0) {
    if (resetToBox1) {
      state.srsCards[idx].box = 1;
      state.srsCards[idx].dueAt = Date.now();
    }
  } else {
    const box = cardData.box || 1;
    state.srsCards.push({
      ...cardData,
      box,
      dueAt: cardData.dueNow ? Date.now() : Date.now() + (SRS_INTERVALS_MS[box] || 12 * 3600 * 1000)
    });
  }
  if (shouldPersist) {
    saveLanguageState();
    updateBadges();
  }
}

// =========================================================================
// COMPOSITOR DINÁMICO DE LECCIONES DE 10 PASOS (LOCAL + IA EN 1 LLAMADA)
// =========================================================================

function makeOidoFromVocab(v, allVocab) {
  const distractors = shuffle(
    allVocab.filter(x => x.palabra.toLowerCase() !== v.palabra.toLowerCase() && x.traduccion)
  ).slice(0, 2);
  const fallbacks = [
    { traduccion: "tiempo" }, { traduccion: "trabajo" }, { traduccion: "libro" }
  ];
  while (distractors.length < 2) distractors.push(fallbacks[distractors.length]);

  const opciones = shuffle([
    { icono: "🎯", etiqueta: v.traduccion, correcta: true },
    ...distractors.map(d => ({ icono: "🔹", etiqueta: d.traduccion, correcta: false }))
  ]);

  return {
    tipo: "oido_concepto",
    audio_texto: v.ejemplo || v.palabra,
    ipa: v.ipa || "",
    aprox: v.aprox || "",
    prompt: v.ejemplo ? "Escucha la frase e identifica la palabra clave:" : "Escucha y elige su significado:",
    opciones,
    explicacion_error: `'${v.palabra}' (${v.ipa || ""}) significa '${v.traduccion}'.`
  };
}

function makeClozeFromVocab(v) {
  if (!v.ejemplo || !v.ejemplo.toLowerCase().includes(v.palabra.toLowerCase())) return null;
  const regex = new RegExp(`\\b${v.palabra.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
  const masked = v.ejemplo.replace(regex, "___");
  if (masked === v.ejemplo) return null;

  return {
    tipo: "hueco_activo",
    prompt: `Completa: "${v.ejemplo_es || v.traduccion}"`,
    frase_con_hueco: masked,
    palabra_objetivo: v.palabra,
    solucion: v.ejemplo,
    ipa: v.ipa || "",
    aprox: v.aprox || "",
    nota_gramatical: `'${v.palabra}' significa '${v.traduccion}'.`
  };
}

function makeReadFromVocab(v) {
  if (!v.ejemplo || !v.ejemplo_es) return null;
  return {
    tipo: "traduccion_lectura",
    frase_objetivo: v.ejemplo,
    glosario: buildGlossaryForSentence(v.ejemplo),
    solucion: v.ejemplo_es,
    nota_gramatical: `Palabra clave: '${v.palabra}' (${v.traduccion}).`
  };
}

function makePronunciationFromVocab(v) {
  if (!v.ejemplo) return null;
  return {
    tipo: "pronunciacion",
    audio_texto: v.ejemplo,
    glosario: buildGlossaryForSentence(v.ejemplo),
    solucion: v.ejemplo,
    nota_gramatical: `Practica la fluidez de '${v.palabra}' (${v.ipa || v.aprox || ""}).`
  };
}

function makeProductionFromVocab(v) {
  if (!v.ejemplo || !v.ejemplo_es) return null;
  return {
    tipo: "produccion_intencion",
    situacion: `Exprésalo en ${state.course.idioma_nombre}: "${v.ejemplo_es}"`,
    solucion: v.ejemplo,
    nota_gramatical: `Usa la estructura aprendida con '${v.palabra}'.`
  };
}

function exerciseSignature(ex) {
  return `${ex.tipo}::${(ex.solucion || ex.palabra || ex.audio_texto || ex.base || "").toLowerCase()}`;
}

// Enriquece cualquier nodo de la ruta hasta ~10 pasos mezclando calentamiento espiral + mecánicas
function composeEnrichedNodeLesson(unit, node, sectionIndex) {
  const allVocab = getAllCourseVocab();
  const unitVocab = unit.vocabulario || [];
  const priorVocab = state.vocabList.filter(v => !unitVocab.some(uv => uv.palabra.toLowerCase() === v.palabra.toLowerCase()));
  const baseExercises = [...(node.ejercicios || [])];
  const used = new Set(baseExercises.map(exerciseSignature));

  const warmup = [];
  // Paso 1-2: Calentamiento espiral con palabras previas (si existen)
  if (priorVocab.length) {
    const pickedPrior = shuffle(priorVocab).slice(0, 2);
    pickedPrior.forEach((pv, i) => {
      const ex = i === 0 ? makeOidoFromVocab(pv, allVocab) : makeClozeFromVocab(pv);
      if (ex && !used.has(exerciseSignature(ex))) {
        used.add(exerciseSignature(ex));
        warmup.push(ex);
      }
    });
  }

  // Relleno inteligente desde la base léxica de la unidad hasta llegar a 9-10 pasos variados
  const extras = [];
  const unitTransforms = (unit.transformaciones || []).map(t => ({ tipo: "transformacion", ...t }));
  const candidatePool = [
    ...unitTransforms,
    ...shuffle(unitVocab).map(v => makeClozeFromVocab(v)).filter(Boolean),
    ...shuffle(unitVocab).map(v => makeReadFromVocab(v)).filter(Boolean),
    ...shuffle(unitVocab).map(v => makeOidoFromVocab(v, allVocab)),
    ...shuffle(unitVocab).map(v => makePronunciationFromVocab(v)).filter(Boolean),
    ...shuffle(unitVocab).map(v => makeProductionFromVocab(v)).filter(Boolean)
  ];

  const targetLen = 10;
  for (const cand of candidatePool) {
    if (warmup.length + baseExercises.length + extras.length >= targetLen) break;
    const sig = exerciseSignature(cand);
    if (!used.has(sig)) {
      used.add(sig);
      extras.push(cand);
    }
  }

  return [...warmup, ...baseExercises, ...extras];
}

// Compositor Local de Práctica Infinita (regla 60 / 30 / 10)
function composeLocalInfiniteSession(focus) {
  const allVocab = getAllCourseVocab();
  const knownKeys = new Set(state.vocabList.map(v => v.palabra.toLowerCase()));
  const knownVocab = allVocab.filter(v => knownKeys.has(v.palabra.toLowerCase()));
  const unseenVocab = allVocab.filter(v => !knownKeys.has(v.palabra.toLowerCase()));

  // Si aún no ha empezado el curso, usar las 8 palabras más frecuentes
  const activePool = knownVocab.length >= 4 ? knownVocab : allVocab.slice(0, 8);
  const weakIds = new Set(state.srsCards.filter(c => (c.box || 1) <= 2).map(c => c.target.toLowerCase()));

  // 60% refuerzo (débiles o filtrados por foco)
  let focusPool = activePool.filter(v => {
    const cat = (v.categoria || "").toLowerCase();
    if (focus === "verbos") return cat.includes("verbo") || cat.includes("negaci");
    if (focus === "plurales_genero") return Boolean(v.plural || v.genero || cat.includes("sustantivo") || cat.includes("pronombre"));
    if (focus === "conectores") return cat.includes("conector");
    return true;
  });
  if (focusPool.length < 3) focusPool = activePool;

  const core60 = shuffle([
    ...focusPool.filter(v => weakIds.has(v.palabra.toLowerCase())),
    ...focusPool
  ]).slice(0, 6);

  // 30% mezcla de otras palabras conocidas
  const prev30 = shuffle(activePool).slice(0, 3);

  // 10% estiramiento: 1 palabra nueva de alta frecuencia
  const stretch10 = unseenVocab.slice(0, 1);

  const session = [];
  const used = new Set();
  const pushUnique = (ex) => {
    if (!ex) return false;
    const sig = exerciseSignature(ex);
    if (used.has(sig)) return false;
    used.add(sig);
    session.push(ex);
    return true;
  };

  // 1. Calentamiento (1 oído + 1 hueco del 30%)
  if (prev30[0]) pushUnique(makeOidoFromVocab(prev30[0], allVocab));
  if (prev30[1]) pushUnique(makeClozeFromVocab(prev30[1]));

  // 2. Estiramiento 10% (1 pieza nueva con fonética)
  if (stretch10[0]) {
    const nw = stretch10[0];
    pushUnique({
      tipo: "intro_concepto",
      icono: "✨",
      palabra: nw.palabra,
      traduccion: nw.traduccion,
      ipa: nw.ipa || "",
      aprox: nw.aprox || "",
      categoria: nw.categoria || "Vocabulario",
      plural: nw.plural || "",
      genero: nw.genero || "",
      nota_fonetica: nw.plural ? `Plural: ${nw.plural}.` : "Nueva pieza de alta frecuencia incorporada a tu sesión.",
      ejemplo: nw.ejemplo || "",
      ejemplo_es: nw.ejemplo_es || ""
    });
  }

  // 3. Transformaciones gramaticales (priorizadas en plurales/verbos)
  const transforms = shuffle(getAllCourseTransformations());
  const transCount = (focus === "plurales_genero" || focus === "verbos") ? 3 : 2;
  transforms.slice(0, transCount).forEach(t => pushUnique(t));

  // 4. Relleno según enfoque hasta 10 pasos
  const builders = focus === "oido_voz"
    ? [v => makeOidoFromVocab(v, allVocab), makePronunciationFromVocab, makeClozeFromVocab]
    : [makeReadFromVocab, makeClozeFromVocab, makePronunciationFromVocab, makeProductionFromVocab, v => makeOidoFromVocab(v, allVocab)];

  let guard = 0;
  const combinedVocab = shuffle([...core60, ...prev30, ...stretch10, ...allVocab]);
  while (session.length < 10 && guard < 40) {
    const v = combinedVocab[guard % combinedVocab.length];
    const fn = builders[guard % builders.length];
    pushUnique(fn(v));
    guard++;
  }

  return session.slice(0, 10);
}

// Compositor IA en 1 sola llamada a Gemini (10 pasos coherentes 60/30/10)
async function composeInfiniteWithGeminiAI(focus) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(state.aiModel)}:generateContent?key=${encodeURIComponent(state.aiKey)}`;
  const allVocab = getAllCourseVocab();
  const knownWords = state.vocabList.slice(0, 20).map(v => `${v.palabra} (${v.traduccion})`);
  const weakWords = state.srsCards.filter(c => (c.box || 1) <= 2).slice(0, 8).map(c => c.target);
  const unseenStretch = allVocab
    .filter(v => !state.vocabList.some(k => k.palabra.toLowerCase() === v.palabra.toLowerCase()))
    .slice(0, 2)
    .map(v => `${v.palabra} (${v.traduccion})`);

  const focusMap = {
    mixto: "Equilibrio total: vocabulario, verbos, plurales/género, conectores, oído y producción.",
    verbos: "Énfasis en verbos de alta frecuencia, conjugación, negación y tiempos verbales.",
    plurales_genero: "Énfasis en plurales regulares/irregulares, género y concordancia con artículos/sujetos.",
    conectores: "Énfasis en unir ideas con conectores lógicos (but, because, so, although, and...).",
    oido_voz: "Énfasis en comprensión auditiva, dictado y pronunciación activa."
  };

  const prompt = `Eres un diseñador pedagógico experto en adquisición de idiomas.
Genera UNA sesión coherente de EXACTAMENTE 10 ejercicios para un estudiante hispanohablante que aprende ${state.course.idioma_nombre}.
Receta 60/30/10:
- Enfoque elegido: ${focusMap[focus] || focusMap.mixto}
- 60% refuerzo prioritario: ${weakWords.length ? weakWords.join(", ") : "verbos motor básicos y sustantivos cotidianos"}
- 30% vocabulario ya conocido (recombínalo en frases NUEVAS): ${knownWords.length ? knownWords.join(", ") : "I, want, water, coffee, have, need, time"}
- 10% palabras nuevas a introducir en el paso 2-3 y reutilizar en los pasos 5-10: ${unseenStretch.length ? unseenStretch.join(", ") : "1-2 palabras de altísima frecuencia nuevas"}

Usa variedad de estos tipos EXACTOS en el JSON:
1. "intro_concepto": { "tipo": "intro_concepto", "icono": "emoji", "palabra": "...", "traduccion": "...", "ipa": "/.../", "aprox": "...", "categoria": "...", "plural": "opcional", "genero": "opcional", "nota_fonetica": "1 frase en español", "ejemplo": "frase en ${state.course.idioma_nombre}", "ejemplo_es": "traducción" }
2. "oido_concepto": { "tipo": "oido_concepto", "audio_texto": "...", "ipa": "/.../", "aprox": "...", "prompt": "Escucha y elige el significado:", "opciones": [{"icono":"🔹","etiqueta":"...","correcta":true},{"icono":"🔹","etiqueta":"...","correcta":false},{"icono":"🔹","etiqueta":"...","correcta":false}], "explicacion_error": "..." }
3. "traduccion_lectura": { "tipo": "traduccion_lectura", "frase_objetivo": "frase en ${state.course.idioma_nombre}", "solucion": "traducción natural al español", "nota_gramatical": "..." }
4. "hueco_activo": { "tipo": "hueco_activo", "prompt": "Completa: '...'", "frase_con_hueco": "... ___ ...", "palabra_objetivo": "...", "solucion": "frase completa", "ipa": "/.../", "aprox": "...", "nota_gramatical": "..." }
5. "transformacion": { "tipo": "transformacion", "base": "frase base en ${state.course.idioma_nombre}", "orden": "instrucción en español (ej. Pasa a plural / Cambia a She / Pasa a negativo)", "etiqueta": "ej. Singular → Plural", "solucion": "frase transformada", "nota_gramatical": "...", "version_nativa": "..." }
6. "pronunciacion": { "tipo": "pronunciacion", "audio_texto": "frase en ${state.course.idioma_nombre}", "solucion": "misma frase", "nota_gramatical": "...", "version_nativa": "..." }
7. "produccion_intencion": { "tipo": "produccion_intencion", "situacion": "situación en español sin pistas", "solucion": "frase esperada en ${state.course.idioma_nombre}", "nota_gramatical": "...", "version_nativa": "..." }

Devuelve ÚNICAMENTE un JSON válido: { "ejercicios": [ ...10 objetos... ] }`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.5 }
    })
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const parsed = JSON.parse(rawText.replace(/^```json\s*|\s*```$/g, "").trim());
  if (!Array.isArray(parsed.ejercicios) || parsed.ejercicios.length < 5) {
    throw new Error("Formato de sesión IA inválido");
  }
  return parsed.ejercicios;
}

// =========================================================================
// PRUEBA DE SALTO DE ETAPA (5 RETOS)
// =========================================================================

function startStagePlacement(targetSectionIndex) {
  const priorUnits = getAllCourseUnits().filter(u => u.sectionIndex < targetSectionIndex);
  const priorVocab = getAllCourseVocab().filter(v => v.sectionIndex < targetSectionIndex);
  const priorTransforms = getAllCourseTransformations(targetSectionIndex - 1);

  const testExercises = [];
  const used = new Set();
  const addUnique = (ex) => {
    if (!ex) return;
    const sig = exerciseSignature(ex);
    if (!used.has(sig)) { used.add(sig); testExercises.push(ex); }
  };

  // Mezclar 2 transformaciones + 1 hueco + 1 lectura + 1 producción de las etapas previas
  shuffle(priorTransforms).slice(0, 2).forEach(addUnique);
  shuffle(priorVocab).forEach(v => {
    if (testExercises.length < 3) addUnique(makeClozeFromVocab(v));
    else if (testExercises.length < 4) addUnique(makeReadFromVocab(v));
    else if (testExercises.length < 5) addUnique(makeProductionFromVocab(v));
  });

  // Fallback si hubiera menos de 5
  priorUnits.forEach(u => {
    u.nodos.forEach(n => {
      (n.ejercicios || []).forEach(ex => {
        if (testExercises.length < 5 && ex.tipo !== "intro_concepto" && ex.tipo !== "rafaga") {
          addUnique(ex);
        }
      });
    });
  });

  state.sessionMode = "placement";
  state.returnTab = "path-view";
  state.placementTargetSection = targetSectionIndex;
  state.activeUnit = priorUnits[priorUnits.length - 1] || null;
  state.activeNode = null;
  state.activeExercises = testExercises.slice(0, 5);
  state.currentExerciseIndex = 0;
  state.rafagaStepIndex = 0;
  state.sessionHits = 0;
  state.sessionErrors = 0;

  openLessonContainer();
  el.phaseExercise.classList.remove("hidden");
  renderCurrentExercise();
}

function finishPlacementTest() {
  const passed = state.sessionErrors <= 1; // Mínimo 4 de 5
  el.phaseExercise.classList.add("hidden");
  el.phaseSummary.classList.remove("hidden");

  if (passed) {
    // Desbloquear todos los nodos de etapas anteriores e inyectar vocabulario en Caja 2 SRS
    state.course.secciones.forEach((sec, idx) => {
      if (idx < state.placementTargetSection) {
        sec.unidades.forEach(u => {
          saveUnitToNotebook(u, 2);
          u.nodos.forEach(n => {
            if (!state.completedNodes.includes(n.id)) state.completedNodes.push(n.id);
          });
        });
      }
    });
    saveLanguageState();
    updateBadges();

    el.phaseSummary.innerHTML = `
      <div style="font-size:2.6rem; margin-bottom:0.4rem;">🚀</div>
      <h3 style="margin-bottom:0.35rem;">¡Etapa desbloqueada!</h3>
      <p class="modal-desc">Has superado la prueba (${state.sessionHits}/${state.activeExercises.length}). El vocabulario y gramática previa se han añadido a tu Cuaderno.</p>
      <button id="btn-summary-done" class="btn-primary full-btn">Ir a la Ruta</button>
    `;
  } else {
    el.phaseSummary.innerHTML = `
      <div style="font-size:2.4rem; margin-bottom:0.4rem;">🎯</div>
      <h3 style="margin-bottom:0.35rem;">Casi lo logras (${state.sessionHits}/${state.activeExercises.length})</h3>
      <p class="modal-desc">Necesitas al menos 4 aciertos para saltar la etapa. Repasa un par de lecciones previas y vuelve a intentarlo.</p>
      <button id="btn-summary-done" class="btn-primary full-btn">Volver a la Ruta</button>
    `;
  }

  document.getElementById("btn-summary-done").addEventListener("click", exitLesson);
}

// =========================================================================
// INICIO DE SESIONES (NODO DE RUTA / PRÁCTICA INFINITA)
// =========================================================================

function openLessonContainer() {
  el.tabContents.forEach(c => c.classList.remove("active"));
  el.mainTabs.classList.add("hidden");
  el.activeLessonView.classList.remove("hidden");
  el.lessonLoading.classList.add("hidden");
  el.phaseExercise.classList.add("hidden");
  el.phaseConversation.classList.add("hidden");
  el.phaseSummary.classList.add("hidden");
}

function startNode(unit, node, sectionIndex) {
  saveUnitToNotebook(unit);
  state.sessionMode = "node";
  state.returnTab = "path-view";
  state.activeUnit = unit;
  state.activeNode = node;
  state.currentExerciseIndex = 0;
  state.rafagaStepIndex = 0;
  state.sessionHits = 0;
  state.sessionErrors = 0;

  openLessonContainer();

  if (node.tipo === "conversacion") {
    updateProgressBar(1, 1);
    startConversationPhase();
  } else {
    state.activeExercises = composeEnrichedNodeLesson(unit, node, sectionIndex);
    el.phaseExercise.classList.remove("hidden");
    renderCurrentExercise();
  }
}

async function startInfiniteSession() {
  state.sessionMode = "infinite";
  state.returnTab = "infinite-view";
  state.activeUnit = getAllCourseUnits()[0] || null;
  state.activeNode = null;
  state.currentExerciseIndex = 0;
  state.rafagaStepIndex = 0;
  state.sessionHits = 0;
  state.sessionErrors = 0;

  openLessonContainer();
  updateProgressBar(1, 10);

  if (state.aiKey) {
    el.lessonLoading.classList.remove("hidden");
    el.lessonLoadingText.textContent = "Componiendo tu sesión de 10 pasos con IA...";
    try {
      state.activeExercises = await composeInfiniteWithGeminiAI(state.infiniteFocus);
    } catch (e) {
      console.warn("Fallback a compositor local:", e);
      state.activeExercises = composeLocalInfiniteSession(state.infiniteFocus);
    }
    el.lessonLoading.classList.add("hidden");
  } else {
    state.activeExercises = composeLocalInfiniteSession(state.infiniteFocus);
  }

  el.phaseExercise.classList.remove("hidden");
  renderCurrentExercise();
}

function finishInfiniteSession() {
  el.phaseExercise.classList.add("hidden");
  el.phaseSummary.classList.remove("hidden");
  el.phaseSummary.innerHTML = `
    <div style="font-size:2.5rem; margin-bottom:0.4rem;">⚡</div>
    <h3 style="margin-bottom:0.35rem;">Sesión de 10 pasos completada</h3>
    <p class="modal-desc">Has consolidado vocabulario previo, transformaciones y nuevas estructuras (${state.sessionHits} aciertos).</p>
    <div style="display:flex; flex-direction:column; gap:0.6rem;">
      <button id="btn-infinite-again" class="btn-primary full-btn">⚡ Otra sesión (10 pasos nuevos)</button>
      <button id="btn-summary-exit" class="pill-btn">Volver</button>
    </div>
  `;
  document.getElementById("btn-infinite-again").addEventListener("click", startInfiniteSession);
  document.getElementById("btn-summary-exit").addEventListener("click", exitLesson);
}

function exitLesson() {
  hideWordTooltip();
  stopSpeechRecognition();
  window.speechSynthesis.cancel();
  el.activeLessonView.classList.add("hidden");
  el.mainTabs.classList.remove("hidden");
  activateMainTab(state.returnTab || "path-view");
  renderRoadmap();
}

function updateProgressBar(current, total) {
  const pct = Math.round((current / Math.max(1, total)) * 100);
  el.lessonProgressFill.style.width = `${pct}%`;
  el.lessonStepLabel.textContent = `${current}/${total}`;
}

function getActiveExerciseStep() {
  const ex = state.activeExercises[state.currentExerciseIndex];
  if (ex && ex.tipo === "rafaga") {
    const step = ex.pasos[state.rafagaStepIndex];
    return { ...ex, ...step, isRafagaStep: true, prompt: step.prompt_es };
  }
  return ex;
}

// =========================================================================
// RENDERIZADO DE EJERCICIOS (INCLUYE TRANSFORMACIÓN GRAMATICAL)
// =========================================================================

function renderCurrentExercise() {
  hideWordTooltip();
  stopSpeechRecognition();
  const list = state.activeExercises;
  const rawEx = list[state.currentExerciseIndex];
  const ex = getActiveExerciseStep();
  if (!rawEx) { completeCurrentSession(); return; }

  state.clozeHintLevel = 0;
  updateProgressBar(state.currentExerciseIndex + 1, list.length);
  el.feedbackPanel.classList.add("hidden");
  el.exerciseActionsBar.classList.remove("hidden");
  el.btnCheckAnswer.classList.remove("hidden");
  el.btnToggleNotebookPeek.classList.toggle("hidden", state.sessionMode === "placement" || !state.activeUnit);
  el.userAnswer.value = "";
  state.spokenText = "";
  el.speechTranscript.textContent = "Pulsa el micrófono para pronunciar";

  el.introCardArea.classList.add("hidden");
  el.audioChoiceArea.classList.add("hidden");
  el.clozeBox.classList.add("hidden");
  el.transformBox.classList.add("hidden");
  el.rafagaBox.classList.add("hidden");
  el.targetSentenceBox.classList.add("hidden");
  el.audioControls.classList.add("hidden");
  el.moldBox.classList.add("hidden");
  el.textInputArea.classList.add("hidden");
  el.speechInputArea.classList.add("hidden");
  el.btnCantListen.classList.add("hidden");
  el.btnCantSpeak.classList.add("hidden");

  if (rawEx.tipo === "intro_concepto") {
    saveVocabItem(rawEx);
    el.exerciseTypeBadge.textContent = "Nueva palabra";
    el.exercisePrompt.textContent = "";
    el.exerciseActionsBar.classList.add("hidden");
    el.introCardArea.classList.remove("hidden");

    const extraMeta = [
      rawEx.genero ? `Género: ${rawEx.genero}` : "",
      rawEx.plural ? `Plural: ${rawEx.plural}` : ""
    ].filter(Boolean).join(" · ");

    el.introCardArea.innerHTML = `
      <div class="intro-emoji">${rawEx.icono || "✨"}</div>
      <div class="intro-word">${escapeHtml(rawEx.palabra)}</div>
      <div class="intro-translation">${escapeHtml(rawEx.traduccion)}</div>
      <div class="phonetic-pill">
        <span class="ipa-code">${escapeHtml(rawEx.ipa || "")}</span>
        <span>·</span>
        <span class="aprox-sound">"${escapeHtml(rawEx.aprox || rawEx.palabra)}"</span>
      </div>
      ${extraMeta ? `<div style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0.8rem;">${escapeHtml(extraMeta)}</div>` : ""}
      <div class="audio-bar" style="justify-content:center;">
        <button id="btn-intro-normal" class="pill-btn">🔊 Escuchar</button>
        <button id="btn-intro-slow" class="pill-btn">🐢 Lento</button>
      </div>
      ${(rawEx.nota_fonetica || rawEx.ejemplo) ? `
        <div class="intro-details">
          ${rawEx.nota_fonetica ? `<div>${escapeHtml(rawEx.nota_fonetica)}</div>` : ""}
          ${rawEx.ejemplo ? `
            <div class="intro-example-row">
              <div>
                <strong>${escapeHtml(rawEx.ejemplo)}</strong>
                <small style="display:block; color:var(--text-muted);">${escapeHtml(rawEx.ejemplo_es || "")}</small>
              </div>
              <button id="btn-intro-example-audio" class="btn-audio-mini">🔊</button>
            </div>
          ` : ""}
        </div>
      ` : ""}
      <button id="btn-intro-continue" class="btn-primary full-btn">Continuar</button>
    `;

    document.getElementById("btn-intro-normal").addEventListener("click", () => speakText(rawEx.palabra, 0.95));
    document.getElementById("btn-intro-slow").addEventListener("click", () => speakText(rawEx.palabra, 0.65));
    document.getElementById("btn-intro-example-audio")?.addEventListener("click", () => speakText(rawEx.ejemplo, 0.92));
    document.getElementById("btn-intro-continue").addEventListener("click", nextExercise);

    speakText(rawEx.palabra, 0.95);
  } else if (rawEx.tipo === "oido_concepto") {
    el.exerciseTypeBadge.textContent = state.sessionMode === "placement" ? "Prueba · Oído" : "Oído";
    el.exercisePrompt.textContent = rawEx.prompt;
    el.btnCheckAnswer.classList.add("hidden");

    if (state.cantListenMode) {
      el.moldBox.innerHTML = `🔇 <strong>${escapeHtml(rawEx.audio_texto)}</strong> (${escapeHtml(rawEx.ipa || "")})`;
      el.moldBox.classList.remove("hidden");
    } else {
      el.audioControls.classList.remove("hidden");
      el.btnCantListen.classList.remove("hidden");
      speakText(rawEx.audio_texto, 0.95);
    }

    el.audioChoiceArea.classList.remove("hidden");
    el.audioChoiceArea.innerHTML = rawEx.opciones.map((op, idx) => `
      <button class="choice-card" data-idx="${idx}">
        <span class="choice-emoji">${op.icono || "🔹"}</span>
        <span class="choice-label">${escapeHtml(op.etiqueta)}</span>
      </button>
    `).join("");

    el.audioChoiceArea.querySelectorAll(".choice-card").forEach(btn => {
      btn.addEventListener("click", () => handleAudioChoice(rawEx, Number(btn.dataset.idx)));
    });
  } else if (rawEx.tipo === "hueco_activo") {
    el.exerciseTypeBadge.textContent = "Completar";
    el.exercisePrompt.textContent = rawEx.prompt;
    el.clozeBox.classList.remove("hidden");
    el.clozeHintText.textContent = "";
    el.clozeSentence.innerHTML = escapeHtml(rawEx.frase_con_hueco).replace("___", `<span class="cloze-blank">____</span>`);
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = "Escribe la palabra que falta...";
    el.userAnswer.focus();
  } else if (rawEx.tipo === "transformacion") {
    el.exerciseTypeBadge.textContent = "Transformación";
    el.exercisePrompt.textContent = rawEx.orden;
    el.transformBox.classList.remove("hidden");
    el.transformBadge.textContent = `↳ ${rawEx.etiqueta || "Transformar"}`;
    renderInteractiveSentence(el.transformBase, rawEx.base, rawEx.glosario);
    el.audioControls.classList.remove("hidden");
    el.btnCantListen.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = `Escribe la frase transformada en ${state.course.idioma_nombre}...`;
    el.userAnswer.focus();
    speakText(rawEx.base, 0.98);
  } else if (rawEx.tipo === "rafaga") {
    el.exerciseTypeBadge.textContent = "Ráfaga";
    el.exercisePrompt.textContent = rawEx.titulo_rafaga || "Construye las variantes:";
    el.rafagaBox.classList.remove("hidden");
    el.rafagaStepLabel.textContent = `Paso ${state.rafagaStepIndex + 1} de ${rawEx.pasos.length}`;
    el.rafagaDots.innerHTML = rawEx.pasos.map((_, idx) => {
      const cls = idx < state.rafagaStepIndex ? "done" : idx === state.rafagaStepIndex ? "active" : "";
      return `<span class="rafaga-dot ${cls}"></span>`;
    }).join("");
    el.rafagaPrompt.textContent = ex.prompt_es;
    el.rafagaHint.textContent = ex.pista_es || "";
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = `Escribe en ${state.course.idioma_nombre}...`;
    el.userAnswer.focus();
  } else if (rawEx.tipo === "produccion_intencion") {
    el.exerciseTypeBadge.textContent = "Producción libre";
    el.exercisePrompt.textContent = rawEx.situacion;
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = `Exprésalo en ${state.course.idioma_nombre}...`;
    el.userAnswer.focus();
  } else if (rawEx.tipo === "traduccion_lectura") {
    el.exerciseTypeBadge.textContent = "Traducir";
    el.exercisePrompt.textContent = "Traduce al español (toca una palabra si dudas):";
    el.targetSentenceBox.classList.remove("hidden");
    renderInteractiveSentence(el.targetSentenceBox, rawEx.frase_objetivo, rawEx.glosario);
    el.audioControls.classList.remove("hidden");
    el.btnCantListen.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = "Escribe en español...";
    el.userAnswer.focus();
    speakText(rawEx.frase_objetivo, 1.0);
  } else if (rawEx.tipo === "dictado") {
    if (state.cantListenMode) {
      el.exerciseTypeBadge.textContent = "Completar";
      el.exercisePrompt.textContent = `Completa la frase en ${state.course.idioma_nombre}:`;
      el.moldBox.textContent = rawEx.solucion.replace(/[a-záéíóú]/gi, "_");
      el.moldBox.classList.remove("hidden");
      el.textInputArea.classList.remove("hidden");
    } else {
      el.exerciseTypeBadge.textContent = "Dictado";
      el.exercisePrompt.textContent = `Escucha y escribe en ${state.course.idioma_nombre}:`;
      el.audioControls.classList.remove("hidden");
      el.btnCantListen.classList.remove("hidden");
      el.textInputArea.classList.remove("hidden");
      el.userAnswer.placeholder = "Escribe lo que oyes...";
      speakText(rawEx.audio_texto, 1.0);
    }
    el.userAnswer.focus();
  } else if (rawEx.tipo === "pronunciacion") {
    el.targetSentenceBox.classList.remove("hidden");
    renderInteractiveSentence(el.targetSentenceBox, rawEx.audio_texto, rawEx.glosario);
    if (!state.cantListenMode) {
      el.audioControls.classList.remove("hidden");
      el.btnCantListen.classList.remove("hidden");
    }

    if (state.cantSpeakMode) {
      el.exerciseTypeBadge.textContent = "Escritura";
      el.exercisePrompt.textContent = `Escribe de memoria en ${state.course.idioma_nombre}:`;
      el.textInputArea.classList.remove("hidden");
      el.userAnswer.focus();
    } else {
      el.exerciseTypeBadge.textContent = "Pronunciar";
      el.exercisePrompt.textContent = "Lee y repite en voz alta:";
      el.btnCantSpeak.classList.remove("hidden");
      el.speechInputArea.classList.remove("hidden");
    }
  } else if (rawEx.tipo === "molde") {
    el.exerciseTypeBadge.textContent = "Construir";
    el.exercisePrompt.textContent = rawEx.prompt;
    el.moldBox.textContent = rawEx.molde;
    el.moldBox.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = `Escribe en ${state.course.idioma_nombre}...`;
    el.userAnswer.focus();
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
    state.sessionHits++;
    el.feedbackPanel.classList.add("correct");
    el.feedbackTitle.textContent = "✅ Correcto";
  } else {
    state.sessionErrors++;
    el.feedbackPanel.classList.add("incorrect");
    el.feedbackTitle.textContent = "❌ No exactamente";
    if (state.sessionMode !== "placement") {
      upsertSRSCard({
        id: `phrase::${ex.audio_texto.toLowerCase()}`,
        tipo: "frase",
        langCode: state.course.idioma_codigo,
        target: ex.audio_texto,
        spanish: ex.opciones.find(o => o.correcta).etiqueta,
        ipa: ex.ipa || "",
        aprox: ex.aprox || "",
        ejemplo: ex.audio_texto,
        ejemplo_es: ex.opciones.find(o => o.correcta).etiqueta
      }, true);
    }
  }

  el.diffOutput.innerHTML = `
    <div class="sol-audio-row">
      <div><strong>${escapeHtml(ex.audio_texto)}</strong> · <span class="ipa-code">${escapeHtml(ex.ipa || "")}</span> · <span class="aprox-sound">"${escapeHtml(ex.aprox || "")}"</span></div>
      <button class="btn-audio-mini" data-speak="${escapeHtml(ex.audio_texto)}" data-lang="${escapeHtml(state.course.idioma_codigo)}">🔊</button>
    </div>
  `;
  el.feedbackExplanation.textContent = ex.explicacion_error || "";
}

function showClozeHint() {
  const ex = getActiveExerciseStep();
  const target = ex.palabra_objetivo || "";
  state.clozeHintLevel++;

  if (state.clozeHintLevel === 1) {
    el.clozeHintText.textContent = `Empieza por "${target[0]}" (${target.length} letras)`;
  } else if (state.clozeHintLevel === 2) {
    el.clozeHintText.textContent = `Suena "${ex.aprox || target}" (${ex.ipa || ""})`;
    speakText(target, 0.8);
  } else {
    el.clozeHintText.textContent = `Solución: "${target}"`;
  }
}

function getCurrentAudioText(ex) {
  return ex.audio_texto || ex.frase_objetivo || ex.base || ex.palabra || ex.solucion;
}

// === MICRÓFONO ===
function toggleSpeechRecognition() {
  if (state.isRecording) { stopSpeechRecognition(); return; }
  startRecognitionInstance((text) => {
    state.spokenText = text;
    el.speechTranscript.textContent = `"${text}"`;
  }, () => {
    state.isRecording = true;
    el.btnRecord.classList.add("recording");
    el.btnRecord.textContent = "🛑 Escuchando...";
    el.speechTranscript.textContent = "Habla ahora...";
  }, (errMsg) => {
    state.isRecording = false;
    el.btnRecord.classList.remove("recording");
    el.btnRecord.textContent = "🎤 Pulsar y hablar";
    if (errMsg) el.speechTranscript.textContent = errMsg;
  });
}

function toggleChatMic() {
  if (state.isChatRecording) { stopSpeechRecognition(); return; }
  startRecognitionInstance((text) => {
    el.chatUserInput.value = text;
  }, () => {
    state.isChatRecording = true;
    el.btnChatMic.classList.add("recording");
  }, () => {
    state.isChatRecording = false;
    el.btnChatMic.classList.remove("recording");
  });
}

function startRecognitionInstance(onResultText, onStartUI, onEndUI) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { onEndUI("Micrófono no disponible aquí."); return; }
  try {
    if (state.activeRecognition) state.activeRecognition.abort();
    const rec = new SR();
    state.activeRecognition = rec;
    rec.lang = state.course.idioma_codigo;
    rec.interimResults = true;
    rec.onstart = onStartUI;
    rec.onresult = (e) => {
      let t = "";
      for (let i = e.resultIndex; i < e.results.length; i++) t += e.results[i][0].transcript;
      onResultText(t);
    };
    rec.onerror = (e) => onEndUI(`Error (${e.error})`);
    rec.onend = () => onEndUI("");
    rec.start();
  } catch (e) {
    onEndUI("");
  }
}

function stopSpeechRecognition() {
  if (state.activeRecognition) { try { state.activeRecognition.abort(); } catch (e) {} state.activeRecognition = null; }
  state.isRecording = false;
  state.isChatRecording = false;
  el.btnRecord?.classList.remove("recording");
  if (el.btnRecord) el.btnRecord.textContent = "🎤 Pulsar y hablar";
  el.btnChatMic?.classList.remove("recording");
}

// =========================================================================
// MOTOR DE EVALUACIÓN PEDAGÓGICA (CAPA 1 LOCAL + CAPA 2 IA OPCIONAL)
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

function lookupMeaning(word, ex) {
  const key = cleanToken(word).toLowerCase();
  if (!key) return null;

  if (ex && ex.glosario && ex.glosario[key]) {
    const entry = ex.glosario[key];
    return typeof entry === "string" ? entry : entry.traduccion;
  }

  const fromVocab = state.vocabList.find(v => v.palabra.toLowerCase() === key);
  if (fromVocab && fromVocab.traduccion) return fromVocab.traduccion;

  const hit = getAllCourseVocab().find(v => v.palabra.toLowerCase() === key);
  if (hit) return hit.traduccion;

  return CORE_GLOSSARY[key] || null;
}

function formatWordWithMeaning(word, ex) {
  const clean = cleanToken(word);
  const meaning = lookupMeaning(clean, ex);
  return meaning
    ? `<code>${escapeHtml(clean)}</code> (<em>${escapeHtml(meaning)}</em>)`
    : `<code>${escapeHtml(clean)}</code>`;
}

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

function runLocalPedagogicalEval(rawInput, bestSol, ex) {
  const { hunks } = alignWordHunks(rawInput, bestSol);
  const answerLang = ex.tipo === "traduccion_lectura" ? "es" : state.course.idioma_codigo.slice(0, 2);
  const userNorm = normalize(rawInput);
  const solNorm = normalize(bestSol);

  const items = [];
  const diffHtmlParts = [];
  let onlyMinorTypos = true;
  let hasAnyDiff = false;

  if (answerLang === "en") {
    const userHasFuture = /\b(going to|will)\b/.test(userNorm);
    const solHasFuture = /\b(going to|will)\b/.test(solNorm);
    const userHasIng = /\b\w+ing\b/.test(userNorm);
    const solHasIng = /\b\w+ing\b/.test(solNorm);
    const userHasPast = /\b(did|was|were|\w+ed)\b/.test(userNorm) && !/\b(tired|interested|bored)\b/.test(userNorm);
    const solHasPast = /\b(did|was|were|\w+ed)\b/.test(solNorm) && !/\b(tired|interested|bored)\b/.test(solNorm);

    if (userHasFuture && !solHasFuture) {
      items.push("<strong>Tiempo verbal:</strong> Has usado futuro (<code>going to</code> / <code>will</code>) en lugar de <strong>Presente Simple</strong>.");
      onlyMinorTypos = false;
    } else if (userHasIng && !solHasIng) {
      items.push("<strong>Tiempo verbal:</strong> Has usado forma continua (<code>-ing</code>) en lugar de <strong>Presente Simple</strong>.");
      onlyMinorTypos = false;
    } else if (userHasPast && !solHasPast) {
      items.push("<strong>Tiempo verbal:</strong> Has escrito la frase en <strong>pasado</strong> cuando correspondía <strong>presente</strong>.");
      onlyMinorTypos = false;
    }
  }

  const allExtra = hunks.filter(h => h.type !== "equal").flatMap(h => h.user).map(normalize).filter(Boolean);
  const allMissing = hunks.filter(h => h.type !== "equal").flatMap(h => h.sol).map(normalize).filter(Boolean);
  const isPureOrderError = allExtra.length > 0 && allExtra.length === allMissing.length &&
    [...allExtra].sort().join("|") === [...allMissing].sort().join("|");

  if (isPureOrderError) {
    items.push("<strong>Orden:</strong> Tienes las palabras correctas, pero cambia su posición en la frase.");
    onlyMinorTypos = false;
  }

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
      if (h.user.length === 1 && h.sol.length === 1) {
        const uRaw = h.user[0], sRaw = h.sol[0];
        const uNorm = normalize(uRaw), sNorm = normalize(sRaw);

        if (isTypo(uRaw, sRaw)) {
          diffHtmlParts.push(`<span class="word-typo">${escapeHtml(uRaw)}</span>`);
          items.push(`<strong>Ortografía:</strong> Has escrito <code>${escapeHtml(cleanToken(uRaw))}</code> en lugar de <code>${escapeHtml(cleanToken(sRaw))}</code>.`);
          return;
        }

        onlyMinorTypos = false;
        diffHtmlParts.push(`<span class="word-err">${escapeHtml(uRaw)}</span>`);
        if (isPureOrderError) return;

        if (answerLang === "en" && uNorm === "no" && (sNorm === "do not" || sNorm === "does not")) {
          items.push(`<strong>Negación:</strong> Has usado <code>no</code> cuando corresponde <code>${escapeHtml(cleanToken(sRaw))}</code> delante del verbo.`);
          return;
        }

        if (answerLang === "en" && (sNorm === uNorm + "s" || sNorm === uNorm + "es")) {
          items.push(`<strong>Flexión (-s):</strong> Falta la <code>-s</code> final en <code>${escapeHtml(cleanToken(sRaw))}</code> (plural o 3ª persona singular).`);
          return;
        }

        if (answerLang === "en" && (uNorm === sNorm + "s" || uNorm === sNorm + "es")) {
          items.push(`<strong>Forma base:</strong> Aquí sobra la <code>-s</code> final (debe ser <code>${escapeHtml(cleanToken(sRaw))}</code>).`);
          return;
        }

        if (answerLang === "en" && uNorm === "have" && sNorm === "has") {
          items.push(`<strong>Conjugación:</strong> Con <em>he/she/it</em> se usa <code>has</code> en lugar de <code>have</code>.`);
          return;
        }

        if (answerLang === "en" && pronounsEn.includes(uNorm) && pronounsEn.includes(sNorm)) {
          items.push(`<strong>Persona:</strong> Has usado ${formatWordWithMeaning(uRaw, ex)} cuando se pedía ${formatWordWithMeaning(sRaw, ex)}.`);
          return;
        }

        items.push(`<strong>Vocabulario:</strong> Has puesto ${formatWordWithMeaning(uRaw, ex)} en lugar de ${formatWordWithMeaning(sRaw, ex)}.`);
      } else {
        onlyMinorTypos = false;
        diffHtmlParts.push(h.user.map(w => `<span class="word-err">${escapeHtml(w)}</span>`).join(" "));
        if (!isPureOrderError) {
          items.push(`<strong>Expresión:</strong> Has escrito <code>${escapeHtml(h.user.join(" "))}</code> donde se esperaba <code>${escapeHtml(h.sol.join(" "))}</code>.`);
        }
      }
    } else if (h.type === "extra") {
      onlyMinorTypos = false;
      diffHtmlParts.push(h.user.map(w => `<span class="word-err">${escapeHtml(w)}</span>`).join(" "));
      if (!isPureOrderError) {
        items.push(`<strong>Sobra:</strong> <code>${escapeHtml(h.user.join(" "))}</code> no es necesario aquí.`);
      }
    } else if (h.type === "missing") {
      onlyMinorTypos = false;
      if (!isPureOrderError) {
        const missingClean = h.sol.map(cleanToken);
        const firstNorm = normalize(missingClean[0] || "");

        if (answerLang === "en" && missingClean.length === 1 && pronounsEn.includes(firstNorm) && ex.tipo !== "hueco_activo") {
          items.push(`<strong>Sujeto omitido:</strong> En inglés es obligatorio incluir ${formatWordWithMeaning(missingClean[0], ex)}.`);
        } else if (answerLang === "en" && missingClean.length === 1 && articlesEn.includes(firstNorm)) {
          items.push(`<strong>Artículo:</strong> Falta <code>${escapeHtml(missingClean[0])}</code> delante del sustantivo.`);
        } else if (answerLang === "en" && missingClean.length === 1 && prepsEn.includes(firstNorm)) {
          items.push(`<strong>Preposición:</strong> Falta <code>${escapeHtml(missingClean[0])}</code>.`);
        } else {
          items.push(`<strong>Falta:</strong> ${missingClean.map(w => formatWordWithMeaning(w, ex)).join(", ")}.`);
        }
      }
    }
  });

  const verdict = !hasAnyDiff ? "correcto" : (onlyMinorTypos ? "casi" : "incorrecto");
  return { verdict, userDiffHtml: diffHtmlParts.join(" "), items };
}

async function evaluateWithGeminiAI(rawInput, ex) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(state.aiModel)}:generateContent?key=${encodeURIComponent(state.aiKey)}`;

  const systemPrompt = `Eres un tutor de idiomas claro y conciso. Evalúa la respuesta de un estudiante de ${state.course.idioma_nombre} (idioma base: español).
Si es correcta y cumple exactamente la intención o transformación pedida (aunque use sinónimos válidos), marca "veredicto": "correcto".
Si solo hay 1 errata leve de ortografía, marca "veredicto": "casi".
Si hay fallos, marca "veredicto": "incorrecto" y explica en español qué escribió, por qué está mal (tiempo verbal, plural/género, conjugación, significado de la palabra usada frente a la pedida) y cómo debe ser.
Responde SOLO en JSON:
{
  "veredicto": "correcto" | "casi" | "incorrecto",
  "errores": [{ "categoria": "Tiempo verbal | Plural/Género | Vocabulario | Gramática | Ortografía", "explicacion": "1 frase directa en español" }],
  "correccion": "Frase corregida",
  "version_nativa": "Cómo lo diría un nativo"
}`;

  const userPayload = `Tipo: ${ex.tipo}
Consigna: ${ex.orden ? `${ex.orden} (Base: ${ex.base})` : (ex.situacion || ex.prompt || ex.frase_objetivo || ex.audio_texto || "")}
Modelo: ${ex.solucion}
Alumno: ${rawInput}`;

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
  return JSON.parse(rawText.replace(/^```json\s*|\s*```$/g, "").trim());
}

async function checkAnswer() {
  hideWordTooltip();
  stopSpeechRecognition();
  const ex = getActiveExerciseStep();
  const isVoice = ex.tipo === "pronunciacion" && !state.cantSpeakMode;
  const rawInput = isVoice ? state.spokenText : el.userAnswer.value;

  if (!rawInput.trim()) return alert("Responde antes de comprobar.");

  const candidates = [ex.solucion, ...(ex.soluciones_alternativas || [])];
  if (ex.tipo === "hueco_activo" && ex.palabra_objetivo) {
    candidates.unshift(ex.palabra_objetivo);
  }

  const userNorm = normalize(rawInput);
  const matchedCandidate = candidates.find(cand => normalize(cand) === userNorm);
  const answerLang = ex.tipo === "traduccion_lectura" ? "es-ES" : state.course.idioma_codigo;

  el.btnCheckAnswer.classList.add("hidden");
  el.feedbackPanel.classList.remove("hidden", "correct", "almost", "incorrect");

  const generalRule = ex.nota_gramatical || ex.explicacion_error;
  const ruleHtml = generalRule
    ? `<details class="rule-collapse"><summary>📌 Ver regla gramatical</summary><p>${escapeHtml(generalRule)}</p></details>`
    : "";

  if (matchedCandidate) {
    state.sessionHits++;
    el.feedbackPanel.classList.add("correct");
    el.feedbackTitle.textContent = "✅ ¡Exacto!";
    el.diffOutput.innerHTML = renderSolAudioRow(ex.solucion, answerLang);
    el.feedbackExplanation.innerHTML = ruleHtml;
    if (answerLang !== "es-ES") speakText(ex.solucion, 0.95);
    renderNativeBox(ex.version_nativa);
    return;
  }

  const compareTarget = ex.tipo === "hueco_activo" && rawInput.trim().split(/\s+/).length <= 2
    ? (ex.palabra_objetivo || ex.solucion)
    : candidates.reduce((best, cand) =>
        alignWordHunks(rawInput, cand).matchedCount > alignWordHunks(rawInput, best).matchedCount ? cand : best,
      candidates[0]);

  const localEval = runLocalPedagogicalEval(rawInput, compareTarget, ex);

  if (state.aiKey) {
    el.feedbackTitle.textContent = "🤖 Analizando...";
    el.diffOutput.innerHTML = escapeHtml(rawInput);
    el.feedbackExplanation.innerHTML = "";
    el.nativeBox.classList.add("hidden");

    try {
      const ai = await evaluateWithGeminiAI(rawInput, ex);
      const verdictClass = ai.veredicto === "correcto" ? "correct" : ai.veredicto === "casi" ? "almost" : "incorrect";
      el.feedbackPanel.classList.add(verdictClass);

      if (ai.veredicto === "correcto") {
        state.sessionHits++;
        el.feedbackTitle.textContent = "✅ ¡Correcto!";
        el.diffOutput.innerHTML = renderSolAudioRow(rawInput, answerLang);
        el.feedbackExplanation.innerHTML = ruleHtml;
        if (answerLang !== "es-ES") speakText(rawInput, 0.95);
      } else {
        if (ai.veredicto === "casi") state.sessionHits++;
        else state.sessionErrors++;

        const finalSol = ai.correccion || ex.solucion;
        el.feedbackTitle.textContent = ai.veredicto === "casi" ? "⚠️ ¡Casi!" : "❌ Revisa estos puntos";
        el.diffOutput.innerHTML = `
          <div>${localEval.userDiffHtml}</div>
          ${renderSolAudioRow(finalSol, answerLang)}
        `;
        const listHtml = (ai.errores || [])
          .map(err => `<li><strong>${escapeHtml(err.categoria)}:</strong> ${escapeHtml(err.explicacion)}</li>`)
          .join("");
        el.feedbackExplanation.innerHTML = `<ul class="diag-list">${listHtml}</ul>${ruleHtml}`;
        if (ai.veredicto === "incorrecto" && state.sessionMode !== "placement") registerFailedExerciseSRS(ex);
      }

      renderNativeBox(ai.version_nativa || ex.version_nativa);
      return;
    } catch (err) {
      console.warn("Fallback local:", err);
    }
  }

  if (localEval.verdict === "casi") {
    state.sessionHits++;
    el.feedbackPanel.classList.add("almost");
    el.feedbackTitle.textContent = "⚠️ ¡Casi! Pequeña errata";
  } else {
    state.sessionErrors++;
    el.feedbackPanel.classList.add("incorrect");
    el.feedbackTitle.textContent = "❌ Revisa estos puntos";
    if (state.sessionMode !== "placement") registerFailedExerciseSRS(ex);
  }

  el.diffOutput.innerHTML = `
    <div>${localEval.userDiffHtml}</div>
    ${renderSolAudioRow(ex.solucion, answerLang)}
  `;
  el.feedbackExplanation.innerHTML = `
    <ul class="diag-list">${localEval.items.map(it => `<li>${it}</li>`).join("")}</ul>
    ${ruleHtml}
  `;

  renderNativeBox(ex.version_nativa);
}

function renderSolAudioRow(text, langCode) {
  return `
    <div class="sol-audio-row">
      <span class="word-ok">${escapeHtml(text)}</span>
      <div style="display:flex; gap:0.3rem;">
        <button class="btn-audio-mini" data-speak="${escapeHtml(text)}" data-lang="${escapeHtml(langCode)}" title="Escuchar normal">🔊</button>
        <button class="btn-audio-mini" data-speak-slow="${escapeHtml(text)}" data-lang="${escapeHtml(langCode)}" title="Escuchar despacio">🐢</button>
      </div>
    </div>
  `;
}

function renderNativeBox(text) {
  if (text) {
    el.nativeBox.classList.remove("hidden");
    el.nativeText.textContent = text;
  } else {
    el.nativeBox.classList.add("hidden");
  }
}

function registerFailedExerciseSRS(ex) {
  const isSpanishTarget = ex.tipo === "traduccion_lectura";
  const target = isSpanishTarget ? ex.frase_objetivo : ex.solucion;
  const spanish = isSpanishTarget ? ex.solucion : (ex.orden || ex.prompt || ex.situacion || "");
  if (!target || !spanish) return;

  upsertSRSCard({
    id: `phrase::${target.toLowerCase()}`,
    tipo: "frase",
    langCode: state.course.idioma_codigo,
    target,
    spanish,
    ejemplo: target,
    ejemplo_es: spanish
  }, true);
}

function nextExercise() {
  const rawEx = state.activeExercises[state.currentExerciseIndex];
  if (rawEx && rawEx.tipo === "rafaga" && state.rafagaStepIndex + 1 < rawEx.pasos.length) {
    state.rafagaStepIndex++;
    renderCurrentExercise();
    return;
  }

  state.rafagaStepIndex = 0;
  if (state.currentExerciseIndex + 1 < state.activeExercises.length) {
    state.currentExerciseIndex++;
    renderCurrentExercise();
  } else {
    completeCurrentSession();
  }
}

function completeCurrentSession() {
  if (state.sessionMode === "placement") {
    finishPlacementTest();
    return;
  }
  if (state.sessionMode === "infinite") {
    finishInfiniteSession();
    return;
  }
  if (state.activeNode && !state.completedNodes.includes(state.activeNode.id)) {
    state.completedNodes.push(state.activeNode.id);
    saveLanguageState();
  }
  exitLesson();
}

// === CONVERSACIÓN POR MISIONES ===
function startConversationPhase() {
  el.phaseExercise.classList.add("hidden");
  el.phaseConversation.classList.remove("hidden");
  el.chatFeedback.classList.add("hidden");
  el.btnFinishNode.classList.add("hidden");
  el.chatControlsRow.classList.remove("hidden");

  const conv = state.activeNode.conversacion;
  state.chatLog = [{ role: "assistant", text: conv.pregunta_inicial }];
  state.completedMissions = [];
  state.localChatTurn = 0;

  el.chatContextEs.textContent = conv.contexto_es || "Completa los objetivos de la charla:";
  renderMissionsBar(conv.misiones || []);

  el.chatHistory.innerHTML = "";
  appendChatBubble("bot", conv.pregunta_inicial, conv.glosario || {});
  speakText(conv.pregunta_inicial, 1.0);
}

function renderMissionsBar(misiones) {
  if (!misiones.length) {
    el.chatMissionsBar.classList.add("hidden");
    return;
  }
  el.chatMissionsBar.classList.remove("hidden");
  el.chatMissionsBar.innerHTML = misiones.map(m => {
    const done = state.completedMissions.includes(m.id);
    return `<div class="mission-item ${done ? "done" : ""}">${done ? "✓" : "○"} ${escapeHtml(m.texto)}</div>`;
  }).join("");
}

function appendChatBubble(sender, text, glosario = {}) {
  const bubble = document.createElement("div");
  bubble.className = `chat-msg ${sender}`;

  if (sender === "bot") {
    const textWrap = document.createElement("div");
    renderInteractiveSentence(textWrap, text, glosario);
    const audioBtn = document.createElement("button");
    audioBtn.className = "btn-audio-mini";
    audioBtn.textContent = "🔊";
    audioBtn.dataset.speak = text;
    audioBtn.dataset.lang = state.course.idioma_codigo;
    bubble.appendChild(textWrap);
    bubble.appendChild(audioBtn);
  } else {
    bubble.textContent = text;
  }

  el.chatHistory.appendChild(bubble);
  el.chatHistory.scrollTop = el.chatHistory.scrollHeight;
}

async function handleChatSubmit() {
  stopSpeechRecognition();
  const msg = el.chatUserInput.value.trim();
  if (!msg) return;

  appendChatBubble("user", msg);
  el.chatUserInput.value = "";
  state.chatLog.push({ role: "user", text: msg });

  const conv = state.activeNode.conversacion;
  const misiones = conv.misiones || [];
  const normMsg = normalize(msg);

  misiones.forEach(m => {
    if (!state.completedMissions.includes(m.id)) {
      const hit = (m.keywords || []).some(kw => normMsg.includes(normalize(kw)));
      if (hit) state.completedMissions.push(m.id);
    }
  });
  renderMissionsBar(misiones);

  if (state.aiKey) {
    el.btnSendChat.disabled = true;
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(state.aiModel)}:generateContent?key=${encodeURIComponent(state.aiKey)}`;
      const prompt = `Eres un interlocutor nativo de ${state.course.idioma_nombre} en una charla corta.
Contexto: ${conv.contexto_es}
Misiones del alumno: ${JSON.stringify(misiones)}
Misiones ya cumplidas: ${JSON.stringify(state.completedMissions)}
Historial: ${JSON.stringify(state.chatLog)}
Responde SOLO en JSON:
{
  "respuesta_bot": "Respuesta natural corta en ${state.course.idioma_nombre} que haga avanzar la charla",
  "misiones_cumplidas_ids": ["ids cumplidas"],
  "charla_terminada": true o false,
  "resumen_es": "Si charla_terminada es true, feedback breve en español",
  "version_nativa": "Cómo habría respondido un nativo"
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

      (parsed.misiones_cumplidas_ids || []).forEach(id => {
        if (!state.completedMissions.includes(id)) state.completedMissions.push(id);
      });
      renderMissionsBar(misiones);

      state.chatLog.push({ role: "assistant", text: parsed.respuesta_bot });
      appendChatBubble("bot", parsed.respuesta_bot, conv.glosario || {});
      speakText(parsed.respuesta_bot, 0.98);

      const allDone = misiones.length > 0 && state.completedMissions.length >= misiones.length;
      if (parsed.charla_terminada || allDone || state.chatLog.filter(x => x.role === "user").length >= 3) {
        finishChatSession(parsed.resumen_es, parsed.version_nativa || conv.ejemplo_nativo);
      }
      el.btnSendChat.disabled = false;
      return;
    } catch (e) {
      el.btnSendChat.disabled = false;
    }
  }

  const localReplies = conv.turnos_locales || [conv.respuesta_bot || "Got it! Tell me more.", "Thanks! See you soon."];
  const botReply = localReplies[Math.min(state.localChatTurn, localReplies.length - 1)];
  state.localChatTurn++;

  setTimeout(() => {
    appendChatBubble("bot", botReply, conv.glosario || {});
    speakText(botReply, 0.98);

    const allDone = misiones.length > 0 && state.completedMissions.length >= misiones.length;
    if (allDone || state.localChatTurn >= localReplies.length) {
      const doneCount = state.completedMissions.length;
      const summary = misiones.length
        ? `Has completado ${doneCount} de ${misiones.length} objetivos en ${state.localChatTurn} turnos.`
        : "Has sostenido la conversación hasta el cierre.";
      finishChatSession(summary, conv.ejemplo_nativo);
    }
  }, 300);
}

function finishChatSession(summaryEs, nativeExample) {
  el.chatControlsRow.classList.add("hidden");
  el.chatFeedback.classList.remove("hidden");
  el.chatFeedback.innerHTML = `
    <div style="font-weight:700; margin-bottom:0.35rem;">✅ Charla completada</div>
    <div style="font-size:0.9rem; margin-bottom:0.5rem;">${escapeHtml(summaryEs || "")}</div>
    ${nativeExample ? renderSolAudioRow(nativeExample, state.course.idioma_codigo) : ""}
  `;
  el.btnFinishNode.classList.remove("hidden");
}

// =========================================================================
// ENTRENADOR SRS (AISLADO POR IDIOMA)
// =========================================================================

function getDueSRSCards() {
  const now = Date.now();
  return state.srsCards.filter(c => state.srsPracticeAll || c.dueAt <= now);
}

function renderSRSView() {
  const due = getDueSRSCards();
  const total = state.srsCards.length;

  if (!total) {
    el.reviewSessionArea.innerHTML = `<p class="empty-state">Aún no tienes palabras en tu cola de repaso para este idioma. Completa el primer nodo de la ruta para empezar.</p>`;
    return;
  }

  if (!due.length) {
    el.reviewSessionArea.innerHTML = `
      <div class="intro-card" style="text-align:center;">
        <div style="font-size:2.2rem; margin-bottom:0.4rem;">✅</div>
        <h3 style="margin-bottom:0.35rem;">Estás al día</h3>
        <p class="modal-desc">Tienes ${total} elementos programados en ${escapeHtml(state.course ? state.course.idioma_nombre : "este idioma")}.</p>
        <button id="btn-srs-practice-all" class="pill-btn">⚡ Repasar adelantado (${total})</button>
      </div>
    `;
    document.getElementById("btn-srs-practice-all")?.addEventListener("click", () => {
      state.srsPracticeAll = true;
      state.srsIndex = 0;
      renderSRSView();
    });
    return;
  }

  if (state.srsIndex >= due.length) state.srsIndex = 0;
  const card = due[state.srsIndex];
  const box = card.box || 1;
  const modeLabel = box === 1 ? "Caja 1 · Oído" : box === 2 ? "Caja 2 · Hueco" : `Caja ${box} · Producción`;

  if (box === 1) {
    const pool = state.vocabList
      .filter(v => v.traduccion && v.traduccion.toLowerCase() !== card.spanish.toLowerCase())
      .map(v => v.traduccion);
    const fallbacks = ["agua", "café", "tiempo", "trabajar", "ocupado/a", "necesitar", "hoy", "aunque"];
    fallbacks.forEach(f => { if (f !== card.spanish.toLowerCase() && !pool.includes(f)) pool.push(f); });

    const distractors = shuffle(pool).slice(0, 2);
    const options = shuffle([
      { label: card.spanish, ok: true },
      ...distractors.map(d => ({ label: d, ok: false }))
    ]);

    el.reviewSessionArea.innerHTML = `
      <div class="stage-meta">
        <span class="pill-tag">${modeLabel}</span>
        <span class="step-label">${state.srsIndex + 1} / ${due.length}</span>
      </div>
      <p class="prompt-text">Escucha y elige su significado:</p>
      <div class="audio-bar">
        <button id="btn-srs-play" class="pill-btn">🔊 Escuchar</button>
        <button id="btn-srs-slow" class="pill-btn">🐢 Lento</button>
      </div>
      <div class="choice-grid" id="srs-choices">
        ${options.map((op, i) => `
          <button class="choice-card" data-ok="${op.ok ? "1" : "0"}" data-idx="${i}">
            <span class="choice-label">${escapeHtml(op.label)}</span>
          </button>
        `).join("")}
      </div>
      <div id="srs-feedback" class="feedback-panel hidden"></div>
    `;

    document.getElementById("btn-srs-play").addEventListener("click", () => speakCustom(card.target, card.langCode, 0.95));
    document.getElementById("btn-srs-slow").addEventListener("click", () => speakCustom(card.target, card.langCode, 0.68));
    speakCustom(card.target, card.langCode, 0.95);

    document.querySelectorAll("#srs-choices .choice-card").forEach(btn => {
      btn.addEventListener("click", () => {
        const isOk = btn.dataset.ok === "1";
        document.querySelectorAll("#srs-choices .choice-card").forEach(b => {
          b.disabled = true;
          if (b.dataset.ok === "1") b.classList.add("correct-pick");
          else if (b === btn) b.classList.add("wrong-pick");
        });
        handleSRSResult(card, isOk);
      });
    });
  } else if (box === 2 && card.ejemplo && card.ejemplo.toLowerCase().includes(card.target.toLowerCase())) {
    const regex = new RegExp(`\\b${card.target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    const masked = card.ejemplo.replace(regex, "____");

    el.reviewSessionArea.innerHTML = `
      <div class="stage-meta">
        <span class="pill-tag">${modeLabel}</span>
        <span class="step-label">${state.srsIndex + 1} / ${due.length}</span>
      </div>
      <p class="prompt-text">Completa la palabra que falta (${escapeHtml(card.ejemplo_es || card.spanish)}):</p>
      <div class="cloze-box">
        <div class="cloze-sentence">${escapeHtml(masked).replace("____", `<span class="cloze-blank">____</span>`)}</div>
      </div>
      <textarea id="srs-text-input" rows="2" placeholder="Escribe la palabra..."></textarea>
      <div class="actions-bottom">
        <button id="btn-srs-check" class="btn-primary full-btn">Comprobar</button>
      </div>
      <div id="srs-feedback" class="feedback-panel hidden"></div>
    `;

    const inputEl = document.getElementById("srs-text-input");
    inputEl.focus();
    document.getElementById("btn-srs-check").addEventListener("click", () => {
      const val = inputEl.value.trim();
      if (!val) return;
      const isOk = normalize(val) === normalize(card.target) || normalize(val) === normalize(card.ejemplo);
      document.getElementById("btn-srs-check").classList.add("hidden");
      handleSRSResult(card, isOk);
    });
  } else {
    el.reviewSessionArea.innerHTML = `
      <div class="stage-meta">
        <span class="pill-tag">${modeLabel}</span>
        <span class="step-label">${state.srsIndex + 1} / ${due.length}</span>
      </div>
      <p class="prompt-text">Produce en ${escapeHtml(state.course ? state.course.idioma_nombre : "este idioma")}:</p>
      <div class="rafaga-box">
        <div class="rafaga-prompt">${escapeHtml(card.spanish)}</div>
      </div>
      <textarea id="srs-text-input" rows="2" placeholder="Escribe de memoria..."></textarea>
      <div class="actions-bottom">
        <button id="btn-srs-check" class="btn-primary full-btn">Comprobar</button>
      </div>
      <div id="srs-feedback" class="feedback-panel hidden"></div>
    `;

    const inputEl = document.getElementById("srs-text-input");
    inputEl.focus();
    document.getElementById("btn-srs-check").addEventListener("click", () => {
      const val = inputEl.value.trim();
      if (!val) return;
      const isOk = normalize(val) === normalize(card.target);
      document.getElementById("btn-srs-check").classList.add("hidden");
      handleSRSResult(card, isOk);
    });
  }
}

function handleSRSResult(card, isOk) {
  const realIdx = state.srsCards.findIndex(c => c.id === card.id);
  if (realIdx >= 0) {
    if (isOk) {
      const nextBox = Math.min(4, (state.srsCards[realIdx].box || 1) + 1);
      state.srsCards[realIdx].box = nextBox;
      state.srsCards[realIdx].dueAt = Date.now() + SRS_INTERVALS_MS[nextBox];
    } else {
      state.srsCards[realIdx].box = 1;
      state.srsCards[realIdx].dueAt = Date.now();
    }
    saveLanguageState();
    updateBadges();
  }

  speakCustom(card.target, card.langCode, 0.95);
  const fb = document.getElementById("srs-feedback");
  fb.classList.remove("hidden", "correct", "incorrect");
  fb.classList.add(isOk ? "correct" : "incorrect");

  const nextIntervalDays = isOk ? Math.round(SRS_INTERVALS_MS[state.srsCards[realIdx]?.box || 2] / (24 * 3600 * 1000)) : 0;
  fb.innerHTML = `
    <div class="feedback-header">
      <h4>${isOk ? `✅ Subes a Caja ${state.srsCards[realIdx]?.box} (próximo repaso en ${nextIntervalDays}d)` : "❌ Vuelve a Caja 1 para reforzar"}</h4>
    </div>
    ${renderSolAudioRow(card.target, card.langCode)}
    <div style="font-size:0.88rem; color:var(--text-muted); margin-top:0.35rem;">
      ${escapeHtml(card.spanish)} ${card.ipa ? `· <span class="ipa-code">${escapeHtml(card.ipa)}</span>` : ""} ${card.aprox ? `· <span class="aprox-sound">"${escapeHtml(card.aprox)}"</span>` : ""}
    </div>
    <button id="btn-srs-next" class="btn-primary full-btn" style="margin-top:0.9rem;">Siguiente</button>
  `;

  document.getElementById("btn-srs-next").addEventListener("click", () => {
    if (!isOk) state.srsIndex++;
    renderSRSView();
  });
}

// === CUADERNO VIVO MINIMALISTA (ACORDEÓN CON PLURAL Y GÉNERO) ===
function renderNotebook() {
  if (state.notebookTab === "vocab") {
    const query = state.notebookSearch.toLowerCase().trim();
    const filtered = state.vocabList.filter(v =>
      !query ||
      v.palabra.toLowerCase().includes(query) ||
      v.traduccion.toLowerCase().includes(query)
    );

    if (!filtered.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">${query ? "Sin resultados." : "Las palabras nuevas de este idioma aparecerán aquí."}</p>`;
      return;
    }

    el.notebookEntries.innerHTML = filtered.map(v => `
      <div class="acc-item">
        <div class="acc-header">
          <div class="acc-title-group">
            <span class="acc-main">${escapeHtml(v.palabra)}</span>
            <span class="acc-sub">— ${escapeHtml(v.traduccion)}</span>
          </div>
          <div class="acc-right">
            <button class="btn-audio-mini" data-speak="${escapeHtml(v.palabra)}" data-lang="${escapeHtml(v.langCode)}" title="Escuchar">🔊</button>
            <span class="acc-chevron">▾</span>
          </div>
        </div>
        <div class="acc-body">
          <div class="acc-meta-row">
            <span class="cat-chip">${escapeHtml(v.categoria)}</span>
            ${v.genero ? `<span class="cat-chip">Gén: ${escapeHtml(v.genero)}</span>` : ""}
            ${v.plural ? `<span class="cat-chip">Pl: ${escapeHtml(v.plural)}</span>` : ""}
            ${v.ipa ? `<span class="ipa-code">${escapeHtml(v.ipa)}</span>` : ""}
            ${v.aprox ? `<span class="aprox-sound">"${escapeHtml(v.aprox)}"</span>` : ""}
          </div>
          ${v.ejemplo ? `
            <div class="acc-example">
              <div>
                <strong>${escapeHtml(v.ejemplo)}</strong>
                <small>${escapeHtml(v.ejemplo_es || "")}</small>
              </div>
              <button class="btn-audio-mini" data-speak="${escapeHtml(v.ejemplo)}" data-lang="${escapeHtml(v.langCode)}" title="Escuchar ejemplo">🔊</button>
            </div>
          ` : ""}
        </div>
      </div>
    `).join("");
    return;
  }

  if (state.notebookTab === "grammar") {
    if (!state.notebook.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">Las reglas y verbos de este idioma aparecerán aquí.</p>`;
      return;
    }
    el.notebookEntries.innerHTML = state.notebook.map(entry => `
      <div class="acc-item">
        <div class="acc-header">
          <div class="acc-title-group">
            <span class="acc-main">${escapeHtml(entry.titulo)}</span>
            <span class="acc-sub">· ${escapeHtml(entry.teoria.tabla_verbo.infinitivo)}</span>
          </div>
          <div class="acc-right">
            <span class="acc-chevron">▾</span>
          </div>
        </div>
        <div class="acc-body">
          <p style="color:var(--text-muted); margin-bottom:0.5rem;">${escapeHtml(entry.teoria.regla_clave)}</p>
          <table class="conj-table">
            <tbody>
              ${entry.teoria.tabla_verbo.conjugaciones.map(c => `
                <tr>
                  <td style="color:var(--text-muted);">${escapeHtml(c.persona)}</td>
                  <td><strong>${escapeHtml(entry.teoria.tabla_verbo.raiz)}</strong><span class="ending-part">${escapeHtml(c.terminacion)}</span></td>
                  <td>${escapeHtml(c.ejemplo)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `).join("");
    return;
  }

  if (state.notebookTab === "connectors") {
    const allConnectors = [];
    state.notebook.forEach(entry => {
      const langCode = entry.langCode || (state.course ? state.course.idioma_codigo : "en-GB");
      (entry.teoria.conectores || []).forEach(c => allConnectors.push({ ...c, langCode }));
    });

    if (!allConnectors.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">Aún no has desbloqueado conectores en este idioma.</p>`;
      return;
    }

    el.notebookEntries.innerHTML = allConnectors.map(c => `
      <div class="acc-item">
        <div class="acc-header">
          <div class="acc-title-group">
            <span class="acc-main" style="color:var(--accent);">${escapeHtml(c.palabra)}</span>
            <span class="acc-sub">— ${escapeHtml(c.funcion)}</span>
          </div>
          <div class="acc-right">
            <button class="btn-audio-mini" data-speak="${escapeHtml(c.palabra)}" data-lang="${escapeHtml(c.langCode)}">🔊</button>
            <span class="acc-chevron">▾</span>
          </div>
        </div>
        <div class="acc-body">
          <div class="acc-example" style="border-top:none; padding-top:0;">
            <span>"${escapeHtml(c.uso)}"</span>
            <button class="btn-audio-mini" data-speak="${escapeHtml(c.uso)}" data-lang="${escapeHtml(c.langCode)}">🔊</button>
          </div>
        </div>
      </div>
    `).join("");
  }
}

function updateBadges() {
  el.notebookCount.textContent = state.vocabList.length + state.notebook.length;
  const dueCount = state.srsCards.filter(c => c.dueAt <= Date.now()).length;
  el.reviewCount.textContent = dueCount;
}

// === EVENT LISTENERS ===
function setupEventListeners() {
  document.addEventListener("click", (e) => {
    const speakBtn = e.target.closest("[data-speak]");
    if (speakBtn) {
      e.stopPropagation();
      speakCustom(speakBtn.dataset.speak, speakBtn.dataset.lang, 0.94);
      return;
    }

    const speakSlowBtn = e.target.closest("[data-speak-slow]");
    if (speakSlowBtn) {
      e.stopPropagation();
      speakCustom(speakSlowBtn.dataset.speakSlow, speakSlowBtn.dataset.lang, 0.68);
      return;
    }

    const accHeader = e.target.closest(".acc-header");
    if (accHeader) {
      accHeader.closest(".acc-item")?.classList.toggle("open");
      return;
    }

    hideWordTooltip();
  });

  el.btnStartInfinite?.addEventListener("click", startInfiniteSession);

  el.userAnswer?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!el.btnCheckAnswer.classList.contains("hidden")) checkAnswer();
    }
  });

  el.chatUserInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleChatSubmit();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !el.activeLessonView.classList.contains("hidden")) {
      if (!el.feedbackPanel.classList.contains("hidden") && document.activeElement !== el.userAnswer) {
        e.preventDefault();
        nextExercise();
      }
    }
  });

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

  el.btnAiSettings?.addEventListener("click", () => {
    populateVoiceSelector();
    el.aiApiKeyInput.value = state.aiKey;
    el.aiModelSelect.value = state.aiModel;
    el.aiStatusMsg.textContent = state.aiKey
      ? "Tutor IA activo en este dispositivo."
      : "Usando evaluador local sin API.";
    el.aiModal.classList.remove("hidden");
  });

  document.getElementById("btn-test-voice")?.addEventListener("click", () => {
    const langCode = state.course ? state.course.idioma_codigo : "en-GB";
    const base = langCode.slice(0, 2).toLowerCase();
    state.selectedVoicesByLang[base] = el.ttsVoiceSelect.value;
    const sample = base === "es"
      ? "Hola, así suena esta voz en español."
      : "Hello, this is how this voice sounds.";
    speakText(sample, 0.95);
  });

  document.getElementById("btn-close-ai")?.addEventListener("click", () => el.aiModal.classList.add("hidden"));

  document.getElementById("btn-save-ai")?.addEventListener("click", () => {
    const langCode = state.course ? state.course.idioma_codigo : "en-GB";
    const base = langCode.slice(0, 2).toLowerCase();
    state.selectedVoicesByLang[base] = el.ttsVoiceSelect.value;
    localStorage.setItem("lc_voices_by_lang", JSON.stringify(state.selectedVoicesByLang));

    const key = el.aiApiKeyInput.value.trim();
    const model = el.aiModelSelect.value;
    if (key) {
      state.aiKey = key;
      state.aiModel = model;
      localStorage.setItem("lc_gemini_key", key);
      localStorage.setItem("lc_gemini_model", model);
    }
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

  el.langSelector.addEventListener("change", () => loadCourse(el.langSelector.value));

  el.nbSearch.addEventListener("input", (e) => {
    state.notebookSearch = e.target.value;
    renderNotebook();
  });

  document.getElementById("btn-exit-lesson").addEventListener("click", exitLesson);
  el.btnPlayNormal.addEventListener("click", () => speakText(getCurrentAudioText(getActiveExerciseStep()), 1.0));
  el.btnPlaySlow.addEventListener("click", () => speakText(getCurrentAudioText(getActiveExerciseStep()), 0.7));
  el.btnCantListen.addEventListener("click", () => { state.cantListenMode = true; window.speechSynthesis.cancel(); renderCurrentExercise(); });
  el.btnCantSpeak.addEventListener("click", () => { state.cantSpeakMode = true; stopSpeechRecognition(); renderCurrentExercise(); });
  el.btnClozeHint.addEventListener("click", showClozeHint);
  el.btnRecord.addEventListener("click", toggleSpeechRecognition);
  el.btnCheckAnswer.addEventListener("click", checkAnswer);
  el.btnNextExercise.addEventListener("click", nextExercise);
  el.btnPlayNative?.addEventListener("click", () => speakText(el.nativeText.textContent, 0.95));
  el.btnChatMic?.addEventListener("click", toggleChatMic);
  el.btnSendChat.addEventListener("click", handleChatSubmit);
  el.btnFinishNode.addEventListener("click", completeCurrentSession);

  el.btnToggleNotebookPeek.addEventListener("click", () => openUnitGuide(state.activeUnit));
  document.getElementById("btn-close-guide").addEventListener("click", () => el.guideModal.classList.add("hidden"));

  el.btnClearData?.addEventListener("click", () => {
    const langName = state.course ? state.course.idioma_nombre : "este idioma";
    if (confirm(`¿Reiniciar progreso, cuaderno y repaso solo de ${langName}? Los demás idiomas no se tocarán.`)) {
      state.completedNodes = [];
      state.notebook = [];
      state.vocabList = [];
      state.srsCards = [];
      state.srsPracticeAll = false;
      state.srsIndex = 0;
      saveLanguageState();
      updateBadges();
      updateInfiniteHint();
      renderNotebook();
      renderSRSView();
      renderRoadmap();
    }
  });
}