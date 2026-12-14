const OFFLINE_CACHE_NAME = "linguacore-offline-v1";

const SRS_INTERVALS_MS = {
  1: 24 * 3600 * 1000,       // Caja 1: 1 día
  2: 3 * 24 * 3600 * 1000,   // Caja 2: 3 días
  3: 7 * 24 * 3600 * 1000,   // Caja 3: 7 días
  4: 15 * 24 * 3600 * 1000   // Caja 4: 15 días
};

const RUNTIME_ES_HINTS = new Set([
  "hola", "adios", "gracias", "por", "favor", "buenos", "buenas", "dias", "tardes", "noches",
  "perdon", "disculpa", "yo", "tu", "el", "ella", "nosotros", "ellos", "soy", "eres", "es",
  "estoy", "estas", "esta", "estamos", "somos", "estan", "esto", "eso", "aqui", "alli", "ahi",
  "la", "los", "las", "un", "una", "de", "del", "en", "con", "para", "que", "como", "donde",
  "quien", "muy", "bien", "mal", "pero", "porque", "aunque", "mi", "mis", "su", "sus",
  "tengo", "quiero", "necesito", "llamo", "nombre", "encantado", "encantada", "hasta", "luego",
  "mucho", "gusto", "espana", "agua", "cafe", "tiempo", "hoy", "manana", "ayer"
]);

const COMMON_EN_GLOSSARY = {
  "in": "en / dentro de", "on": "en / sobre", "at": "en / a", "to": "a / hacia",
  "for": "para / por", "with": "con", "without": "sin", "of": "de", "from": "de / desde",
  "and": "y", "but": "pero", "or": "o", "so": "así que / tan", "because": "porque",
  "if": "si", "when": "cuando", "where": "donde", "what": "qué", "who": "quién",
  "why": "por qué", "how": "cómo", "a": "un / una", "an": "un / una",
  "the": "el / la / los / las", "my": "mi / mis", "your": "tu / tus",
  "his": "su (de él)", "her": "su (de ella)", "our": "nuestro/a", "their": "su (de ellos)",
  "today": "hoy", "tomorrow": "mañana", "yesterday": "ayer", "now": "ahora",
  "here": "aquí", "there": "allí / ahí", "very": "muy", "really": "realmente / muy",
  "always": "siempre", "never": "nunca", "sometimes": "a veces", "often": "a menudo"
};

const state = {
  catalog: [],
  activeCourseBase: "",
  course: null,
  unitCache: {},
  isCourseOfflineReady: false,
  isDownloadingOffline: false,
  activeLangKey: "",
  activeUnit: null,
  activeUnitMeta: null,
  activeNode: null,
  activeNodeMeta: null,
  activeRoundNum: 1,
  activeExercises: [],
  sessionMode: "node",
  placementTargetSection: -1,
  sessionHits: 0,
  sessionErrors: 0,
  sessionDiscoveredCount: 0,
  pendingDiscoveredWords: new Map(),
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
  matchSelectedLeft: null,
  matchSelectedRight: null,
  matchSolvedIds: new Set(),
  matchHadMistake: false,
  matchLock: false,
  aiKey: localStorage.getItem("lc_gemini_key") || "",
  aiModel: localStorage.getItem("lc_gemini_model") || "gemini-3.5-flash-lite",
  selectedVoicesByLang: JSON.parse(localStorage.getItem("lc_voices_by_lang") || "{}"),
  completedNodes: [],
  nodeProgress: {},
  recentSentences: [],
  notebook: [],
  vocabList: [],
  srsCards: []
};

const el = {
  langSelector: document.getElementById("language-selector"),
  btnAiSettings: document.getElementById("btn-ai-settings"),
  mainTabs: document.getElementById("main-tabs"),
  tabs: document.querySelectorAll(".tab-btn"),
  tabContents: document.querySelectorAll(".tab-content"),
  roadmapContainer: document.getElementById("roadmap-container"),
  activeLessonView: document.getElementById("active-lesson-view"),
  lessonLoading: document.getElementById("lesson-loading"),
  lessonLoadingText: document.getElementById("lesson-loading-text"),
  lessonProgressFill: document.getElementById("lesson-progress-fill"),
  lessonStepLabel: document.getElementById("lesson-step-label"),
  notebookCount: document.getElementById("notebook-count"),
  reviewCount: document.getElementById("review-count"),
  phaseBriefing: document.getElementById("phase-briefing"),
  phaseExercise: document.getElementById("phase-exercise"),
  phaseSummary: document.getElementById("phase-summary"),
  phaseConversation: document.getElementById("phase-conversation"),
  exerciseTypeBadge: document.getElementById("exercise-type-badge"),
  exercisePrompt: document.getElementById("exercise-prompt"),
  introCardArea: document.getElementById("intro-card-area"),
  matchBox: document.getElementById("match-box"),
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

document.addEventListener("DOMContentLoaded", async () => {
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

  setupTabs();
  setupEventListeners();
  updateAiButtonUI();
  await loadCatalogAndActiveCourse();
});

// =========================================================================
// CARGA MODULAR: cursos.json -> <idioma>/index.json -> uX.json
// =========================================================================

async function loadCatalogAndActiveCourse() {
  try {
    const res = await fetch("./idiomas/cursos.json");
    const data = await res.json();
    state.catalog = Array.isArray(data.cursos) ? data.cursos : [];

    el.langSelector.innerHTML = state.catalog
      .map(c => `<option value="${escapeHtml(c.ruta)}">${c.bandera || ""} ${escapeHtml(c.nombre)}</option>`)
      .join("");

    const savedBase = localStorage.getItem("lc_active_course_dir");
    const validSaved = state.catalog.some(c => c.ruta === savedBase);
    const targetBase = validSaved ? savedBase : (state.catalog[0]?.ruta || "idiomas/en");

    el.langSelector.value = targetBase;
    await loadCourseIndex(targetBase);
  } catch (e) {
    el.roadmapContainer.innerHTML = `<p class="empty-state">No se pudo cargar el catálogo de idiomas (idiomas/cursos.json).</p>`;
  }
}

async function loadCourseIndex(basePath) {
  state.activeCourseBase = basePath.replace(/\/$/, "");
  localStorage.setItem("lc_active_course_dir", state.activeCourseBase);
  state.unitCache = {};

  try {
    const res = await fetch(`./${state.activeCourseBase}/index.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.course = await res.json();

    const langKey = state.course.idioma_codigo || state.activeCourseBase;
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
    renderNotebook();
    renderSRSView();
    await checkOfflineStatus();
    renderRoadmap();
  } catch (e) {
    el.roadmapContainer.innerHTML = `<p class="empty-state">No se pudo cargar el índice de este idioma. Conéctate a internet la primera vez para guardarlo.</p>`;
  }
}

function getUnitFileUrl(unitMeta) {
  return `./${state.activeCourseBase}/${unitMeta.archivo}`;
}

async function loadUnitData(unitMeta) {
  if (!unitMeta.archivo) return unitMeta;
  if (state.unitCache[unitMeta.id]) return state.unitCache[unitMeta.id];

  const url = getUnitFileUrl(unitMeta);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`No se pudo descargar ${unitMeta.archivo}`);
  const fullData = await res.json();
  const merged = { ...unitMeta, ...fullData };
  state.unitCache[unitMeta.id] = merged;
  return merged;
}

// === GESTIÓN OFFLINE ===
async function checkOfflineStatus() {
  state.isCourseOfflineReady = false;
  if (!("caches" in window) || !state.course) return;
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    const unitMetas = getFixedCourseUnitMetas().filter(u => u.archivo);
    if (!unitMetas.length) return;
    const checks = await Promise.all(unitMetas.map(u => cache.match(getUnitFileUrl(u), { ignoreSearch: true })));
    state.isCourseOfflineReady = checks.every(Boolean);
  } catch (e) {
    state.isCourseOfflineReady = false;
  }
}

async function downloadCourseOffline() {
  if (state.isDownloadingOffline || !state.course) return;
  if (!("caches" in window)) return alert("Tu navegador no permite caché offline.");

  const unitMetas = getFixedCourseUnitMetas().filter(u => u.archivo);
  const urls = ["./idiomas/cursos.json", `./${state.activeCourseBase}/index.json`, ...unitMetas.map(getUnitFileUrl)];

  state.isDownloadingOffline = true;
  const btn = document.getElementById("btn-download-offline");
  if (btn) { btn.disabled = true; btn.textContent = `⏳ 0/${urls.length}...`; }

  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    let done = 0;
    for (let i = 0; i < urls.length; i += 5) {
      const batch = urls.slice(i, i + 5);
      await Promise.all(batch.map(async (url) => {
        const res = await fetch(url, { cache: "no-cache" });
        if (res.ok) await cache.put(url, res.clone());
        done++;
        if (btn) btn.textContent = `⏳ ${done}/${urls.length}...`;
      }));
    }
    state.isCourseOfflineReady = true;
  } catch (e) {
    alert("No se pudo completar la descarga offline. Comprueba tu conexión.");
  } finally {
    state.isDownloadingOffline = false;
    renderRoadmap();
  }
}

// =========================================================================
// ALMACENAMIENTO AISLADO POR IDIOMA (CON RONDAS E HISTORIAL DE FRASES)
// =========================================================================

function getLangBucketKey(langCode) {
  return `lc_progress_${langCode}`;
}

function readLangBucket(langCode) {
  try {
    const raw = localStorage.getItem(getLangBucketKey(langCode));
    if (raw) {
      const parsed = JSON.parse(raw);
      const completed = Array.isArray(parsed.completedNodes) ? parsed.completedNodes : [];
      const progress = (parsed.nodeProgress && typeof parsed.nodeProgress === "object") ? parsed.nodeProgress : {};
      completed.forEach(id => {
        if (!progress[id]) progress[id] = 3;
      });
      return {
        completedNodes: completed,
        nodeProgress: progress,
        recentSentences: Array.isArray(parsed.recentSentences) ? parsed.recentSentences : [],
        notebook: Array.isArray(parsed.notebook) ? parsed.notebook : [],
        vocabList: Array.isArray(parsed.vocabList) ? parsed.vocabList : [],
        srsCards: Array.isArray(parsed.srsCards) ? parsed.srsCards : []
      };
    }
  } catch (e) {}
  return { completedNodes: [], nodeProgress: {}, recentSentences: [], notebook: [], vocabList: [], srsCards: [] };
}

function writeLangBucket(langCode, bucket) {
  if (!langCode) return;
  localStorage.setItem(getLangBucketKey(langCode), JSON.stringify(bucket));
}

const SRS_INSTRUCTION_PREFIX = /^(convierte|cambia|conjuga|transforma|pasa|escribe|exprésalo|completa)\b/i;

function loadLanguageState(langCode) {
  state.activeLangKey = langCode;
  const bucket = readLangBucket(langCode);
  const cleanVocab = bucket.vocabList.filter(v => v.traduccion && !v.traduccion.startsWith("("));
  const cleanSrs = bucket.srsCards.filter(c =>
    c.spanish &&
    !c.spanish.startsWith("(") &&
    !SRS_INSTRUCTION_PREFIX.test(c.spanish.trim())
  );
  const hadDirty = cleanVocab.length !== bucket.vocabList.length || cleanSrs.length !== bucket.srsCards.length;

  state.completedNodes = bucket.completedNodes;
  state.nodeProgress = bucket.nodeProgress;
  state.recentSentences = bucket.recentSentences;
  state.notebook = bucket.notebook;
  state.vocabList = cleanVocab;
  state.srsCards = cleanSrs;
  if (hadDirty) saveLanguageState();
}

function saveLanguageState() {
  if (!state.activeLangKey) return;
  writeLangBucket(state.activeLangKey, {
    completedNodes: state.completedNodes,
    nodeProgress: state.nodeProgress,
    recentSentences: state.recentSentences.slice(-30),
    notebook: state.notebook,
    vocabList: state.vocabList,
    srsCards: state.srsCards
  });
}

function getNodeTotalRounds(nodeMeta) {
  if (nodeMeta.tipo === "conversacion") return 1;
  return Number(nodeMeta.rondas) || 3;
}

function getNodeCompletedRounds(nodeMeta) {
  const total = getNodeTotalRounds(nodeMeta);
  const done = Number(state.nodeProgress[nodeMeta.id] || 0);
  if (state.completedNodes.includes(nodeMeta.id)) return total;
  return Math.min(total, done);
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

function formatConjugationCell(raiz = "", terminacion = "") {
  const r = String(raiz || "").trim();
  const t = String(terminacion || "").trim();
  if (!r) return `<span class="ending-part">${escapeHtml(t)}</span>`;
  if (!t) return `<strong>${escapeHtml(r)}</strong>`;

  const rLow = r.toLowerCase();
  const tLow = t.toLowerCase();
  if (
    t.startsWith("(") || t.startsWith("->") || t.includes(" ") || r.includes("/") ||
    tLow.startsWith(rLow) || rLow === "be" ||
    /^(am|is|are|was|were|has|have|had|do|does|did|don't|doesn't|didn't|went|can|will)$/.test(tLow)
  ) {
    return `<span class="ending-part">${escapeHtml(t)}</span>`;
  }
  const cleanEnding = t.startsWith("-") ? t.slice(1) : t;
  return `<strong>${escapeHtml(r)}</strong><span class="ending-part">${escapeHtml(cleanEnding)}</span>`;
}

function updateAiButtonUI() {
  if (!el.btnAiSettings) return;
  el.btnAiSettings.classList.toggle("ai-active-btn", Boolean(state.aiKey));
  el.btnAiSettings.textContent = state.aiKey ? "🤖" : "⚙️";
}

function getLangRules() {
  return state.course?.reglas_motor || {
    sujeto_obligatorio: false, detectar_tiempos_en: false,
    contracciones: {}, pronombres: [], articulos: [], preposiciones: []
  };
}

function getBaseGlossary() {
  return state.course?.glosario_base || {};
}

// === CONFETI DE CELEBRACIÓN ===
function launchConfetti() {
  let layer = document.getElementById("confetti-layer");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "confetti-layer";
    layer.className = "confetti-layer";
    document.body.appendChild(layer);
  }
  layer.innerHTML = "";
  const colors = ["#38bdf8", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#fde047"];
  for (let i = 0; i < 48; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--dur", `${1.6 + Math.random() * 1.4}s`);
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 140}px`);
    piece.style.setProperty("--rot", `${360 + Math.random() * 540}deg`);
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    layer.appendChild(piece);
  }
  setTimeout(() => { if (layer) layer.innerHTML = ""; }, 3400);
}

// === VOZ TTS ===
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
  let best = voices[0], bestScore = -99;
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

// === NAVEGACIÓN ===
function activateMainTab(tabId) {
  el.tabs.forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  el.tabContents.forEach(c => c.classList.toggle("active", c.id === tabId));
  if (tabId === "review-view") {
    state.srsPracticeAll = false;
    renderSRSView();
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
}

function getFixedCourseUnitMetas() {
  const units = [];
  (state.course?.secciones || []).forEach((sec, secIdx) => {
    (sec.unidades || []).forEach(u => units.push({ ...u, sectionIndex: secIdx }));
  });
  return units;
}

function getKnownAndLoadedVocab() {
  const map = new Map();
  state.vocabList.forEach(v => map.set(v.palabra.toLowerCase(), v));
  Object.values(state.unitCache).forEach(u => {
    (u.vocabulario || []).forEach(v => {
      const k = v.palabra.toLowerCase();
      if (!map.has(k)) map.set(k, v);
    });
  });
  return Array.from(map.values());
}

// =========================================================================
// DETECCIÓN ESTRICTA DE PALABRAS DESCONOCIDAS + AUTO-GUARDADO EN CUADERNO
// =========================================================================

function getKnownWordsSet() {
  const known = new Set();
  const addTokens = (str) => {
    if (!str) return;
    String(str).replace(/[’']/g, "'").toLowerCase().split(/[\s/().,;!?¿¡]+/).forEach(t => {
      const clean = cleanToken(t);
      if (clean) known.add(clean);
    });
  };

  state.vocabList.forEach(v => {
    addTokens(v.palabra);
    if (v.plural) addTokens(v.plural);
    const base = (v.palabra || "").replace(/[’']/g, "'").trim().toLowerCase();
    if (base && !base.includes(" ") && base.length > 2) {
      known.add(`${base}s`);
      known.add(`${base}es`);
    }
  });

  state.notebook.forEach(entry => {
    (entry.verbos || []).forEach(vb => {
      const cleanInf = String(vb.infinitivo || "").replace(/^to\s+/i, "");
      addTokens(cleanInf);
      (vb.formas || []).forEach(f => addTokens(f.forma));
    });
    (entry.teoria?.conectores || []).forEach(c => addTokens(c.palabra));
  });

  const contractions = getLangRules().contracciones || {};
  Object.entries(contractions).forEach(([shortForm, fullForm]) => {
    const parts = fullForm.split(/\s+/);
    if (parts.every(p => known.has(p))) known.add(shortForm.replace(/[’']/g, "'"));
  });

  return known;
}

function isWordKnownByUser(rawWord, knownSet) {
  const clean = cleanToken(rawWord).replace(/[’']/g, "'");
  if (!clean || /^\d+$/.test(clean)) return true;
  return knownSet.has(clean.toLowerCase());
}

function countUnknownWords(sentence) {
  if (!sentence) return 0;
  const knownSet = getKnownWordsSet();
  let count = 0;
  sentence.trim().split(/\s+/).forEach(tok => {
    const clean = cleanToken(tok);
    if (clean && !isWordKnownByUser(clean, knownSet)) count++;
  });
  return count;
}

function getFallbackMeaning(lowWord) {
  const base = getBaseGlossary()[lowWord];
  if (base) return base;
  if ((state.course?.idioma_codigo || "").toLowerCase().startsWith("en")) {
    return COMMON_EN_GLOSSARY[lowWord] || "";
  }
  return "";
}

function buildGlossaryForSentence(sentence) {
  const loadedVocab = getKnownAndLoadedVocab();
  const extraGloss = state.activeUnit?.glosario_extra || {};
  const glosario = {};

  sentence.split(/\s+/).forEach(tok => {
    const clean = cleanToken(tok).replace(/[’']/g, "'").toLowerCase();
    if (!clean) return;
    const hit = loadedVocab.find(v => v.palabra.replace(/[’']/g, "'").toLowerCase() === clean);
    if (hit && hit.traduccion && !hit.traduccion.startsWith("(")) {
      glosario[clean] = { traduccion: hit.traduccion, ipa: hit.ipa || "", aprox: hit.aprox || "" };
    } else if (extraGloss[clean]) {
      glosario[clean] = extraGloss[clean];
    } else {
      const fb = getFallbackMeaning(clean);
      if (fb) glosario[clean] = { traduccion: fb };
    }
  });
  return glosario;
}

function registerPendingDiscoveredWord(rawWord, entry) {
  const clean = cleanToken(rawWord).replace(/[’']/g, "'");
  const low = clean.toLowerCase();
  if (!low || state.pendingDiscoveredWords.has(low)) return;

  const traduccion = typeof entry === "string"
    ? entry
    : (entry?.traduccion || getFallbackMeaning(low) || "");

  if (!traduccion || traduccion.startsWith("(")) return;

  state.pendingDiscoveredWords.set(low, {
    palabra: clean.length > 1 && clean === clean.toUpperCase() ? clean : (clean === "I" ? "I" : low),
    traduccion,
    ipa: typeof entry === "object" ? (entry?.ipa || "") : "",
    aprox: typeof entry === "object" ? (entry?.aprox || "") : "",
    categoria: "Descubierta"
  });
}

function commitPendingDiscoveredWords() {
  if (!state.pendingDiscoveredWords.size) return;
  let added = 0;
  const langCode = state.course ? state.course.idioma_codigo : state.activeLangKey;

  state.pendingDiscoveredWords.forEach(item => {
    const key = `${langCode}::${item.palabra.toLowerCase()}`;
    if (!state.vocabList.some(v => v.key === key)) {
      saveVocabItem(item, false, 1);
      added++;
    }
  });

  state.pendingDiscoveredWords.clear();
  if (added > 0) {
    state.sessionDiscoveredCount += added;
    saveLanguageState();
    updateBadges();
    renderNotebook();
  }
}

function renderInteractiveSentence(container, sentence, glosario = {}, trackNew = true) {
  container.innerHTML = "";
  const mergedGlossary = { ...buildGlossaryForSentence(sentence), ...(glosario || {}) };
  const knownSet = getKnownWordsSet();

  sentence.split(/(\s+)/).forEach(part => {
    if (/^\s+$/.test(part)) { container.appendChild(document.createTextNode(part)); return; }
    const match = part.match(/^([¿?¡!"'«»().,;:]*)(.*?)([¿?¡!"'«»().,;:]*)$/);
    const leadPunct = match ? match[1] : "";
    const coreWord = match ? match[2] : part;
    const trailPunct = match ? match[3] : "";
    if (leadPunct) container.appendChild(document.createTextNode(leadPunct));

    if (coreWord) {
      const lookupKey = coreWord.replace(/[’']/g, "'").toLowerCase();
      const entry = mergedGlossary[lookupKey] || null;
      const isNew = !isWordKnownByUser(coreWord, knownSet);
      if (isNew && trackNew) registerPendingDiscoveredWord(coreWord, entry);

      const span = document.createElement("span");
      span.className = isNew ? "word-token word-new" : "word-token";
      span.textContent = coreWord;
      span.addEventListener("click", (e) => {
        e.stopPropagation();
        showWordTooltip(span, entry, coreWord, isNew);
      });
      container.appendChild(span);
    }
    if (trailPunct) container.appendChild(document.createTextNode(trailPunct));
  });
}

function renderClozeInteractive(container, sentenceWithBlank, infinitivo = "") {
  container.innerHTML = "";
  const cleanText = sentenceWithBlank.replace(/\s+([.,!?;:])/g, "$1");
  const segments = cleanText.split("___");
  const mergedGlossary = buildGlossaryForSentence(cleanText.replace(/___/g, " "));
  const knownSet = getKnownWordsSet();

  segments.forEach((seg, sIdx) => {
    seg.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) { container.appendChild(document.createTextNode(part)); return; }
      const match = part.match(/^([¿?¡!"'«»().,;:]*)(.*?)([¿?¡!"'«»().,;:]*)$/);
      const leadPunct = match ? match[1] : "";
      const coreWord = match ? match[2] : part;
      const trailPunct = match ? match[3] : "";
      if (leadPunct) container.appendChild(document.createTextNode(leadPunct));
      if (coreWord) {
        const lookupKey = coreWord.replace(/[’']/g, "'").toLowerCase();
        const entry = mergedGlossary[lookupKey] || null;
        const isNew = !isWordKnownByUser(coreWord, knownSet);
        if (isNew) registerPendingDiscoveredWord(coreWord, entry);

        const span = document.createElement("span");
        span.className = isNew ? "word-token word-new" : "word-token";
        span.textContent = coreWord;
        span.addEventListener("click", (e) => {
          e.stopPropagation();
          showWordTooltip(span, entry, coreWord, isNew);
        });
        container.appendChild(span);
      }
      if (trailPunct) container.appendChild(document.createTextNode(trailPunct));
    });

    if (sIdx < segments.length - 1) {
      if (infinitivo) {
        const chip = document.createElement("span");
        chip.className = "verb-inf-chip";
        chip.textContent = `(${infinitivo})`;
        container.appendChild(chip);
      }
      const blank = document.createElement("span");
      blank.className = "cloze-blank";
      blank.innerHTML = "&nbsp;";
      container.appendChild(blank);
    }
  });
}

function showWordTooltip(targetEl, entry, rawWord, isNew = false) {
  document.querySelectorAll(".word-token.active-word").forEach(n => n.classList.remove("active-word"));
  targetEl.classList.add("active-word");

  const lookupKey = rawWord.replace(/[’']/g, "'").toLowerCase();
  const fallback = getFallbackMeaning(lookupKey);
  const hasRealTranslation = Boolean(entry || fallback);
  const newBadge = isNew
    ? `<div class="tt-new-badge">${hasRealTranslation ? "✨ Nueva · Se guarda en Cuaderno" : "✨ Palabra nueva"}</div>`
    : "";

  if (!entry) {
    el.wordTooltip.innerHTML = fallback
      ? `${newBadge}<div class="tt-trans">${escapeHtml(fallback)}</div>`
      : `${newBadge}<div class="tt-trans">${escapeHtml(rawWord)}</div><div class="tt-phon">🔊</div>`;
  } else if (typeof entry === "string") {
    el.wordTooltip.innerHTML = `${newBadge}<div class="tt-trans">${escapeHtml(entry)}</div>`;
  } else {
    const phonParts = [];
    if (entry.ipa) phonParts.push(escapeHtml(entry.ipa));
    if (entry.aprox) phonParts.push(`"${escapeHtml(entry.aprox)}"`);
    el.wordTooltip.innerHTML = `
      ${newBadge}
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

// =========================================================================
// RUTA VISUAL (CON 3 RONDAS POR NODO + SALTO DE ETAPA + OFFLINE)
// =========================================================================

function renderRoadmap() {
  el.roadmapContainer.innerHTML = "";
  if (!state.course) return;

  const goalWords = state.course.objetivo_palabras || 1500;
  const knownCount = state.vocabList.length;
  const pctGoal = Math.min(100, Math.round((knownCount / goalWords) * 100));

  const statusBar = document.createElement("div");
  statusBar.className = "course-status-bar";
  statusBar.innerHTML = `
    <div class="vocab-goal-info">
      <div class="vocab-goal-text">Vocabulario activo: <strong>${knownCount}</strong> / ${goalWords} <span style="opacity:0.7;">(meta ~85 %)</span></div>
      <div class="vocab-goal-track"><div class="vocab-goal-fill" style="width:${pctGoal}%;"></div></div>
    </div>
    <button id="btn-download-offline" class="btn-offline ${state.isCourseOfflineReady ? "ready" : ""}">
      ${state.isCourseOfflineReady ? "✓ Listo offline" : "📥 Guardar offline"}
    </button>
  `;
  el.roadmapContainer.appendChild(statusBar);
  document.getElementById("btn-download-offline")?.addEventListener("click", downloadCourseOffline);

  let foundFirstIncomplete = false;
  (state.course.secciones || []).forEach((sec, secIdx) => {
    const secDiv = document.createElement("div");

    const sectionNodes = sec.unidades.flatMap(u => u.nodos || []);
    const hasAnyProgressInSec = sectionNodes.some(n => getNodeCompletedRounds(n) > 0);
    const isStageLocked = secIdx > 0 && foundFirstIncomplete && !hasAnyProgressInSec;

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

    sec.unidades.forEach(unitMeta => {
      const banner = document.createElement("div");
      banner.className = "unit-banner";
      banner.style.background = unitMeta.color || "#3b82f6";
      banner.innerHTML = `
        <div>
          <h2>${escapeHtml(unitMeta.titulo)}</h2>
          <p>${escapeHtml(unitMeta.descripcion)}</p>
        </div>
        <button class="btn-guide">📖 Guía</button>
      `;
      banner.querySelector(".btn-guide").addEventListener("click", () => openUnitGuide(unitMeta));
      secDiv.appendChild(banner);

      const pathDiv = document.createElement("div");
      pathDiv.className = "nodes-path";

      (unitMeta.nodos || []).forEach(nodeMeta => {
        const totalR = getNodeTotalRounds(nodeMeta);
        const doneR = getNodeCompletedRounds(nodeMeta);
        const completed = doneR >= totalR;

        let status = "locked";
        if (completed) status = "completed";
        else if (!foundFirstIncomplete) {
          status = "current";
          foundFirstIncomplete = true;
        }

        const tooltipText = doneR > 0 ? `RONDA ${doneR + 1}/${totalR}` : "EMPEZAR";
        const dotsHtml = totalR > 1 && status !== "locked"
          ? `<div class="node-rounds">${Array.from({ length: totalR }, (_, i) => `<span class="round-dot ${i < doneR ? "filled" : ""}"></span>`).join("")}</div>`
          : "";

        const wrapper = document.createElement("div");
        wrapper.className = "node-wrapper";
        wrapper.innerHTML = `
          ${status === "current" ? `<div class="node-tooltip">${tooltipText}</div>` : ""}
          <button class="node-btn ${status}" ${status === "locked" ? "disabled" : ""}>
            ${status === "completed" ? "✓" : status === "locked" ? "🔒" : nodeMeta.icono}
          </button>
          ${dotsHtml}
          <span class="node-label">${escapeHtml(nodeMeta.titulo)}</span>
        `;

        if (status !== "locked") {
          wrapper.querySelector(".node-btn").addEventListener("click", () => startNode(unitMeta, nodeMeta));
        }
        pathDiv.appendChild(wrapper);
      });

      secDiv.appendChild(pathDiv);
    });

    el.roadmapContainer.appendChild(secDiv);
  });
}

async function openUnitGuide(unitMeta) {
  if (!unitMeta) return;
  try {
    const unit = await loadUnitData(unitMeta);
    el.guideModalTitle.textContent = unit.titulo;

    const verbsHtml = renderVerbsTablesHtml(unit);
    el.guideModalBody.innerHTML = `
      <p class="modal-desc">${escapeHtml(unit.teoria?.regla_clave || "")}</p>
      ${verbsHtml}
      ${unit.teoria?.conectores?.length ? `
        <h4 style="font-size:0.85rem; color:var(--accent); margin:1rem 0 0.4rem;">Conectores</h4>
        ${unit.teoria.conectores.map(con => `
          <div style="padding:0.5rem 0; border-bottom:1px solid var(--border); font-size:0.88rem;">
            <strong>${escapeHtml(con.palabra)}</strong> <span style="color:var(--text-muted);">(${escapeHtml(con.funcion)})</span> — "${escapeHtml(con.uso)}"
          </div>
        `).join("")}
      ` : ""}
    `;
    el.guideModal.classList.remove("hidden");
  } catch (e) {
    alert("Esta unidad aún no está descargada offline. Conéctate a internet o pulsa '📥 Guardar offline'.");
  }
}

function renderVerbsTablesHtml(unit) {
  if (Array.isArray(unit.verbos) && unit.verbos.length) {
    return unit.verbos.map(vb => `
      <h4 style="font-size:0.85rem; color:var(--accent); margin:0.9rem 0 0.35rem;">
        ${escapeHtml(vb.infinitivo)} ${vb.traduccion ? `(${escapeHtml(vb.traduccion)})` : ""} ${vb.tiempo ? `· ${escapeHtml(vb.tiempo)}` : ""}
      </h4>
      <table class="conj-table">
        <tbody>
          ${(vb.formas || []).map(f => `
            <tr>
              <td style="color:var(--text-muted);">${escapeHtml(f.persona)}</td>
              <td><span class="ending-part">${escapeHtml(f.forma)}</span></td>
              <td>${escapeHtml(f.ejemplo || "")}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `).join("");
  }

  if (unit.teoria?.tabla_verbo?.conjugaciones?.length) {
    return `
      <h4 style="font-size:0.85rem; color:var(--accent); margin-bottom:0.4rem;">Verbo clave: ${escapeHtml(unit.teoria.tabla_verbo.infinitivo)}</h4>
      <table class="conj-table">
        <tbody>
          ${unit.teoria.tabla_verbo.conjugaciones.map(c => `
            <tr>
              <td style="color:var(--text-muted);">${escapeHtml(c.persona)}</td>
              <td>${formatConjugationCell(unit.teoria.tabla_verbo.raiz, c.terminacion)}</td>
              <td>${escapeHtml(c.ejemplo)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  }
  return "";
}

// === CUADERNO Y SRS ===
function saveUnitToNotebook(unit, initialSrsBox = 1) {
  const existingIdx = state.notebook.findIndex(item => item.id === unit.id);
  const entry = {
    id: unit.id,
    idioma: state.course.idioma_nombre,
    langCode: state.course.idioma_codigo,
    titulo: unit.titulo,
    teoria: unit.teoria || {},
    verbos: unit.verbos || []
  };
  if (existingIdx >= 0) state.notebook[existingIdx] = entry;
  else if (unit.teoria || unit.verbos) state.notebook.push(entry);

  if (Array.isArray(unit.vocabulario)) {
    unit.vocabulario.forEach(v => saveVocabItem(v, false, initialSrsBox));
  }
  saveLanguageState();
  updateBadges();
  renderNotebook();
}

function saveProgressiveNodeContent(unit, node) {
  const slice = getNodeVocabSlice(unit, node);
  slice.forEach(v => saveVocabItem(v, false, 1));

  const existingIdx = state.notebook.findIndex(item => item.id === unit.id);
  const allVerbs = Array.isArray(unit.verbos) ? unit.verbos : [];
  let unlockedVerbs = allVerbs;
  if (node.rol === "bloque_1" && allVerbs.length > 1) unlockedVerbs = allVerbs.slice(0, 1);

  const prevEntry = existingIdx >= 0 ? state.notebook[existingIdx] : null;
  const mergedVerbs = prevEntry && (prevEntry.verbos?.length || 0) > unlockedVerbs.length
    ? prevEntry.verbos
    : unlockedVerbs;

  const entry = {
    id: unit.id,
    idioma: state.course.idioma_nombre,
    langCode: state.course.idioma_codigo,
    titulo: unit.titulo,
    teoria: unit.teoria || {},
    verbos: mergedVerbs
  };

  if (existingIdx >= 0) state.notebook[existingIdx] = entry;
  else if (unit.teoria || mergedVerbs.length) state.notebook.push(entry);

  saveLanguageState();
  updateBadges();
  renderNotebook();
}

function saveVocabItem(item, shouldPersist = true, initialSrsBox = 1) {
  if (!item || !item.palabra) return;
  const langCode = state.course ? state.course.idioma_codigo : state.activeLangKey;
  const key = `${langCode}::${item.palabra.toLowerCase()}`;
  if (!state.vocabList.some(v => v.key === key)) {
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
    id: key, tipo: "vocab", langCode,
    target: item.palabra, spanish: item.traduccion || "",
    ipa: item.ipa || "", aprox: item.aprox || "",
    ejemplo: item.ejemplo || "", ejemplo_es: item.ejemplo_es || "",
    box: initialSrsBox, dueNow: false
  }, false, false);

  if (shouldPersist) {
    saveLanguageState();
    updateBadges();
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
// SANITIZACIÓN DE FRASES + CONSTRUCTORES DE EJERCICIOS
// =========================================================================

function scoreSpanishRuntime(text = "") {
  if (!text) return 0;
  let score = /[áéíóúñ¿¡]/i.test(text) ? 3 : 0;
  normalize(text).split(/\s+/).forEach(w => {
    if (RUNTIME_ES_HINTS.has(w)) score += 2;
  });
  return score;
}

function scoreTargetRuntime(text = "", targetSet) {
  if (!text) return 0;
  let score = 0;
  normalize(text).split(/\s+/).forEach(w => {
    if (w && targetSet.has(w) && !RUNTIME_ES_HINTS.has(w)) score += 2;
  });
  return score;
}

function buildUnitTargetWordSet(unit) {
  const set = new Set();
  const rules = getLangRules();
  [...(rules.pronombres || []), ...(rules.articulos || []), ...(rules.preposiciones || [])].forEach(w => set.add(w.toLowerCase()));
  Object.values(rules.contracciones || {}).forEach(v => v.split(/\s+/).forEach(w => set.add(w.toLowerCase())));
  (unit.vocabulario || []).forEach(v => normalize(v.palabra || "").split(/\s+/).forEach(w => { if (w) set.add(w); }));
  (unit.verbos || []).forEach(vb => {
    normalize(vb.infinitivo || "").split(/\s+/).forEach(w => { if (w) set.add(w); });
    (vb.formas || []).forEach(f => normalize(f.forma || "").split(/\s+/).forEach(w => { if (w) set.add(w); }));
  });
  return set;
}

function sanitizeSentencePair(f, targetSet) {
  if (!f || !f.objetivo || !f.es) return null;
  const isSpanishCourse = (state.course?.idioma_codigo || "").toLowerCase().startsWith("es");
  if (isSpanishCourse) return f;

  const obj = String(f.objetivo).trim();
  const es = String(f.es).trim();
  const objNorm = normalize(obj);
  const esNorm = normalize(es);

  if (objNorm === esNorm && objNorm.split(/\s+/).length >= 2) return null;

  const esInObj = scoreSpanishRuntime(obj);
  const esInEs = scoreSpanishRuntime(es);
  const tgtInObj = scoreTargetRuntime(obj, targetSet);
  const tgtInEs = scoreTargetRuntime(es, targetSet);

  if ((esInObj > esInEs && tgtInEs >= tgtInObj) || (tgtInEs > tgtInObj && esInObj >= esInEs)) {
    return { ...f, objetivo: es, es: obj, es_alt: [] };
  }

  if (esInEs === 0 && tgtInEs >= 4) return null;
  return f;
}

function isValidExercise(ex) {
  if (!ex || typeof ex !== "object" || !ex.tipo) return false;
  switch (ex.tipo) {
    case "intro_concepto": return Boolean(ex.palabra && ex.traduccion);
    case "emparejar": return Array.isArray(ex.pares) && ex.pares.length >= 3;
    case "oido_concepto": return Boolean(ex.audio_texto && Array.isArray(ex.opciones) && ex.opciones.length >= 2);
    case "hueco_activo":
    case "hueco_verbo":
      return Boolean(ex.frase_con_hueco && ex.frase_con_hueco.includes("___") && ex.solucion);
    case "transformacion": return Boolean(ex.base && ex.orden && ex.solucion);
    case "rafaga": return Array.isArray(ex.pasos) && ex.pasos.length > 0;
    case "produccion_intencion": return Boolean(ex.situacion && ex.solucion);
    case "traduccion_lectura": return Boolean(ex.frase_objetivo && ex.solucion);
    case "dictado": return Boolean(ex.audio_texto && ex.solucion);
    case "pronunciacion": return Boolean(ex.audio_texto && ex.solucion);
    case "molde": return Boolean(ex.molde && ex.solucion);
    default: return false;
  }
}

function makeMatchExercise(vocabPool, modo = "texto_traduccion") {
  const unique = [];
  const seenW = new Set();
  const seenT = new Set();
  shuffle(vocabPool).forEach(v => {
    const w = (v.palabra || "").trim();
    const t = (v.traduccion || "").trim();
    if (w && t && !t.startsWith("(") && !seenW.has(w.toLowerCase()) && !seenT.has(t.toLowerCase())) {
      seenW.add(w.toLowerCase());
      seenT.add(t.toLowerCase());
      unique.push(v);
    }
  });
  const picked = unique.slice(0, 5);
  if (picked.length < 3) return null;

  const actualMode = (modo === "audio_texto" && state.cantListenMode) ? "texto_traduccion" : modo;
  return {
    tipo: "emparejar",
    modo: actualMode,
    prompt: actualMode === "audio_texto"
      ? "Escucha cada audio y únelo con su palabra escrita:"
      : "Une cada palabra con su significado:",
    pares: picked.map((v, i) => ({
      id: `p${i}`,
      izquierda: v.palabra,
      derecha: actualMode === "audio_texto" ? v.palabra : v.traduccion,
      audio: v.palabra,
      traduccion: v.traduccion,
      ipa: v.ipa || "",
      aprox: v.aprox || ""
    }))
  };
}

function makeOidoFromVocab(v, allVocab) {
  const distractors = shuffle(
    allVocab.filter(x => x.palabra.toLowerCase() !== v.palabra.toLowerCase() && x.traduccion)
  ).slice(0, 2);
  const fallbacks = [{ traduccion: "tiempo" }, { traduccion: "trabajo" }, { traduccion: "libro" }];
  while (distractors.length < 2) distractors.push(fallbacks[distractors.length]);

  const opciones = shuffle([
    { icono: "", etiqueta: v.traduccion, correcta: true },
    ...distractors.map(d => ({ icono: "", etiqueta: d.traduccion, correcta: false }))
  ]);

  return {
    tipo: "oido_concepto",
    audio_texto: v.palabra,
    ipa: v.ipa || "",
    aprox: v.aprox || "",
    prompt: "Escucha y elige su significado:",
    opciones,
    explicacion_error: `'${v.palabra}' (${v.ipa || ""}) significa '${v.traduccion}'.`
  };
}

function makeClozeFromVocab(v) {
  if (!v.ejemplo || !v.ejemplo.toLowerCase().includes(v.palabra.toLowerCase())) return null;
  const regex = new RegExp(`\\b${v.palabra.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
  const masked = v.ejemplo.replace(regex, "___");
  if (masked === v.ejemplo || !masked.includes("___")) return null;
  return {
    tipo: "hueco_activo",
    prompt: `Completa: "${v.ejemplo_es || v.traduccion}"`,
    frase_con_hueco: masked,
    palabra_objetivo: v.palabra,
    solucion: v.ejemplo,
    solucion_es: v.ejemplo_es || "",
    ipa: v.ipa || "",
    aprox: v.aprox || "",
    nota_gramatical: `'${v.palabra}' significa '${v.traduccion}'.`
  };
}

function makeSentenceRead(f) {
  if (!f || !f.objetivo || !f.es) return null;
  return {
    tipo: "traduccion_lectura",
    frase_objetivo: f.objetivo,
    glosario: buildGlossaryForSentence(f.objetivo),
    solucion: f.es,
    soluciones_alternativas: f.es_alt || [],
    nota_gramatical: f.nota || ""
  };
}

function makeSentenceDictation(f) {
  if (!f || !f.objetivo) return null;
  return {
    tipo: "dictado",
    audio_texto: f.objetivo,
    solucion: f.objetivo,
    solucion_es: f.es || "",
    nota_gramatical: f.nota || "",
    version_nativa: f.nativa || "",
    version_nativa_es: f.nativa_es || ""
  };
}

function makeSentencePronunciation(f) {
  if (!f || !f.objetivo) return null;
  return {
    tipo: "pronunciacion",
    audio_texto: f.objetivo,
    glosario: buildGlossaryForSentence(f.objetivo),
    solucion: f.objetivo,
    solucion_es: f.es || "",
    nota_gramatical: f.nota || "",
    version_nativa: f.nativa || "",
    version_nativa_es: f.nativa_es || ""
  };
}

function makeSentenceProduction(f) {
  if (!f || !f.objetivo || !f.es) return null;
  return {
    tipo: "produccion_intencion",
    situacion: `Exprésalo en ${state.course.idioma_nombre}: "${f.es}"`,
    solucion: f.objetivo,
    solucion_es: f.es,
    soluciones_alternativas: f.objetivo_alt || [],
    nota_gramatical: f.nota || "",
    version_nativa: f.nativa || "",
    version_nativa_es: f.nativa_es || ""
  };
}

function makeVerbClozesFromUnit(unit) {
  const list = [];
  if (Array.isArray(unit.ejercicios_verbo)) {
    unit.ejercicios_verbo.forEach(ev => list.push({ tipo: "hueco_verbo", ...ev }));
  }
  (unit.verbos || []).forEach(vb => {
    const inf = (vb.infinitivo || "").replace(/^to\s+/i, "").trim();
    (vb.formas || []).forEach(f => {
      if (!f.ejemplo || !f.forma) return;
      const formWord = f.forma.trim().split(/\s+/).pop();
      const regex = new RegExp(`\\b${formWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
      const masked = f.ejemplo.replace(regex, "___");
      if (masked !== f.ejemplo && masked.includes("___")) {
        list.push({
          tipo: "hueco_verbo",
          prompt: `Conjuga (${f.persona}${vb.tiempo ? ` · ${vb.tiempo}` : ""}): "${f.ejemplo_es || ""}"`,
          frase_con_hueco: masked,
          infinitivo: inf || vb.infinitivo,
          palabra_objetivo: formWord,
          solucion: f.ejemplo,
          solucion_es: f.ejemplo_es || "",
          nota_gramatical: `${vb.infinitivo} (${f.persona}) → ${f.forma}.`
        });
      }
    });
  });
  return list;
}

function getUnitSentences(unit) {
  const targetSet = buildUnitTargetWordSet(unit);
  const seen = new Set();
  const list = [];

  const pushUnique = (item) => {
    const clean = sanitizeSentencePair(item, targetSet);
    if (!clean) return;
    const key = normalize(clean.objetivo);
    if (seen.has(key)) return;
    seen.add(key);
    list.push(clean);
  };

  if (Array.isArray(unit.frases)) {
    unit.frases.forEach(pushUnique);
  }
  (unit.vocabulario || []).forEach(v => {
    if (v.ejemplo && v.ejemplo_es) {
      pushUnique({ objetivo: v.ejemplo, es: v.ejemplo_es, nota: `'${v.palabra}' = ${v.traduccion}.` });
    }
  });
  return list;
}

function getExerciseSentenceKey(ex) {
  if (!ex || ex.tipo === "emparejar" || ex.tipo === "oido_concepto" || ex.tipo === "rafaga") return "";
  const raw = ex.frase_objetivo || ex.audio_texto || ex.base || ex.solucion || "";
  return normalize(raw);
}

function exerciseSignature(ex) {
  if (ex.tipo === "emparejar") {
    return `emparejar::${ex.modo}::${ex.pares.map(p => p.izquierda).sort().join("|")}`;
  }
  return `${ex.tipo}::${(ex.solucion || ex.palabra || ex.audio_texto || ex.base || "").toLowerCase()}`;
}

// =========================================================================
// COMPOSITOR SIN REPETICIONES DE FRASES + ROTACIÓN ENTRE RONDAS
// =========================================================================

function getNodeVocabSlice(unit, node) {
  const vocab = unit.vocabulario || [];
  const total = vocab.length;
  const third = Math.ceil(total / 3);
  const half = Math.ceil(total / 2);

  if (node.rol === "bloque_1") return vocab.slice(0, third);
  if (node.rol === "bloque_2") return vocab.slice(third, third * 2);
  if (node.rol === "bloque_3") return vocab.slice(third * 2);
  if (node.rol === "vocab_a") return vocab.slice(0, half);
  if (node.rol === "vocab_b") return vocab.slice(half);
  return vocab;
}

function getBlockSentences(unit, node) {
  const all = getUnitSentences(unit);
  const rol = node.rol || "";
  let filtered = all;

  if (rol === "bloque_1") {
    const b1 = all.filter(f => Number(f.bloque) === 1);
    if (b1.length >= 6) filtered = b1;
  } else if (rol === "bloque_2") {
    const b12 = all.filter(f => Number(f.bloque) <= 2);
    if (b12.length >= 8) filtered = b12;
  }

  const recentSet = new Set(state.recentSentences);
  return shuffle(filtered).sort((a, b) => {
    const recA = recentSet.has(normalize(a.objetivo)) ? 1 : 0;
    const recB = recentSet.has(normalize(b.objetivo)) ? 1 : 0;
    if (recA !== recB) return recA - recB;
    return countUnknownWords(a.objetivo) - countUnknownWords(b.objetivo);
  });
}

function composeNodeRoundExercises(unit, node, roundNum) {
  const allKnown = getKnownAndLoadedVocab();
  const unitVocab = unit.vocabulario || [];
  const sliceVocab = getNodeVocabSlice(unit, node);
  const priorVocab = state.vocabList.filter(v => !sliceVocab.some(uv => uv.palabra.toLowerCase() === v.palabra.toLowerCase()));
  const mixPool = [...sliceVocab, ...shuffle(priorVocab).slice(0, 4)];

  const sentences = getBlockSentences(unit, node);
  const safeProdSentences = sentences.filter(f => countUnknownWords(f.objetivo) <= 1);
  const prodPool = safeProdSentences.length >= 4 ? safeProdSentences : sentences;

  const verbClozes = shuffle(makeVerbClozesFromUnit(unit));
  const transforms = shuffle((unit.transformaciones || []).map(t => ({ tipo: "transformacion", ...t })));
  const rafagas = shuffle((unit.rafagas || []).map(r => ({ tipo: "rafaga", ...r })));

  const session = [];
  const usedSigs = new Set();
  const usedSentenceTexts = new Set();

  const add = (ex, allowSentenceReuse = false) => {
    if (!isValidExercise(ex)) return false;
    const sig = exerciseSignature(ex);
    if (usedSigs.has(sig)) return false;
    const sentKey = getExerciseSentenceKey(ex);
    if (sentKey && !allowSentenceReuse && usedSentenceTexts.has(sentKey)) return false;

    usedSigs.add(sig);
    if (sentKey) usedSentenceTexts.add(sentKey);
    session.push(ex);
    return true;
  };

  let sPtr = 0;
  const nextSentence = () => sentences[sPtr++];

  const rol = node.rol || "mixto";

  if (roundNum === 1) {
    if (rol === "contexto") {
      add(makeMatchExercise(mixPool, "audio_texto"));
      for (let i = 0; i < 3; i++) add(makeSentenceRead(nextSentence()));
      for (let i = 0; i < 2; i++) add(makeSentenceDictation(nextSentence()));
      for (let i = 0; i < 2; i++) add(makeSentencePronunciation(nextSentence()));
      prodPool.forEach(f => { if (session.length < 10) add(makeSentenceProduction(f)); });
    } else {
      add(makeMatchExercise(sliceVocab.slice(0, 5), "texto_traduccion"));
      if (sliceVocab.length > 5) add(makeMatchExercise([...sliceVocab.slice(3, 7), ...shuffle(priorVocab).slice(0, 2)], "texto_traduccion"));
      shuffle(sliceVocab).slice(0, 2).forEach(v => add(makeOidoFromVocab(v, allKnown)));
      verbClozes.slice(0, 2).forEach(ex => add(ex));
      for (let i = 0; i < 3; i++) add(makeSentenceRead(nextSentence()));
      shuffle(sliceVocab).forEach(v => { if (session.length < 10) add(makeClozeFromVocab(v)); });
    }
  } else if (roundNum === 2) {
    add(makeMatchExercise(mixPool, "audio_texto"));
    verbClozes.slice(0, 2).forEach(ex => add(ex));
    transforms.slice(0, 2).forEach(ex => add(ex));
    if (rol === "bloque_3" && rafagas[0]) add(rafagas[0]);
    for (let i = 0; i < 2; i++) add(makeSentenceRead(nextSentence()));
    for (let i = 0; i < 2; i++) add(makeSentencePronunciation(nextSentence()));
    prodPool.forEach(f => { if (session.length < 10) add(makeSentenceProduction(f)); });
  } else {
    add(makeMatchExercise(mixPool, "texto_traduccion"));
    for (let i = 0; i < 2; i++) add(makeSentenceDictation(nextSentence()));
    if (rafagas[0]) add(rafagas[0]);
    transforms.slice(0, 2).forEach(ex => add(ex));
    verbClozes.slice(0, 2).forEach(ex => add(ex));
    for (let i = 0; i < 2; i++) add(makeSentencePronunciation(nextSentence()));
    prodPool.forEach(f => { if (session.length < 10) add(makeSentenceProduction(f)); });
  }

  const fallbackPool = [
    ...verbClozes,
    ...transforms,
    ...sentences.map(makeSentenceRead),
    ...prodPool.map(makeSentenceProduction),
    ...sentences.map(makeSentencePronunciation),
    ...shuffle(unitVocab).map(makeClozeFromVocab),
    ...shuffle(unitVocab).map(v => makeOidoFromVocab(v, allKnown))
  ];
  for (const cand of fallbackPool) {
    if (session.length >= 10) break;
    add(cand, false);
  }
  for (const cand of fallbackPool) {
    if (session.length >= 10) break;
    add(cand, true);
  }

  usedSentenceTexts.forEach(k => {
    if (!state.recentSentences.includes(k)) state.recentSentences.push(k);
  });
  if (state.recentSentences.length > 30) state.recentSentences = state.recentSentences.slice(-30);

  return session.slice(0, 10);
}

// =========================================================================
// BRIEFING RÁPIDO INICIAL
// =========================================================================

function showNodeBriefing(unit, node, roundNum, onStart) {
  el.phaseExercise.classList.add("hidden");
  el.phaseBriefing.classList.remove("hidden");
  updateProgressBar(0, state.activeExercises.length || 10);

  const slice = getNodeVocabSlice(unit, node);
  const langCode = state.course.idioma_codigo;
  const verbsToShow = node.rol === "bloque_1"
    ? (unit.verbos || []).slice(0, 1)
    : node.rol === "bloque_2"
      ? (unit.verbos || []).slice(1, 2)
      : (unit.verbos || []);

  el.phaseBriefing.innerHTML = `
    <span class="pill-tag tag-match">${node.icono || "🧩"} ${escapeHtml(node.titulo)} · Ronda ${roundNum}/${getNodeTotalRounds(node)}</span>
    <h3 class="briefing-title">${escapeHtml(unit.titulo)}</h3>
    <p class="modal-desc">Piezas nuevas que vas a conectar ahora. Cualquier palabra extra en <strong style="color:#fbbf24;">ámbar</strong> podrás tocarla y se guardará sola en tu Cuaderno.</p>
    <div class="briefing-list">
      ${slice.map(v => `
        <div class="briefing-row">
          <div>
            <div>
              <span class="briefing-word">${escapeHtml(v.palabra)}</span>
              <span class="briefing-trans">— ${escapeHtml(v.traduccion)}</span>
            </div>
            <div class="briefing-phon">
              ${v.ipa ? `<span class="ipa-code">${escapeHtml(v.ipa)}</span>` : ""}
              ${v.aprox ? ` · <span class="aprox-sound">"${escapeHtml(v.aprox)}"</span>` : ""}
              ${v.plural ? ` · Pl: ${escapeHtml(v.plural)}` : ""}
            </div>
          </div>
          <button class="btn-audio-mini" data-speak="${escapeHtml(v.palabra)}" data-lang="${escapeHtml(langCode)}">🔊</button>
        </div>
      `).join("")}
    </div>
    ${verbsToShow.length ? renderVerbsTablesHtml({ verbos: verbsToShow }) : ""}
    <button id="btn-start-from-briefing" class="btn-primary full-btn" style="margin-top:1.15rem;">Empezar práctica (${state.activeExercises.length} pasos)</button>
  `;

  document.getElementById("btn-start-from-briefing").addEventListener("click", () => {
    el.phaseBriefing.classList.add("hidden");
    el.phaseExercise.classList.remove("hidden");
    onStart();
  });
}

// =========================================================================
// PRUEBA DE SALTO DE ETAPA
// =========================================================================

async function startStagePlacement(targetSectionIndex) {
  const priorUnitMetas = getFixedCourseUnitMetas().filter(u => u.sectionIndex < targetSectionIndex);
  openLessonContainer();
  el.lessonLoading.classList.remove("hidden");
  el.lessonLoadingText.textContent = "Preparando prueba de salto de etapa...";

  try {
    const loadedUnits = await Promise.all(priorUnitMetas.map(loadUnitData));
    const priorSentences = shuffle(loadedUnits.flatMap(getUnitSentences));
    const priorTransforms = shuffle(loadedUnits.flatMap(u => (u.transformaciones || []).map(t => ({ tipo: "transformacion", ...t }))));
    const priorVerbs = shuffle(loadedUnits.flatMap(makeVerbClozesFromUnit));

    const testExercises = [];
    const used = new Set();
    const addUnique = (ex) => {
      if (!isValidExercise(ex)) return;
      const sig = exerciseSignature(ex);
      if (!used.has(sig)) { used.add(sig); testExercises.push(ex); }
    };

    priorVerbs.slice(0, 2).forEach(addUnique);
    priorTransforms.slice(0, 1).forEach(addUnique);
    priorSentences.slice(0, 1).forEach(f => addUnique(makeSentenceRead(f)));
    priorSentences.slice(1, 3).forEach(f => addUnique(makeSentenceProduction(f)));

    state.sessionMode = "placement";
    state.placementTargetSection = targetSectionIndex;
    state.activeUnit = loadedUnits[loadedUnits.length - 1] || null;
    state.activeNode = null;
    state.activeExercises = testExercises.slice(0, 5);
    state.currentExerciseIndex = 0;
    state.rafagaStepIndex = 0;
    state.sessionHits = 0;
    state.sessionErrors = 0;
    state.sessionDiscoveredCount = 0;

    el.lessonLoading.classList.add("hidden");
    el.phaseExercise.classList.remove("hidden");
    renderCurrentExercise();
  } catch (e) {
    el.lessonLoading.classList.add("hidden");
    alert("No se pudieron cargar las unidades previas. Pulsa '📥 Guardar offline' con conexión.");
    exitLesson();
  }
}

async function finishPlacementTest() {
  const passed = state.sessionErrors <= 1;
  el.phaseExercise.classList.add("hidden");
  el.phaseSummary.classList.remove("hidden");

  if (passed) {
    launchConfetti();
    const priorUnitMetas = getFixedCourseUnitMetas().filter(u => u.sectionIndex < state.placementTargetSection);
    for (const um of priorUnitMetas) {
      try {
        const fullU = await loadUnitData(um);
        saveUnitToNotebook(fullU, 2);
      } catch (e) {}
      (um.nodos || []).forEach(n => {
        state.nodeProgress[n.id] = getNodeTotalRounds(n);
        if (!state.completedNodes.includes(n.id)) state.completedNodes.push(n.id);
      });
    }
    saveLanguageState();
    updateBadges();

    el.phaseSummary.innerHTML = `
      <div class="celebrate-trophy">🚀</div>
      <h3 style="margin-bottom:0.35rem;">¡Etapa desbloqueada!</h3>
      <p class="modal-desc">Has superado la prueba (${state.sessionHits}/${state.activeExercises.length}). El vocabulario y verbos previos se han añadido a tu Cuaderno.</p>
      <button id="btn-summary-done" class="btn-primary full-btn">Ir a la Ruta</button>
    `;
  } else {
    el.phaseSummary.innerHTML = `
      <div class="celebrate-trophy">🎯</div>
      <h3 style="margin-bottom:0.35rem;">Casi lo logras (${state.sessionHits}/${state.activeExercises.length})</h3>
      <p class="modal-desc">Necesitas al menos 4 aciertos para saltar la etapa.</p>
      <button id="btn-summary-done" class="btn-primary full-btn">Volver a la Ruta</button>
    `;
  }
  document.getElementById("btn-summary-done").addEventListener("click", exitLesson);
}

// =========================================================================
// INICIO, CELEBRACIÓN Y CIERRE DE LECCIONES
// =========================================================================

function openLessonContainer() {
  el.tabContents.forEach(c => c.classList.remove("active"));
  el.mainTabs.classList.add("hidden");
  el.activeLessonView.classList.remove("hidden");
  el.lessonLoading.classList.add("hidden");
  el.phaseBriefing.classList.add("hidden");
  el.phaseExercise.classList.add("hidden");
  el.phaseConversation.classList.add("hidden");
  el.phaseSummary.classList.add("hidden");
}

async function startNode(unitMeta, nodeMeta) {
  openLessonContainer();
  el.lessonLoading.classList.remove("hidden");
  el.lessonLoadingText.textContent = `Cargando ${unitMeta.titulo}...`;

  try {
    const unit = await loadUnitData(unitMeta);
    const fullNode = (unit.nodos || []).find(n => n.id === nodeMeta.id) || nodeMeta;
    const totalR = getNodeTotalRounds(fullNode);
    const doneR = getNodeCompletedRounds(fullNode);
    const nextRound = doneR < totalR ? doneR + 1 : 3;

    saveProgressiveNodeContent(unit, fullNode);

    state.sessionMode = "node";
    state.activeUnit = unit;
    state.activeUnitMeta = unitMeta;
    state.activeNode = fullNode;
    state.activeNodeMeta = nodeMeta;
    state.activeRoundNum = nextRound;
    state.currentExerciseIndex = 0;
    state.rafagaStepIndex = 0;
    state.sessionHits = 0;
    state.sessionErrors = 0;
    state.sessionDiscoveredCount = 0;
    state.pendingDiscoveredWords.clear();

    el.lessonLoading.classList.add("hidden");

    if (fullNode.tipo === "conversacion") {
      updateProgressBar(1, 1);
      startConversationPhase();
      return;
    }

    state.activeExercises = composeNodeRoundExercises(unit, fullNode, nextRound);

    const shouldShowBriefing = nextRound === 1 && (
      ["bloque_1", "bloque_2", "bloque_3", "vocab_a", "vocab_b", "verbos"].includes(fullNode.rol) ||
      (unit.vocabulario?.length > 0 && !fullNode.rol)
    );

    if (shouldShowBriefing) {
      showNodeBriefing(unit, fullNode, nextRound, renderCurrentExercise);
    } else {
      el.phaseExercise.classList.remove("hidden");
      renderCurrentExercise();
    }
  } catch (e) {
    el.lessonLoading.classList.add("hidden");
    alert("Esta unidad aún no está guardada offline. Conéctate a internet o pulsa '📥 Guardar offline'.");
    exitLesson();
  }
}

function exitLesson() {
  commitPendingDiscoveredWords();
  hideWordTooltip();
  stopSpeechRecognition();
  window.speechSynthesis.cancel();
  el.activeLessonView.classList.add("hidden");
  el.mainTabs.classList.remove("hidden");
  activateMainTab("path-view");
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

async function completeCurrentSession() {
  commitPendingDiscoveredWords();
  if (state.sessionMode === "placement") {
    await finishPlacementTest();
    return;
  }

  let totalR = 1;
  let updatedR = 1;
  let justCompletedNode = false;

  if (state.activeNode) {
    totalR = getNodeTotalRounds(state.activeNode);
    const prev = getNodeCompletedRounds(state.activeNode);
    updatedR = Math.min(totalR, prev + 1);
    state.nodeProgress[state.activeNode.id] = updatedR;
    if (updatedR >= totalR) {
      justCompletedNode = true;
      if (!state.completedNodes.includes(state.activeNode.id)) {
        state.completedNodes.push(state.activeNode.id);
      }
    }
    saveLanguageState();
  }

  showLessonCompleteSummary(updatedR, totalR, justCompletedNode);
}

function showLessonCompleteSummary(doneR, totalR, nodeFinished) {
  el.phaseExercise.classList.add("hidden");
  el.phaseConversation.classList.add("hidden");
  el.phaseBriefing.classList.add("hidden");
  el.phaseSummary.classList.remove("hidden");

  updateProgressBar(10, 10);
  launchConfetti();

  const totalAnswered = state.sessionHits + state.sessionErrors;
  const accuracy = totalAnswered > 0 ? Math.round((state.sessionHits / totalAnswered) * 100) : 100;
  const title = nodeFinished ? "¡Nodo completado!" : `¡Ronda ${doneR}/${totalR} superada!`;
  const trophy = nodeFinished ? "🏆" : accuracy >= 90 ? "🔥" : "✨";
  const hasMoreRounds = !nodeFinished && doneR < totalR && state.activeUnitMeta && state.activeNodeMeta;

  el.phaseSummary.innerHTML = `
    <div class="celebrate-trophy">${trophy}</div>
    <h3 style="font-size:1.3rem; margin-bottom:0.25rem;">${escapeHtml(title)}</h3>
    <p class="modal-desc">${escapeHtml(state.activeNode?.titulo || "")}</p>
    <div class="summary-stats-grid">
      <div class="stat-card stat-green">
        <div class="stat-value">${accuracy}%</div>
        <div class="stat-label">Precisión</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${doneR}/${totalR}</div>
        <div class="stat-label">Rondas</div>
      </div>
      <div class="stat-card stat-amber">
        <div class="stat-value">+${state.sessionDiscoveredCount}</div>
        <div class="stat-label">Nuevas</div>
      </div>
    </div>
    <div style="display:flex; flex-direction:column; gap:0.65rem;">
      ${hasMoreRounds ? `<button id="btn-next-round-now" class="btn-primary full-btn">Siguiente ronda (${doneR + 1}/${totalR}) →</button>` : ""}
      <button id="btn-summary-done" class="${hasMoreRounds ? "btn-secondary" : "btn-primary"} full-btn">Volver a la Ruta</button>
    </div>
  `;

  document.getElementById("btn-next-round-now")?.addEventListener("click", () => {
    startNode(state.activeUnitMeta, state.activeNodeMeta);
  });
  document.getElementById("btn-summary-done").addEventListener("click", exitLesson);
}

// =========================================================================
// TABLERO INTERACTIVO DE EMPAREJAR (TEXTO Y AUDIO)
// =========================================================================

function setBadgeStyle(text, cls = "") {
  el.exerciseTypeBadge.textContent = text;
  el.exerciseTypeBadge.className = cls ? `pill-tag ${cls}` : "pill-tag";
}

function renderMatchExercise(ex) {
  state.matchSelectedLeft = null;
  state.matchSelectedRight = null;
  state.matchSolvedIds = new Set();
  state.matchHadMistake = false;
  state.matchLock = false;

  const isAudioMode = ex.modo === "audio_texto";
  setBadgeStyle(isAudioMode ? "Emparejar · Audio" : "Emparejar", "tag-match");
  el.exercisePrompt.textContent = ex.prompt;
  el.exerciseActionsBar.classList.add("hidden");
  el.btnCheckAnswer.classList.add("hidden");
  if (isAudioMode) el.btnCantListen.classList.remove("hidden");

  const leftItems = shuffle(ex.pares);
  const rightItems = shuffle(ex.pares);

  el.matchBox.classList.remove("hidden");
  el.matchBox.innerHTML = `
    <div class="match-col" id="match-col-left">
      ${leftItems.map((p, i) => `
        <button class="match-tile" data-side="left" data-id="${escapeHtml(p.id)}" data-audio="${escapeHtml(p.audio)}">
          ${isAudioMode ? `🔊 Audio ${i + 1}` : escapeHtml(p.izquierda)}
        </button>
      `).join("")}
    </div>
    <div class="match-col" id="match-col-right">
      ${rightItems.map(p => `
        <button class="match-tile" data-side="right" data-id="${escapeHtml(p.id)}">
          ${escapeHtml(p.derecha)}
        </button>
      `).join("")}
    </div>
  `;

  el.matchBox.querySelectorAll(".match-tile").forEach(btn => {
    btn.addEventListener("click", () => handleMatchTileClick(ex, btn));
  });
}

function handleMatchTileClick(ex, btn) {
  if (state.matchLock || btn.disabled) return;
  const side = btn.dataset.side;
  const id = btn.dataset.id;

  if (side === "left") {
    if (btn.dataset.audio) speakText(btn.dataset.audio, 0.95);
    el.matchBox.querySelectorAll('[data-side="left"].selected').forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    state.matchSelectedLeft = { id, btn };
  } else {
    if (ex.modo === "audio_texto") speakText(btn.textContent.trim(), 0.95);
    el.matchBox.querySelectorAll('[data-side="right"].selected').forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    state.matchSelectedRight = { id, btn };
  }

  if (state.matchSelectedLeft && state.matchSelectedRight) {
    const left = state.matchSelectedLeft;
    const right = state.matchSelectedRight;
    state.matchSelectedLeft = null;
    state.matchSelectedRight = null;

    if (left.id === right.id) {
      state.matchSolvedIds.add(left.id);
      left.btn.classList.remove("selected");
      right.btn.classList.remove("selected");
      left.btn.classList.add("matched");
      right.btn.classList.add("matched");
      left.btn.disabled = true;
      right.btn.disabled = true;

      if (state.matchSolvedIds.size >= ex.pares.length) {
        if (!state.matchHadMistake) state.sessionHits++;
        else state.sessionErrors++;
        el.feedbackPanel.classList.remove("hidden", "correct", "almost", "incorrect");
        el.feedbackPanel.classList.add("correct");
        el.feedbackTitle.textContent = state.matchHadMistake ? "✅ Parejas completadas (repasa tus fallos)" : "✅ ¡Todas las parejas a la primera!";
        el.diffOutput.innerHTML = ex.pares
          .map(p => `<div style="font-size:0.88rem;"><strong>${escapeHtml(p.audio)}</strong> — ${escapeHtml(p.traduccion)} ${p.aprox ? `<span class="aprox-sound">("${escapeHtml(p.aprox)}")</span>` : ""}</div>`)
          .join("");
        el.feedbackExplanation.innerHTML = "";
        el.nativeBox.classList.add("hidden");
      }
    } else {
      state.matchHadMistake = true;
      state.matchLock = true;
      left.btn.classList.remove("selected");
      right.btn.classList.remove("selected");
      left.btn.classList.add("wrong-flash");
      right.btn.classList.add("wrong-flash");

      const missedPair = ex.pares.find(p => p.id === left.id);
      if (missedPair && state.sessionMode !== "placement") {
        upsertSRSCard({
          id: `${state.course.idioma_codigo}::${missedPair.audio.toLowerCase()}`,
          tipo: "vocab",
          langCode: state.course.idioma_codigo,
          target: missedPair.audio,
          spanish: missedPair.traduccion,
          ipa: missedPair.ipa || "",
          aprox: missedPair.aprox || ""
        }, true);
      }

      setTimeout(() => {
        left.btn.classList.remove("wrong-flash");
        right.btn.classList.remove("wrong-flash");
        state.matchLock = false;
      }, 420);
    }
  }
}

// =========================================================================
// RENDERIZADO DE EJERCICIOS (CON ANIMACIÓN DE TRANSICIÓN)
// =========================================================================

function triggerStepAnimation() {
  el.phaseExercise.classList.remove("step-enter");
  void el.phaseExercise.offsetWidth;
  el.phaseExercise.classList.add("step-enter");
}

function renderCurrentExercise() {
  hideWordTooltip();
  stopSpeechRecognition();
  state.pendingDiscoveredWords.clear();

  const list = state.activeExercises;
  const rawEx = list[state.currentExerciseIndex];

  if (!rawEx) { completeCurrentSession(); return; }
  if (!isValidExercise(rawEx)) { nextExercise(); return; }

  const ex = getActiveExerciseStep();
  state.clozeHintLevel = 0;

  triggerStepAnimation();
  updateProgressBar(state.currentExerciseIndex + 1, list.length);
  setBadgeStyle("Ejercicio");
  el.exercisePrompt.textContent = "";
  el.feedbackPanel.classList.add("hidden");
  el.exerciseActionsBar.classList.remove("hidden");
  el.btnCheckAnswer.classList.remove("hidden");
  el.btnToggleNotebookPeek.classList.toggle("hidden", state.sessionMode === "placement" || !state.activeUnit);
  el.userAnswer.value = "";
  el.userAnswer.setAttribute("autocapitalize", "sentences");
  state.spokenText = "";
  el.speechTranscript.textContent = "Pulsa el micrófono para pronunciar";

  el.introCardArea.classList.add("hidden");
  el.matchBox.classList.add("hidden");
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

  if (rawEx.tipo === "emparejar") {
    renderMatchExercise(rawEx);
  } else if (rawEx.tipo === "intro_concepto") {
    saveVocabItem(rawEx);
    setBadgeStyle("Nueva palabra", "tag-match");
    el.exerciseActionsBar.classList.add("hidden");
    el.introCardArea.classList.remove("hidden");
    el.introCardArea.innerHTML = `
      <div class="intro-emoji">${rawEx.icono || "✨"}</div>
      <div class="intro-word">${escapeHtml(rawEx.palabra)}</div>
      <div class="intro-translation">${escapeHtml(rawEx.traduccion)}</div>
      <div class="phonetic-pill">
        <span class="ipa-code">${escapeHtml(rawEx.ipa || "")}</span>
        <span>·</span>
        <span class="aprox-sound">"${escapeHtml(rawEx.aprox || rawEx.palabra)}"</span>
      </div>
      <div class="audio-bar" style="justify-content:center;">
        <button id="btn-intro-normal" class="pill-btn">🔊 Escuchar</button>
        <button id="btn-intro-slow" class="pill-btn">🐢 Lento</button>
      </div>
      <button id="btn-intro-continue" class="btn-primary full-btn">Continuar</button>
    `;
    document.getElementById("btn-intro-normal").addEventListener("click", () => speakText(rawEx.palabra, 0.95));
    document.getElementById("btn-intro-slow").addEventListener("click", () => speakText(rawEx.palabra, 0.65));
    document.getElementById("btn-intro-continue").addEventListener("click", nextExercise);
    speakText(rawEx.palabra, 0.95);
  } else if (rawEx.tipo === "oido_concepto") {
    setBadgeStyle(state.sessionMode === "placement" ? "Prueba · Oído" : "Oído", "tag-audio");
    el.exercisePrompt.textContent = rawEx.prompt || "Escucha y elige el significado:";
    el.exerciseActionsBar.classList.add("hidden");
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
    const hasSpoilerIcons = rawEx.opciones.some(op => op.icono === "🎯" || op.icono === "🔹");
    el.audioChoiceArea.innerHTML = rawEx.opciones.map((op, idx) => `
      <button class="choice-card" data-idx="${idx}">
        ${(!hasSpoilerIcons && op.icono) ? `<span class="choice-emoji">${op.icono}</span>` : ""}
        <span class="choice-label">${escapeHtml(op.etiqueta)}</span>
      </button>
    `).join("");

    el.audioChoiceArea.querySelectorAll(".choice-card").forEach(btn => {
      btn.addEventListener("click", () => handleAudioChoice(rawEx, Number(btn.dataset.idx)));
    });
  } else if (rawEx.tipo === "hueco_activo" || rawEx.tipo === "hueco_verbo") {
    const isVerb = rawEx.tipo === "hueco_verbo";
    setBadgeStyle(isVerb ? "Conjugar verbo" : "Completar", isVerb ? "tag-verb" : "tag-prod");
    let cleanPrompt = rawEx.prompt || (isVerb ? "Conjuga el verbo en el hueco:" : "Completa el hueco:");
    if (isVerb && /\([^)]+\)\s*\.\.\./.test(cleanPrompt)) {
      cleanPrompt = rawEx.solucion_es
        ? `Conjuga el verbo: "${rawEx.solucion_es}"`
        : "Conjuga el verbo entre paréntesis:";
    }
    el.exercisePrompt.textContent = cleanPrompt;
    el.clozeBox.classList.remove("hidden");
    el.clozeHintText.textContent = "";
    renderClozeInteractive(el.clozeSentence, rawEx.frase_con_hueco, isVerb ? (rawEx.infinitivo || "") : "");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.setAttribute("autocapitalize", rawEx.frase_con_hueco.trim().startsWith("___") ? "sentences" : "off");
    el.userAnswer.placeholder = isVerb ? "Escribe el verbo conjugado..." : "Escribe la palabra que falta...";
    el.userAnswer.focus();
  } else if (rawEx.tipo === "transformacion") {
    setBadgeStyle("Transformación", "tag-verb");
    el.exercisePrompt.textContent = rawEx.orden;
    el.transformBox.classList.remove("hidden");
    el.transformBadge.textContent = `↳ ${rawEx.etiqueta || "Transformar"}`;
    renderInteractiveSentence(el.transformBase, rawEx.base, rawEx.glosario, true);
    el.audioControls.classList.remove("hidden");
    el.btnCantListen.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = `Escribe la frase transformada en ${state.course.idioma_nombre}...`;
    el.userAnswer.focus();
    speakText(rawEx.base, 0.98);
  } else if (rawEx.tipo === "rafaga") {
    setBadgeStyle("Ráfaga verbal", "tag-verb");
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
    setBadgeStyle("Producir frase", "tag-prod");
    el.exercisePrompt.textContent = rawEx.situacion;
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = `Escribe la frase completa en ${state.course.idioma_nombre}...`;
    el.userAnswer.focus();
  } else if (rawEx.tipo === "traduccion_lectura") {
    setBadgeStyle("Traducir", "tag-audio");
    el.exercisePrompt.textContent = "Traduce al español (toca una palabra si dudas):";
    el.targetSentenceBox.classList.remove("hidden");
    renderInteractiveSentence(el.targetSentenceBox, rawEx.frase_objetivo, rawEx.glosario, true);
    el.audioControls.classList.remove("hidden");
    el.btnCantListen.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = "Escribe en español...";
    el.userAnswer.focus();
    speakText(rawEx.frase_objetivo, 1.0);
  } else if (rawEx.tipo === "dictado") {
    if (state.cantListenMode) {
      setBadgeStyle("Completar", "tag-prod");
      el.exercisePrompt.textContent = `Completa la frase en ${state.course.idioma_nombre}:`;
      el.moldBox.textContent = rawEx.solucion.replace(/[a-záéíóú]/gi, "_");
      el.moldBox.classList.remove("hidden");
      el.textInputArea.classList.remove("hidden");
    } else {
      setBadgeStyle("Dictado", "tag-audio");
      el.exercisePrompt.textContent = `Escucha y escribe en ${state.course.idioma_nombre}:`;
      el.audioControls.classList.remove("hidden");
      el.btnCantListen.classList.remove("hidden");
      el.textInputArea.classList.remove("hidden");
      el.userAnswer.placeholder = "Escribe lo que oyes...";
      speakText(rawEx.audio_texto, 1.0);
    }
    el.userAnswer.focus();
  } else if (rawEx.tipo === "pronunciacion") {
    if (state.cantSpeakMode) {
      el.targetSentenceBox.classList.add("hidden");
      const spanishHint = getExerciseSpanishTranslation(rawEx);
      if (spanishHint) {
        setBadgeStyle("Traducir", "tag-prod");
        el.exercisePrompt.textContent = `Traduce al ${state.course.idioma_nombre}:`;
        el.moldBox.textContent = spanishHint;
        el.moldBox.classList.remove("hidden");
      } else {
        setBadgeStyle("Dictado", "tag-audio");
        el.exercisePrompt.textContent = `Escucha y escribe en ${state.course.idioma_nombre}:`;
      }
      if (!state.cantListenMode) {
        el.audioControls.classList.remove("hidden");
        el.btnCantListen.classList.remove("hidden");
        speakText(rawEx.audio_texto, 0.98);
      }
      el.textInputArea.classList.remove("hidden");
      el.userAnswer.placeholder = `Escribe en ${state.course.idioma_nombre}...`;
      el.userAnswer.focus();
    } else {
      el.targetSentenceBox.classList.remove("hidden");
      renderInteractiveSentence(el.targetSentenceBox, rawEx.audio_texto, rawEx.glosario, true);
      if (!state.cantListenMode) {
        el.audioControls.classList.remove("hidden");
        el.btnCantListen.classList.remove("hidden");
      }
      setBadgeStyle("Pronunciar", "tag-speak");
      el.exercisePrompt.textContent = "Lee y repite en voz alta:";
      el.btnCantSpeak.classList.remove("hidden");
      el.speechInputArea.classList.remove("hidden");
    }
  } else if (rawEx.tipo === "molde") {
    setBadgeStyle("Construir", "tag-prod");
    el.exercisePrompt.textContent = rawEx.prompt || "Construye la frase:";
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

  el.exerciseActionsBar.classList.add("hidden");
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
        ipa: ex.ipa || "", aprox: ex.aprox || "",
        ejemplo: ex.audio_texto,
        ejemplo_es: ex.opciones.find(o => o.correcta).etiqueta
      }, true);
    }
  }

  el.diffOutput.innerHTML = `
    <div class="sol-audio-row">
      <div><strong>${escapeHtml(ex.audio_texto)}</strong>${ex.ipa ? ` · <span class="ipa-code">${escapeHtml(ex.ipa)}</span>` : ""}${ex.aprox ? ` · <span class="aprox-sound">"${escapeHtml(ex.aprox)}"</span>` : ""}</div>
      <button class="btn-audio-mini" data-speak="${escapeHtml(ex.audio_texto)}" data-lang="${escapeHtml(state.course.idioma_codigo)}">🔊</button>
    </div>
  `;
  el.feedbackExplanation.textContent = ex.explicacion_error || "";
}

function showClozeHint() {
  const ex = getActiveExerciseStep();
  const target = ex.palabra_objetivo || "";
  state.clozeHintLevel++;
  if (state.clozeHintLevel === 1) el.clozeHintText.textContent = `Empieza por "${target[0]}" (${target.length} letras)`;
  else if (state.clozeHintLevel === 2) { el.clozeHintText.textContent = `Suena "${ex.aprox || target}" ${ex.ipa ? `(${ex.ipa})` : ""}`; speakText(target, 0.8); }
  else el.clozeHintText.textContent = `Solución: "${target}"`;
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
  startRecognitionInstance((text) => { el.chatUserInput.value = text; }, () => {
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
  } catch (e) { onEndUI(""); }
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
// EVALUACIÓN (LOCAL OFFLINE + IA OPCIONAL + TRADUCCIONES COMPLETAS)
// =========================================================================

function normalize(str) {
  let s = str.toLowerCase().replace(/[’']/g, "'").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const contractions = getLangRules().contracciones || {};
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
  const hit = getKnownAndLoadedVocab().find(v => v.palabra.toLowerCase() === key);
  if (hit && hit.traduccion) return hit.traduccion;
  return getFallbackMeaning(key) || null;
}

function formatWordWithMeaning(word, ex) {
  const clean = cleanToken(word);
  const meaning = lookupMeaning(clean, ex);
  return meaning ? `<code>${escapeHtml(clean)}</code> (<em>${escapeHtml(meaning)}</em>)` : `<code>${escapeHtml(clean)}</code>`;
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
    if (normalize(userWords[i - 1]) === normalize(solWords[j - 1])) { ops.unshift({ op: "eq", u: userWords[i - 1], s: solWords[j - 1] }); i--; j--; }
    else if (dp[i - 1][j] >= dp[i][j - 1]) { ops.unshift({ op: "ins", u: userWords[i - 1] }); i--; }
    else { ops.unshift({ op: "del", s: solWords[j - 1] }); j--; }
  }
  while (i > 0) { ops.unshift({ op: "ins", u: userWords[i - 1] }); i--; }
  while (j > 0) { ops.unshift({ op: "del", s: solWords[j - 1] }); j--; }

  const hunks = [];
  let curU = [], curS = [];
  const flushDiff = () => {
    if (!curU.length && !curS.length) return;
    if (curU.length && curS.length && normalize(curU.join(" ")) === normalize(curS.join(" "))) hunks.push({ type: "equal", user: curU, sol: curS });
    else if (curU.length && curS.length) hunks.push({ type: "replace", user: curU, sol: curS });
    else if (curU.length) hunks.push({ type: "extra", user: curU, sol: [] });
    else hunks.push({ type: "missing", user: [], sol: curS });
    curU = []; curS = [];
  };
  ops.forEach(item => {
    if (item.op === "eq") { flushDiff(); hunks.push({ type: "equal", user: [item.u], sol: [item.s] }); }
    else if (item.op === "ins") curU.push(item.u);
    else curS.push(item.s);
  });
  flushDiff();
  return { hunks, matchedCount: dp[m][n] };
}

function isMorphologicalPair(uNorm, sNorm) {
  if (sNorm === uNorm + "s" || sNorm === uNorm + "es" || uNorm === sNorm + "s" || uNorm === sNorm + "es") return true;
  const pairs = [["have", "has"], ["do", "does"], ["go", "goes"], ["am", "is"], ["am", "are"], ["is", "are"], ["was", "were"], ["do not", "does not"], ["i", "he"], ["he", "she"]];
  return pairs.some(([a, b]) => (uNorm === a && sNorm === b) || (uNorm === b && sNorm === a));
}

function isTypo(uWord, sWord) {
  const u = normalize(uWord), s = normalize(sWord);
  if (!u || !s || u === s || isMorphologicalPair(u, s)) return false;
  const dist = levenshtein(u, s);
  const maxLen = Math.max(u.length, s.length);
  return (maxLen >= 4 && dist === 1) || (maxLen >= 7 && dist === 2);
}

function runLocalPedagogicalEval(rawInput, bestSol, ex) {
  const { hunks } = alignWordHunks(rawInput, bestSol);
  const isTargetAnswer = ex.tipo !== "traduccion_lectura";
  const isCloze = ex.tipo === "hueco_activo" || ex.tipo === "hueco_verbo";
  const rules = getLangRules();

  const items = [];
  const diffHtmlParts = [];
  let onlyMinorTypos = true;
  let hasAnyDiff = false;

  const allExtra = hunks.filter(h => h.type !== "equal").flatMap(h => h.user).map(normalize).filter(Boolean);
  const allMissing = hunks.filter(h => h.type !== "equal").flatMap(h => h.sol).map(normalize).filter(Boolean);
  const isPureOrderError = allExtra.length > 0 && allExtra.length === allMissing.length && [...allExtra].sort().join("|") === [...allMissing].sort().join("|");
  if (isPureOrderError) { items.push("<strong>Orden:</strong> Tienes las palabras correctas, pero cambia su posición."); onlyMinorTypos = false; }

  const pronouns = rules.pronombres || [];
  const articles = rules.articulos || [];
  const preps = rules.preposiciones || [];

  hunks.forEach(h => {
    if (h.type === "equal") { diffHtmlParts.push(h.user.map(w => `<span class="word-ok">${escapeHtml(w)}</span>`).join(" ")); return; }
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
        if (isTargetAnswer && (sNorm === uNorm + "s" || sNorm === uNorm + "es")) { items.push(`<strong>Flexión (-s):</strong> Falta la <code>-s</code> final en <code>${escapeHtml(cleanToken(sRaw))}</code>.`); return; }
        if (isTargetAnswer && (uNorm === sNorm + "s" || uNorm === sNorm + "es")) { items.push(`<strong>Forma base:</strong> Aquí sobra la <code>-s</code> (debe ser <code>${escapeHtml(cleanToken(sRaw))}</code>).`); return; }
        if (isTargetAnswer && pronouns.includes(uNorm) && pronouns.includes(sNorm)) { items.push(`<strong>Persona:</strong> Has usado ${formatWordWithMeaning(uRaw, ex)} en lugar de ${formatWordWithMeaning(sRaw, ex)}.`); return; }
        items.push(`<strong>${ex.tipo === "hueco_verbo" ? "Conjugación" : "Vocabulario"}:</strong> Has puesto ${formatWordWithMeaning(uRaw, ex)} en lugar de ${formatWordWithMeaning(sRaw, ex)}.`);
      } else {
        onlyMinorTypos = false;
        diffHtmlParts.push(h.user.map(w => `<span class="word-err">${escapeHtml(w)}</span>`).join(" "));
        if (!isPureOrderError) items.push(`<strong>Expresión:</strong> Has escrito <code>${escapeHtml(h.user.join(" "))}</code> donde se esperaba <code>${escapeHtml(h.sol.join(" "))}</code>.`);
      }
    } else if (h.type === "extra") {
      onlyMinorTypos = false;
      diffHtmlParts.push(h.user.map(w => `<span class="word-err">${escapeHtml(w)}</span>`).join(" "));
      if (!isPureOrderError) items.push(`<strong>Sobra:</strong> <code>${escapeHtml(h.user.join(" "))}</code> no es necesario aquí.`);
    } else if (h.type === "missing") {
      onlyMinorTypos = false;
      if (!isPureOrderError) {
        const missingClean = h.sol.map(cleanToken);
        const firstNorm = normalize(missingClean[0] || "");
        if (isTargetAnswer && rules.sujeto_obligatorio && missingClean.length === 1 && pronouns.includes(firstNorm) && !isCloze) {
          items.push(`<strong>Sujeto omitido:</strong> En ${escapeHtml(state.course.idioma_nombre)} es obligatorio incluir ${formatWordWithMeaning(missingClean[0], ex)}.`);
        } else if (isTargetAnswer && missingClean.length === 1 && articles.includes(firstNorm)) {
          items.push(`<strong>Artículo:</strong> Falta <code>${escapeHtml(missingClean[0])}</code>.`);
        } else if (isTargetAnswer && missingClean.length === 1 && preps.includes(firstNorm)) {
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
  const isToSpanish = ex.tipo === "traduccion_lectura";
  const isCloze = ex.tipo === "hueco_activo" || ex.tipo === "hueco_verbo";

  let extraRules = "";
  if (isCloze) {
    const filled = ex.frase_con_hueco
      ? ex.frase_con_hueco.replace("___", rawInput.trim()).replace(/\s+([.,!?;:])/g, "$1")
      : rawInput;
    extraRules = `EJERCICIO DE HUECO: El alumno SOLO rellena "___".
Frase con hueco: "${ex.frase_con_hueco}"${ex.infinitivo ? ` (verbo pedido: ${ex.infinitivo})` : ""}
Frase resultante: "${filled}"
Palabra orientativa: "${ex.palabra_objetivo || ex.solucion}"
Si la respuesta del alumno completa el hueco de forma natural y gramaticalmente correcta (incluyendo sinónimos válidos como "thank you"/"thanks" o "bye"/"goodbye"), marca SIEMPRE "veredicto": "correcto".`;
  } else if (isToSpanish) {
    extraRules = `TRADUCCIÓN AL ESPAÑOL: Si refleja el significado real de la frase en ${state.course.idioma_nombre}, marca "veredicto": "correcto". NO penalices tildes menores en español ni sinónimos naturales ("esto/este", "ahí/allí", "eres/estás"). Devuelve SIEMPRE "version_nativa": "", "version_nativa_es": "" y "traduccion_es": "".`;
  }

  const systemPrompt = `Eres un tutor de idiomas práctico y directo. Evalúa ÚNICAMENTE la "Respuesta del alumno" para un hispanohablante que aprende ${state.course.idioma_nombre}.
Habla SIEMPRE en segunda persona ("Has escrito...", "Falta..."), NUNCA en tercera persona.
${extraRules}
Responde SOLO en JSON:
{
  "veredicto": "correcto" | "casi" | "incorrecto",
  "errores": [{ "categoria": "Conjugación | Tiempo verbal | Plural/Género | Vocabulario | Gramática | Ortografía", "explicacion": "1 frase directa en español en 2ª persona" }],
  "correccion": "Frase completa corregida",
  "traduccion_es": "${isToSpanish ? "" : "Traducción natural al español de la frase corregida completa"}",
  "version_nativa": "${isToSpanish ? "" : `Variante más natural en ${state.course.idioma_nombre} (o cadena vacía si ya es natural)`}",
  "version_nativa_es": "${isToSpanish ? "" : "Traducción al español de version_nativa (o cadena vacía si version_nativa está vacía)"}"
}`;

  const userPayload = `Tipo: ${ex.tipo}
Consigna: ${ex.orden ? `${ex.orden} (Base: ${ex.base})` : (ex.situacion || ex.prompt || ex.frase_objetivo || ex.audio_texto || "")}
Modelo de referencia: ${ex.solucion}
Respuesta del alumno: ${rawInput}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\n${userPayload}` }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.15 }
    })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  return JSON.parse(rawText.replace(/^```json\s*|\s*```$/g, "").trim());
}

function getExerciseSpanishTranslation(ex) {
  if (!ex || ex.tipo === "traduccion_lectura") return "";
  if (ex.solucion_es) return ex.solucion_es;
  if (ex.ejemplo_es) return ex.ejemplo_es;
  if (ex.prompt_es) return ex.prompt_es;
  if (ex.nota_gramatical && /^Significado:\s*"(.+)"$/i.test(ex.nota_gramatical.trim())) {
    return ex.nota_gramatical.trim().replace(/^Significado:\s*"(.+)"$/i, "$1");
  }
  const sourceText = ex.situacion || ex.prompt || "";
  if (sourceText) {
    const m = sourceText.match(/["'«]([^"'»]+)["'»]/);
    if (m) return m[1];
  }
  return "";
}

function renderSolAudioRow(text, langCode, hideAudio = false, translationEs = "") {
  const transHtml = (!hideAudio && translationEs)
    ? `<div class="sol-translation-es">🇪🇸 ${escapeHtml(translationEs)}</div>`
    : "";

  if (hideAudio) {
    return `<div class="sol-audio-row"><span class="word-ok">${escapeHtml(text)}</span></div>`;
  }
  return `
    <div class="sol-audio-row">
      <span class="word-ok">${escapeHtml(text)}</span>
      <div style="display:flex; gap:0.3rem;">
        <button class="btn-audio-mini" data-speak="${escapeHtml(text)}" data-lang="${escapeHtml(langCode)}" title="Escuchar normal">🔊</button>
        <button class="btn-audio-mini" data-speak-slow="${escapeHtml(text)}" data-lang="${escapeHtml(langCode)}" title="Escuchar despacio">🐢</button>
      </div>
    </div>
    ${transHtml}
  `;
}

function buildClozeFilledSentence(ex, rawWord) {
  let word = rawWord.trim();
  const startsSentence = (ex.frase_con_hueco || "").trim().startsWith("___");
  if (!startsSentence && word.length > 1 && word[0] === word[0].toUpperCase() && word[1] === word[1].toLowerCase()) {
    word = word[0].toLowerCase() + word.slice(1);
  }
  return ex.frase_con_hueco.replace("___", word).replace(/\s+([.,!?;:])/g, "$1");
}

async function checkAnswer() {
  hideWordTooltip();
  stopSpeechRecognition();
  const ex = getActiveExerciseStep();
  if (!ex || ex.tipo === "oido_concepto" || ex.tipo === "intro_concepto" || ex.tipo === "emparejar") return;

  const isVoice = ex.tipo === "pronunciacion" && !state.cantSpeakMode;
  const rawInput = isVoice ? state.spokenText : el.userAnswer.value;
  if (!rawInput.trim()) return alert("Responde antes de comprobar.");

  const isToSpanish = ex.tipo === "traduccion_lectura";
  const isCloze = ex.tipo === "hueco_activo" || ex.tipo === "hueco_verbo";
  const displaySol = (isCloze && ex.frase_con_hueco && ex.solucion.trim().split(/\s+/).length === 1)
    ? buildClozeFilledSentence(ex, ex.solucion)
    : ex.solucion;

  const solEs = getExerciseSpanishTranslation(ex);
  const candidates = [displaySol, ex.solucion, ...(ex.soluciones_alternativas || [])];
  if (isCloze && ex.palabra_objetivo) candidates.unshift(ex.palabra_objetivo);

  const userNorm = normalize(rawInput);
  const matchedCandidate = candidates.find(cand => cand && normalize(cand) === userNorm);
  const answerLang = isToSpanish ? "es-ES" : state.course.idioma_codigo;

  el.btnCheckAnswer.classList.add("hidden");
  el.speechInputArea.classList.add("hidden");
  el.feedbackPanel.classList.remove("hidden", "correct", "almost", "incorrect");

  const generalRule = ex.nota_gramatical || ex.explicacion_error;
  const ruleHtml = generalRule
    ? `<details class="rule-collapse"><summary>📌 Ver regla gramatical</summary><p>${escapeHtml(generalRule)}</p></details>`
    : "";

  if (matchedCandidate) {
    state.sessionHits++;
    el.feedbackPanel.classList.add("correct");
    el.feedbackTitle.textContent = "✅ ¡Exacto!";
    el.diffOutput.innerHTML = renderSolAudioRow(displaySol, answerLang, isToSpanish, solEs);
    el.feedbackExplanation.innerHTML = ruleHtml;
    if (!isToSpanish) speakText(displaySol, 0.95);
    const showNat = !isToSpanish && ex.version_nativa && normalize(ex.version_nativa) !== normalize(displaySol);
    renderNativeBox(showNat ? ex.version_nativa : "", showNat ? (ex.version_nativa_es || solEs) : "");
    return;
  }

  const compareTarget = isCloze && rawInput.trim().split(/\s+/).length <= 2
    ? (ex.palabra_objetivo || ex.solucion)
    : candidates.reduce((best, cand) =>
        alignWordHunks(rawInput, cand).matchedCount > alignWordHunks(rawInput, best).matchedCount ? cand : best,
      candidates[0]);

  const localEval = runLocalPedagogicalEval(rawInput, compareTarget, ex);

  if (state.aiKey && navigator.onLine) {
    el.feedbackTitle.textContent = "🤖 Analizando...";
    el.diffOutput.innerHTML = escapeHtml(rawInput);
    el.feedbackExplanation.innerHTML = "";
    el.nativeBox.classList.add("hidden");

    try {
      const ai = await evaluateWithGeminiAI(rawInput, ex);
      const verdictClass = ai.veredicto === "correcto" ? "correct" : ai.veredicto === "casi" ? "almost" : "incorrect";
      el.feedbackPanel.classList.add(verdictClass);
      const finalSolEs = ai.traduccion_es || solEs;

      if (ai.veredicto === "correcto") {
        state.sessionHits++;
        const okDisplay = (isCloze && ex.frase_con_hueco && rawInput.trim().split(/\s+/).length <= 3)
          ? buildClozeFilledSentence(ex, rawInput)
          : rawInput;
        el.feedbackTitle.textContent = "✅ ¡Correcto!";
        el.diffOutput.innerHTML = renderSolAudioRow(okDisplay, answerLang, isToSpanish, finalSolEs);
        el.feedbackExplanation.innerHTML = ruleHtml;
        if (!isToSpanish) speakText(okDisplay, 0.95);
      } else {
        if (ai.veredicto === "casi") state.sessionHits++;
        else state.sessionErrors++;
        const finalSol = ai.correccion || displaySol;
        const aiDiff = runLocalPedagogicalEval(rawInput, finalSol, ex);
        el.feedbackTitle.textContent = ai.veredicto === "casi" ? "⚠️ ¡Casi!" : "❌ Revisa estos puntos";
        el.diffOutput.innerHTML = `<div>${aiDiff.userDiffHtml}</div>${renderSolAudioRow(finalSol, answerLang, isToSpanish, finalSolEs)}`;
        const listHtml = (ai.errores || [])
          .map(err => `<li><strong>${escapeHtml(err.categoria)}:</strong> ${escapeHtml(err.explicacion)}</li>`)
          .join("");
        el.feedbackExplanation.innerHTML = `<ul class="diag-list">${listHtml}</ul>${ruleHtml}`;
        if (ai.veredicto === "incorrecto" && state.sessionMode !== "placement") registerFailedExerciseSRS(ex);
      }

      const nativeFinal = isToSpanish ? "" : (ai.version_nativa || ex.version_nativa || "");
      const showNat = nativeFinal && normalize(nativeFinal) !== normalize(displaySol);
      const nativeEsFinal = ai.version_nativa_es || ex.version_nativa_es || finalSolEs;
      renderNativeBox(showNat ? nativeFinal : "", showNat ? nativeEsFinal : "");
      return;
    } catch (err) {
      console.warn("Fallback offline local:", err);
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

  el.diffOutput.innerHTML = `<div>${localEval.userDiffHtml}</div>${renderSolAudioRow(displaySol, answerLang, isToSpanish, solEs)}`;
  el.feedbackExplanation.innerHTML = `<ul class="diag-list">${localEval.items.map(it => `<li>${it}</li>`).join("")}</ul>${ruleHtml}`;
  const showNat = !isToSpanish && ex.version_nativa && normalize(ex.version_nativa) !== normalize(displaySol);
  renderNativeBox(showNat ? ex.version_nativa : "", showNat ? (ex.version_nativa_es || solEs) : "");
}

function renderNativeBox(text, translationEs = "") {
  if (text) {
    el.nativeBox.classList.remove("hidden");
    el.nativeText.textContent = text;
    let transEl = document.getElementById("native-trans-es");
    if (!transEl && el.nativeText.parentElement) {
      transEl = document.createElement("div");
      transEl.id = "native-trans-es";
      transEl.className = "native-trans-es hidden";
      el.nativeText.parentElement.appendChild(transEl);
    }
    if (transEl) {
      if (translationEs) {
        transEl.textContent = `↳ ${translationEs}`;
        transEl.classList.remove("hidden");
      } else {
        transEl.textContent = "";
        transEl.classList.add("hidden");
      }
    }
  } else {
    el.nativeBox.classList.add("hidden");
  }
}

function registerFailedExerciseSRS(ex) {
  const isSpanishTarget = ex.tipo === "traduccion_lectura";
  const target = isSpanishTarget ? ex.frase_objetivo : ex.solucion;
  const spanish = isSpanishTarget ? ex.solucion : getExerciseSpanishTranslation(ex);
  if (!target || !spanish || SRS_INSTRUCTION_PREFIX.test(spanish.trim())) return;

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
  commitPendingDiscoveredWords();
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

// === CONVERSACIÓN POR MISIONES ===
function startConversationPhase() {
  el.phaseExercise.classList.add("hidden");
  el.phaseConversation.classList.remove("hidden");
  el.chatFeedback.classList.add("hidden");
  el.btnFinishNode.classList.add("hidden");
  el.chatControlsRow.classList.remove("hidden");

  const conv = state.activeNode.conversacion || state.activeUnit.conversacion;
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
  if (!misiones.length) { el.chatMissionsBar.classList.add("hidden"); return; }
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
    renderInteractiveSentence(textWrap, text, glosario, true);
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
  commitPendingDiscoveredWords();
  const msg = el.chatUserInput.value.trim();
  if (!msg) return;

  appendChatBubble("user", msg);
  el.chatUserInput.value = "";
  state.chatLog.push({ role: "user", text: msg });

  const conv = state.activeNode.conversacion || state.activeUnit.conversacion;
  const misiones = conv.misiones || [];
  const normMsg = normalize(msg);

  misiones.forEach(m => {
    if (!state.completedMissions.includes(m.id)) {
      if ((m.keywords || []).some(kw => normMsg.includes(normalize(kw)))) state.completedMissions.push(m.id);
    }
  });
  renderMissionsBar(misiones);

  if (state.aiKey && navigator.onLine) {
    el.btnSendChat.disabled = true;
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(state.aiModel)}:generateContent?key=${encodeURIComponent(state.aiKey)}`;
      const prompt = `Eres un interlocutor nativo de ${state.course.idioma_nombre} en una charla práctica breve.
Contexto: ${conv.contexto_es}
Misiones: ${JSON.stringify(misiones)}
Cumplidas: ${JSON.stringify(state.completedMissions)}
Historial: ${JSON.stringify(state.chatLog)}
Responde SOLO JSON: {"respuesta_bot":"...","misiones_cumplidas_ids":[],"charla_terminada":false,"resumen_es":"...","version_nativa":"...","version_nativa_es":"traducción al español de version_nativa"}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.4 } })
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      const parsed = JSON.parse((data?.candidates?.[0]?.content?.parts?.[0]?.text || "").replace(/^```json\s*|\s*```$/g, "").trim());
      (parsed.misiones_cumplidas_ids || []).forEach(id => { if (!state.completedMissions.includes(id)) state.completedMissions.push(id); });
      renderMissionsBar(misiones);
      state.chatLog.push({ role: "assistant", text: parsed.respuesta_bot });
      appendChatBubble("bot", parsed.respuesta_bot, conv.glosario || {});
      speakText(parsed.respuesta_bot, 0.98);
      const allDone = misiones.length > 0 && state.completedMissions.length >= misiones.length;
      if (parsed.charla_terminada || allDone || state.chatLog.filter(x => x.role === "user").length >= 3) {
        finishChatSession(parsed.resumen_es, parsed.version_nativa || conv.ejemplo_nativo, parsed.version_nativa_es || conv.ejemplo_nativo_es || "");
      }
      el.btnSendChat.disabled = false;
      return;
    } catch (e) { el.btnSendChat.disabled = false; }
  }

  const localReplies = conv.turnos_locales || ["Great! Tell me more.", "Thanks! See you soon."];
  const botReply = localReplies[Math.min(state.localChatTurn, localReplies.length - 1)];
  state.localChatTurn++;
  setTimeout(() => {
    appendChatBubble("bot", botReply, conv.glosario || {});
    speakText(botReply, 0.98);
    const allDone = misiones.length > 0 && state.completedMissions.length >= misiones.length;
    if (allDone || state.localChatTurn >= localReplies.length) {
      finishChatSession(`Has completado ${state.completedMissions.length} de ${misiones.length} objetivos.`, conv.ejemplo_nativo, conv.ejemplo_nativo_es || "");
    }
  }, 300);
}

function finishChatSession(summaryEs, nativeExample, nativeExampleEs = "") {
  el.chatControlsRow.classList.add("hidden");
  el.chatFeedback.classList.remove("hidden");
  el.chatFeedback.innerHTML = `
    <div style="font-weight:700; margin-bottom:0.35rem;">✅ Charla completada</div>
    <div style="font-size:0.9rem; margin-bottom:0.5rem;">${escapeHtml(summaryEs || "")}</div>
    ${nativeExample ? renderSolAudioRow(nativeExample, state.course.idioma_codigo, false, nativeExampleEs) : ""}
  `;
  el.btnFinishNode.classList.remove("hidden");
}

// === REPASO SRS ===
function getDueSRSCards() {
  const now = Date.now();
  return state.srsCards.filter(c => state.srsPracticeAll || c.dueAt <= now);
}

function buildSRSClozeData(card) {
  // Si es una palabra suelta con frase de ejemplo, ocultamos esa palabra en el ejemplo
  if (card.tipo !== "frase" && card.ejemplo) {
    const escaped = cleanToken(card.target).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b${escaped}\\b`, "i");
    const masked = card.ejemplo.replace(regex, "____");
    if (masked !== card.ejemplo && masked.includes("____")) {
      return {
        masked,
        answerWord: cleanToken(card.target),
        fullSentence: card.ejemplo,
        hintEs: card.ejemplo_es || card.spanish
      };
    }
  }

  // Si es una frase completa, ocultamos su palabra clave más larga (ignorando puntuación)
  const rawSentence = card.ejemplo || card.target || "";
  const tokens = rawSentence.trim().split(/\s+/);
  if (tokens.length >= 2) {
    const stopWords = new Set(["i", "a", "an", "the", "to", "is", "am", "are", "it", "in", "on", "at"]);
    let bestWord = "";
    tokens.forEach(tok => {
      const clean = cleanToken(tok);
      if (clean.length < 2) return;
      const isBetter = (!stopWords.has(clean.toLowerCase()) && stopWords.has(bestWord.toLowerCase())) ||
        (stopWords.has(clean.toLowerCase()) === stopWords.has(bestWord.toLowerCase()) && clean.length > bestWord.length);
      if (!bestWord || isBetter) bestWord = clean;
    });

    if (bestWord) {
      const escaped = bestWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const masked = rawSentence.replace(new RegExp(`\\b${escaped}\\b`, "i"), "____");
      if (masked !== rawSentence && masked.includes("____")) {
        return {
          masked,
          answerWord: bestWord,
          fullSentence: rawSentence,
          hintEs: card.ejemplo_es || card.spanish
        };
      }
    }
  }
  return null;
}

function getSRSDistractors(card) {
  const targetWords = card.target.trim().split(/\s+/).length;
  const isSentence = card.tipo === "frase" || targetWords >= 3;
  const correctNorm = normalize(card.spanish);

  if (isSentence) {
    const sentencePool = [];
    const seen = new Set([correctNorm]);
    const pushSent = (s) => {
      const clean = String(s || "").trim();
      const n = normalize(clean);
      if (clean && n.split(/\s+/).length >= 2 && !seen.has(n) && !SRS_INSTRUCTION_PREFIX.test(clean)) {
        seen.add(n);
        sentencePool.push(clean);
      }
    };

    state.srsCards.forEach(c => { if (c.tipo === "frase") pushSent(c.spanish); });
    state.vocabList.forEach(v => pushSent(v.ejemplo_es));
    Object.values(state.unitCache).forEach(u => (u.frases || []).forEach(f => pushSent(f.es)));

    [
      "Hoy hace buen tiempo.",
      "Necesito un poco de agua.",
      "Ella trabaja en una oficina.",
      "No estoy cansado hoy.",
      "¿De dónde eres tú?",
      "Me gusta mucho esta ciudad."
    ].forEach(pushSent);

    return shuffle(sentencePool).slice(0, 2);
  }

  const wordPool = [];
  const seen = new Set([correctNorm]);
  const pushWord = (w) => {
    const clean = String(w || "").trim();
    const n = normalize(clean);
    if (clean && n.split(/\s+/).length <= 3 && !seen.has(n)) {
      seen.add(n);
      wordPool.push(clean);
    }
  };

  state.vocabList.forEach(v => pushWord(v.traduccion));
  ["agua", "café", "tiempo", "trabajar", "necesitar", "hoy", "cerca", "amigo"].forEach(pushWord);
  return shuffle(wordPool).slice(0, 2);
}
function renderSRSView() {
  const due = getDueSRSCards();
  const total = state.srsCards.length;
  if (!total) {
    el.reviewSessionArea.innerHTML = `<p class="empty-state">Aún no tienes palabras en tu cola de repaso. Completa el primer nodo para empezar.</p>`;
    return;
  }
  if (!due.length) {
    el.reviewSessionArea.innerHTML = `
      <div class="intro-card" style="text-align:center;">
        <div style="font-size:2.2rem; margin-bottom:0.4rem;">✅</div>
        <h3 style="margin-bottom:0.35rem;">Estás al día</h3>
        <p class="modal-desc">Tienes ${total} elementos programados en ${escapeHtml(state.course?.idioma_nombre || "este idioma")}.</p>
        <button id="btn-srs-practice-all" class="pill-btn">⚡ Repasar adelantado (${total})</button>
      </div>
    `;
    document.getElementById("btn-srs-practice-all")?.addEventListener("click", () => { state.srsPracticeAll = true; state.srsIndex = 0; renderSRSView(); });
    return;
  }

  if (state.srsIndex >= due.length) {
    if (state.srsPracticeAll) {
      state.srsPracticeAll = false;
      state.srsIndex = 0;
      el.reviewSessionArea.innerHTML = `
        <div class="intro-card" style="text-align:center;">
          <div class="celebrate-trophy">🎉</div>
          <h3 style="margin-bottom:0.35rem;">¡Repaso completado!</h3>
          <p class="modal-desc">Has repasado los ${total} elementos de ${escapeHtml(state.course?.idioma_nombre || "este idioma")}.</p>
          <button id="btn-srs-finish-all" class="btn-primary full-btn">Volver a Repaso</button>
        </div>
      `;
      document.getElementById("btn-srs-finish-all")?.addEventListener("click", renderSRSView);
      return;
    }
    state.srsIndex = 0;
  }

  const card = due[state.srsIndex];
  const box = card.box || 1;
  const clozeData = box === 2 ? buildSRSClozeData(card) : null;
  const modeLabel = box === 1 ? "Caja 1 · Oído" : (box === 2 && clozeData) ? "Caja 2 · Hueco" : `Caja ${box} · Producción`;

  if (box === 1) {
    const distractors = getSRSDistractors(card);
    const options = shuffle([
      { label: card.spanish, ok: true },
      ...distractors.map(d => ({ label: d, ok: false }))
    ]);

    el.reviewSessionArea.innerHTML = `
      <div class="stage-meta"><span class="pill-tag tag-audio">${modeLabel}</span><span class="step-label">${state.srsIndex + 1} / ${due.length}</span></div>
      <p class="prompt-text">Escucha y elige su significado:</p>
      <div class="audio-bar"><button id="btn-srs-play" class="pill-btn">🔊 Escuchar</button><button id="btn-srs-slow" class="pill-btn">🐢 Lento</button></div>
      <div class="choice-grid" id="srs-choices">
        ${options.map((op, i) => `<button class="choice-card" data-ok="${op.ok ? "1" : "0"}" data-idx="${i}"><span class="choice-label">${escapeHtml(op.label)}</span></button>`).join("")}
      </div>
      <div id="srs-feedback" class="feedback-panel hidden"></div>
    `;
    document.getElementById("btn-srs-play").addEventListener("click", () => speakCustom(card.target, card.langCode, 0.95));
    document.getElementById("btn-srs-slow").addEventListener("click", () => speakCustom(card.target, card.langCode, 0.68));
    if (document.getElementById("review-view")?.classList.contains("active") && el.activeLessonView.classList.contains("hidden")) {
      speakCustom(card.target, card.langCode, 0.95);
    }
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
  } else if (box === 2 && clozeData) {
    el.reviewSessionArea.innerHTML = `
      <div class="stage-meta"><span class="pill-tag tag-verb">${modeLabel}</span><span class="step-label">${state.srsIndex + 1} / ${due.length}</span></div>
      <p class="prompt-text">Completa la palabra que falta (${escapeHtml(clozeData.hintEs)}):</p>
      <div class="cloze-box"><div class="cloze-sentence">${escapeHtml(clozeData.masked).replace("____", `<span class="cloze-blank">&nbsp;</span>`).replace(/\s+([.,!?;:])/g, "$1")}</div></div>
      <textarea id="srs-text-input" rows="2" placeholder="Escribe la palabra que falta..."></textarea>
      <div class="actions-bottom"><button id="btn-srs-check" class="btn-primary full-btn">Comprobar</button></div>
      <div id="srs-feedback" class="feedback-panel hidden"></div>
    `;
    const inputEl = document.getElementById("srs-text-input");
    inputEl.focus();
    document.getElementById("btn-srs-check").addEventListener("click", () => {
      const val = inputEl.value.trim();
      if (!val) return;
      document.getElementById("btn-srs-check").classList.add("hidden");
      handleSRSResult(card, isSRSInputCorrect(val, card, clozeData), val);
    });
  } else {
    el.reviewSessionArea.innerHTML = `
      <div class="stage-meta"><span class="pill-tag tag-prod">${modeLabel}</span><span class="step-label">${state.srsIndex + 1} / ${due.length}</span></div>
      <p class="prompt-text">Produce en ${escapeHtml(state.course?.idioma_nombre || "este idioma")}:</p>
      <div class="rafaga-box"><div class="rafaga-prompt">${escapeHtml(card.spanish)}</div></div>
      <textarea id="srs-text-input" rows="2" placeholder="Escribe de memoria..."></textarea>
      <div class="actions-bottom"><button id="btn-srs-check" class="btn-primary full-btn">Comprobar</button></div>
      <div id="srs-feedback" class="feedback-panel hidden"></div>
    `;
    const inputEl = document.getElementById("srs-text-input");
    inputEl.focus();
    document.getElementById("btn-srs-check").addEventListener("click", () => {
      const val = inputEl.value.trim();
      if (!val) return;
      document.getElementById("btn-srs-check").classList.add("hidden");
      handleSRSResult(card, isSRSInputCorrect(val, card, null), val);
    });
  }
}

function isSRSInputCorrect(val, card, clozeData = null) {
  const userNorm = normalize(val);
  if (!userNorm) return false;
  if (userNorm === normalize(card.target)) return true;

  if (clozeData) {
    if (userNorm === normalize(clozeData.answerWord)) return true;
    if (userNorm === normalize(clozeData.fullSentence)) return true;
    return false;
  }

  const cardSpanNorm = normalize(card.spanish || "");
  if (!cardSpanNorm) return false;

  const synonyms = new Set();
  state.vocabList.forEach(v => {
    if (normalize(v.traduccion || "") === cardSpanNorm) synonyms.add(normalize(v.palabra));
  });
  state.srsCards.forEach(c => {
    if (normalize(c.spanish || "") === cardSpanNorm) synonyms.add(normalize(c.target));
  });
  return synonyms.has(userNorm);
}

function handleSRSResult(card, isOk, userText = "") {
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
  const usedSynonym = isOk && userText && normalize(userText) !== normalize(card.target) && !card.target.toLowerCase().includes(userText.toLowerCase());
  fb.innerHTML = `
    <div class="feedback-header"><h4>${isOk ? `✅ Subes a Caja ${state.srsCards[realIdx]?.box} (próximo repaso en ${nextIntervalDays}d)` : "❌ Vuelve a Caja 1 para reforzar"}</h4></div>
    ${renderSolAudioRow(card.target, card.langCode)}
    <div style="font-size:0.88rem; color:var(--text-muted); margin-top:0.35rem;">
      ${usedSynonym ? `<span style="color:var(--success);">✓ Tu respuesta "${escapeHtml(userText)}" también es válida · </span>` : ""}
      ${escapeHtml(card.spanish)} ${card.ipa ? `· <span class="ipa-code">${escapeHtml(card.ipa)}</span>` : ""} ${card.aprox ? `· <span class="aprox-sound">"${escapeHtml(card.aprox)}"</span>` : ""}
    </div>
    <button id="btn-srs-next" class="btn-primary full-btn" style="margin-top:0.9rem;">Siguiente</button>
  `;
  document.getElementById("btn-srs-next").addEventListener("click", () => {
    if (state.srsPracticeAll || !isOk) state.srsIndex++;
    renderSRSView();
  });
}

// === CUADERNO VIVO ===
function renderNotebook() {
  if (state.notebookTab === "vocab") {
    const query = state.notebookSearch.toLowerCase().trim();
    const filtered = state.vocabList.filter(v => !query || v.palabra.toLowerCase().includes(query) || v.traduccion.toLowerCase().includes(query));
    if (!filtered.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">${query ? "Sin resultados." : "Las palabras nuevas de este idioma aparecerán aquí."}</p>`;
      return;
    }
    el.notebookEntries.innerHTML = filtered.map(v => `
      <div class="acc-item">
        <div class="acc-header">
          <div class="acc-title-group"><span class="acc-main">${escapeHtml(v.palabra)}</span><span class="acc-sub">— ${escapeHtml(v.traduccion)}</span></div>
          <div class="acc-right"><button class="btn-audio-mini" data-speak="${escapeHtml(v.palabra)}" data-lang="${escapeHtml(v.langCode)}">🔊</button><span class="acc-chevron">▾</span></div>
        </div>
        <div class="acc-body">
          <div class="acc-meta-row">
            <span class="cat-chip">${escapeHtml(v.categoria)}</span>
            ${v.genero ? `<span class="cat-chip">Gén: ${escapeHtml(v.genero)}</span>` : ""}
            ${v.plural ? `<span class="cat-chip">Pl: ${escapeHtml(v.plural)}</span>` : ""}
            ${v.ipa ? `<span class="ipa-code">${escapeHtml(v.ipa)}</span>` : ""}
            ${v.aprox ? `<span class="aprox-sound">"${escapeHtml(v.aprox)}"</span>` : ""}
          </div>
          ${v.ejemplo ? `<div class="acc-example"><div><strong>${escapeHtml(v.ejemplo)}</strong><small>${escapeHtml(v.ejemplo_es || "")}</small></div><button class="btn-audio-mini" data-speak="${escapeHtml(v.ejemplo)}" data-lang="${escapeHtml(v.langCode)}">🔊</button></div>` : ""}
        </div>
      </div>
    `).join("");
    return;
  }

  if (state.notebookTab === "grammar") {
    if (!state.notebook.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">Los verbos y reglas de este idioma aparecerán aquí.</p>`;
      return;
    }
    el.notebookEntries.innerHTML = state.notebook.map(entry => `
      <div class="acc-item">
        <div class="acc-header">
          <div class="acc-title-group">
            <span class="acc-main">${escapeHtml(entry.titulo)}</span>
            <span class="acc-sub">${entry.verbos?.length ? `· ${entry.verbos.map(v => escapeHtml(v.infinitivo)).join(", ")}` : (entry.teoria?.tabla_verbo?.infinitivo ? `· ${escapeHtml(entry.teoria.tabla_verbo.infinitivo)}` : "")}</span>
          </div>
          <div class="acc-right"><span class="acc-chevron">▾</span></div>
        </div>
        <div class="acc-body">
          <p style="color:var(--text-muted); margin-bottom:0.5rem;">${escapeHtml(entry.teoria?.regla_clave || "")}</p>
          ${renderVerbsTablesHtml(entry)}
        </div>
      </div>
    `).join("");
    return;
  }

  if (state.notebookTab === "connectors") {
    const allConnectors = [];
    state.notebook.forEach(entry => {
      const langCode = entry.langCode || (state.course ? state.course.idioma_codigo : "en-GB");
      (entry.teoria?.conectores || []).forEach(c => allConnectors.push({ ...c, langCode }));
    });
    if (!allConnectors.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">Aún no has desbloqueado conectores en este idioma.</p>`;
      return;
    }
    el.notebookEntries.innerHTML = allConnectors.map(c => `
      <div class="acc-item">
        <div class="acc-header">
          <div class="acc-title-group"><span class="acc-main" style="color:var(--accent);">${escapeHtml(c.palabra)}</span><span class="acc-sub">— ${escapeHtml(c.funcion)}</span></div>
          <div class="acc-right"><button class="btn-audio-mini" data-speak="${escapeHtml(c.palabra)}" data-lang="${escapeHtml(c.langCode)}">🔊</button><span class="acc-chevron">▾</span></div>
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
  el.reviewCount.textContent = state.srsCards.filter(c => c.dueAt <= Date.now()).length;
}

// === EVENTOS ===
function setupEventListeners() {
  document.addEventListener("click", (e) => {
    const speakBtn = e.target.closest("[data-speak]");
    if (speakBtn) { e.stopPropagation(); speakCustom(speakBtn.dataset.speak, speakBtn.dataset.lang, 0.94); return; }
    const speakSlowBtn = e.target.closest("[data-speak-slow]");
    if (speakSlowBtn) { e.stopPropagation(); speakCustom(speakSlowBtn.dataset.speakSlow, speakSlowBtn.dataset.lang, 0.68); return; }
    const accHeader = e.target.closest(".acc-header");
    if (accHeader) { accHeader.closest(".acc-item")?.classList.toggle("open"); return; }
    hideWordTooltip();
  });

  el.userAnswer?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (!el.btnCheckAnswer.classList.contains("hidden")) checkAnswer(); }
  });
  el.chatUserInput?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); handleChatSubmit(); } });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !el.activeLessonView.classList.contains("hidden")) {
      if (!el.feedbackPanel.classList.contains("hidden") && document.activeElement !== el.userAnswer) { e.preventDefault(); nextExercise(); }
    }
  });

  document.getElementById("btn-force-update")?.addEventListener("click", async () => {
    if (!navigator.onLine) return alert("Estás sin conexión. Usando la versión guardada offline.");
    if ("serviceWorker" in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.update()));
    }
    window.location.reload();
  });

  el.btnAiSettings?.addEventListener("click", () => {
    populateVoiceSelector();
    el.aiApiKeyInput.value = state.aiKey;
    el.aiModelSelect.value = state.aiModel;
    el.aiStatusMsg.textContent = state.aiKey ? "Tutor IA activo en este dispositivo." : "Modo 100 % offline activo.";
    el.aiModal.classList.remove("hidden");
  });

  document.getElementById("btn-test-voice")?.addEventListener("click", () => {
    const langCode = state.course ? state.course.idioma_codigo : "en-GB";
    const base = langCode.slice(0, 2).toLowerCase();
    state.selectedVoicesByLang[base] = el.ttsVoiceSelect.value;
    speakText(base === "es" ? "Hola, así suena esta voz en español." : "Hello, this is how this voice sounds.", 0.95);
  });

  document.getElementById("btn-close-ai")?.addEventListener("click", () => el.aiModal.classList.add("hidden"));
  document.getElementById("btn-save-ai")?.addEventListener("click", () => {
    const langCode = state.course ? state.course.idioma_codigo : "en-GB";
    const base = langCode.slice(0, 2).toLowerCase();
    state.selectedVoicesByLang[base] = el.ttsVoiceSelect.value;
    localStorage.setItem("lc_voices_by_lang", JSON.stringify(state.selectedVoicesByLang));
    const key = el.aiApiKeyInput.value.trim();
    if (key) {
      state.aiKey = key;
      state.aiModel = el.aiModelSelect.value;
      localStorage.setItem("lc_gemini_key", key);
      localStorage.setItem("lc_gemini_model", state.aiModel);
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

  el.langSelector.addEventListener("change", () => loadCourseIndex(el.langSelector.value));
  el.nbSearch.addEventListener("input", (e) => { state.notebookSearch = e.target.value; renderNotebook(); });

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
    if (confirm(`¿Reiniciar progreso, cuaderno y repaso solo de ${langName}?`)) {
      state.completedNodes = [];
      state.nodeProgress = {};
      state.recentSentences = [];
      state.notebook = [];
      state.vocabList = [];
      state.srsCards = [];
      state.srsPracticeAll = false;
      state.srsIndex = 0;
      saveLanguageState();
      updateBadges();
      renderNotebook();
      renderSRSView();
      renderRoadmap();
    }
  });
}