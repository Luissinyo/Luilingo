const OFFLINE_CACHE_NAME = "Luilingo-offline-v3";

const GEMINI_PROXY_URL = "https://luilingo-proxy.lmartineztorralba183.workers.dev";

function getGeminiUrl(model) {
  const m = encodeURIComponent(model || state.aiModel);
  const userKey = (state.aiKey || "").trim();
  return userKey
    ? `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(userKey)}`
    : `${GEMINI_PROXY_URL}/v1beta/models/${m}:generateContent`;
}

function hasAI() {
  return Boolean((state.aiKey || "").trim() || GEMINI_PROXY_URL);
}

const SRS_INTERVALS_MS = {
  1: 24 * 3600 * 1000,       // Caja 1: 1 día
  2: 3 * 24 * 3600 * 1000,   // Caja 2: 3 días
  3: 7 * 24 * 3600 * 1000,   // Caja 3: 7 días
  4: 15 * 24 * 3600 * 1000,  // Caja 4: 15 días
  5: 30 * 24 * 3600 * 1000   // Caja 5: 30 días (Dominada)
};

const UI_LANG_META = {
  es: { name: "Spanish", code: "ES", tts: "es-ES" },
  en: { name: "English", code: "EN", tts: "en-GB" },
  fr: { name: "French (Français)", code: "FR", tts: "fr-FR" },
  cs: { name: "Czech (Čeština)", code: "CS", tts: "cs-CZ" }
};

const WEEK_DAY_LABELS = {
  es: ["L", "M", "X", "J", "V", "S", "D"],
  en: ["M", "T", "W", "T", "F", "S", "S"],
  fr: ["L", "M", "M", "J", "V", "S", "D"],
  cs: ["P", "Ú", "S", "Č", "P", "S", "N"]
};

const UI_STRINGS = {
  es: {
    tab_path: "Ruta",
    tab_notebook: "Cuaderno",
    tab_write: "Escribir",
    tab_review: "Repaso",
    loading_lesson: "Cargando lección...",
    btn_hint: "Pista",
    btn_listen: "Escuchar",
    btn_slow: "Lento",
    wb_hint: "Ordena las fichas",
    wb_clear: "Limpiar",
    ph_write_here: "Escribe aquí...",
    btn_mic: "Pulsar y hablar",
    mic_ready: "Pulsa el micrófono para pronunciar",
    mic_unavailable: "Micrófono no disponible.",
    btn_check: "Comprobar",
    native_label: "Nativo:",
    btn_continue: "Continuar",
    ph_chat: "Escribe o habla...",
    btn_send: "Enviar",
    btn_finish_lesson: "Completar lección",
    nb_vocab: "Vocabulario",
    nb_grammar: "Verbos y Reglas",
    nb_connectors: "Conectores",
    ph_search: "Buscar palabra o significado...",
    filter_all: "Todas",
    filter_weak: "Débiles",
    filter_mastered: "Dominadas",
    btn_reset_progress: "Reiniciar progreso guardado",
    guide_title: "Guía de unidad",
    settings_title: "Ajustes",
    lbl_ui_lang: "Idioma de la interfaz",
    immersion_modal_title: "Idioma de traducciones",
    immersion_modal_desc: "¿En qué idioma quieres ver las traducciones y explicaciones de este curso?",
    immersion_badge: "Traducciones: {lang}",
    immersion_change_aria: "Cambiar idioma de traducciones",
    lbl_theme: "Apariencia",
    theme_dark: "Modo oscuro",
    theme_light: "Modo claro",
    lbl_tts_voice: "Voz de lectura del dispositivo",
    auto_voice: "Automática",
    lbl_sfx: "Efectos de sonido",
    lbl_backup: "Copia de seguridad",
    btn_export: "Exportar",
    btn_import: "Importar",
    lbl_ai_tutor: "Tutor IA (Opcional · Google AI Studio)",
    desc_ai_tutor: "Actívalo para evaluar frases creativas, sostener charlas abiertas y traducir el contenido del curso.",
    btn_disable_ai: "Desactivar IA",
    btn_save: "Guardar",
    saved_ok: "Guardado",
    btn_cancel: "Cancelar",
    btn_accept: "Aceptar",
    btn_close: "Cerrar",
    btn_exit: "Salir",
    btn_guide: "Guía",
    btn_view_guide: "Ver guía",
    btn_mute_audio: "Silenciar audio",
    btn_disable_mic: "Desactivar micrófono",
    btn_test_voice: "Probar voz",
    confirm_title: "Confirmar",
    aria_target_lang: "Idioma objetivo",
    aria_streak_cal: "Calendario de racha",
    aria_built_sentence: "Frase construida",
    aria_word_pool: "Fichas disponibles",
    aria_mic: "Micrófono",
    aria_prev_month: "Mes anterior",
    aria_next_month: "Mes siguiente",
    skip_stage: "Saltar fase",
    skip_unit: "Saltar",
    start_node: "EMPEZAR",
    round_badge: "Ronda {a}/{b}",
    continue_lesson_btn: "Continuar lección",
    start_lesson_btn: "Empezar lección",
    unit_completed_badge: "Completada",
    unit_active_badge: "En curso",
    unit_locked_badge: "Bloqueada",
    toggle_expand_nodes: "Ver bloques",
    toggle_collapse_nodes: "Ocultar bloques",
    goal_today: "Meta hoy: {a}/{b}",
    day_one: "día",
    day_many: "días",
    streak_title: "Racha · {days}",
    streak_best: "Mejor racha: {days}",
    btn_force_update: "Actualizar app",
    active_words: "Activas:",
    mastered_words: "dominadas",
    offline_ready: "Curso guardado",
    offline_save: "Guardar curso",
    offline_update: "Actualizar curso",
    local_mode: "Modo local",
    err_connection: "Sin conexión en este momento.",
    err_cache_unsupported: "Almacenamiento local no disponible.",
    err_save_course: "No se pudo guardar el curso.",
    err_load_catalog: "No se pudo cargar el catálogo de cursos.",
    err_load_index: "No se pudo cargar el índice de este idioma.",
    btn_next: "Siguiente",
    srs_up_to_date: "Estás al día",
    srs_practice_all: "Repasar adelantado ({n})",
    srs_empty: "Aún no tienes palabras en tu cola de repaso. Completa el primer bloque para empezar.",
    srs_session_done: "Repaso completado",
    srs_remaining_due: "Quedan {n} tarjetas por reforzar.",
    srs_review_remaining: "Repasar pendientes ({n})",
    srs_reviewed_count: "Revisadas",
    nb_empty_vocab: "Las palabras nuevas de este idioma aparecerán aquí.",
    nb_empty_filter: "Sin palabras en este filtro.",
    nb_empty_grammar: "Los verbos y reglas de este idioma aparecerán aquí.",
    nb_empty_connectors: "Aún no has desbloqueado conectores en este idioma.",
    drill_weak_btn: "Practicar estas {n} palabras débiles",
    drill_verbs_btn: "Practicar estos verbos",
    box_label: "Caja {n}",
    exact_ok: "Exacto",
    almost_ok: "Casi · pequeña errata",
    almost_accents: "Casi · revisa los diacríticos",
    almost_accents_retry: "Revisa los diacríticos (se repetirá)",
    review_points: "Revisa estos puntos",
    rule_summary: "Ver regla gramatical",
    rule_formula: "Fórmula",
    rule_exception: "Ojo",
    node_completed_title: "Bloque completado",
    placement_passed_title: "Prueba superada",
    placement_passed_desc: "Has desbloqueado {u} unidad(es) y guardado {w} palabras en tu Cuaderno (Caja 2).",
    placement_failed_title: "Casi lo tienes",
    placement_failed_desc: "Necesitas al menos {min}/{total} aciertos para saltar. Inténtalo de nuevo o repasa las unidades previas.",
    placement_retry: "Reintentar prueba",
    placement_unavailable: "No hay suficientes ejercicios para la prueba.",
    course_switcher_title: "Cambiar curso",
    btn_change_course: "Cambiar",
    course_active_badge: "Activo",
    course_progress_label: "Progreso del curso",
    onboarding_badge: "Diagnóstico inicial",
    onboarding_title: "¿Ya tienes base en {lang}?",
    onboarding_desc: "Haz una prueba opcional de {n} preguntas para ubicarte en tu unidad ideal, o empieza desde cero.",
    onboarding_start: "Calcular mi nivel",
    onboarding_skip: "Empezar en Unidad 1",
    initial_placement_title: "Nivel estimado listo",
    initial_placement_from_u1: "Te recomendamos empezar desde la Unidad 1 para construir una base sólida.",
    initial_placement_unlocked: "Empezarás en {unit}. Hemos completado {u} unidades previas y guardado {w} palabras en tu Cuaderno (Caja 2).",
    back_to_path: "Volver a la Ruta",
    next_round_btn: "Siguiente ronda ({a}/{b})",
    next_node_btn: "Siguiente bloque: {title}",
    nb_show_more: "Mostrar más ({n} restantes)",
    course_stat_words: "{n} palabras",
    course_stat_nodes: "{n} bloques",
    course_stat_due: "{n} por repasar",
    course_stat_new: "Sin empezar",
    diacritics_aria: "Caracteres especiales ({lang})",
    stat_accuracy: "Precisión",
    stat_rounds: "Rondas",
    stat_new: "Nuevas",
    badge_exercise: "Ejercicio",
    badge_match: "Emparejar",
    badge_match_audio: "Emparejar · Audio",
    badge_order: "Ordenar frase",
    badge_new_word: "Nueva palabra",
    badge_listen: "Oído",
    badge_verb: "Conjugar verbo",
    badge_cloze: "Completar",
    badge_transform: "Transformación",
    badge_burst: "Ráfaga verbal",
    badge_produce: "Producir frase",
    badge_translate: "Traducir",
    badge_dictation: "Dictado",
    badge_speak: "Pronunciar",
    badge_build: "Construir",
    badge_retry: "Repaso",
    prompt_match_text: "Une cada palabra con su significado:",
    prompt_match_audio: "Escucha cada audio y únelo con su palabra escrita:",
    prompt_listen_choose: "Escucha y elige su significado:",
    prompt_order_in: "Ordena en {lang}:",
    prompt_express_in: "Exprésalo en {lang}:",
    prompt_translate_base: "Traduce al español:",
    prompt_listen_write: "Escucha y escribe en {lang}:",
    prompt_read_speak: "Lee y repite en voz alta:",
    prompt_translate_to: "Traduce al {lang}:",
    prompt_produce_in: "Produce en {lang}:",
    node_bloque_1: "Bloque 1 · Base",
    node_bloque_2: "Bloque 2 · Estructuras",
    node_bloque_3: "Bloque 3 · Conexión",
    node_contexto: "Fluidez y Voz",
    node_conversacion: "Charla práctica",
    ai_needed_i18n: "Activa tu API Key en Ajustes para traducir también el contenido del curso.",
    translating_content: "Traduciendo contenido...",
    write_title: "Escritura libre",
    write_level_label: "Nivel",
    write_level_auto: "Auto",
    write_placeholder: "Escribe en {lang} sobre tu día, un plan o una anécdota...",
    write_camera_btn: "Hacer foto con cámara",
    write_camera_short: "Cámara",
    write_gallery_btn: "Elegir foto de la galería",
    write_gallery_short: "Galería",
    write_photo_btn: "Subir foto manuscrita",
    write_photo_short: "Foto",
    write_photo_remove: "Quitar foto",
    write_photo_ready: "Foto lista ({kb} KB)",
    write_photo_compressing: "Optimizando foto...",
    write_photo_error: "No se pudo leer esta imagen. Prueba con otra foto.",
    write_clear: "Limpiar",
    write_btn_correct: "Corregir",
    write_btn_loading: "Analizando...",
    write_empty_warn: "Escribe algo o sube una foto primero.",
    write_words_one: "{n} palabra",
    write_words_few: "{n} palabras",
    write_words_many: "{n} palabras",
    write_detected_level: "Nivel estimado: {level}",
    write_transcribed_title: "Texto transcrito de la foto",
    write_strengths_title: "Lo que hiciste bien",
    write_corrections_title: "Correcciones clave",
    write_no_errors: "¡Muy bien! No hay errores destacados en este texto.",
    write_polished_title: "Versión natural pulida",
    write_cat_calque: "Calco",
    write_cat_syntax: "Sintaxis",
    write_cat_grammar: "Gramática",
    write_btn_copy: "Copiar",
    write_copied: "Copiado al portapapeles",
    write_err_network: "Sin conexión a internet. Comprueba tu red e inténtalo de nuevo.",
    write_err_rate_limit: "Demasiadas peticiones seguidas (429). Espera unos segundos y vuelve a intentarlo.",
    write_err_unavailable: "El tutor IA está temporalmente saturado (503). Inténtalo de nuevo en un momento.",
    write_err_max_tokens: "La respuesta se cortó por longitud. Prueba con un texto algo más breve.",
    write_err_invalid_json: "La IA devolvió un formato inesperado. Inténtalo de nuevo.",
    write_err_generic: "No se pudo completar la corrección. Inténtalo de nuevo.",
    write_history_btn: "Historial",
    write_history_empty: "Todavía no hay correcciones guardadas en este curso.",
    write_history_delete: "Borrar entrada",
    write_followup_title: "¿Dudas sobre esta corrección?",
    write_followup_hint: "Pregunta por una palabra, el orden de la frase o una alternativa más natural.",
    write_followup_ph: "Escribe tu duda...",
    write_followup_send: "Preguntar",
    write_followup_thinking: "Pensando...",
    write_save_notebook: "Cuaderno",
    write_saved_notebook_badge: "En Cuaderno",
    write_send_srs: "Repaso",
    write_saved_srs_badge: "En Repaso",
    write_toast_notebook_ok: "Guardado en Cuaderno",
    write_toast_notebook_dup: "Ya está en tu Cuaderno",
    write_toast_srs_ok: "Añadido a Repaso",
    write_toast_srs_dup: "Ya está en tu cola de Repaso",
    write_note_punct: "Signo de puntuación",
    write_note_diacritic: "Tilde / diacrítico",
    write_note_case: "Mayúscula / minúscula",
    write_note_style_ok: "Sin errores · matiz natural",
    btn_clear_cache_reload: "Limpiar caché y recargar",
    tab_talk: "Hablar",
    talk_title: "Hablar con la IA",
    talk_clear_btn: "Nueva charla",
    talk_scenario_label: "Escenario",
    talk_scen_free: "Libre",
    talk_scen_cafe: "Cafetería",
    talk_scen_intro: "Presentación",
    talk_scen_debate: "Debate corto",
    talk_mic_start: "Hablar",
    talk_mic_stop: "Detener",
    talk_mic_lang_prefix: "Micro",
    talk_stt_unsupported: "Tu navegador no admite dictado por voz; escribe normalmente.",
    talk_stt_listening: "Escuchando...",
    talk_placeholder: "Escribe o dicta en {lang}...",
    talk_send: "Enviar",
    talk_thinking: "Pensando...",
    talk_empty_hint: "Practica una conversación real en {lang}. Escribe o pulsa Hablar para empezar.",
    talk_starter_btn: "Que empiece la IA",
    talk_action_listen: "Escuchar",
    talk_action_slow: "Lento",
    talk_action_translate: "Traducir / Explicar",
    talk_action_hide_tr: "Ocultar ayuda",
    talk_action_translating: "Traduciendo...",
    talk_action_notebook: "+ Cuaderno",
    talk_action_srs: "+ Repaso",
    more_options: "Más opciones",
    talk_correct_on: "Correcciones: ON",
    talk_correct_off: "Correcciones: OFF",
    talk_correction_pill: "Sugerencia",
    talk_action_deep_write: "Analizar a fondo en Escribir",
    talk_saved_nb_label: "✓ Guardado en Cuaderno",
    talk_saved_srs_label: "✓ Ya en Repaso",
    talk_stt_perm_err: "Permiso de micrófono denegado",
    talk_toast_cleared: "Conversación reiniciada",
    talk_toast_notebook_ok: "Frase guardada en Cuaderno",
    talk_toast_notebook_dup: "Ya estaba en tu Cuaderno",
    talk_toast_srs_ok: "Frase enviada a Repaso",
    talk_toast_srs_dup: "Ya estaba en tu Repaso",
    tab_practice: "Practicar",
    practice_write_sub: "Redacción, foto y corrección IA",
    practice_talk_sub: "Chat multi-turno y voz con IA",
    nb_add_btn: "+ Añadir",
    nb_add_modal_title: "Añadir al Cuaderno",
    nb_add_word_label: "Palabra o frase",
    nb_add_word_ph: "Ej. Estoy despierto",
    nb_add_meaning_label: "Traducción / significado (opcional)",
    nb_add_meaning_ph: "Déjalo vacío para traducir automáticamente",
    nb_add_meaning_hint: "Si lo dejas vacío, se traducirá al idioma de apoyo activo.",
    nb_add_cat_label: "Categoría / etiqueta (opcional)",
    nb_add_cat_ph: "Vocabulario, Frase, Verbo...",
    nb_add_to_srs: "Enviar también a Repaso",
    nb_add_save: "Guardar",
    nb_add_saving: "Guardando...",
    nb_add_empty_err: "Escribe una palabra o frase.",
    nb_add_dup: "Ya estaba en tu Cuaderno",
    nb_add_ok: "Guardado en tu Cuaderno",
    nb_add_ok_pending: "Guardado (traducción pendiente)",
    nb_pending_label: "Traducción pendiente",
    nb_pending_banner: "{n} entrada(s) sin traducir a {lang}",
    nb_translate_batch_btn: "Traducir pendientes ({n})",
    nb_translating_btn: "Traduciendo...",
    nb_translate_one_btn: "Traducir a {lang}",
    nb_translate_done: "Traducciones actualizadas ({n})",
    nb_translate_err: "No se pudo traducir ahora",
    nb_delete_btn: "Eliminar",
    nb_delete_ok: "Entrada eliminada del Cuaderno",
    btn_retake_placement: "Repetir test de nivel",
    placement_est_level: "Nivel estimado: {level}",
    placement_cat_vocab: "Vocabulario",
    placement_cat_grammar: "Gramática",
    placement_cat_translation: "Traducción",
    placement_rec_summary: "Unidad recomendada: {unit} ({hits}/{total} aciertos).",
    placement_safe_note: "Al aplicar, las palabras, verbos y conectores saltados se guardarán en tu Cuaderno sin saturar Repaso.",
    placement_btn_apply: "Aplicar unidad recomendada",
    placement_btn_keep: "Mantener posición actual",
    placement_applied_toast: "Ruta actualizada a {unit}",
    placement_dont_know: "No lo sé",
    placement_skipped_header: "Pasamos a la siguiente",
    placement_large_jump_srs_note: "Como has saltado muchas unidades, las palabras se guardaron en tu Cuaderno sin saturar Repaso.",
    placement_large_jump_add_srs_btn: "Añadir también a Repaso (Caja 2)",
    placement_large_jump_srs_added: "{w} tarjetas añadidas a Repaso (Caja 2)",
    placement_ceiling_tag: "techo del curso",
    placement_ceiling_summary: "Dominas el contenido actual del curso ({hits}/{total}). Te situamos en la unidad más avanzada disponible: {unit}."
  },
  en: {
    tab_path: "Path",
    tab_notebook: "Notebook",
    tab_write: "Write",
    tab_review: "Review",
    loading_lesson: "Loading lesson...",
    btn_hint: "Hint",
    btn_listen: "Listen",
    btn_slow: "Slow",
    wb_hint: "Arrange the tiles",
    wb_clear: "Clear",
    ph_write_here: "Type here...",
    btn_mic: "Tap to speak",
    mic_ready: "Tap the mic to pronounce",
    mic_unavailable: "Microphone unavailable.",
    btn_check: "Check",
    native_label: "Native:",
    btn_continue: "Continue",
    ph_chat: "Type or speak...",
    btn_send: "Send",
    btn_finish_lesson: "Complete lesson",
    nb_vocab: "Vocabulary",
    nb_grammar: "Verbs & Rules",
    nb_connectors: "Connectors",
    ph_search: "Search word or meaning...",
    filter_all: "All",
    filter_weak: "Weak",
    filter_mastered: "Mastered",
    btn_reset_progress: "Reset saved progress",
    guide_title: "Unit guide",
    settings_title: "Settings",
    lbl_ui_lang: "Interface language",
    immersion_modal_title: "Translation language",
    immersion_modal_desc: "Which language would you like to use for translations and explanations in this course?",
    immersion_badge: "Translations: {lang}",
    immersion_change_aria: "Change translation language",
    lbl_theme: "Appearance",
    theme_dark: "Dark mode",
    theme_light: "Light mode",
    lbl_tts_voice: "Device reading voice",
    auto_voice: "Automatic",
    lbl_sfx: "Sound effects",
    lbl_backup: "Progress backup",
    btn_export: "Export",
    btn_import: "Import",
    lbl_ai_tutor: "AI Tutor (Optional · Google AI Studio)",
    desc_ai_tutor: "Enable it for creative feedback, open chats, and translating course content.",
    btn_disable_ai: "Disable AI",
    btn_save: "Save",
    saved_ok: "Saved",
    btn_cancel: "Cancel",
    btn_accept: "Confirm",
    btn_close: "Close",
    btn_exit: "Exit",
    btn_guide: "Guide",
    btn_view_guide: "View guide",
    btn_mute_audio: "Mute audio",
    btn_disable_mic: "Disable microphone",
    btn_test_voice: "Test voice",
    confirm_title: "Confirm",
    aria_target_lang: "Target language",
    aria_streak_cal: "Streak calendar",
    aria_built_sentence: "Built sentence",
    aria_word_pool: "Available tiles",
    aria_mic: "Microphone",
    aria_prev_month: "Previous month",
    aria_next_month: "Next month",
    skip_stage: "Skip stage",
    skip_unit: "Skip",
    start_node: "START",
    round_badge: "Round {a}/{b}",
    continue_lesson_btn: "Continue lesson",
    start_lesson_btn: "Start lesson",
    unit_completed_badge: "Completed",
    unit_active_badge: "In progress",
    unit_locked_badge: "Locked",
    toggle_expand_nodes: "Show blocks",
    toggle_collapse_nodes: "Hide blocks",
    goal_today: "Today's goal: {a}/{b}",
    day_one: "day",
    day_many: "days",
    streak_title: "Streak · {days}",
    streak_best: "Best streak: {days}",
    btn_force_update: "Update app",
    active_words: "Active:",
    mastered_words: "mastered",
    offline_ready: "Course saved",
    offline_save: "Save course",
    offline_update: "Update course",
    local_mode: "Local mode",
    err_connection: "No connection right now.",
    err_cache_unsupported: "Local storage is not available.",
    err_save_course: "Could not save course.",
    err_load_catalog: "Could not load course catalog.",
    err_load_index: "Could not load this language's index.",
    btn_next: "Next",
    srs_up_to_date: "You're all caught up",
    srs_practice_all: "Practice ahead ({n})",
    srs_empty: "No cards in your review queue yet. Complete the first block to start.",
    srs_session_done: "Review complete",
    srs_remaining_due: "{n} card(s) left to reinforce.",
    srs_review_remaining: "Review remaining ({n})",
    srs_reviewed_count: "Reviewed",
    nb_empty_vocab: "New words from this language will appear here.",
    nb_empty_filter: "No words match this filter.",
    nb_empty_grammar: "Verbs and grammar rules will appear here.",
    nb_empty_connectors: "No connectors unlocked in this language yet.",
    drill_weak_btn: "Practice these {n} weak words",
    drill_verbs_btn: "Practice these verbs",
    box_label: "Box {n}",
    exact_ok: "Exact",
    almost_ok: "Almost · minor typo",
    almost_accents: "Almost · check diacritics",
    almost_accents_retry: "Check diacritics (will retry)",
    review_points: "Check these points",
    rule_summary: "View grammar rule",
    rule_formula: "Formula",
    rule_exception: "Note",
    node_completed_title: "Block complete",
    placement_passed_title: "Test passed",
    placement_passed_desc: "Unlocked {u} unit(s) and saved {w} words to your Notebook (Box 2).",
    placement_failed_title: "Almost there",
    placement_failed_desc: "You need at least {min}/{total} correct answers to jump ahead. Try again or practice earlier units.",
    placement_retry: "Retry test",
    placement_unavailable: "Not enough exercises for the placement test.",
    course_switcher_title: "Switch course",
    btn_change_course: "Switch",
    course_active_badge: "Active",
    course_progress_label: "Course progress",
    onboarding_badge: "Level check",
    onboarding_title: "Already know some {lang}?",
    onboarding_desc: "Take an optional {n}-question placement check to jump to your level, or start from scratch.",
    onboarding_start: "Check my level",
    onboarding_skip: "Start at Unit 1",
    initial_placement_title: "Your level is ready",
    initial_placement_from_u1: "We recommend starting at Unit 1 to build a strong foundation.",
    initial_placement_unlocked: "You will start at {unit}. We unlocked {u} previous units and saved {w} words in your Notebook (Box 2).",
    back_to_path: "Back to Path",
    next_round_btn: "Next round ({a}/{b})",
    next_node_btn: "Next block: {title}",
    nb_show_more: "Show more ({n} left)",
    course_stat_words: "{n} words",
    course_stat_nodes: "{n} blocks",
    course_stat_due: "{n} due",
    course_stat_new: "Not started",
    diacritics_aria: "Special characters ({lang})",
    stat_accuracy: "Accuracy",
    stat_rounds: "Rounds",
    stat_new: "New",
    badge_exercise: "Exercise",
    badge_match: "Match",
    badge_match_audio: "Match · Audio",
    badge_order: "Arrange sentence",
    badge_new_word: "New word",
    badge_listen: "Listening",
    badge_verb: "Conjugate verb",
    badge_cloze: "Fill in",
    badge_transform: "Transformation",
    badge_burst: "Verb burst",
    badge_produce: "Produce sentence",
    badge_translate: "Translate",
    badge_dictation: "Dictation",
    badge_speak: "Pronounce",
    badge_build: "Build",
    badge_retry: "Review",
    prompt_match_text: "Match each word with its meaning:",
    prompt_match_audio: "Listen to each audio and match it with the word:",
    prompt_listen_choose: "Listen and choose its meaning:",
    prompt_order_in: "Arrange in {lang}:",
    prompt_express_in: "Express in {lang}:",
    prompt_translate_base: "Translate into English:",
    prompt_listen_write: "Listen and write in {lang}:",
    prompt_read_speak: "Read and repeat aloud:",
    prompt_translate_to: "Translate into {lang}:",
    prompt_produce_in: "Produce in {lang}:",
    node_bloque_1: "Block 1 · Core",
    node_bloque_2: "Block 2 · Structures",
    node_bloque_3: "Block 3 · Connection",
    node_contexto: "Fluency & Voice",
    node_conversacion: "Practice chat",
    ai_needed_i18n: "Add your API Key in Settings to also translate course content.",
    translating_content: "Translating content...",
    write_title: "Free writing",
    write_level_label: "Level",
    write_level_auto: "Auto",
    write_placeholder: "Write in {lang} about your day, a plan, or an anecdote...",
    write_camera_btn: "Take a photo with camera",
    write_camera_short: "Camera",
    write_gallery_btn: "Choose photo from gallery",
    write_gallery_short: "Gallery",
    write_photo_btn: "Upload handwritten photo",
    write_photo_short: "Photo",
    write_photo_remove: "Remove photo",
    write_photo_ready: "Photo ready ({kb} KB)",
    write_photo_compressing: "Optimizing photo...",
    write_photo_error: "Could not read this image. Please try another photo.",
    write_clear: "Clear",
    write_btn_correct: "Check writing",
    write_btn_loading: "Analyzing...",
    write_empty_warn: "Write something or upload a photo first.",
    write_words_one: "{n} word",
    write_words_few: "{n} words",
    write_words_many: "{n} words",
    write_detected_level: "Estimated level: {level}",
    write_transcribed_title: "Transcribed from photo",
    write_strengths_title: "What you did well",
    write_corrections_title: "Key corrections",
    write_no_errors: "Great job! No notable mistakes found in this text.",
    write_polished_title: "Polished natural version",
    write_cat_calque: "Calque",
    write_cat_syntax: "Syntax",
    write_cat_grammar: "Grammar",
    write_btn_copy: "Copy",
    write_copied: "Copied to clipboard",
    write_err_network: "No internet connection. Check your network and try again.",
    write_err_rate_limit: "Too many requests (429). Wait a few seconds and try again.",
    write_err_unavailable: "The AI tutor is temporarily busy (503). Please try again shortly.",
    write_err_max_tokens: "The response was cut off by length. Try a slightly shorter text.",
    write_err_invalid_json: "The AI returned an unexpected format. Please try again.",
    write_err_generic: "Could not complete the correction. Please try again.",
    write_history_btn: "History",
    write_history_empty: "No saved corrections in this course yet.",
    write_history_delete: "Delete entry",
    write_followup_title: "Questions about this feedback?",
    write_followup_hint: "Ask about a word choice, sentence order, or a more natural alternative.",
    write_followup_ph: "Ask a quick question...",
    write_followup_send: "Ask",
    write_followup_thinking: "Thinking...",
    write_save_notebook: "Notebook",
    write_saved_notebook_badge: "In Notebook",
    write_send_srs: "Review",
    write_saved_srs_badge: "In Review",
    write_toast_notebook_ok: "Saved to Notebook",
    write_toast_notebook_dup: "Already in your Notebook",
    write_toast_srs_ok: "Added to Review",
    write_toast_srs_dup: "Already in your Review queue",
    write_note_punct: "Punctuation",
    write_note_diacritic: "Accent / diacritic",
    write_note_case: "Capitalization",
    write_note_style_ok: "No errors · natural nuance",
    btn_clear_cache_reload: "Clear cache & reload",
    tab_talk: "Talk",
    talk_title: "Talk with AI",
    talk_clear_btn: "New chat",
    talk_scenario_label: "Scenario",
    talk_scen_free: "Free chat",
    talk_scen_cafe: "Café",
    talk_scen_intro: "Introduction",
    talk_scen_debate: "Short debate",
    talk_mic_start: "Speak",
    talk_mic_stop: "Stop",
    talk_mic_lang_prefix: "Mic",
    talk_stt_unsupported: "Voice dictation is not supported in this browser; type normally.",
    talk_stt_listening: "Listening...",
    talk_placeholder: "Type or dictate in {lang}...",
    talk_send: "Send",
    talk_thinking: "Thinking...",
    talk_empty_hint: "Practice a real conversation in {lang}. Type or tap Speak to start.",
    talk_starter_btn: "Let AI start",
    talk_action_listen: "Listen",
    talk_action_slow: "Slow",
    talk_action_translate: "Translate / Explain",
    talk_action_hide_tr: "Hide help",
    talk_action_translating: "Translating...",
    talk_action_notebook: "+ Notebook",
    talk_action_srs: "+ Review",
    more_options: "More options",
    talk_correct_on: "Corrections: ON",
    talk_correct_off: "Corrections: OFF",
    talk_correction_pill: "Suggestion",
    talk_action_deep_write: "Analyze in depth in Write",
    talk_saved_nb_label: "✓ Saved in Notebook",
    talk_saved_srs_label: "✓ Already in Review",
    talk_stt_perm_err: "Microphone permission denied",
    talk_toast_cleared: "Conversation cleared",
    talk_toast_notebook_ok: "Phrase saved to Notebook",
    talk_toast_notebook_dup: "Already in your Notebook",
    talk_toast_srs_ok: "Phrase sent to Review",
    talk_toast_srs_dup: "Already in your Review",
    tab_practice: "Practice",
    practice_write_sub: "Free writing, photo & AI feedback",
    practice_talk_sub: "Multi-turn voice & AI chat",
    nb_add_btn: "+ Add",
    nb_add_modal_title: "Add to Notebook",
    nb_add_word_label: "Word or phrase",
    nb_add_word_ph: "e.g. Estoy despierto",
    nb_add_meaning_label: "Translation / meaning (optional)",
    nb_add_meaning_ph: "Leave blank to translate automatically",
    nb_add_meaning_hint: "If left blank, it will be translated to your active support language.",
    nb_add_cat_label: "Category / tag (optional)",
    nb_add_cat_ph: "Vocabulary, Phrase, Verb...",
    nb_add_to_srs: "Also send to Review",
    nb_add_save: "Save",
    nb_add_saving: "Saving...",
    nb_add_empty_err: "Enter a word or phrase.",
    nb_add_dup: "Already in your Notebook",
    nb_add_ok: "Saved to your Notebook",
    nb_add_ok_pending: "Saved (translation pending)",
    nb_pending_label: "Translation pending",
    nb_pending_banner: "{n} item(s) missing translation in {lang}",
    nb_translate_batch_btn: "Translate pending ({n})",
    nb_translating_btn: "Translating...",
    nb_translate_one_btn: "Translate to {lang}",
    nb_translate_done: "Translations updated ({n})",
    nb_translate_err: "Could not translate right now",
    nb_delete_btn: "Delete",
    nb_delete_ok: "Removed from Notebook",
    btn_retake_placement: "Retake placement test",
    placement_est_level: "Estimated level: {level}",
    placement_cat_vocab: "Vocabulary",
    placement_cat_grammar: "Grammar",
    placement_cat_translation: "Translation",
    placement_rec_summary: "Recommended unit: {unit} ({hits}/{total} correct).",
    placement_safe_note: "If applied, skipped words, verbs, and connectors will be saved to your Notebook without flooding Review.",
    placement_btn_apply: "Apply recommended unit",
    placement_btn_keep: "Keep current position",
    placement_applied_toast: "Path updated to {unit}",
    placement_dont_know: "I don't know",
    placement_skipped_header: "Moving to the next one",
    placement_large_jump_srs_note: "Since you skipped many units, words were saved to your Notebook without flooding Review.",
    placement_large_jump_add_srs_btn: "Also add to Review (Box 2)",
    placement_large_jump_srs_added: "{w} cards added to Review (Box 2)",
    placement_ceiling_tag: "course ceiling",
    placement_ceiling_summary: "You already master this course's current content ({hits}/{total}). We recommend the most advanced unit available: {unit}."
  },
  cs: {
    tab_path: "Trasa",
    tab_notebook: "Zápisník",
    tab_write: "Psát",
    tab_review: "Opakování",
    loading_lesson: "Načítání lekce...",
    btn_hint: "Nápověda",
    btn_listen: "Poslechnout",
    btn_slow: "Pomalu",
    wb_hint: "Seřaď kartičky",
    wb_clear: "Vymazat",
    ph_write_here: "Piš zde...",
    btn_mic: "Klepni a mluv",
    mic_ready: "Klepni na mikrofon a vyslov",
    mic_unavailable: "Mikrofon není dostupný.",
    btn_check: "Zkontrolovat",
    native_label: "Rodilý mluvčí:",
    btn_continue: "Pokračovat",
    ph_chat: "Piš nebo mluv...",
    btn_send: "Odeslat",
    btn_finish_lesson: "Dokončit lekci",
    nb_vocab: "Slovíčka",
    nb_grammar: "Slovesa a pravidla",
    nb_connectors: "Spojky",
    ph_search: "Hledat slovo nebo význam...",
    filter_all: "Vše",
    filter_weak: "Slabá",
    filter_mastered: "Zvládnutá",
    btn_reset_progress: "Resetovat uložený postup",
    guide_title: "Průvodce jednotkou",
    settings_title: "Nastavení",
    lbl_ui_lang: "Jazyk rozhraní",
    immersion_modal_title: "Jazyk překladů",
    immersion_modal_desc: "V jakém jazyce chceš zobrazovat překlady a vysvětlení pro tento kurz?",
    immersion_badge: "Překlady: {lang}",
    immersion_change_aria: "Změnit jazyk překladů",
    lbl_theme: "Vzhled",
    theme_dark: "Tmavý režim",
    theme_light: "Světlý režim",
    lbl_tts_voice: "Hlas čtení zařízení",
    auto_voice: "Automatický",
    lbl_sfx: "Zvukové efekty",
    lbl_backup: "Záloha postupu",
    btn_export: "Exportovat",
    btn_import: "Importovat",
    lbl_ai_tutor: "AI lektor (Volitelné · Google AI Studio)",
    desc_ai_tutor: "Aktivuj pro hodnocení volných vět, konverzaci a překlad obsahu kurzu.",
    btn_disable_ai: "Vypnout AI",
    btn_save: "Uložit",
    saved_ok: "Uloženo",
    btn_cancel: "Zrušit",
    btn_accept: "Potvrdit",
    btn_close: "Zavřít",
    btn_exit: "Odejít",
    btn_guide: "Průvodce",
    btn_view_guide: "Zobrazit průvodce",
    btn_mute_audio: "Ztlumit zvuk",
    btn_disable_mic: "Vypnout mikrofon",
    btn_test_voice: "Otestovat hlas",
    confirm_title: "Potvrdit",
    aria_target_lang: "Cílový jazyk",
    aria_streak_cal: "Kalendář řady",
    aria_built_sentence: "Sestavená věta",
    aria_word_pool: "Dostupné dílky",
    aria_mic: "Mikrofon",
    aria_prev_month: "Předchozí měsíc",
    aria_next_month: "Další měsíc",
    skip_stage: "Přeskočit fázi",
    skip_unit: "Přeskočit",
    start_node: "ZAČÍT",
    round_badge: "Kolo {a}/{b}",
    continue_lesson_btn: "Pokračovat",
    start_lesson_btn: "Začít lekci",
    unit_completed_badge: "Dokončeno",
    unit_active_badge: "Probíhá",
    unit_locked_badge: "Zamčeno",
    toggle_expand_nodes: "Zobrazit bloky",
    toggle_collapse_nodes: "Skrýt bloky",
    goal_today: "Dnešní cíl: {a}/{b}",
    day_one: "den",
    day_few: "dny",
    day_many: "dní",
    streak_title: "Řada · {days}",
    streak_best: "Nejlepší řada: {days}",
    btn_force_update: "Aktualizovat aplikaci",
    active_words: "Aktivní:",
    mastered_words: "zvládnuto",
    offline_ready: "Kurz uložen",
    offline_save: "Uložit kurz",
    offline_update: "Aktualizovat kurz",
    local_mode: "Místní režim",
    err_connection: "Momentálně bez připojení.",
    err_cache_unsupported: "Místní úložiště není dostupné.",
    err_save_course: "Kurz se nepodařilo uložit.",
    err_load_catalog: "Nepodařilo se načíst katalog kurzů.",
    err_load_index: "Nepodařilo se načíst obsah tohoto jazyka.",
    btn_next: "Další",
    srs_up_to_date: "Máš hotovo",
    srs_practice_all: "Procvičit dopředu ({n})",
    srs_empty: "Zatím nemáš žádná slovíčka k opakování. Dokonči první blok.",
    srs_session_done: "Opakování dokončeno",
    srs_remaining_due: "Zbývá procvičit {n} karet.",
    srs_review_remaining: "Procvičit zbývající ({n})",
    srs_reviewed_count: "Procvičeno",
    nb_empty_vocab: "Nová slovíčka z tohoto jazyka se zobrazí zde.",
    nb_empty_filter: "Žádná slovíčka v tomto filtru.",
    nb_empty_grammar: "Slovesa a pravidla se zobrazí zde.",
    nb_empty_connectors: "Zatím žádné odemčené spojky.",
    drill_weak_btn: "Procvičit {n} slabých slovíček",
    drill_verbs_btn: "Procvičit tato slovesa",
    box_label: "Úroveň {n}",
    exact_ok: "Přesně tak",
    almost_ok: "Skoro · drobný překlep",
    almost_accents: "Skoro · zkontroluj diakritiku",
    almost_accents_retry: "Zkontroluj diakritiku (zopakuje se)",
    review_points: "Zkontroluj tyto body",
    rule_summary: "Zobrazit gramatické pravidlo",
    rule_formula: "Vzorec",
    rule_exception: "Pozor",
    node_completed_title: "Blok dokončen",
    placement_passed_title: "Test splněn",
    placement_passed_desc: "Odemčeno {u} jednotek a uloženo {w} slovíček do Zápisníku (Úroveň 2).",
    placement_failed_title: "Skoro tam",
    placement_failed_desc: "Pro přeskočení potřebuješ alespoň {min}/{total} správných odpovědí. Zkus to znovu nebo procvič předchozí jednotky.",
    placement_retry: "Zkusit znovu",
    placement_unavailable: "Pro rozřazovací test není dostatek cvičení.",
    course_switcher_title: "Změnit kurz",
    btn_change_course: "Změnit",
    course_active_badge: "Aktivní",
    course_progress_label: "Postup kurzu",
    onboarding_badge: "Vstupní test",
    onboarding_title: "Už trochu umíš {lang}?",
    onboarding_desc: "Udělej si nepovinný test o {n} otázkách pro zařazení na správnou úroveň, nebo začni od začátku.",
    onboarding_start: "Zjistit moji úroveň",
    onboarding_skip: "Začít od 1. jednotky",
    initial_placement_title: "Odhad úrovně hotov",
    initial_placement_from_u1: "Doporučujeme začít od 1. jednotky pro pevný základ.",
    initial_placement_unlocked: "Začneš na {unit}. Odemkli jsme {u} předchozích jednotek a uložili {w} slovíček do Zápisníku (Úroveň 2).",
    back_to_path: "Zpět na trasu",
    next_round_btn: "Další kolo ({a}/{b})",
    next_node_btn: "Další blok: {title}",
    nb_show_more: "Zobrazit další (zbývá {n})",
    course_stat_words: "{n} slov",
    course_stat_nodes: "{n} bloků",
    course_stat_due: "{n} k opakování",
    course_stat_new: "Nezačato",
    diacritics_aria: "Speciální znaky ({lang})",
    stat_accuracy: "Přesnost",
    stat_rounds: "Kola",
    stat_new: "Nová",
    badge_exercise: "Cvičení",
    badge_match: "Párování",
    badge_match_audio: "Párování · Audio",
    badge_order: "Seřadit větu",
    badge_new_word: "Nové slovíčko",
    badge_listen: "Poslech",
    badge_verb: "Časovat sloveso",
    badge_cloze: "Doplnit",
    badge_transform: "Transformace",
    badge_burst: "Slovesná série",
    badge_produce: "Vytvořit větu",
    badge_translate: "Přeložit",
    badge_dictation: "Diktát",
    badge_speak: "Výslovnost",
    badge_build: "Sestavit",
    badge_retry: "Opakování",
    prompt_match_text: "Spoj každé slovo s jeho významem:",
    prompt_match_audio: "Poslechni si nahrávku a spoj ji se slovem:",
    prompt_listen_choose: "Poslechni si a vyber význam:",
    prompt_order_in: "Seřaď v jazyce {lang}:",
    prompt_express_in: "Vyjádři v jazyce {lang}:",
    prompt_translate_base: "Přelož do češtiny:",
    prompt_listen_write: "Poslechni si a napiš v jazyce {lang}:",
    prompt_read_speak: "Přečti a zopakuj nahlas:",
    prompt_translate_to: "Přelož do jazyka {lang}:",
    prompt_produce_in: "Napiš v jazyce {lang}:",
    node_bloque_1: "Blok 1 · Základ",
    node_bloque_2: "Blok 2 · Struktury",
    node_bloque_3: "Blok 3 · Propojení",
    node_contexto: "Plynulost a hlas",
    node_conversacion: "Praktický rozhovor",
    ai_needed_i18n: "Přidej API klíč v Nastavení pro překlad obsahu kurzu.",
    translating_content: "Překládání obsahu...",
    write_title: "Volné psaní",
    write_level_label: "Úroveň",
    write_level_auto: "Auto",
    write_placeholder: "Napiš v jazyce {lang} o svém dni, plánu nebo zážitku...",
    write_camera_btn: "Vyfotit fotoaparátem",
    write_camera_short: "Fotoaparát",
    write_gallery_btn: "Vybrat fotku z galerie",
    write_gallery_short: "Galerie",
    write_photo_btn: "Nahrát fotku rukopisu",
    write_photo_short: "Fotka",
    write_photo_remove: "Odebrat fotku",
    write_photo_ready: "Fotka připravena ({kb} KB)",
    write_photo_compressing: "Optimalizuji fotku...",
    write_photo_error: "Obrázek se nepodařilo načíst. Zkus jinou fotku.",
    write_clear: "Vymazat",
    write_btn_correct: "Opravit",
    write_btn_loading: "Analyzuji...",
    write_empty_warn: "Nejprve něco napiš nebo nahraj fotku.",
    write_words_one: "{n} slovo",
    write_words_few: "{n} slova",
    write_words_many: "{n} slov",
    write_detected_level: "Odhadovaná úroveň: {level}",
    write_transcribed_title: "Přepsaný text z fotky",
    write_strengths_title: "Co se povedlo",
    write_corrections_title: "Hlavní opravy",
    write_no_errors: "Skvělé! V textu nejsou žádné zásadní chyby.",
    write_polished_title: "Přirozenější verze",
    write_cat_calque: "Kalk",
    write_cat_syntax: "Slovosled",
    write_cat_grammar: "Gramatika",
    write_btn_copy: "Kopírovat",
    write_copied: "Zkopírováno do schránky",
    write_err_network: "Bez připojení k internetu. Zkontroluj síť a zkus to znovu.",
    write_err_rate_limit: "Příliš mnoho požadavků (429). Počkej pár sekund a zkus to znovu.",
    write_err_unavailable: "AI tutor je dočasně přetížený (503). Zkus to za chvilku znovu.",
    write_err_max_tokens: "Odpověď byla zkrácena kvůli délce. Zkus o něco kratší text.",
    write_err_invalid_json: "AI vrátila neočekávaný formát. Zkus to prosím znovu.",
    write_err_generic: "Opravu se nepodařilo dokončit. Zkus to prosím znovu.",
    write_history_btn: "Historie",
    write_history_empty: "V tomto kurzu zatím nejsou uložené žádné opravy.",
    write_history_delete: "Smazat záznam",
    write_followup_title: "Otázky k této opravě?",
    write_followup_hint: "Zeptej se na rozdíl mezi slovy, slovosled nebo přirozenější variantu.",
    write_followup_ph: "Napiš svůj dotaz...",
    write_followup_send: "Zeptat se",
    write_followup_thinking: "Přemýšlím...",
    write_save_notebook: "Zápisník",
    write_saved_notebook_badge: "V Zápisníku",
    write_send_srs: "Opakování",
    write_saved_srs_badge: "V opakování",
    write_toast_notebook_ok: "Uloženo do Zápisníku",
    write_toast_notebook_dup: "Už je v Zápisníku",
    write_toast_srs_ok: "Přidáno do opakování",
    write_toast_srs_dup: "Už je ve frontě opakování",
    write_note_punct: "Interpunkce",
    write_note_diacritic: "Diakritika",
    write_note_case: "Velké / malé písmeno",
    write_note_style_ok: "Bez chyb · přirozený styl",
    btn_clear_cache_reload: "Vyčistit cache a obnovit",
    tab_talk: "Mluvit",
    talk_title: "Mluvit s AI",
    talk_clear_btn: "Nový chat",
    talk_scenario_label: "Scénář",
    talk_scen_free: "Volná konverzace",
    talk_scen_cafe: "Kavárna",
    talk_scen_intro: "Představení",
    talk_scen_debate: "Krátká debata",
    talk_mic_start: "Mluvit",
    talk_mic_stop: "Zastavit",
    talk_mic_lang_prefix: "Mikrofon",
    talk_stt_unsupported: "Tvůj prohlížeč nepodporuje hlasové diktování; piš normálně.",
    talk_stt_listening: "Poslouchám...",
    talk_placeholder: "Napiš nebo nadiktuj v jazyce {lang}...",
    talk_send: "Odeslat",
    talk_thinking: "Přemýšlím...",
    talk_empty_hint: "Procvič si skutečnou konverzaci v jazyce {lang}. Napiš nebo klepni na Mluvit.",
    talk_starter_btn: "Ať začne AI",
    talk_action_listen: "Poslechnout",
    talk_action_slow: "Pomalu",
    talk_action_translate: "Přeložit / Vysvětlit",
    talk_action_hide_tr: "Skrýt nápovědu",
    talk_action_translating: "Překládám...",
    talk_action_notebook: "+ Zápisník",
    talk_action_srs: "+ Opakování",
    more_options: "Další možnosti",
    talk_correct_on: "Opravy: ZAP",
    talk_correct_off: "Opravy: VYP",
    talk_correction_pill: "Tip k opravě",
    talk_action_deep_write: "Podrobně rozebrat v Psaní",
    talk_saved_nb_label: "✓ Uloženo v Zápisníku",
    talk_saved_srs_label: "✓ Již v Opakování",
    talk_stt_perm_err: "Přístup k mikrofonu odepřen",
    talk_toast_cleared: "Konverzace vymazána",
    talk_toast_notebook_ok: "Věta uložena do Zápisníku",
    talk_toast_notebook_dup: "Už je v tvém Zápisníku",
    talk_toast_srs_ok: "Věta odeslána do Opakování",
    talk_toast_srs_dup: "Už je v tvém Opakování",
    tab_practice: "Procvičovat",
    practice_write_sub: "Psaní, fotka a korekce s AI",
    practice_talk_sub: "Konverzace a hlas s AI",
    nb_add_btn: "+ Přidat",
    nb_add_modal_title: "Přidat do Zápisníku",
    nb_add_word_label: "Slovo nebo věta",
    nb_add_word_ph: "Např. Estoy despierto",
    nb_add_meaning_label: "Překlad / význam (volitelné)",
    nb_add_meaning_ph: "Nech prázdné pro automatický překlad",
    nb_add_meaning_hint: "Pokud zůstane prázdné, přeloží se do aktivního jazyka podpory.",
    nb_add_cat_label: "Kategorie / štítek (volitelné)",
    nb_add_cat_ph: "Slovíčko, Věta, Sloveso...",
    nb_add_to_srs: "Odeslat také do Opakování",
    nb_add_save: "Uložit",
    nb_add_saving: "Ukládám...",
    nb_add_empty_err: "Zadej slovo nebo větu.",
    nb_add_dup: "Už je v tvém Zápisníku",
    nb_add_ok: "Uloženo do Zápisníku",
    nb_add_ok_pending: "Uloženo (čeká na překlad)",
    nb_pending_label: "Čeká na překlad",
    nb_pending_banner: "{n} položek bez překladu do {lang}",
    nb_translate_batch_btn: "Přeložit čekající ({n})",
    nb_translating_btn: "Překládám...",
    nb_translate_one_btn: "Přeložit do {lang}",
    nb_translate_done: "Překlady aktualizovány ({n})",
    nb_translate_err: "Teď se nepodařilo přeložit",
    nb_delete_btn: "Smazat",
    nb_delete_ok: "Odebráno ze Zápisníku",
    btn_retake_placement: "Zopakovat rozřazovací test",
    placement_est_level: "Odhadovaná úroveň: {level}",
    placement_cat_vocab: "Slovíčka",
    placement_cat_grammar: "Gramatika",
    placement_cat_translation: "Překlad",
    placement_rec_summary: "Doporučená jednotka: {unit} ({hits}/{total} správně).",
    placement_safe_note: "Po použití se přeskočená slova, slovesa a spojky uloží do Zápisníku, aniž by zahltily Opakování.",
    placement_btn_apply: "Použít doporučenou jednotku",
    placement_btn_keep: "Ponechat aktuální pozici",
    placement_applied_toast: "Trasa nastavena na {unit}",
    placement_dont_know: "Nevím",
    placement_skipped_header: "Jdeme na další",
    placement_large_jump_srs_note: "Protože jsi přeskočil hodně jednotek, slova se uložila do Zápisníku, aniž by zahltila Opakování.",
    placement_large_jump_add_srs_btn: "Přidat také do Opakování (Box 2)",
    placement_large_jump_srs_added: "Do Opakování (Box 2) přidáno {w} karet",
    placement_ceiling_tag: "strop kurzu",
    placement_ceiling_summary: "Současný obsah kurzu už zvládáš ({hits}/{total}). Doporučujeme nejpokročilejší dostupnou jednotku: {unit}."
  },
  fr: {
    tab_path: "Parcours",
    tab_notebook: "Carnet",
    tab_write: "Écrire",
    tab_review: "Révision",
    loading_lesson: "Chargement de la leçon...",
    btn_hint: "Indice",
    btn_listen: "Écouter",
    btn_slow: "Lent",
    wb_hint: "Ordonne les tuiles",
    wb_clear: "Effacer",
    ph_write_here: "Écris ici...",
    btn_mic: "Appuyer pour parler",
    mic_ready: "Appuie sur le micro pour prononcer",
    mic_unavailable: "Microphone indisponible.",
    btn_check: "Vérifier",
    native_label: "Natif :",
    btn_continue: "Continuer",
    ph_chat: "Écris ou parle...",
    btn_send: "Envoyer",
    btn_finish_lesson: "Terminer la leçon",
    nb_vocab: "Vocabulaire",
    nb_grammar: "Verbes et règles",
    nb_connectors: "Connecteurs",
    ph_search: "Chercher un mot ou un sens...",
    filter_all: "Tous",
    filter_weak: "Fragiles",
    filter_mastered: "Maîtrisés",
    btn_reset_progress: "Réinitialiser la progression",
    guide_title: "Guide de l'unité",
    settings_title: "Paramètres",
    lbl_ui_lang: "Langue de l'interface",
    immersion_modal_title: "Langue des traductions",
    immersion_modal_desc: "Dans quelle langue veux-tu afficher les traductions et explications de ce cours ?",
    immersion_badge: "Traductions : {lang}",
    immersion_change_aria: "Changer la langue des traductions",
    lbl_theme: "Apparence",
    theme_dark: "Mode sombre",
    theme_light: "Mode clair",
    lbl_tts_voice: "Voix de lecture de l'appareil",
    auto_voice: "Automatique",
    lbl_sfx: "Effets sonores",
    lbl_backup: "Sauvegarde",
    btn_export: "Exporter",
    btn_import: "Importer",
    lbl_ai_tutor: "Tuteur IA (Optionnel · Google AI Studio)",
    desc_ai_tutor: "Active-le pour évaluer les phrases libres, discuter et traduire le contenu.",
    btn_disable_ai: "Désactiver l'IA",
    btn_save: "Enregistrer",
    saved_ok: "Enregistré",
    btn_cancel: "Annuler",
    btn_accept: "Confirmer",
    btn_close: "Fermer",
    btn_exit: "Quitter",
    btn_guide: "Guide",
    btn_view_guide: "Voir le guide",
    btn_mute_audio: "Couper le son",
    btn_disable_mic: "Désactiver le micro",
    btn_test_voice: "Tester la voix",
    confirm_title: "Confirmer",
    aria_target_lang: "Langue cible",
    aria_streak_cal: "Calendrier de série",
    aria_built_sentence: "Phrase construite",
    aria_word_pool: "Tuiles disponibles",
    aria_mic: "Microphone",
    aria_prev_month: "Mois précédent",
    aria_next_month: "Mois suivant",
    skip_stage: "Passer la phase",
    skip_unit: "Passer",
    start_node: "DÉMARRER",
    round_badge: "Série {a}/{b}",
    continue_lesson_btn: "Continuer",
    start_lesson_btn: "Commencer",
    unit_completed_badge: "Terminée",
    unit_active_badge: "En cours",
    unit_locked_badge: "Verrouillée",
    toggle_expand_nodes: "Voir les blocs",
    toggle_collapse_nodes: "Masquer les blocs",
    goal_today: "Objectif du jour : {a}/{b}",
    day_one: "jour",
    day_many: "jours",
    streak_title: "Série · {days}",
    streak_best: "Meilleure série : {days}",
    btn_force_update: "Mettre à jour l'app",
    active_words: "Actifs :",
    mastered_words: "maîtrisés",
    offline_ready: "Cours enregistré",
    offline_save: "Enregistrer le cours",
    offline_update: "Mettre à jour le cours",
    local_mode: "Mode local",
    err_connection: "Pas de connexion pour le moment.",
    err_cache_unsupported: "Stockage local indisponible.",
    err_save_course: "Impossible d'enregistrer le cours.",
    err_load_catalog: "Impossible de charger le catalogue des cours.",
    err_load_index: "Impossible de charger l'index de cette langue.",
    btn_next: "Suivant",
    srs_up_to_date: "Tu es à jour",
    srs_practice_all: "Réviser en avance ({n})",
    srs_empty: "Aucune carte en révision pour l'instant. Termine le premier bloc pour commencer.",
    srs_session_done: "Révision terminée",
    srs_remaining_due: "Il reste {n} carte(s) à renforcer.",
    srs_review_remaining: "Réviser le reste ({n})",
    srs_reviewed_count: "Révisées",
    nb_empty_vocab: "Les nouveaux mots de cette langue apparaîtront ici.",
    nb_empty_filter: "Aucun mot pour ce filtre.",
    nb_empty_grammar: "Les verbes et règles de cette langue apparaîtront ici.",
    nb_empty_connectors: "Aucun connecteur débloqué pour le moment.",
    drill_weak_btn: "Pratiquer ces {n} mots fragiles",
    drill_verbs_btn: "Pratiquer ces verbes",
    box_label: "Boîte {n}",
    exact_ok: "Exact",
    almost_ok: "Presque · petite faute",
    almost_accents: "Presque · vérifie les accents",
    almost_accents_retry: "Vérifie les accents (à refaire)",
    review_points: "Vérifie ces points",
    rule_summary: "Voir la règle grammaticale",
    rule_formula: "Formule",
    rule_exception: "Attention",
    node_completed_title: "Bloc terminé",
    placement_passed_title: "Test réussi",
    placement_passed_desc: "{u} unité(s) débloquée(s) et {w} mots enregistrés dans ton Carnet (Boîte 2).",
    placement_failed_title: "Presque !",
    placement_failed_desc: "Il te faut au moins {min}/{total} bonnes réponses pour passer. Réessaie ou révise les unités précédentes.",
    placement_retry: "Réessayer le test",
    placement_unavailable: "Pas assez d'exercices pour ce test.",
    course_switcher_title: "Changer de cours",
    btn_change_course: "Changer",
    course_active_badge: "Actif",
    course_progress_label: "Progression",
    onboarding_badge: "Test de niveau",
    onboarding_title: "Tu connais déjà un peu le {lang} ?",
    onboarding_desc: "Fais un test optionnel de {n} questions pour démarrer au bon niveau, ou commence depuis le début.",
    onboarding_start: "Évaluer mon niveau",
    onboarding_skip: "Commencer à l'Unité 1",
    initial_placement_title: "Niveau estimé prêt",
    initial_placement_from_u1: "Nous te conseillons de commencer à l'Unité 1 pour bâtir des bases solides.",
    initial_placement_unlocked: "Tu commenceras à {unit}. {u} unités précédentes débloquées et {w} mots enregistrés dans ton Carnet (Boîte 2).",
    back_to_path: "Retour au Parcours",
    next_round_btn: "Série suivante ({a}/{b})",
    next_node_btn: "Bloc suivant : {title}",
    nb_show_more: "Afficher plus ({n} restants)",
    course_stat_words: "{n} mots",
    course_stat_nodes: "{n} blocs",
    course_stat_due: "{n} à réviser",
    course_stat_new: "Non commencé",
    diacritics_aria: "Caractères spéciaux ({lang})",
    stat_accuracy: "Précision",
    stat_rounds: "Séries",
    stat_new: "Nouveaux",
    badge_exercise: "Exercice",
    badge_match: "Associer",
    badge_match_audio: "Associer · Audio",
    badge_order: "Ordonner la phrase",
    badge_new_word: "Nouveau mot",
    badge_listen: "Écoute",
    badge_verb: "Conjuguer",
    badge_cloze: "Compléter",
    badge_transform: "Transformation",
    badge_burst: "Rafale verbale",
    badge_produce: "Produire une phrase",
    badge_translate: "Traduire",
    badge_dictation: "Dictée",
    badge_speak: "Prononcer",
    badge_build: "Construire",
    badge_retry: "Révision",
    prompt_match_text: "Associe chaque mot à sa signification :",
    prompt_match_audio: "Écoute chaque audio et associe-le au mot écrit :",
    prompt_listen_choose: "Écoute et choisis la bonne signification :",
    prompt_order_in: "Ordonne en {lang} :",
    prompt_express_in: "Exprime-le en {lang} :",
    prompt_translate_base: "Traduis en français :",
    prompt_listen_write: "Écoute et écris en {lang} :",
    prompt_read_speak: "Lis et répète à voix haute :",
    prompt_translate_to: "Traduis en {lang} :",
    prompt_produce_in: "Produis en {lang} :",
    node_bloque_1: "Bloc 1 · Base",
    node_bloque_2: "Bloc 2 · Structures",
    node_bloque_3: "Bloc 3 · Connexion",
    node_contexto: "Fluidité et Voix",
    node_conversacion: "Dialogue pratique",
    ai_needed_i18n: "Active ta clé API dans Paramètres pour traduire aussi le contenu du cours.",
    translating_content: "Traduction du contenu...",
    write_title: "Écriture libre",
    write_level_label: "Niveau",
    write_level_auto: "Auto",
    write_placeholder: "Écris en {lang} sur ta journée, un projet ou une anecdote...",
    write_camera_btn: "Prendre une photo",
    write_camera_short: "Caméra",
    write_gallery_btn: "Choisir dans la galerie",
    write_gallery_short: "Galerie",
    write_photo_btn: "Importer une photo manuscrite",
    write_photo_short: "Photo",
    write_photo_remove: "Retirer la photo",
    write_photo_ready: "Photo prête ({kb} Ko)",
    write_photo_compressing: "Optimisation de la photo...",
    write_photo_error: "Impossible de lire cette image. Essaie une autre photo.",
    write_clear: "Effacer",
    write_btn_correct: "Corriger",
    write_btn_loading: "Analyse en cours...",
    write_empty_warn: "Écris quelque chose ou importe d'abord une photo.",
    write_words_one: "{n} mot",
    write_words_few: "{n} mots",
    write_words_many: "{n} mots",
    write_detected_level: "Niveau estimé : {level}",
    write_transcribed_title: "Texte transcrit de la photo",
    write_strengths_title: "Points forts",
    write_corrections_title: "Corrections clés",
    write_no_errors: "Bravo ! Aucune erreur notable dans ce texte.",
    write_polished_title: "Version naturelle améliorée",
    write_cat_calque: "Calque",
    write_cat_syntax: "Syntaxe",
    write_cat_grammar: "Grammaire",
    write_btn_copy: "Copier",
    write_copied: "Copié dans le presse-papiers",
    write_err_network: "Pas de connexion Internet. Vérifie ton réseau et réessaie.",
    write_err_rate_limit: "Trop de requêtes (429). Patiente quelques secondes et réessaie.",
    write_err_unavailable: "Le tuteur IA est temporairement surchargé (503). Réessaie dans un instant.",
    write_err_max_tokens: "La réponse a été tronquée par sa longueur. Essaie un texte un peu plus court.",
    write_err_invalid_json: "L'IA a renvoyé un format inattendu. Réessaie.",
    write_err_generic: "Impossible de terminer la correction. Réessaie.",
    write_history_btn: "Historique",
    write_history_empty: "Aucune correction enregistrée dans ce cours pour le moment.",
    write_history_delete: "Supprimer l'entrée",
    write_followup_title: "Des questions sur cette correction ?",
    write_followup_hint: "Demande la différence entre deux mots, l'ordre de la phrase ou une tournure plus naturelle.",
    write_followup_ph: "Pose ta question...",
    write_followup_send: "Demander",
    write_followup_thinking: "Réflexion...",
    write_save_notebook: "Carnet",
    write_saved_notebook_badge: "Dans le Carnet",
    write_send_srs: "Révision",
    write_saved_srs_badge: "En Révision",
    write_toast_notebook_ok: "Ajouté au Carnet",
    write_toast_notebook_dup: "Déjà dans ton Carnet",
    write_toast_srs_ok: "Ajouté à la Révision",
    write_toast_srs_dup: "Déjà dans ta file de Révision",
    write_note_punct: "Ponctuation",
    write_note_diacritic: "Accent / diacritique",
    write_note_case: "Majuscule / minuscule",
    write_note_style_ok: "Sans erreur · nuance naturelle",
    btn_clear_cache_reload: "Vider le cache et recharger",
    tab_talk: "Parler",
    talk_title: "Parler avec l'IA",
    talk_clear_btn: "Nouvelle discussion",
    talk_scenario_label: "Scénario",
    talk_scen_free: "Libre",
    talk_scen_cafe: "Café",
    talk_scen_intro: "Présentation",
    talk_scen_debate: "Court débat",
    talk_mic_start: "Parler",
    talk_mic_stop: "Arrêter",
    talk_mic_lang_prefix: "Micro",
    talk_stt_unsupported: "La dictée vocale n'est pas prise en charge ; écrivez normalement.",
    talk_stt_listening: "Écoute en cours...",
    talk_placeholder: "Écrivez ou dictez en {lang}...",
    talk_send: "Envoyer",
    talk_thinking: "Réflexion...",
    talk_empty_hint: "Pratiquez une vraie conversation en {lang}. Écrivez ou touchez Parler pour commencer.",
    talk_starter_btn: "Laisser l'IA commencer",
    talk_action_listen: "Écouter",
    talk_action_slow: "Lent",
    talk_action_translate: "Traduire / Expliquer",
    talk_action_hide_tr: "Masquer l'aide",
    talk_action_translating: "Traduction...",
    talk_action_notebook: "+ Carnet",
    talk_action_srs: "+ Révision",
    more_options: "Plus d'options",
    talk_correct_on: "Corrections : ON",
    talk_correct_off: "Corrections : OFF",
    talk_correction_pill: "Suggestion",
    talk_action_deep_write: "Analyser en détail dans Écrire",
    talk_saved_nb_label: "✓ Dans le Carnet",
    talk_saved_srs_label: "✓ Déjà en Révision",
    talk_stt_perm_err: "Accès au micro refusé",
    talk_toast_cleared: "Conversation réinitialisée",
    talk_toast_notebook_ok: "Phrase enregistrée dans le Carnet",
    talk_toast_notebook_dup: "Déjà dans votre Carnet",
    talk_toast_srs_ok: "Phrase envoyée en Révision",
    talk_toast_srs_dup: "Déjà dans votre Révision",
    tab_practice: "Pratiquer",
    practice_write_sub: "Rédaction, photo et correction IA",
    practice_talk_sub: "Chat multi-tour et voix avec l'IA",
    nb_add_btn: "+ Ajouter",
    nb_add_modal_title: "Ajouter au Carnet",
    nb_add_word_label: "Mot ou phrase",
    nb_add_word_ph: "Ex. Estoy despierto",
    nb_add_meaning_label: "Traduction / sens (facultatif)",
    nb_add_meaning_ph: "Laissez vide pour traduire automatiquement",
    nb_add_meaning_hint: "Si laissé vide, sera traduit dans votre langue d'appui active.",
    nb_add_cat_label: "Catégorie / étiquette (facultatif)",
    nb_add_cat_ph: "Vocabulaire, Phrase, Verbe...",
    nb_add_to_srs: "Envoyer aussi en Révision",
    nb_add_save: "Enregistrer",
    nb_add_saving: "Enregistrement...",
    nb_add_empty_err: "Saisissez un mot ou une phrase.",
    nb_add_dup: "Déjà dans votre Carnet",
    nb_add_ok: "Enregistré dans votre Carnet",
    nb_add_ok_pending: "Enregistré (traduction en attente)",
    nb_pending_label: "Traduction en attente",
    nb_pending_banner: "{n} entrée(s) sans traduction en {lang}",
    nb_translate_batch_btn: "Traduire en attente ({n})",
    nb_translating_btn: "Traduction...",
    nb_translate_one_btn: "Traduire en {lang}",
    nb_translate_done: "Traductions mises à jour ({n})",
    nb_translate_err: "Impossible de traduire pour le moment",
    nb_delete_btn: "Supprimer",
    nb_delete_ok: "Supprimé du Carnet",
    btn_retake_placement: "Refaire le test de niveau",
    placement_est_level: "Niveau estimé : {level}",
    placement_cat_vocab: "Vocabulaire",
    placement_cat_grammar: "Grammaire",
    placement_cat_translation: "Traduction",
    placement_rec_summary: "Unité recommandée : {unit} ({hits}/{total} réussites).",
    placement_safe_note: "En appliquant, les mots, verbes et connecteurs sautés seront enregistrés dans ton Carnet sans surcharger la Révision.",
    placement_btn_apply: "Appliquer l'unité recommandée",
    placement_btn_keep: "Garder ma position actuelle",
    placement_applied_toast: "Parcours mis à jour vers {unit}",
    placement_dont_know: "Je ne sais pas",
    placement_skipped_header: "On passe à la suivante",
    placement_large_jump_srs_note: "Comme tu as sauté beaucoup d'unités, les mots ont été enregistrés dans ton Carnet sans surcharger la Révision.",
    placement_large_jump_add_srs_btn: "Ajouter aussi à la Révision (Boîte 2)",
    placement_large_jump_srs_added: "{w} cartes ajoutées à la Révision (Boîte 2)",
    placement_ceiling_tag: "plafond du cours",
    placement_ceiling_summary: "Tu maîtrises déjà le contenu actuel du cours ({hits}/{total}). Nous te plaçons sur l'unité la plus avancée disponible : {unit}."
  }
};

const COURSE_LANG_NAMES = {
  es: { es: "Español", en: "Spanish", fr: "Espagnol", cs: "Španělština" },
  en: { es: "Inglés", en: "English", fr: "Anglais", cs: "Angličtina" },
  cs: { es: "Checo", en: "Czech", fr: "Tchèque", cs: "Čeština" },
  fr: { es: "Francés", en: "French", fr: "Français", cs: "Francouzština" },
  de: { es: "Alemán", en: "German", fr: "Allemand", cs: "Němčina" },
  it: { es: "Italiano", en: "Italian", fr: "Italien", cs: "Italština" },
  pt: { es: "Portugués", en: "Portuguese", fr: "Portugais", cs: "Portugalština" }
};

const GRAMMAR_META_I18N = {
  "presente": { es: "Presente", en: "Present", fr: "Présent", cs: "Přítomný čas" },
  "present": { es: "Presente", en: "Present", fr: "Présent", cs: "Přítomný čas" },
  "pasado": { es: "Pasado", en: "Past", fr: "Passé", cs: "Minulý čas" },
  "past": { es: "Pasado", en: "Past", fr: "Passé", cs: "Minulý čas" },
  "futuro": { es: "Futuro", en: "Future", fr: "Futur", cs: "Budoucí čas" },
  "future": { es: "Futuro", en: "Future", fr: "Futur", cs: "Budoucí čas" },
  "sustantivo": { es: "Sustantivo", en: "Noun", fr: "Nom", cs: "Podstatné jméno" },
  "noun": { es: "Sustantivo", en: "Noun", fr: "Nom", cs: "Podstatné jméno" },
  "verbo": { es: "Verbo", en: "Verb", fr: "Verbe", cs: "Sloveso" },
  "verb": { es: "Verbo", en: "Verb", fr: "Verbe", cs: "Sloveso" },
  "adjetivo": { es: "Adjetivo", en: "Adjective", fr: "Adjectif", cs: "Přídavné jméno" },
  "adjective": { es: "Adjetivo", en: "Adjective", fr: "Adjectif", cs: "Přídavné jméno" },
  "adverbio": { es: "Adverbio", en: "Adverb", fr: "Adverbe", cs: "Příslovce" },
  "adverb": { es: "Adverbio", en: "Adverb", fr: "Adverbe", cs: "Příslovce" },
  "preposición": { es: "Preposición", en: "Preposition", fr: "Préposition", cs: "Předložka" },
  "preposition": { es: "Preposición", en: "Preposition", fr: "Préposition", cs: "Předložka" },
  "conector": { es: "Conector", en: "Connector", fr: "Connecteur", cs: "Spojka" },
  "connector": { es: "Conector", en: "Connector", fr: "Connecteur", cs: "Spojka" },
  "pronombre": { es: "Pronombre", en: "Pronoun", fr: "Pronom", cs: "Zájmeno" },
  "pronoun": { es: "Pronombre", en: "Pronoun", fr: "Pronom", cs: "Zájmeno" },
  "artículo": { es: "Artículo", en: "Article", fr: "Article", cs: "Člen" },
  "article": { es: "Artículo", en: "Article", fr: "Article", cs: "Člen" },
  "determinante": { es: "Determinante", en: "Determiner", fr: "Déterminant", cs: "Determinant" },
  "determiner": { es: "Determinante", en: "Determiner", fr: "Déterminant", cs: "Determinant" },
  "expresión": { es: "Expresión", en: "Expression", fr: "Expression", cs: "Výraz" },
  "expression": { es: "Expresión", en: "Expression", fr: "Expression", cs: "Výraz" },
  "saludo": { es: "Saludo", en: "Greeting", fr: "Salutation", cs: "Pozdrav" },
  "greeting": { es: "Saludo", en: "Greeting", fr: "Salutation", cs: "Pozdrav" },
  "cortesía": { es: "Cortesía", en: "Politeness", fr: "Politesse", cs: "Zdvořilost" },
  "politeness": { es: "Cortesía", en: "Politeness", fr: "Politesse", cs: "Zdvořilost" },
  "vocabulario": { es: "Vocabulario", en: "Vocabulary", fr: "Vocabulaire", cs: "Slovíčko" },
  "vocabulary": { es: "Vocabulario", en: "Vocabulary", fr: "Vocabulaire", cs: "Slovíčko" },
  "descubierta": { es: "Descubierta", en: "Discovered", fr: "Découvert", cs: "Objeveno" },
  "discovered": { es: "Descubierta", en: "Discovered", fr: "Découvert", cs: "Objeveno" }
};

const PERSON_GLOSS_I18N = {
  "yo": { es: "yo", en: "I", fr: "je", cs: "já" },
  "i": { es: "yo", en: "I", fr: "je", cs: "já" },
  "tú/usted": { es: "tú/usted", en: "you", fr: "tu/vous", cs: "ty/vy" },
  "you": { es: "tú", en: "you", fr: "tu", cs: "ty" },
  "tú": { es: "tú", en: "you", fr: "tu", cs: "ty" },
  "él": { es: "él", en: "he", fr: "il", cs: "on" },
  "he": { es: "él", en: "he", fr: "il", cs: "on" },
  "ella": { es: "ella", en: "she", fr: "elle", cs: "ona" },
  "she": { es: "ella", en: "she", fr: "elle", cs: "ona" },
  "he/she/you formal": { es: "él/ella/usted", en: "he/she/you formal", fr: "il/elle/vous", cs: "on/ona/vy" },
  "ello/cosa": { es: "ello/cosa", en: "it", fr: "cela", cs: "to/ono" },
  "nosotros": { es: "nosotros", en: "we", fr: "nous", cs: "my" },
  "we": { es: "nosotros", en: "we", fr: "nous", cs: "my" },
  "vosotros": { es: "vosotros", en: "you pl.", fr: "vous", cs: "vy" },
  "you pl.": { es: "vosotros", en: "you pl.", fr: "vous", cs: "vy" },
  "ellos": { es: "ellos", en: "they", fr: "ils", cs: "oni" },
  "ellos/ellas": { es: "ellos/ellas", en: "they", fr: "ils/elles", cs: "oni/ony" },
  "they/you pl. formal": { es: "ellos/ellas/ustedes", en: "they/you pl.", fr: "ils/elles/vous", cs: "oni/ony/vy" }
};

const SRS_FALLBACKS_BY_UI = {
  es: {
    sentences: ["Hoy hace buen tiempo.", "Necesito un poco de agua.", "Ella trabaja en una oficina.", "No estoy cansado hoy.", "¿De dónde eres tú?", "Me gusta mucho esta ciudad."],
    words: ["agua", "café", "tiempo", "trabajar", "necesitar", "hoy", "cerca", "amigo"]
  },
  en: {
    sentences: ["The weather is nice today.", "I need some water.", "She works in an office.", "I am not tired today.", "Where are you from?", "I really like this city."],
    words: ["water", "coffee", "time", "to work", "to need", "today", "near", "friend"]
  },
  fr: {
    sentences: ["Il fait beau aujourd'hui.", "J'ai besoin d'un peu d'eau.", "Elle travaille dans un bureau.", "Je ne suis pas fatigué aujourd'hui.", "D'où viens-tu ?", "J'aime beaucoup cette ville."],
    words: ["eau", "café", "temps", "travailler", "avoir besoin", "aujourd'hui", "près", "ami"]
  },
  cs: {
    sentences: ["Dnes je hezké počasí.", "Potřebuji trochu vody.", "Pracuje v kanceláři.", "Dnes nejsem unavený.", "Odkud jsi?", "Toto město se mi moc líbí."],
    words: ["voda", "káva", "čas", "pracovat", "potřebovat", "dnes", "blízko", "přítel"]
  }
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

const SRS_INSTRUCTION_PREFIX = /^(convierte|cambia|conjuga|transforma|pasa|escribe|exprésalo|completa)\b/i;

const COMMON_GLOSSARIES_BY_LANG = {
  en: {
    "in": { traduccion: "en / dentro de", ipa: "/ɪn/", aprox: "in", categoria: "Preposición", ejemplo: "I live in Spain.", ejemplo_es: "Vivo en España." },
    "on": { traduccion: "en / sobre", ipa: "/ɒn/", aprox: "on", categoria: "Preposición", ejemplo: "The book is on the table.", ejemplo_es: "El libro está sobre la mesa." },
    "at": { traduccion: "en / a", ipa: "/æt/", aprox: "at", categoria: "Preposición", ejemplo: "I am at home.", ejemplo_es: "Estoy en casa." },
    "to": { traduccion: "a / hacia", ipa: "/tuː/", aprox: "tu", categoria: "Preposición", ejemplo: "Nice to meet you.", ejemplo_es: "Mucho gusto en conocerte." },
    "for": { traduccion: "para / por", ipa: "/fɔː/", aprox: "for", categoria: "Preposición", ejemplo: "This is for you.", ejemplo_es: "Esto es para ti." },
    "with": { traduccion: "con", ipa: "/wɪð/", aprox: "uid", categoria: "Preposición", ejemplo: "I am with my friend.", ejemplo_es: "Estoy con mi amigo." },
    "without": { traduccion: "sin", ipa: "/wɪˈðaʊt/", aprox: "uidaut", categoria: "Preposición", ejemplo: "Coffee without sugar, please.", ejemplo_es: "Café sin azúcar, por favor." },
    "of": { traduccion: "de", ipa: "/ɒv/", aprox: "ov", categoria: "Preposición", ejemplo: "A cup of tea.", ejemplo_es: "Una taza de té." },
    "from": { traduccion: "de / desde", ipa: "/frɒm/", aprox: "from", categoria: "Preposición", ejemplo: "I am from Spain.", ejemplo_es: "Soy de España." },
    "and": { traduccion: "y", ipa: "/ænd/", aprox: "and", categoria: "Conector", ejemplo: "You and I are friends.", ejemplo_es: "Tú y yo somos amigos." },
    "but": { traduccion: "pero", ipa: "/bʌt/", aprox: "bat", categoria: "Conector", ejemplo: "I am tired, but happy.", ejemplo_es: "Estoy cansado, pero feliz." },
    "or": { traduccion: "o", ipa: "/ɔː/", aprox: "or", categoria: "Conector", ejemplo: "Tea or coffee?", ejemplo_es: "¿Té o café?" },
    "so": { traduccion: "así que / tan", ipa: "/səʊ/", aprox: "sou", categoria: "Conector", ejemplo: "It is cold, so I stay home.", ejemplo_es: "Hace frío, así que me quedo en casa." },
    "because": { traduccion: "porque", ipa: "/bɪˈkɒz/", aprox: "bikoz", categoria: "Conector", ejemplo: "I study because I like it.", ejemplo_es: "Estudio porque me gusta." },
    "if": { traduccion: "si", ipa: "/ɪf/", aprox: "if", categoria: "Conector", ejemplo: "Call me if you need help.", ejemplo_es: "Llámame si necesitas ayuda." },
    "when": { traduccion: "cuando / cuándo", ipa: "/wen/", aprox: "uen", categoria: "Conector", ejemplo: "When are you free?", ejemplo_es: "¿Cuándo estás libre?" },
    "where": { traduccion: "donde / dónde", ipa: "/weə/", aprox: "uea", categoria: "Adverbio", ejemplo: "Where are you from?", ejemplo_es: "¿De dónde eres?" },
    "what": { traduccion: "qué / lo que", ipa: "/wɒt/", aprox: "uot", categoria: "Pronombre", ejemplo: "What is your name?", ejemplo_es: "¿Cómo te llamas?" },
    "who": { traduccion: "quién", ipa: "/huː/", aprox: "ju", categoria: "Pronombre", ejemplo: "Who is he?", ejemplo_es: "¿Quién es él?" },
    "why": { traduccion: "por qué", ipa: "/waɪ/", aprox: "uai", categoria: "Adverbio", ejemplo: "Why are you tired?", ejemplo_es: "¿Por qué estás cansado?" },
    "how": { traduccion: "cómo", ipa: "/haʊ/", aprox: "jau", categoria: "Adverbio", ejemplo: "How are you?", ejemplo_es: "¿Cómo estás?" },
    "a": { traduccion: "un / una", ipa: "/ə/", aprox: "a", categoria: "Artículo", ejemplo: "It is a nice day.", ejemplo_es: "Es un buen día." },
    "an": { traduccion: "un / una", ipa: "/æn/", aprox: "an", categoria: "Artículo", ejemplo: "She is an engineer.", ejemplo_es: "Ella es ingeniera." },
    "the": { traduccion: "el / la / los / las", ipa: "/ðə/", aprox: "de", categoria: "Artículo", ejemplo: "The city is very big.", ejemplo_es: "La ciudad es muy grande." },
    "my": { traduccion: "mi / mis", ipa: "/maɪ/", aprox: "mai", categoria: "Determinante", ejemplo: "My name is Luis.", ejemplo_es: "Mi nombre es Luis." },
    "your": { traduccion: "tu / tus", ipa: "/jɔː/", aprox: "yor", categoria: "Determinante", ejemplo: "What is your name?", ejemplo_es: "¿Cuál es tu nombre?" },
    "his": { traduccion: "su (de él)", ipa: "/hɪz/", aprox: "jis", categoria: "Determinante", ejemplo: "His brother is here.", ejemplo_es: "Su hermano está aquí." },
    "her": { traduccion: "su (de ella)", ipa: "/hɜː/", aprox: "jer", categoria: "Determinante", ejemplo: "Her city is Madrid.", ejemplo_es: "Su ciudad es Madrid." },
    "our": { traduccion: "nuestro / nuestra", ipa: "/aʊə/", aprox: "aua", categoria: "Determinante", ejemplo: "Our house is small.", ejemplo_es: "Nuestra casa es pequeña." },
    "their": { traduccion: "su (de ellos)", ipa: "/ðeə/", aprox: "dea", categoria: "Determinante", ejemplo: "Their car is new.", ejemplo_es: "Su coche es nuevo." },
    "today": { traduccion: "hoy", ipa: "/təˈdeɪ/", aprox: "tudei", categoria: "Adverbio", ejemplo: "I am busy today.", ejemplo_es: "Estoy ocupado hoy." },
    "tomorrow": { traduccion: "mañana", ipa: "/təˈmɒrəʊ/", aprox: "tumorou", categoria: "Adverbio", ejemplo: "See you tomorrow!", ejemplo_es: "¡Hasta mañana!" },
    "yesterday": { traduccion: "ayer", ipa: "/ˈjestədeɪ/", aprox: "yesterdei", categoria: "Adverbio", ejemplo: "I was tired yesterday.", ejemplo_es: "Estaba cansado ayer." },
    "now": { traduccion: "ahora", ipa: "/naʊ/", aprox: "nau", categoria: "Adverbio", ejemplo: "I am ready now.", ejemplo_es: "Estoy listo ahora." },
    "here": { traduccion: "aquí", ipa: "/hɪə/", aprox: "jia", categoria: "Adverbio", ejemplo: "Come here, please.", ejemplo_es: "Ven aquí, por favor." },
    "there": { traduccion: "allí / ahí", ipa: "/ðeə/", aprox: "dea", categoria: "Adverbio", ejemplo: "My friend is there.", ejemplo_es: "Mi amigo está allí." },
    "very": { traduccion: "muy", ipa: "/ˈveri/", aprox: "veri", categoria: "Adverbio", ejemplo: "It is very good.", ejemplo_es: "Es muy bueno." },
    "really": { traduccion: "realmente / muy", ipa: "/ˈrɪəli/", aprox: "riali", categoria: "Adverbio", ejemplo: "It is really nice.", ejemplo_es: "Es realmente agradable." },
    "always": { traduccion: "siempre", ipa: "/ˈɔːlweɪz/", aprox: "olueis", categoria: "Adverbio", ejemplo: "She is always happy.", ejemplo_es: "Ella siempre está feliz." },
    "never": { traduccion: "nunca", ipa: "/ˈnevə/", aprox: "neva", categoria: "Adverbio", ejemplo: "I am never late.", ejemplo_es: "Nunca llego tarde." },
    "sometimes": { traduccion: "a veces", ipa: "/ˈsʌmtaɪmz/", aprox: "samtaims", categoria: "Adverbio", ejemplo: "Sometimes I work from home.", ejemplo_es: "A veces trabajo desde casa." },
    "often": { traduccion: "a menudo", ipa: "/ˈɒfn/", aprox: "ofen", categoria: "Adverbio", ejemplo: "We often study together.", ejemplo_es: "A menudo estudiamos juntos." }
  },
  
  cs: {
    "já": { traduccion: "yo", ipa: "/jaː/", aprox: "yaa", categoria: "Pronombre" },
    "ty": { traduccion: "tú", ipa: "/tɪ/", aprox: "ti", categoria: "Pronombre" },
    "on": { traduccion: "él", ipa: "/on/", aprox: "on", categoria: "Pronombre" },
    "ona": { traduccion: "ella", ipa: "/ona/", aprox: "ona", categoria: "Pronombre" },
    "my": { traduccion: "nosotros", ipa: "/mɪ/", aprox: "mi", categoria: "Pronombre" },
    "vy": { traduccion: "vosotros / usted", ipa: "/vɪ/", aprox: "vi", categoria: "Pronombre" },
    "oni": { traduccion: "ellos", ipa: "/oɲɪ/", aprox: "oñi", categoria: "Pronombre" },
    "se": { traduccion: "se / te / me (reflexivo)", ipa: "/sɛ/", aprox: "se", categoria: "Pronombre" },
    "z": { traduccion: "de (origen)", ipa: "/z/", aprox: "z", categoria: "Preposición" },
    "ze": { traduccion: "de (origen, antes de s/z/š/ž)", ipa: "/zɛ/", aprox: "ze", categoria: "Preposición" },
    "v": { traduccion: "en", ipa: "/v/", aprox: "v", categoria: "Preposición" },
    "ve": { traduccion: "en (antes de v/f)", ipa: "/vɛ/", aprox: "ve", categoria: "Preposición" },
    "a": { traduccion: "y", ipa: "/a/", aprox: "a", categoria: "Conector" },
    "jak": { traduccion: "cómo", ipa: "/jak/", aprox: "yak", categoria: "Adverbio" },
    "máš": { traduccion: "tienes / estás (en 'jak se máš')", ipa: "/maːʃ/", aprox: "maash", categoria: "Verbo" }
  },
  fr: {
    "je": { traduccion: "yo", ipa: "/ʒə/", aprox: "zhe", categoria: "Pronombre" },
    "tu": { traduccion: "tú", ipa: "/ty/", aprox: "tü", categoria: "Pronombre" },
    "il": { traduccion: "él", ipa: "/il/", aprox: "il", categoria: "Pronombre" },
    "elle": { traduccion: "ella", ipa: "/ɛl/", aprox: "el", categoria: "Pronombre" },
    "on": { traduccion: "se / nosotros (coloquial)", ipa: "/ɔ̃/", aprox: "on", categoria: "Pronombre" },
    "nous": { traduccion: "nosotros", ipa: "/nu/", aprox: "nu", categoria: "Pronombre" },
    "vous": { traduccion: "usted / vosotros", ipa: "/vu/", aprox: "vu", categoria: "Pronombre" },
    "ils": { traduccion: "ellos", ipa: "/il/", aprox: "il", categoria: "Pronombre" },
    "elles": { traduccion: "ellas", ipa: "/ɛl/", aprox: "el", categoria: "Pronombre" },
    "le": { traduccion: "el", ipa: "/lə/", aprox: "le", categoria: "Artículo" },
    "la": { traduccion: "la", ipa: "/la/", aprox: "la", categoria: "Artículo" },
    "les": { traduccion: "los / las", ipa: "/le/", aprox: "le", categoria: "Artículo" },
    "un": { traduccion: "un", ipa: "/œ̃/", aprox: "an", categoria: "Artículo" },
    "une": { traduccion: "una", ipa: "/yn/", aprox: "ün", categoria: "Artículo" },
    "des": { traduccion: "unos / unas", ipa: "/de/", aprox: "de", categoria: "Artículo" },
    "du": { traduccion: "del / algo de", ipa: "/dy/", aprox: "dü", categoria: "Artículo" },
    "au": { traduccion: "al (à + le)", ipa: "/o/", aprox: "o", categoria: "Artículo" },
    "aux": { traduccion: "a los / a las", ipa: "/o/", aprox: "o", categoria: "Artículo" },
    "de": { traduccion: "de", ipa: "/də/", aprox: "de", categoria: "Preposición" },
    "à": { traduccion: "a / en", ipa: "/a/", aprox: "a", categoria: "Preposición" },
    "en": { traduccion: "en", ipa: "/ɑ̃/", aprox: "an", categoria: "Preposición" },
    "dans": { traduccion: "dentro de / en", ipa: "/dɑ̃/", aprox: "dan", categoria: "Preposición" },
    "avec": { traduccion: "con", ipa: "/a.vɛk/", aprox: "avék", categoria: "Preposición" },
    "pour": { traduccion: "para", ipa: "/puʁ/", aprox: "pur", categoria: "Preposición" },
    "sans": { traduccion: "sin", ipa: "/sɑ̃/", aprox: "san", categoria: "Preposición" },
    "et": { traduccion: "y", ipa: "/e/", aprox: "e", categoria: "Conector" },
    "mais": { traduccion: "pero", ipa: "/mɛ/", aprox: "me", categoria: "Conector" },
    "ou": { traduccion: "o", ipa: "/u/", aprox: "u", categoria: "Conector" },
    "c'est": { traduccion: "es / esto es", ipa: "/sɛ/", aprox: "se", categoria: "Expresión" },
    "j'ai": { traduccion: "yo tengo", ipa: "/ʒe/", aprox: "zhe", categoria: "Verbo" }
  },
  es: {
    "el": { traduccion: "the (masc. sg.)", ipa: "/el/", aprox: "el", categoria: "Article" },
    "la": { traduccion: "the (fem. sg.)", ipa: "/la/", aprox: "la", categoria: "Article" },
    "los": { traduccion: "the (masc. pl.)", ipa: "/los/", aprox: "los", categoria: "Article" },
    "las": { traduccion: "the (fem. pl.)", ipa: "/las/", aprox: "las", categoria: "Article" },
    "un": { traduccion: "a / an (masc.)", ipa: "/un/", aprox: "oon", categoria: "Article" },
    "una": { traduccion: "a / an (fem.)", ipa: "/ˈu.na/", aprox: "oo-na", categoria: "Article" },
    "de": { traduccion: "of / from", ipa: "/de/", aprox: "de", categoria: "Preposition" },
    "del": { traduccion: "of the / from the (de + el)", ipa: "/del/", aprox: "del", categoria: "Preposition" },
    "a": { traduccion: "to / at", ipa: "/a/", aprox: "a", categoria: "Preposition" },
    "al": { traduccion: "to the (a + el)", ipa: "/al/", aprox: "al", categoria: "Preposition" },
    "en": { traduccion: "in / on / at", ipa: "/en/", aprox: "en", categoria: "Preposition" },
    "con": { traduccion: "with", ipa: "/kon/", aprox: "kon", categoria: "Preposition" },
    "sin": { traduccion: "without", ipa: "/sin/", aprox: "seen", categoria: "Preposition" },
    "para": { traduccion: "for / in order to", ipa: "/ˈpa.ɾa/", aprox: "pa-ra", categoria: "Preposition" },
    "por": { traduccion: "by / for / through", ipa: "/poɾ/", aprox: "por", categoria: "Preposition" },
    "y": { traduccion: "and", ipa: "/i/", aprox: "ee", categoria: "Connector" },
    "o": { traduccion: "or", ipa: "/o/", aprox: "o", categoria: "Connector" },
    "pero": { traduccion: "but", ipa: "/ˈpe.ɾo/", aprox: "pe-ro", categoria: "Connector" },
    "porque": { traduccion: "because", ipa: "/ˈpoɾ.ke/", aprox: "por-ke", categoria: "Connector" },
    "que": { traduccion: "that / which", ipa: "/ke/", aprox: "ke", categoria: "Connector" },
    "muy": { traduccion: "very", ipa: "/mui/", aprox: "mwee", categoria: "Adverb" },
    "también": { traduccion: "also / too", ipa: "/tamˈbjen/", aprox: "tam-byen", categoria: "Adverb" },
    "aquí": { traduccion: "here", ipa: "/aˈki/", aprox: "a-kee", categoria: "Adverb" },
    "no": { traduccion: "no / not", ipa: "/no/", aprox: "no", categoria: "Adverb" },
    "sí": { traduccion: "yes", ipa: "/si/", aprox: "see", categoria: "Adverb" }
  }
};

const SUPPORTED_IMMERSION_LANGS = ["es", "en", "fr", "cs"];
const IMMERSION_LANG_NATIVE_NAMES = {
  es: "Español",
  en: "English",
  fr: "Français",
  cs: "Čeština"
};

function loadImmersionLangs() {
  try {
    const raw = JSON.parse(localStorage.getItem("lc_immersion_langs") || "{}");
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  } catch {
    return {};
  }
}

const state = {
  uiLang: localStorage.getItem("lc_ui_lang") || "es",
  immersionLangs: loadImmersionLangs(),
  uiTheme: localStorage.getItem("lc_ui_theme") || "dark",
  contentDict: {},
  catalog: [],
  activeCourseBase: "",
  rawCourse: null,
  course: null,
  rawUnitCache: {},
  unitCache: {},
  overlayCache: {},
  isCourseOfflineReady: false,
  isOfflineOutdated: false,
  isDownloadingOffline: false,
  activeLangKey: "",
  activeUnit: null,
  activeUnitMeta: null,
  activeNode: null,
  activeNodeMeta: null,
  activeRoundNum: 1,
  activeExercises: [],
  sessionMode: "node",
  hasLessonHistoryEntry: false,
  placementTargetSection: -1,
  placementTargetUnitId: "",
  sessionHits: 0,
  sessionErrors: 0,
  missedExercises: [],
  isRetryPass: false,
  retryTotal: 0,
  wbSelectedTokens: [],
  wbPoolTokens: [],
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
  notebookFilter: "all",
  notebookSearch: "",
  notebookLimit: 60,
  expandedUnitIds: new Set(),
  chatLog: [],
  completedMissions: [],
  localChatTurn: 0,
  srsIndex: 0,
  srsPracticeAll: false,
  srsSessionQueue: [],
  srsSessionHits: 0,
  srsSessionErrors: 0,
  srsSessionActive: false,
  matchSelectedLeft: null,
  matchSelectedRight: null,
  matchSolvedIds: new Set(),
  matchHadMistake: false,
  writing: {
    photoBase64: "",
    photoMime: "",
    photoDataUrl: "",
    photoKb: 0,
    isSubmitting: false,
    isFollowupLoading: false,
    lastResult: null,
    lastCourseLang: "",
    activeOriginalText: "",
    activeHistoryId: "",
    chatHistory: [],
    historyOpen: false
  },
  talk: {
    scenario: "free",
    level: "auto",
    micMode: "target",
    correctionsEnabled: localStorage.getItem("lc_talk_corrections") !== "0",
    isLoading: false,
    isRecording: false,
    manualMicStop: false,
    micFatalError: false,
    micRestartAttempts: 0,
    micRestartTimer: null,
    recognition: null,
    translatingIdx: -1,
    loadedCourseLang: "",
    messages: []
  },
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
  btnCourseSwitcher: document.getElementById("btn-course-switcher"),
  coursePillFlag: document.getElementById("course-pill-flag"),
  coursePillCode: document.getElementById("course-pill-code"),
  coursePillName: document.getElementById("course-pill-name"),
  courseSwitcherModal: document.getElementById("course-switcher-modal"),
  courseSwitcherList: document.getElementById("course-switcher-list"),
  btnCloseCourseSwitcher: document.getElementById("btn-close-course-switcher"),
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
  wordBankBox: document.getElementById("word-bank-box"),
  wordBankAnswer: document.getElementById("word-bank-answer"),
  wordBankPool: document.getElementById("word-bank-pool"),
  textInputArea: document.getElementById("text-input-area"),
  lessonDiacriticsBar: document.getElementById("lesson-diacritics-bar"),
  userAnswer: document.getElementById("user-answer"),
  speechInputArea: document.getElementById("speech-input-area"),
  btnRecord: document.getElementById("btn-record"),
  btnCantSpeak: document.getElementById("btn-cant-speak"),
  speechTranscript: document.getElementById("speech-transcript"),
  exerciseActionsBar: document.getElementById("exercise-actions-bar"),
  btnCheckAnswer: document.getElementById("btn-check-answer"),
  btnPlacementDontKnow: document.getElementById("btn-placement-dont-know"),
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
  chatDiacriticsBar: document.getElementById("chat-diacritics-bar"),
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
  uiLangSelect: document.getElementById("ui-lang-select"),
  immersionLangModal: document.getElementById("immersion-lang-modal"),
  immersionLangList: document.getElementById("immersion-lang-list"),
  immersionLangDesc: document.getElementById("immersion-lang-desc"),
  btnCloseImmersionLang: document.getElementById("btn-close-immersion-lang"),
  nbImmersionBar: document.getElementById("nb-immersion-bar"),
  btnImmersionLangNb: document.getElementById("btn-immersion-lang-nb"),
  writeImmersionBar: document.getElementById("write-immersion-bar"),
  btnImmersionLangWrite: document.getElementById("btn-immersion-lang-write"),
  writeTargetPill: document.getElementById("write-target-pill"),
  btnWriteHistory: document.getElementById("btn-write-history"),
  writeHistoryBtnLabel: document.getElementById("write-history-btn-label"),
  writeHistoryPanel: document.getElementById("write-history-panel"),
  writeLevelSelect: document.getElementById("write-level-select"),
  writeDiacriticsBar: document.getElementById("write-diacritics-bar"),
  writeInput: document.getElementById("write-input"),
  writeCameraInput: document.getElementById("write-camera-input"),
  btnWriteCamera: document.getElementById("btn-write-camera"),
  writePhotoInput: document.getElementById("write-photo-input"),
  btnWritePhoto: document.getElementById("btn-write-photo"),
  writePhotoPreviewWrap: document.getElementById("write-photo-preview-wrap"),
  writePhotoThumb: document.getElementById("write-photo-thumb"),
  btnWritePhotoRemove: document.getElementById("btn-write-photo-remove"),
  writePhotoMeta: document.getElementById("write-photo-meta"),
  btnWriteClear: document.getElementById("btn-write-clear"),
  writeWordCount: document.getElementById("write-word-count"),
  btnWriteSubmit: document.getElementById("btn-write-submit"),
  writeSubmitLabel: document.getElementById("write-submit-label"),
  writeErrorBanner: document.getElementById("write-error-banner"),
  writeResultArea: document.getElementById("write-result-area"),
  talkImmersionBar: document.getElementById("talk-immersion-bar"),
  btnImmersionLangTalk: document.getElementById("btn-immersion-lang-talk"),
  talkTargetPill: document.getElementById("talk-target-pill"),
  btnTalkClear: document.getElementById("btn-talk-clear"),
  btnTalkCorrectToggle: document.getElementById("btn-talk-correct-toggle"),
  talkScenarioSelect: document.getElementById("talk-scenario-select"),
  talkLevelSelect: document.getElementById("talk-level-select"),
  talkMessages: document.getElementById("talk-messages"),
  talkErrorBanner: document.getElementById("talk-error-banner"),
  talkDiacriticsBar: document.getElementById("talk-diacritics-bar"),
  btnTalkMic: document.getElementById("btn-talk-mic"),
  talkMicLabel: document.getElementById("talk-mic-label"),
  btnTalkMicLang: document.getElementById("btn-talk-mic-lang"),
  talkSttStatus: document.getElementById("talk-stt-status"),
  talkInput: document.getElementById("talk-input"),
  btnTalkSend: document.getElementById("btn-talk-send"),
  btnPracticeMenu: document.getElementById("btn-practice-menu"),
  practicePopover: document.getElementById("practice-popover"),
  tabPracticeLabel: document.getElementById("tab-practice-label"),
  tabPracticeSubdot: document.getElementById("tab-practice-subdot"),
  btnNbAdd: document.getElementById("btn-nb-add"),
  nbAddModal: document.getElementById("nb-add-modal"),
  btnCloseNbAdd: document.getElementById("btn-close-nb-add"),
  nbAddForm: document.getElementById("nb-add-form"),
  nbAddDiacriticsBar: document.getElementById("nb-add-diacritics-bar"),
  nbAddWord: document.getElementById("nb-add-word"),
  nbAddMeaning: document.getElementById("nb-add-meaning"),
  nbAddCategory: document.getElementById("nb-add-category"),
  nbAddToSrs: document.getElementById("nb-add-to-srs"),
  btnNbAddSave: document.getElementById("btn-nb-add-save"),
  uiThemeSelect: document.getElementById("ui-theme-select"),
  ttsVoiceSelect: document.getElementById("tts-voice-select"),
  aiApiKeyInput: document.getElementById("ai-api-key"),
  aiModelSelect: document.getElementById("ai-model-select"),
  aiStatusMsg: document.getElementById("ai-status-msg")
};

// =========================================================================
// INTERNACIONALIZACIÓN (UI + DICCIONARIO DE CONTENIDOS EN CACHÉ)
// =========================================================================

function t(key, vars = {}) {
  const uiLang = getEffectiveUiLang();
  const dict = UI_STRINGS[uiLang] || UI_STRINGS.es;
  let str = dict[key] || UI_STRINGS.es[key] || key;
  Object.entries(vars).forEach(([k, v]) => {
    str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
  });
  return str;
}

function getLocalizedCourseName(courseObj) {
  if (!courseObj) return "";
  const uiLang = getEffectiveUiLang();
  const id = (courseObj.id || courseObj.idioma_codigo || "").slice(0, 2).toLowerCase();
  const map = COURSE_LANG_NAMES[id];
  if (map && map[uiLang]) return map[uiLang];
  return courseObj.nombre || courseObj.idioma_nombre || "";
}

function getLocalizedNodeTitle(nodeMeta) {
  if (!nodeMeta) return "";
  const uiLang = getEffectiveUiLang();
  const key = `node_${nodeMeta.rol || ""}`;
  if (UI_STRINGS[uiLang]?.[key]) {
    return UI_STRINGS[uiLang][key];
  }
  return nodeMeta.titulo || "";
}

function translateMetaTerm(text = "") {
  const lang = getEffectiveContentLang();
  if (!text) return text;
  const low = String(text).trim().toLowerCase();
  return GRAMMAR_META_I18N[low]?.[lang] || text;
}

function translatePersonLabel(persona = "") {
  const lang = getEffectiveContentLang();
  const baseLang = getCourseBaseSupportLang();
  if (!persona || lang === baseLang) return persona;
  const courseLang = getActiveCourseLang();
  return persona.replace(/\(([^)]+)\)/g, (_, inner) => {
    const mapped = PERSON_GLOSS_I18N[inner.trim().toLowerCase()];
    if (!mapped) return `(${inner})`;
    return (lang === "en" && courseLang === "en") ? "" : `(${mapped[lang] || inner})`;
  }).replace(/\s+/g, " ").trim();
}

function loadContentDict(lang = getEffectiveContentLang()) {
  if (!lang || lang === getCourseBaseSupportLang()) return {};
  try {
    return JSON.parse(localStorage.getItem(`lc_i18n_dict_${lang}`) || "{}");
  } catch (e) {
    return {};
  }
}

function saveContentDict(dict, lang = getEffectiveContentLang()) {
  if (!lang || lang === getCourseBaseSupportLang()) return;
  try {
    localStorage.setItem(`lc_i18n_dict_${lang}`, JSON.stringify(dict));
  } catch (e) {}
}

function formatDays(n) {
  const num = Math.max(0, Number(n) || 0);
  if (getEffectiveUiLang() === "cs") {
    if (num === 1) return `${num} ${t("day_one")}`;
    if (num >= 2 && num <= 4) return `${num} ${t("day_few")}`;
    return `${num} ${t("day_many")}`;
  }
  return `${num} ${num === 1 ? t("day_one") : t("day_many")}`;
}

function normalizeLocalizedText(text = "", lang = getEffectiveUiLang()) {
  let out = String(text || "");
  if (lang === "cs") {
    out = out
      .replace(/\bLekce\s+(\d+\s*:)/gi, "Jednotka $1")
      .replace(/konverzační\s+kit/gi, "konverzační sada")
      .replace(/^Unidad\s+(\d+)\s*:/i, "Jednotka $1:")
      .replace(/^Fase\s+(\d+)\s*:/i, "Fáze $1:")
      .replace(/Kit de Conversaci[oó]n Base/gi, "Základní konverzační sada");
  } else if (lang === "en") {
    out = out
      .replace(/^Unidad\s+(\d+)\s*:/i, "Unit $1:")
      .replace(/^Fase\s+(\d+)\s*:/i, "Stage $1:")
      .replace(/Kit de Conversaci[oó]n Base/gi, "Core Conversation Kit");
  }
  return out;
}

const STATIC_COURSE_I18N = {
  "Fase 1: Kit de Conversación Base": { en: "Phase 1: Core Conversation Kit", cs: "Fáze 1: Základní konverzační sada" },
  "Fase 2: Expansión de Vocabulario y Mundo Real": { en: "Phase 2: Vocabulary Expansion & Real World", cs: "Fáze 2: Rozšíření slovní zásoby a reálný svět" },
  "Unidad 1: Primeros saludos y ser/estar (singular)": { en: "Unit 1: First greetings & to be (singular)", cs: "Jednotka 1: První pozdravy a sloveso být (jednotné číslo)" },
  "Aprende los saludos esenciales y a usar el verbo ser/estar en singular.": { en: "Learn essential greetings and how to use the verb 'to be' in the singular.", cs: "Nauč se základní pozdravy a používání slovesa být v jednotném čísle." },
  "Unidad 2: Presentarse, negar y preguntar": { en: "Unit 2: Introducing yourself, negating & asking", cs: "Jednotka 2: Představení, zápor a otázky" },
  "Aprende a presentarte, negar acciones y hacer preguntas básicas en checo.": { en: "Learn to introduce yourself, negate actions, and ask basic questions in Czech.", cs: "Nauč se představit, tvořit zápor a pokládat základní otázky v češtině." },
  "Unidad 3: Plurales, trato formal y tener": { en: "Unit 3: Plurals, formal address & to have", cs: "Jednotka 3: Množné číslo, vykání a sloveso mít" },
  "Domina el plural, el trato formal con 'vy' y expresa posesión básica con 'mít'.": { en: "Master plurals, formal address with 'vy', and basic possession with 'mít'.", cs: "Zvládni množné číslo, vykání se zájmenem 'vy' a základní vlastnictví se slovesem 'mít'." },
  "Unidad 4: Querer, necesitar y pedir cosas": { en: "Unit 4: Wanting, needing & ordering things", cs: "Jednotka 4: Chtít, potřebovat a objednávat" },
  "Aprende a expresar deseos, necesidades y pedir consumiciones o ayuda.": { en: "Learn to express wishes, needs, and order drinks or ask for help.", cs: "Nauč se vyjádřit přání, potřeby a objednat si pití nebo požádat o pomoc." },
  "Unidad 5: Gustos, preferencias y conectores": { en: "Unit 5: Likes, preferences & connectors", cs: "Jednotka 5: Záliby, preference a spojky" },
  "Expresa tus gustos y une frases con conectores esenciales en checo.": { en: "Express your preferences and link sentences with essential Czech connectors.", cs: "Vyjádři své záliby a spojuj věty základními českými spojkami." },
  "Unidad 6: Hablar, entender y sobrevivir": { en: "Unit 6: Speaking, understanding & getting by", cs: "Jednotka 6: Mluvit, rozumět a domluvit se" },
  "Domina frases clave para hablar, preguntar y sobrevivir en situaciones reales.": { en: "Master key phrases to speak, ask, and get by in real-life situations.", cs: "Zvládni klíčové fráze pro mluvení, otázky a běžné situace." },
  "Unidad 7: Ir a pie, ir en transporte y lugares": { en: "Unit 7: Walking, taking transport & places", cs: "Jednotka 7: Jít pěšky, jet dopravou a místa" },
  "Aprende a diferenciar el movimiento a pie (jít) o en transporte (jet) y destinos.": { en: "Learn to distinguish going on foot (jít) vs. by transport (jet) and destinations.", cs: "Rozlišuj pohyb pěšky (jít) a dopravou (jet) a určuj cíle cesty." },
  "Unidad 8: Trabajo, estudios y rutina diaria": { en: "Unit 8: Work, studies & daily routine", cs: "Jednotka 8: Práce, studium a denní rutina" },
  "Aprende a hablar de tu rutina, tu trabajo y tus estudios en checo cotidiano.": { en: "Talk about your daily routine, work, and studies in everyday Czech.", cs: "Mluv o svém denním režimu, práci a studiu v běžné češtině." },
  "Unidad 9: Poder, deber y peticiones educadas": { en: "Unit 9: Can, must & polite requests", cs: "Jednotka 9: Moci, muset a zdvořilé prosby" },
  "Aprende a pedir favores, expresar posibilidad con moci y obligación con muset.": { en: "Make polite requests, express possibility with 'moci' and obligation with 'muset'.", cs: "Žádej zdvořile o laskavost, vyjadřuj možnost (moci) a povinnost (muset)." },
  "Unidad 10: La hora, números y quedar con alguien": { en: "Unit 10: Telling time, numbers & making plans", cs: "Jednotka 10: Čas, čísla a domlouvání schůzky" },
  "Aprende a decir la hora, usa los números del 1 al 20 y queda con alguien.": { en: "Tell the time, use numbers 1–20, and arrange to meet up.", cs: "Říkej kolik je hodin, používej čísla 1–20 a domluv si setkání." },
  "Unidad 11: Familia, amigos y describir personas": { en: "Unit 11: Family, friends & describing people", cs: "Jednotka 11: Rodina, přátelé a popis osob" },
  "Habla de tu familia, amigos y describe cómo son utilizando adjetivos básicos.": { en: "Talk about family and friends and describe them using basic adjectives.", cs: "Mluv o rodině a přátelích a popisuj je pomocí základních přídavných jmen." },
  "Unidad 12: Conversación completa de Fase 1": { en: "Unit 12: Complete Phase 1 conversation", cs: "Jednotka 12: Kompletní konverzace Fáze 1" },
  "Integra saludos, rutinas, gustos y planes en una charla natural utilizando todos los verbos motor.": { en: "Combine greetings, routines, likes, and plans in a natural conversation.", cs: "Propoj pozdravy, rutinu, záliby a plány v přirozeném rozhovoru." },
  "Unidad 13: Acusativo en acción: pedir y elegir": { en: "Unit 13: Accusative in action: ordering & choosing", cs: "Jednotka 13: Akuzativ v praxi: objednávání a výběr" },
  "Domina el acusativo singular pidiendo comida, bebida y eligiendo en restaurantes.": { en: "Master the singular accusative while ordering food and drinks.", cs: "Zvládni 4. pád jednotného čísla při objednávání jídla a pití." },
  "Unidad 14: Restaurante, sabores y la cuenta": { en: "Unit 14: Restaurant, flavors & the bill", cs: "Jednotka 14: Restaurace, chutě a účet" },
  "Aprende a pedir platos, expresar sabores y pagar la cuenta en un restaurante checo.": { en: "Order dishes, describe flavors, and pay the bill in a Czech restaurant.", cs: "Objednávej jídla, popisuj chutě a plať účet v české restauraci." },
  "Unidad 15: Compras, precios y números hasta 1000": { en: "Unit 15: Shopping, prices & numbers up to 1000", cs: "Jednotka 15: Nákupy, ceny a čísla do 1000" },
  "Aprende a preguntar precios, usar números altos y comprar ropa y comida.": { en: "Ask prices, use larger numbers, and shop for clothes and groceries.", cs: "Ptej se na ceny, používej velká čísla a nakupuj oblečení i potraviny." },
  "Unidad 16: La casa y dónde están las cosas (Locativo)": { en: "Unit 16: Home & where things are (Locative)", cs: "Jednotka 16: Domov a kde co je (Lokál)" },
  "Describe tu casa, muebles y la ubicación estática de objetos con v/na + locativo.": { en: "Describe your home, furniture, and static locations using v/na + locative.", cs: "Popisuj byt, nábytek a polohu věcí pomocí v/na + 6. pádu." },
  "Unidad 17: La ciudad, transporte y direcciones": { en: "Unit 17: The city, transport & directions", cs: "Jednotka 17: Město, doprava a směry" },
  "Muévete en tranvía y metro, da indicaciones (rovně, doleva, doprava) y usa nastoupit, vystoupit y zahnout.": { en: "Get around by tram and metro, give directions, and use boarding/turning verbs.", cs: "Orientuj se v MHD, udávej směr a používej slovesa nastoupit, vystoupit a zahnout." },
  "Unidad 18: Con quién y en qué transporte (Instrumental)": { en: "Unit 18: With whom & by what transport (Instrumental)", cs: "Jednotka 18: S kým a čím (Instrumentál)" },
  "Usa el instrumental para medios de transporte (vlakem, autem, tramvají) y compañía (s kamarádem, s mlékem).": { en: "Use the instrumental for transport (vlakem, autem) and company (s kamarádem).", cs: "Používej 7. pád pro dopravní prostředky a doprovod." },
  "Unidad 19: Origen, ausencia y cercanía (Genitivo)": { en: "Unit 19: Origin, absence & proximity (Genitive)", cs: "Jednotka 19: Původ, absence a blízkost (Genitiv)" },
  "Domina las preposiciones de genitivo: z/ze (de), do (hacia), bez (sin), od (desde) y u (junto a / en casa de).": { en: "Master genitive prepositions: z/ze, do, bez, od, and u.", cs: "Zvládni předložky s 2. pádem: z/ze, do, bez, od a u." },
  "Unidad 20: Pronombres objeto: me, te, lo, la": { en: "Unit 20: Object pronouns: me, you, him, her", cs: "Jednotka 20: Předmětová zájmena" },
  "Usa mě, tě, ho, ji, nás, vás y je en conversaciones reales con vidět, znát, slyšet y potkat.": { en: "Use mě, tě, ho, ji, nás, vás, and je in real conversations.", cs: "Používej mě, tě, ho, ji, nás, vás a je v běžných rozhovorech." },
  "Unidad 21: Posesivos y pertenencia": { en: "Unit 21: Possessives & belonging", cs: "Jednotka 21: Přivlastňovací zájmena" },
  "Domina los posesivos (můj/moje, tvůj/tvoje, jeho, její, náš/naše, váš/vaše) con patřit, půjčit y hledat.": { en: "Master Czech possessives (můj, tvůj, náš...) with patřit, půjčit, and hledat.", cs: "Zvládni přivlastňovací zájmena se slovesy patřit, půjčit a hledat." },
  "Unidad 22: Salud, cuerpo y farmacia": { en: "Unit 22: Health, body & pharmacy", cs: "Jednotka 22: Zdraví, tělo a lékárna" },
  "Partes del cuerpo, expresar dolor (bolí mě hlava), síntomas frecuentes y pedir ayuda en la farmacia.": { en: "Body parts, expressing pain, common symptoms, and asking for help at a pharmacy.", cs: "Části těla, vyjádření bolesti, příznaky a pomoc v lékárně." },
  "Unidad 23: Tiempo libre, deporte y aficiones": { en: "Unit 23: Free time, sports & hobbies", cs: "Jednotka 23: Volný čas, sport a koníčky" },
  "Gimnasio, música, cine, paseos, leer y proponer planes de fin de semana con hrát/sledovat/poslouchat/číst.": { en: "Gym, music, movies, reading, and making weekend plans.", cs: "Posilovna, hudba, kino, čtení a plánování víkendu." },
  "Unidad 24: El clima, las estaciones y la ropa": { en: "Unit 24: Weather, seasons & clothes", cs: "Jednotka 24: Počasí, roční období a oblečení" },
  "Hablar del tiempo (je zima, je teplo, prší), estaciones del año y qué ropa llevar con pršet/sněžit/nosit.": { en: "Talk about weather, seasons, and what clothes to wear.", cs: "Mluv o počasí, ročních obdobích a vhodném oblečení." },
  "Unidad 25: Trabajo, estudios y tecnología": { en: "Unit 25: Work, studies & technology", cs: "Jednotka 25: Práce, studium a technologie" },
  "Universidad, exámenes, correo, ordenador, archivos, plazos y oficina con používat/posílat/psát/učit se.": { en: "University, exams, email, computers, files, deadlines, and office life.", cs: "Univerzita, zkoušky, e-mail, počítač, soubory, termíny a kancelář." },
  "Unidad 26: Viajes, trenes y alojamiento": { en: "Unit 26: Travel, trains & accommodation", cs: "Jednotka 26: Cestování, vlaky a ubytování" },
  "Billetes, maletas, retrasos, andenes (nástupiště), reservas de hotel y horarios con cestovat/rezervovat.": { en: "Tickets, luggage, delays, platforms, hotel bookings, and schedules.", cs: "Jízdenky, kufry, zpoždění, nástupiště, rezervace hotelu a jízdní řády." },
  "Unidad 27: Comparativos: más grande y mejor": { en: "Unit 27: Comparatives: bigger & better", cs: "Jednotka 27: Stupňování: větší a lepší" },
  "Comparar opciones, ciudades y precios (lepší, horší, větší, menší, levnější, dražší + než).": { en: "Compare options, cities, and prices (lepší, horší, větší, levnější + než).", cs: "Porovnávej možnosti, města a ceny pomocí druhého stupně." }
};

function getActiveCourseLang(courseObj = null) {
  const src = courseObj || state.course || state.rawCourse;
  const fromCode = String(src?.idioma_codigo || "").split("-")[0].toLowerCase();
  if (fromCode) return fromCode;
  const baseDir = state.activeCourseBase || localStorage.getItem("lc_active_course_dir") || "";
  const fromBase = String(baseDir).replace(/\/$/, "").split("/").pop().slice(0, 2).toLowerCase();
  return fromBase || "en";
}

function getCourseBaseSupportLang(courseObj = null) {
  const src = courseObj || state.course || state.rawCourse;
  const declared = String(src?.idioma_soporte_base || "").slice(0, 2).toLowerCase();
  if (declared && SUPPORTED_IMMERSION_LANGS.includes(declared)) return declared;
  return getActiveCourseLang(src) === "es" ? "en" : "es";
}

function getSavedImmersionLang(courseLang) {
  const key = String(courseLang || "").toLowerCase();
  const saved = String(state.immersionLangs?.[key] || "").toLowerCase();
  if (saved && saved !== key && SUPPORTED_IMMERSION_LANGS.includes(saved)) return saved;
  return "";
}

function saveImmersionLang(courseLang, lang) {
  const key = String(courseLang || "").toLowerCase();
  const val = String(lang || "").toLowerCase();
  if (!key || !val || val === key || !SUPPORTED_IMMERSION_LANGS.includes(val)) return;
  state.immersionLangs = { ...(state.immersionLangs || {}), [key]: val };
  localStorage.setItem("lc_immersion_langs", JSON.stringify(state.immersionLangs));
}

function isImmersionMode(courseObj = null) {
  return state.uiLang === getActiveCourseLang(courseObj);
}

function getEffectiveContentLang(courseObj = null) {
  const courseLang = getActiveCourseLang(courseObj);
  if (state.uiLang !== courseLang) return state.uiLang;
  // Inmersión (uiLang === courseLang): usa el idioma elegido por curso; nunca traduce el curso a sí mismo.
  const chosen = getSavedImmersionLang(courseLang);
  if (chosen) return chosen;
  return courseLang === "es" ? "en" : "es";
}

function getEffectiveUiLang(courseObj = null) {
  const courseLang = getActiveCourseLang(courseObj);
  if (state.uiLang === courseLang) return getEffectiveContentLang(courseObj);
  return state.uiLang;
}

function trContent(text = "") {
  const contentLang = getEffectiveContentLang();
  if (!text || contentLang === getCourseBaseSupportLang()) return text;
  const key = String(text).trim();
  const staticHit = STATIC_COURSE_I18N[key]?.[contentLang];
  const translated = staticHit || state.contentDict[key] || text;
  return normalizeLocalizedText(translated, contentLang);
}

function getLocalizedField(obj, field, i18nField) {
  if (!obj) return "";
  const contentLang = getEffectiveContentLang();
  const map = obj[i18nField];
  const direct = map && typeof map === "object" ? map[contentLang] : "";
  if (typeof direct === "string" && direct.trim()) return direct.trim();
  if (contentLang === getCourseBaseSupportLang()) return obj[field] || "";
  return trContent(obj[field] || "");
}

function getLocalizedSectionTitle(sec, fallback = "") {
  if (!sec) return trContent(fallback);
  return getLocalizedField(sec, "titulo", "etapa_titulo_i18n") || trContent(fallback);
}

function getLocalizedUnitTitle(unit) {
  return getLocalizedField(unit, "titulo", "titulo_i18n");
}

function getLocalizedUnitDesc(unit) {
  return getLocalizedField(unit, "descripcion", "descripcion_i18n");
}

function cloneJsonSafe(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  try {
    return structuredClone(obj);
  } catch (e) {
    return JSON.parse(JSON.stringify(obj));
  }
}

async function fetchOverlayJson(basePath, lang, fileName) {
  if (!basePath || !lang || lang === getCourseBaseSupportLang() || !fileName) return null;
  const cacheKey = `${basePath}:${lang}:${fileName}`;
  if (Object.prototype.hasOwnProperty.call(state.overlayCache, cacheKey)) {
    return state.overlayCache[cacheKey];
  }
  try {
    const res = await fetch(`./${basePath}/i18n/${lang}/${fileName}`, { cache: "no-cache" });
    if (!res.ok) {
      state.overlayCache[cacheKey] = null;
      return null;
    }
    const data = await res.json();
    state.overlayCache[cacheKey] = (data && typeof data === "object") ? data : null;
    return state.overlayCache[cacheKey];
  } catch (e) {
    state.overlayCache[cacheKey] = null;
    return null;
  }
}

function aplicarTraduccionCurso(rawCourse, overlayIndex, contentLang = "") {
  if (!rawCourse || typeof rawCourse !== "object") return rawCourse;
  const out = cloneJsonSafe(rawCourse);
  if (!overlayIndex || typeof overlayIndex !== "object") return out;

  const ovLang = String(contentLang || overlayIndex.lang || "").toLowerCase();
  const ovSecs = Array.isArray(overlayIndex.secciones) ? overlayIndex.secciones : [];
  const ovUnitById = new Map();
  ovSecs.forEach(s => {
    (s?.unidades || []).forEach(u => {
      if (u && u.id) ovUnitById.set(u.id, u);
    });
  });

  (out.secciones || []).forEach((sec, sIdx) => {
    const ovSec = ovSecs[sIdx] || ovSecs.find(s => s && s.id && s.id === sec.id);
    if (ovSec?.titulo) {
      sec.titulo = ovSec.titulo;
      if (ovLang) {
        sec.etapa_titulo_i18n = { ...(sec.etapa_titulo_i18n || {}), [ovLang]: ovSec.titulo };
      }
    }
    (sec.unidades || []).forEach((u, uIdx) => {
      const ovU = ovUnitById.get(u.id) || ovSec?.unidades?.[uIdx];
      if (!ovU) return;
      if (ovU.titulo) {
        u.titulo = ovU.titulo;
        if (ovLang) u.titulo_i18n = { ...(u.titulo_i18n || {}), [ovLang]: ovU.titulo };
      }
      if (ovU.descripcion || ovU.subtitulo) {
        const desc = ovU.descripcion || ovU.subtitulo;
        u.descripcion = desc;
        if (ovLang) u.descripcion_i18n = { ...(u.descripcion_i18n || {}), [ovLang]: desc };
      }
    });
  });

  const ovGloss = overlayIndex.glosario_base || overlayIndex.glosario_global;
  if (ovGloss && typeof ovGloss === "object" && out.glosario_base) {
    Object.keys(ovGloss).forEach(k => {
      const ovG = ovGloss[k];
      if (!ovG || !out.glosario_base[k]) return;
      if (typeof ovG === "string") {
        out.glosario_base[k].traduccion = ovG;
      } else if (typeof ovG === "object") {
        if (ovG.traduccion) out.glosario_base[k].traduccion = ovG.traduccion;
        if (ovG.categoria) out.glosario_base[k].categoria = ovG.categoria;
        if (ovG.ejemplo_es) out.glosario_base[k].ejemplo_es = ovG.ejemplo_es;
      }
    });
  }

  return out;
}

function aplicarTraduccionUnidad(rawUnit, overlayUnit) {
  if (!rawUnit || typeof rawUnit !== "object") return rawUnit;
  const out = cloneJsonSafe(rawUnit);
  if (!overlayUnit || typeof overlayUnit !== "object") return out;

  if (overlayUnit.etapa_titulo) out.etapa_titulo = overlayUnit.etapa_titulo;
  if (overlayUnit.titulo) out.titulo = overlayUnit.titulo;
  if (overlayUnit.descripcion || overlayUnit.subtitulo) {
    out.descripcion = overlayUnit.descripcion || overlayUnit.subtitulo;
  }

  const ovTeo = overlayUnit.teoria || overlayUnit.gramatica;
  if (ovTeo && typeof ovTeo === "object" && out.teoria) {
    if (ovTeo.regla_clave) out.teoria.regla_clave = ovTeo.regla_clave;
    if (Array.isArray(ovTeo.reglas_bloque) && Array.isArray(out.teoria.reglas_bloque)) {
      out.teoria.reglas_bloque.forEach((rb, i) => {
        const ovRb = ovTeo.reglas_bloque[i];
        if (!ovRb) return;
        if (ovRb.titulo) rb.titulo = ovRb.titulo;
        if (ovRb.formula) rb.formula = ovRb.formula;
        if (Array.isArray(ovRb.ejemplos) && ovRb.ejemplos.length) rb.ejemplos = ovRb.ejemplos;
        if (typeof ovRb.excepcion === "string") rb.excepcion = ovRb.excepcion;
      });
    }
    if (Array.isArray(ovTeo.conectores) && Array.isArray(out.teoria.conectores)) {
      out.teoria.conectores.forEach((c, i) => {
        const ovC = ovTeo.conectores[i];
        if (ovC?.funcion) c.funcion = ovC.funcion;
      });
    }
  }

  if (Array.isArray(overlayUnit.verbos) && Array.isArray(out.verbos)) {
    out.verbos.forEach((vb, i) => {
      const ovVb = overlayUnit.verbos[i];
      if (!ovVb) return;
      if (ovVb.traduccion) vb.traduccion = ovVb.traduccion;
      if (ovVb.tiempo) vb.tiempo = ovVb.tiempo;
      if (Array.isArray(ovVb.formas) && Array.isArray(vb.formas)) {
        vb.formas.forEach((f, j) => {
          const ovF = ovVb.formas[j];
          if (!ovF) return;
          if (ovF.persona) f.persona = ovF.persona;
          if (ovF.ejemplo_es) f.ejemplo_es = ovF.ejemplo_es;
        });
      }
    });
  }

  if (Array.isArray(overlayUnit.vocabulario) && Array.isArray(out.vocabulario)) {
    out.vocabulario.forEach((v, i) => {
      const ovV = overlayUnit.vocabulario[i];
      if (!ovV) return;
      if (ovV.traduccion) v.traduccion = ovV.traduccion;
      if (ovV.categoria) v.categoria = ovV.categoria;
      if (typeof ovV.genero === "string" && ovV.genero) v.genero = ovV.genero;
      if (ovV.ejemplo_es) v.ejemplo_es = ovV.ejemplo_es;
    });
  }

  if (overlayUnit.glosario_extra && typeof overlayUnit.glosario_extra === "object" && out.glosario_extra) {
    Object.keys(overlayUnit.glosario_extra).forEach(k => {
      const ovG = overlayUnit.glosario_extra[k];
      if (!ovG || !out.glosario_extra[k]) return;
      if (typeof ovG === "string") out.glosario_extra[k].traduccion = ovG;
      else if (ovG.traduccion) out.glosario_extra[k].traduccion = ovG.traduccion;
    });
  }

  if (Array.isArray(overlayUnit.frases) && Array.isArray(out.frases)) {
    out.frases.forEach((f, i) => {
      const ovF = overlayUnit.frases[i];
      if (!ovF) return;
      if (ovF.es) f.es = ovF.es;
      if (Array.isArray(ovF.es_alt)) f.es_alt = ovF.es_alt;
      if (typeof ovF.nota === "string" && ovF.nota) f.nota = ovF.nota;
      if (typeof ovF.nativa_es === "string" && ovF.nativa_es) f.nativa_es = ovF.nativa_es;
    });
  }

  if (Array.isArray(overlayUnit.ejercicios_verbo) && Array.isArray(out.ejercicios_verbo)) {
    out.ejercicios_verbo.forEach((ev, i) => {
      const ovEv = overlayUnit.ejercicios_verbo[i];
      if (!ovEv) return;
      if (ovEv.prompt) ev.prompt = ovEv.prompt;
      if (ovEv.solucion_es) ev.solucion_es = ovEv.solucion_es;
      if (ovEv.nota_gramatical) ev.nota_gramatical = ovEv.nota_gramatical;
    });
  }

  if (Array.isArray(overlayUnit.transformaciones) && Array.isArray(out.transformaciones)) {
    out.transformaciones.forEach((tr, i) => {
      const ovTr = overlayUnit.transformaciones[i];
      if (!ovTr) return;
      if (ovTr.orden) tr.orden = ovTr.orden;
      if (ovTr.etiqueta) tr.etiqueta = ovTr.etiqueta;
      if (ovTr.solucion_es) tr.solucion_es = ovTr.solucion_es;
      if (ovTr.nota_gramatical) tr.nota_gramatical = ovTr.nota_gramatical;
      if (ovTr.version_nativa_es) tr.version_nativa_es = ovTr.version_nativa_es;
    });
  }

  if (Array.isArray(overlayUnit.rafagas) && Array.isArray(out.rafagas)) {
    out.rafagas.forEach((rf, i) => {
      const ovRf = overlayUnit.rafagas[i];
      if (!ovRf) return;
      if (ovRf.titulo_rafaga) rf.titulo_rafaga = ovRf.titulo_rafaga;
      if (Array.isArray(ovRf.pasos) && Array.isArray(rf.pasos)) {
        rf.pasos.forEach((p, j) => {
          const ovP = ovRf.pasos[j];
          if (!ovP) return;
          if (ovP.prompt_es) p.prompt_es = ovP.prompt_es;
          if (ovP.pista_es) p.pista_es = ovP.pista_es;
          if (ovP.version_nativa_es) p.version_nativa_es = ovP.version_nativa_es;
        });
      }
    });
  }

  if (overlayUnit.conversacion && typeof overlayUnit.conversacion === "object" && out.conversacion) {
    const ovConv = overlayUnit.conversacion;
    if (ovConv.contexto_es) out.conversacion.contexto_es = ovConv.contexto_es;
    if (ovConv.ejemplo_nativo_es) out.conversacion.ejemplo_nativo_es = ovConv.ejemplo_nativo_es;
    if (Array.isArray(ovConv.misiones) && Array.isArray(out.conversacion.misiones)) {
      out.conversacion.misiones.forEach((m, i) => {
        const ovM = ovConv.misiones[i];
        if (ovM?.texto) m.texto = ovM.texto;
      });
    }
  }

  return out;
}

async function refreshActiveCourseLocalization() {
  if (!state.rawCourse) return;
  const contentLang = getEffectiveContentLang(state.rawCourse);
  const baseSupportLang = getCourseBaseSupportLang(state.rawCourse);
  const overlayIndex = contentLang !== baseSupportLang
    ? await fetchOverlayJson(state.activeCourseBase, contentLang, "index.json")
    : null;
  state.course = aplicarTraduccionCurso(state.rawCourse, overlayIndex, contentLang);
  state.unitCache = {};
  state.contentDict = loadContentDict(contentLang);
}

async function ensureContentTranslations(texts = []) {
  const targetLang = getEffectiveContentLang();
  const baseSupportLang = getCourseBaseSupportLang();
  if (targetLang === baseSupportLang) return false;
  state.contentDict = loadContentDict(targetLang);

  const missing = [];
  const seen = new Set();
  texts.forEach(raw => {
    const clean = String(raw || "").trim();
    if (clean && !state.contentDict[clean] && !seen.has(clean)) {
      seen.add(clean);
      missing.push(clean);
    }
  });

  if (!missing.length || !hasAI() || !navigator.onLine) return false;

  const sourceName = UI_LANG_META[baseSupportLang]?.name || "Spanish";
  const targetName = UI_LANG_META[targetLang]?.name || targetLang;
  const url = getGeminiUrl(state.aiModel);

  let updated = false;
  for (let i = 0; i < missing.length; i += 60) {
    const chunk = missing.slice(i, i + 60);
    const payload = Object.fromEntries(chunk.map((txt, idx) => [String(idx), txt]));
    const prompt = `Translate every ${sourceName} string in this JSON object into natural ${targetName}.
Return ONLY valid JSON with the exact same numeric keys ("0", "1", ...). Never leave any value in ${sourceName}:
${JSON.stringify(payload)}`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.1 }
        })
      });
      if (!res.ok) break;
      const data = await res.json();
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const parsed = JSON.parse(raw.replace(/^```json\s*|\s*```$/g, "").trim());
      chunk.forEach((orig, idx) => {
        const translated = parsed[String(idx)];
        if (typeof translated === "string" && translated.trim()) {
          state.contentDict[orig] = translated.trim();
          updated = true;
        }
      });
    } catch (e) {
      break;
    }
  }

  if (updated) saveContentDict(state.contentDict, targetLang);
  return updated;
}

function collectUnitTranslatableTexts(unit) {
  if (!unit) return [];
  const list = [unit.titulo, unit.descripcion, unit.teoria?.regla_clave];
  (unit.teoria?.conectores || []).forEach(c => list.push(c.funcion));
  (unit.verbos || []).forEach(vb => {
    list.push(vb.traduccion);
    (vb.formas || []).forEach(f => list.push(f.ejemplo_es));
  });
  (unit.vocabulario || []).forEach(v => list.push(v.traduccion, v.ejemplo_es));
  (unit.frases || []).forEach(f => list.push(f.es, f.nota, f.nativa_es));
  (unit.transformaciones || []).forEach(tr => list.push(tr.orden, tr.etiqueta, tr.solucion_es, tr.nota_gramatical));
  (unit.rafagas || []).forEach(r => {
    list.push(r.titulo_rafaga);
    (r.pasos || []).forEach(p => list.push(p.prompt_es, p.pista_es));
  });
  if (unit.conversacion) {
    list.push(unit.conversacion.contexto_es, unit.conversacion.ejemplo_nativo_es);
    (unit.conversacion.misiones || []).forEach(m => list.push(m.texto));
  }
  return list;
}

async function syncAllVisibleTranslations(showHintIfNoKey = false) {
  const targetLang = getEffectiveContentLang();
  const baseSupportLang = getCourseBaseSupportLang();
  state.contentDict = loadContentDict(targetLang);
  if (targetLang === baseSupportLang) return;
  if (!hasAI()) {
    if (showHintIfNoKey) showToast(t("ai_needed_i18n"), "warn", 3800);
    return;
  }

  const hasIndexOverlay = Boolean(state.overlayCache[`${state.activeCourseBase}:${targetLang}:index.json`]);
  const texts = [];
  if (!hasIndexOverlay) {
    (state.course?.secciones || []).forEach(sec => {
      if (!sec.etapa_titulo_i18n?.[targetLang]) texts.push(sec.titulo);
      (sec.unidades || []).forEach(u => {
        if (!u.titulo_i18n?.[targetLang]) texts.push(u.titulo);
        if (u.descripcion && !u.descripcion_i18n?.[targetLang]) texts.push(u.descripcion);
      });
    });
  }
  state.vocabList.forEach(v => texts.push(v.traduccion, v.ejemplo_es));
  state.srsCards.forEach(c => texts.push(c.spanish, c.ejemplo_es));
  state.notebook.forEach(n => {
    texts.push(n.titulo, n.teoria?.regla_clave);
    (n.verbos || []).forEach(vb => texts.push(vb.traduccion));
    (n.teoria?.conectores || []).forEach(c => texts.push(c.funcion));
  });

  await ensureContentTranslations(texts);
}

const SVG_ICON_PATHS = {
  check: '<path d="M20 6 9 17l-5-5" />',
  lock: '<rect width="14" height="10" x="5" y="11" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />',
  play: '<polygon points="7 5 19 12 7 19 7 5" />',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />',
  flame: '<path d="M12 3c1.5 3.5 5 5.2 5 9.5a5 5 0 0 1-10 0c0-2.4 1.3-4.2 2.5-5.5 0 1.8.8 2.8 1.8 3.2-.3-2.5.1-5.1.7-7.2Z" />',
  target: '<circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1.2" fill="currentColor" />',
  cloud_check: '<path d="M6.5 18H18a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.7 8.4 4.5 4.5 0 0 0 6.5 18Z" /><path d="m9.5 13.5 1.8 1.8 3.5-3.6" />',
  download: '<path d="M12 4v11" /><path d="m7.5 11 4.5 4.5L16.5 11" /><path d="M5 19h14" />',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36" /><path d="M21 3v6h-6" />',
  speaker: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" />',
  slow: '<circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" />',
  stop: '<rect width="12" height="12" x="6" y="6" rx="2" />',
  chevron_down: '<path d="m6 9 6 6 6-6" />',
  arrow_right: '<path d="M5 12h14" /><path d="m13 6 6 6-6 6" />',
  fast_forward: '<polygon points="4 6 12 12 4 18 4 6" /><polygon points="13 6 21 12 13 18 13 6" />',
  award: '<circle cx="12" cy="9" r="5.5" /><path d="m8.8 13.5-1.3 7.5 4.5-2.4 4.5 2.4-1.3-7.5" />',
  compass: '<circle cx="12" cy="12" r="9" /><polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2" />',
  globe: '<circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5" /><path d="m3 16.5 9 5 9-5" />',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1.4" /><rect width="7" height="7" x="14" y="3" rx="1.4" /><rect width="7" height="7" x="3" y="14" rx="1.4" /><rect width="7" height="7" x="14" y="14" rx="1.4" />',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />',
  headphones: '<path d="M4 13v-1a8 8 0 0 1 16 0v1" /><rect width="3.5" height="6.5" x="3" y="13" rx="1.4" /><rect width="3.5" height="6.5" x="17.5" y="13" rx="1.4" />',
  chat: '<path d="M20 14.5a2.5 2.5 0 0 1-2.5 2.5H8l-4 3.5V6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8Z" />',
  note: '<path d="M9 18h6M10 22h4" /><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />',
  alert: '<path d="m12 4 8.8 15.5H3.2L12 4Z" /><path d="M12 10v4" /><circle cx="12" cy="16.8" r="0.7" fill="currentColor" />',
  x_circle: '<circle cx="12" cy="12" r="9" /><path d="m15 9-6 6M9 9l6 6" />',
  check_circle: '<circle cx="12" cy="12" r="9" /><path d="m8.5 12.4 2.3 2.3 4.8-5" />',
  mute: '<path d="M11 5 6 9H2v6h4l5 4V5Z" /><path d="m22 9-6 6M16 9l6 6" />',
  spark: '<path d="m12 3 1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3Z" />',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',
  file_text: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />',
  loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56" />'
};

function icon(name, cls = "") {
  const paths = SVG_ICON_PATHS[name] || SVG_ICON_PATHS.spark;
  const extra = cls ? ` ${cls}` : "";
  return `<svg class="ui-icon${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

function courseFlagSvg(langCode = "en") {
  const code = String(langCode || "en").slice(0, 2).toLowerCase();
  if (code === "es") {
    return `<svg class="flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="3.75" fill="#C60B1E"/><rect y="3.75" width="21" height="7.5" fill="#FFC400"/><rect y="11.25" width="21" height="3.75" fill="#C60B1E"/><rect x="0.4" y="0.4" width="20.2" height="14.2" rx="2" fill="none" stroke="rgba(128,128,128,0.28)" stroke-width="0.8"/></svg>`;
  }
  if (code === "cs") {
    return `<svg class="flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="7.5" fill="#F8F7F3"/><rect y="7.5" width="21" height="7.5" fill="#C9332B"/><polygon points="0,0 10.5,7.5 0,15" fill="#1B4B8A"/><rect x="0.4" y="0.4" width="20.2" height="14.2" rx="2" fill="none" stroke="rgba(128,128,128,0.28)" stroke-width="0.8"/></svg>`;
  }
  if (code === "fr") {
    return `<svg class="flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="7" height="15" fill="#1A3F7A"/><rect x="7" width="7" height="15" fill="#F8F7F3"/><rect x="14" width="7" height="15" fill="#C22E38"/><rect x="0.4" y="0.4" width="20.2" height="14.2" rx="2" fill="none" stroke="rgba(128,128,128,0.28)" stroke-width="0.8"/></svg>`;
  }
  return `<svg class="flag-svg" viewBox="0 0 21 15" aria-hidden="true"><rect width="21" height="15" fill="#193C73"/><path d="M0 0 L21 15 M21 0 L0 15" stroke="#F8F7F3" stroke-width="2.8"/><path d="M0 0 L21 15 M21 0 L0 15" stroke="#C42B36" stroke-width="1.4"/><path d="M10.5 0 V15 M0 7.5 H21" stroke="#F8F7F3" stroke-width="4.4"/><path d="M10.5 0 V15 M0 7.5 H21" stroke="#C42B36" stroke-width="2.4"/><rect x="0.4" y="0.4" width="20.2" height="14.2" rx="2" fill="none" stroke="rgba(128,128,128,0.28)" stroke-width="0.8"/></svg>`;
}

function nodeRoleIcon(nodeMeta) {
  const rol = nodeMeta?.rol || "";
  if (rol === "bloque_1") return icon("compass");
  if (rol === "bloque_2") return icon("grid");
  if (rol === "bloque_3") return icon("bolt");
  if (rol === "contexto") return icon("headphones");
  if (rol === "conversacion" || nodeMeta?.tipo === "conversacion") return icon("chat");
  return icon("layers");
}

function applyTheme(theme) {
  const valid = theme === "light" ? "light" : "dark";
  state.uiTheme = valid;
  localStorage.setItem("lc_ui_theme", valid);
  if (valid === "light") document.documentElement.setAttribute("data-theme", "light");
  else document.documentElement.removeAttribute("data-theme");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", valid === "light" ? "#F4F6F9" : "#0F1116");
}

function refreshCourseSelectorLabels() {
  if (!el.langSelector || !state.catalog.length) return;
  const currentVal = el.langSelector.value;
  el.langSelector.innerHTML = state.catalog
    .map(c => {
      const code = (c.id || c.codigo || "").slice(0, 2).toUpperCase();
      return `<option value="${escapeHtml(c.ruta)}">${escapeHtml(code)} · ${escapeHtml(getLocalizedCourseName(c))}</option>`;
    })
    .join("");
  if (currentVal) el.langSelector.value = currentVal;
}

function applyTranslations() {
  document.documentElement.lang = getEffectiveUiLang();
  document.querySelectorAll("[data-i18n]").forEach(node => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(node => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-title]").forEach(node => {
    node.title = t(node.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(node => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });
  refreshCourseSelectorLabels();
  updateTopbarStreak();
  syncOfflineButtonInSettings();
  updateImmersionBadgeUI();
  syncWritingViewUI();
  syncTalkViewUI();
}

let swRefreshing = false;
let forceUpdateInProgress = false;

function normalizeAppCacheKey(rawUrl) {
  const url = new URL(rawUrl, window.location.href);
  let pathname = url.pathname;
  if (pathname.endsWith("/")) pathname += "index.html";
  return `${url.origin}${pathname}`;
}

function triggerReloadOnce() {
  if (swRefreshing) return;
  swRefreshing = true;
  window.location.reload();
}

function waitForWorkerActivation(worker, timeoutMs = 4500) {
  return new Promise((resolve) => {
    if (!worker || worker.state === "activated" || worker.state === "redundant") {
      resolve(worker?.state === "activated");
      return;
    }
    let settled = false;
    const done = (val) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.removeEventListener("statechange", onState);
      resolve(val);
    };
    const onState = () => {
      if (worker.state === "installed") {
        try { worker.postMessage({ type: "SKIP_WAITING" }); } catch (e) {}
      } else if (worker.state === "activated") {
        done(true);
      } else if (worker.state === "redundant") {
        done(false);
      }
    };
    const timer = setTimeout(() => done(false), timeoutMs);
    worker.addEventListener("statechange", onState);
    if (worker.state === "installed") {
      try { worker.postMessage({ type: "SKIP_WAITING" }); } catch (e) {}
    }
  });
}

async function purgeCourseUnitCache(courseBase = "") {
  if ("caches" in window) {
    try {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      const keys = await cache.keys();
      const cleanBase = String(courseBase || "").replace(/^\/+|\/+$/g, "");
      const needle = cleanBase ? `/${cleanBase}/u` : "/idiomas/";
      await Promise.all(
        keys
          .filter((req) => {
            const { pathname } = new URL(req.url);
            if (!/\/idiomas\/[a-z0-9_-]+\/u\d+\.json$/i.test(pathname)) return false;
            return cleanBase ? pathname.includes(needle) : true;
          })
          .map((req) => cache.delete(req))
      );
    } catch (e) {}
  }
  if ("serviceWorker" in navigator && navigator.serviceWorker.controller) {
    try {
      navigator.serviceWorker.controller.postMessage({ type: "PURGE_COURSE_UNITS", courseBase });
    } catch (e) {}
  }
}

async function forceAppUpdate() {
  if (forceUpdateInProgress) return;
  if (!navigator.onLine) return showToast(t("err_connection"), "warn");

  forceUpdateInProgress = true;
  const btn = document.getElementById("btn-force-update");
  if (btn) btn.disabled = true;

  try {
    // 1. Limpia u*.json cacheadas en SWR y revalida activamente el app shell + índices
    await purgeCourseUnitCache("");
    if ("caches" in window) {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      const shellUrls = ["./index.html", "./styles.css", "./app.js", "./manifest.json", "./idiomas/cursos.json"];
      if (state.activeCourseBase) shellUrls.push(`./${state.activeCourseBase}/index.json`);
      await Promise.all(shellUrls.map(async (u) => {
        try {
          const res = await fetch(u, { cache: "no-cache" });
          if (res && res.ok) await cache.put(normalizeAppCacheKey(u), res.clone());
        } catch (e) {}
      }));
    }

    // 2. Busca nuevo Service Worker y espera a que se active antes de recargar
    if ("serviceWorker" in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(async (reg) => {
        try {
          await reg.update();
          const pending = reg.waiting || reg.installing;
          if (pending) await waitForWorkerActivation(pending, 4500);
        } catch (e) {}
      }));
    }

    triggerReloadOnce();
  } finally {
    forceUpdateInProgress = false;
    if (btn) btn.disabled = false;
  }
}

async function clearCacheAndReload() {
  if (forceUpdateInProgress) return;
  forceUpdateInProgress = true;
  const btn = document.getElementById("btn-clear-cache-reload");
  if (btn) btn.disabled = true;

  try {
    // Limpia únicamente las cachés del Service Worker sin tocar localStorage
    if ("caches" in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k).catch(() => false)));
    }
    if ("serviceWorker" in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(async (reg) => {
        try {
          await reg.update();
          const pending = reg.waiting || reg.installing;
          if (pending) await waitForWorkerActivation(pending, 4000);
        } catch (e) {}
      }));
    }
    triggerReloadOnce();
  } finally {
    forceUpdateInProgress = false;
    if (btn) btn.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  state.contentDict = loadContentDict(getEffectiveContentLang());
  applyTheme(state.uiTheme);
  applyTranslations();

  if ("serviceWorker" in navigator) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController && !forceUpdateInProgress) return;
      triggerReloadOnce();
    });

    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
      .then((reg) => {
        if (reg.waiting) {
          try { reg.waiting.postMessage({ type: "SKIP_WAITING" }); } catch (e) {}
        }
        reg.addEventListener("updatefound", () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener("statechange", () => {
            if (installing.state === "installed" && navigator.serviceWorker.controller) {
              try { installing.postMessage({ type: "SKIP_WAITING" }); } catch (e) {}
            }
          });
        });
        return reg.update();
      })
      .catch(() => {});
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = populateVoiceSelector;
  }

  setupTabs();
  setupEventListeners();
  setupWritingPractice();
  setupTalkPractice();
  updateAiButtonUI();
  await loadCatalogAndActiveCourse();
});

// =========================================================================
// CARGA MODULAR: cursos.json -> <idioma>/index.json -> uX.json
// =========================================================================

async function loadCatalogAndActiveCourse() {
  try {
    const savedBase = (localStorage.getItem("lc_active_course_dir") || "").replace(/\/$/, "");
    const speculativeIndexPromise = savedBase
      ? fetch(`./${savedBase}/index.json`).then(r => (r.ok ? r.json() : null)).catch(() => null)
      : Promise.resolve(null);

    const res = await fetch("./idiomas/cursos.json");
    const data = await res.json();
    state.catalog = Array.isArray(data.cursos) ? data.cursos : [];

    refreshCourseSelectorLabels();

    const validSaved = Boolean(savedBase) && state.catalog.some(c => c.ruta === savedBase);
    const targetBase = validSaved ? savedBase : (state.catalog[0]?.ruta || "idiomas/en");
    const preloadedCourse = validSaved ? await speculativeIndexPromise : null;

    el.langSelector.value = targetBase;
    await loadCourseIndex(targetBase, preloadedCourse);
  } catch (e) {
    el.roadmapContainer.innerHTML = `<p class="empty-state">${escapeHtml(t("err_load_catalog"))}</p>`;
  }
}

function updateCourseIdentityUI() {
  const activeEntry = (state.catalog || []).find(c => c.ruta === state.activeCourseBase) || null;
  const rawCode = (activeEntry?.id || state.course?.idioma_codigo || "en").slice(0, 2).toLowerCase();
  document.documentElement.dataset.course = rawCode;
  if (el.coursePillFlag) el.coursePillFlag.innerHTML = courseFlagSvg(rawCode);
  if (el.coursePillCode) el.coursePillCode.textContent = rawCode.toUpperCase();
  if (el.coursePillName) el.coursePillName.textContent = getLocalizedCourseName(activeEntry || state.course);
}

function getCourseBucketSummary(courseEntry) {
  const langKey = courseEntry?.codigo || courseEntry?.ruta || "";
  const bucket = langKey ? readLangBucket(langKey) : null;
  const words = bucket ? bucket.vocabList.filter(v => v.traduccion && !v.traduccion.startsWith("(")).length : 0;
  const completedNodes = bucket ? bucket.completedNodes.length : 0;
  const now = Date.now();
  const due = bucket ? bucket.srsCards.filter(c => c.spanish && !c.spanish.startsWith("(") && (c.dueAt || 0) <= now).length : 0;
  return { words, completedNodes, due };
}

function openCourseSwitcherModal() {
  if (!el.courseSwitcherModal || !el.courseSwitcherList) return;
  const nowSummary = (c) => {
    const { words, completedNodes, due } = getCourseBucketSummary(c);
    if (words === 0 && completedNodes === 0) return t("course_stat_new");
    const parts = [t("course_stat_words", { n: words }), t("course_stat_nodes", { n: completedNodes })];
    if (due > 0) parts.push(t("course_stat_due", { n: due }));
    return parts.join(" · ");
  };

  el.courseSwitcherList.innerHTML = (state.catalog || []).map(c => {
    const isActive = c.ruta === state.activeCourseBase;
    const rawCode = (c.id || c.codigo || "en").slice(0, 2).toLowerCase();
    const code = rawCode.toUpperCase();
    return `
      <button type="button" class="course-option-card ${isActive ? "active" : ""}" data-course-id="${escapeHtml(rawCode)}" data-course-ruta="${escapeHtml(c.ruta)}">
        <span class="course-option-left">
          <span class="course-option-flag">${courseFlagSvg(rawCode)}</span>
          <span>
            <div class="course-option-name">${escapeHtml(getLocalizedCourseName(c))}</div>
            <div class="course-option-meta">${escapeHtml(code)} · ${escapeHtml(nowSummary(c))}</div>
          </span>
        </span>
        ${isActive ? `<span class="course-option-check">${icon("check", "ui-icon-xs")}<span>${escapeHtml(t("course_active_badge"))}</span></span>` : `<span class="course-option-arrow">${icon("arrow_right", "ui-icon-sm")}</span>`}
      </button>
    `;
  }).join("");

  el.courseSwitcherList.querySelectorAll(".course-option-card").forEach(btn => {
    btn.addEventListener("click", () => {
      const ruta = btn.dataset.courseRuta;
      el.courseSwitcherModal.classList.add("hidden");
      if (ruta && ruta !== state.activeCourseBase) {
        if (el.langSelector) el.langSelector.value = ruta;
        loadCourseIndex(ruta);
      }
    });
  });
  el.courseSwitcherModal.classList.remove("hidden");
}

function updateImmersionBadgeUI() {
  const courseLang = getActiveCourseLang();
  const activeSupport = getEffectiveContentLang();
  const show = Boolean(state.course && state.uiLang === courseLang);
  const label = show ? t("immersion_badge", { lang: activeSupport.toUpperCase() }) : "";
  const aria = t("immersion_change_aria");
  const chipHtml = show
    ? `${icon("globe", "ui-icon-xs")}<span>${escapeHtml(label)}</span>${icon("chevron_down", "ui-icon-xs")}`
    : "";

  if (el.nbImmersionBar && el.btnImmersionLangNb) {
    el.nbImmersionBar.classList.toggle("hidden", !show);
    if (show) {
      el.btnImmersionLangNb.innerHTML = chipHtml;
      el.btnImmersionLangNb.setAttribute("aria-label", aria);
      el.btnImmersionLangNb.title = aria;
    }
  }

  if (el.writeImmersionBar && el.btnImmersionLangWrite) {
    el.writeImmersionBar.classList.toggle("hidden", !show);
    if (show) {
      el.btnImmersionLangWrite.innerHTML = chipHtml;
      el.btnImmersionLangWrite.setAttribute("aria-label", aria);
      el.btnImmersionLangWrite.title = aria;
    }
  }

  if (el.talkImmersionBar && el.btnImmersionLangTalk) {
    el.talkImmersionBar.classList.toggle("hidden", !show);
    if (show) {
      el.btnImmersionLangTalk.innerHTML = chipHtml;
      el.btnImmersionLangTalk.setAttribute("aria-label", aria);
      el.btnImmersionLangTalk.title = aria;
    }
  }

  const pathBtn = document.getElementById("btn-immersion-lang-path");
  if (pathBtn) {
    pathBtn.classList.toggle("hidden", !show);
    if (show) {
      pathBtn.innerHTML = chipHtml;
      pathBtn.setAttribute("aria-label", aria);
      pathBtn.title = aria;
    }
  }
}

function closeImmersionLangModal() {
  el.immersionLangModal?.classList.add("hidden");
}

function openImmersionLangModal(courseLang = getActiveCourseLang(), isChangeMode = false) {
  if (!el.immersionLangModal || !el.immersionLangList) return;
  const targetCourseLang = String(courseLang || getActiveCourseLang()).toLowerCase();
  const currentActive = isChangeMode ? getEffectiveContentLang() : "";

  if (el.immersionLangDesc) {
    el.immersionLangDesc.textContent = t("immersion_modal_desc");
  }

  el.immersionLangList.innerHTML = SUPPORTED_IMMERSION_LANGS.map(langCode => {
    const isSameCourse = langCode === targetCourseLang;
    const isCurrent = Boolean(isChangeMode && !isSameCourse && currentActive === langCode);
    const nativeName = IMMERSION_LANG_NATIVE_NAMES[langCode] || langCode.toUpperCase();
    return `
      <button type="button" class="course-option-card ${isCurrent ? "active" : ""}" data-immersion-lang="${escapeHtml(langCode)}" ${isSameCourse ? "disabled aria-disabled=\"true\" style=\"opacity:0.45;cursor:not-allowed;\"" : ""}>
        <span class="course-option-left">
          <span class="course-option-flag">${courseFlagSvg(langCode)}</span>
          <span>
            <div class="course-option-name">${escapeHtml(nativeName)}</div>
            <div class="course-option-meta">${escapeHtml(langCode.toUpperCase())}${isSameCourse ? ` · ${escapeHtml(t("course_active_badge"))}` : ""}</div>
          </span>
        </span>
        ${isCurrent
          ? `<span class="course-option-check">${icon("check", "ui-icon-xs")}</span>`
          : (isSameCourse ? "" : `<span class="course-option-arrow">${icon("arrow_right", "ui-icon-sm")}</span>`)}
      </button>
    `;
  }).join("");

  el.immersionLangList.querySelectorAll("[data-immersion-lang]:not([disabled])").forEach(btn => {
    btn.addEventListener("click", async () => {
      const chosen = btn.dataset.immersionLang;
      if (!chosen || chosen === targetCourseLang) return;
      saveImmersionLang(targetCourseLang, chosen);
      closeImmersionLangModal();
      await refreshActiveCourseLocalization();
      await syncAllVisibleTranslations(true);
      applyTranslations();
      updateCourseIdentityUI();
      updateImmersionBadgeUI();
      renderRoadmap();
      renderNotebook();
      renderSRSView(false);
      syncWritingViewUI();
      syncTalkViewUI();
      renderStreakCalendar();
    });
  });

  el.immersionLangModal.classList.remove("hidden");
}

function maybePromptImmersionLang() {
  if (!state.course) return false;
  const courseLang = getActiveCourseLang();
  if (state.uiLang === courseLang && !getSavedImmersionLang(courseLang)) {
    openImmersionLangModal(courseLang, false);
    return true;
  }
  return false;
}

function renderOfflineButtonInner() {
  if (state.isOfflineOutdated) {
    return `${icon("refresh", "ui-icon-xs")}<span data-offline-label>${escapeHtml(t("offline_update"))}</span>`;
  }
  if (state.isCourseOfflineReady) {
    return `${icon("cloud_check", "ui-icon-xs")}<span data-offline-label>${escapeHtml(t("offline_ready"))}</span>`;
  }
  return `${icon("download", "ui-icon-xs")}<span data-offline-label>${escapeHtml(t("offline_save"))}</span>`;
}

function updateOfflineButtonDOM() {
  const btn = document.getElementById("btn-download-offline");
  if (!btn || state.isDownloadingOffline) return;
  btn.classList.toggle("outdated", Boolean(state.isOfflineOutdated));
  btn.classList.toggle("ready", !state.isOfflineOutdated && Boolean(state.isCourseOfflineReady));
  btn.innerHTML = renderOfflineButtonInner();
}

let prefetchIdleHandle = 0;
function scheduleActiveUnitsPrefetch() {
  if (!state.course) return;
  const run = () => {
    prefetchIdleHandle = 0;
    if (!state.course) return;
    const allUnits = getFixedCourseUnitMetas().filter(u => u.archivo);
    if (!allUnits.length) return;
    const activeIdx = allUnits.findIndex(u => (u.nodos || []).some(n => getNodeCompletedRounds(n) < getNodeTotalRounds(n)));
    const idx = activeIdx >= 0 ? activeIdx : 0;
    const targets = [allUnits[idx], allUnits[idx + 1]].filter(Boolean);
    targets.forEach((um) => {
      if (state.unitCache[um.id]) return;
      fetch(getUnitFileUrl(um))
        .then(r => (r.ok ? r.json() : null))
        .then(data => {
          if (data && state.course && !state.unitCache[um.id]) {
            state.unitCache[um.id] = { ...um, ...data };
          }
        })
        .catch(() => {});
    });
  };
  if (typeof window.requestIdleCallback === "function") {
    if (prefetchIdleHandle) window.cancelIdleCallback(prefetchIdleHandle);
    prefetchIdleHandle = window.requestIdleCallback(run, { timeout: 1400 });
  } else {
    clearTimeout(prefetchIdleHandle);
    prefetchIdleHandle = setTimeout(run, 350);
  }
}

async function loadCourseIndex(basePath, preloadedCourse = null) {
  state.activeCourseBase = basePath.replace(/\/$/, "");
  localStorage.setItem("lc_active_course_dir", state.activeCourseBase);
  state.rawUnitCache = {};
  state.unitCache = {};

  try {
    if (preloadedCourse && typeof preloadedCourse === "object") {
      state.rawCourse = preloadedCourse;
    } else {
      const res = await fetch(`./${state.activeCourseBase}/index.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.rawCourse = await res.json();
    }

    await refreshActiveCourseLocalization();

    // Si cambió version_curso o el total real de unidades cargadas respecto a lo cacheado, purga metadatos y u*.json obsoletas
    const cacheVerKey = `lc_swr_ver_${state.activeCourseBase}`;
    const cacheCountKey = `lc_course_unit_count_${state.activeCourseBase}`;
    const offlineVerKey = `lc_offline_ver_${state.activeCourseBase}`;
    const remoteVer = state.course.version_curso || "";
    const loadedUnitCount = getFixedCourseUnitMetas().length;
    const prevSwrVer = localStorage.getItem(cacheVerKey) || "";
    const prevUnitCount = Number(localStorage.getItem(cacheCountKey) || "0");
    const unitCountChanged = prevUnitCount > 0 && loadedUnitCount > 0 && prevUnitCount !== loadedUnitCount;
    const versionChanged = Boolean(remoteVer && prevSwrVer && prevSwrVer !== remoteVer);
    if (versionChanged || unitCountChanged) {
      state.rawUnitCache = {};
      state.unitCache = {};
      if (unitCountChanged) {
        localStorage.removeItem(offlineVerKey);
      }
      await purgeCourseUnitCache(state.activeCourseBase);
    }
    if (remoteVer) {
      localStorage.setItem(cacheVerKey, remoteVer);
    }
    if (loadedUnitCount > 0) {
      localStorage.setItem(cacheCountKey, String(loadedUnitCount));
    }

    const langKey = state.course.idioma_codigo || state.activeCourseBase;
    loadLanguageState(langKey);
    updateCourseIdentityUI();
    enrichSavedVocabFromGlossary();
    await syncAllVisibleTranslations(false);

    state.notebookSearch = "";
    state.notebookLimit = 60;
    if (el.nbSearch) el.nbSearch.value = "";
    state.srsPracticeAll = false;
    state.srsIndex = 0;
    state.srsSessionQueue = [];
    state.srsSessionHits = 0;
    state.srsSessionErrors = 0;
    state.srsSessionActive = false;

    if (!el.activeLessonView.classList.contains("hidden")) {
      exitLesson();
    }

    populateVoiceSelector();
    applyTranslations();
    updateBadges();
    updateImmersionBadgeUI();
    onWritingCourseChanged();
    renderNotebook();
    renderSRSView(true);
    renderRoadmap();
    renderStreakCalendar();
    maybePromptImmersionLang();

    const loadedBase = state.activeCourseBase;
    checkOfflineStatus().then(() => {
      if (state.activeCourseBase === loadedBase) updateOfflineButtonDOM();
    });
    scheduleActiveUnitsPrefetch();
    syncCompletedUnitsToNotebook();
  } catch (e) {
    el.roadmapContainer.innerHTML = `<p class="empty-state">${escapeHtml(t("err_load_index"))}</p>`;
  }
}

function getUnitFileUrl(unitMeta) {
  return `./${state.activeCourseBase}/${unitMeta.archivo}`;
}

async function loadUnitData(unitMeta) {
  const contentLang = getEffectiveContentLang();
  const baseSupportLang = getCourseBaseSupportLang();
  const cacheKey = `${unitMeta.id}:${contentLang}`;
  let merged = unitMeta;
  if (unitMeta.archivo) {
    if (state.unitCache[cacheKey]) {
      merged = state.unitCache[cacheKey];
    } else {
      let rawUnit = state.rawUnitCache[unitMeta.id];
      if (!rawUnit) {
        const url = getUnitFileUrl(unitMeta);
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        rawUnit = await res.json();
        state.rawUnitCache[unitMeta.id] = rawUnit;
      }
      const overlayUnit = contentLang !== baseSupportLang
        ? await fetchOverlayJson(state.activeCourseBase, contentLang, unitMeta.archivo)
        : null;
      const localizedUnit = aplicarTraduccionUnidad(rawUnit, overlayUnit);
      merged = { ...unitMeta, ...localizedUnit };
      state.unitCache[cacheKey] = merged;
    }
  }
  const hasUnitOverlay = Boolean(unitMeta.archivo && state.overlayCache[`${state.activeCourseBase}:${contentLang}:${unitMeta.archivo}`]);
  if (contentLang !== baseSupportLang && !hasUnitOverlay) {
    await ensureContentTranslations(collectUnitTranslatableTexts(merged));
  }
  return merged;
}

// === GESTIÓN OFFLINE CON CONTROL DE VERSIÓN ===
async function checkOfflineStatus() {
  state.isCourseOfflineReady = false;
  state.isOfflineOutdated = false;
  if (!("caches" in window) || !state.course) return;
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    const unitMetas = getFixedCourseUnitMetas().filter(u => u.archivo);
    if (!unitMetas.length) return;
    const checks = await Promise.all(unitMetas.map(u => cache.match(getUnitFileUrl(u), { ignoreSearch: true })));
    if (!checks.every(Boolean)) return;

    const savedVer = localStorage.getItem(`lc_offline_ver_${state.activeCourseBase}`) || "";
    const remoteVer = state.course.version_curso || "";
    if (remoteVer && savedVer && savedVer !== remoteVer) state.isOfflineOutdated = true;
    else state.isCourseOfflineReady = true;
  } catch (e) {
    state.isCourseOfflineReady = false;
  }
}

async function downloadCourseOffline() {
  if (state.isDownloadingOffline || !state.course) return;
  if (!("caches" in window)) return showToast(t("err_cache_unsupported"), "warn");

  const unitMetas = getFixedCourseUnitMetas().filter(u => u.archivo);
  const urls = ["./idiomas/cursos.json", `./${state.activeCourseBase}/index.json`, ...unitMetas.map(getUnitFileUrl)];

  state.isDownloadingOffline = true;
  const btn = document.getElementById("btn-download-offline");
  if (btn) { btn.disabled = true; btn.innerHTML = `${icon("download", "ui-icon-xs")}<span>0/${urls.length}</span>`; }

  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    let done = 0;
    for (let i = 0; i < urls.length; i += 5) {
      const batch = urls.slice(i, i + 5);
      await Promise.all(batch.map(async (url) => {
        const fetchUrl = url.includes("/u") ? `${url}${url.includes("?") ? "&" : "?"}fresh=1` : url;
        const res = await fetch(fetchUrl, { cache: "no-cache" });
        if (res.ok) await cache.put(normalizeAppCacheKey(url), res.clone());
        done++;
        if (btn) btn.innerHTML = `${icon("download", "ui-icon-xs")}<span>${done}/${urls.length}</span>`;
      }));
    }
    if (state.course.version_curso) {
      localStorage.setItem(`lc_offline_ver_${state.activeCourseBase}`, state.course.version_curso);
      localStorage.setItem(`lc_swr_ver_${state.activeCourseBase}`, state.course.version_curso);
    }
    state.isCourseOfflineReady = true;
    state.isOfflineOutdated = false;
    showToast(t("offline_ready"), "ok", 2000);
  } catch (e) {
    showToast(t("err_save_course"), "err");
  } finally {
    state.isDownloadingOffline = false;
    renderRoadmap();
  }
}

// =========================================================================
// ALMACENAMIENTO POR IDIOMA Y HÁBITO DIARIO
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
      completed.forEach(id => { if (!progress[id]) progress[id] = 3; });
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

function loadLanguageState(langCode) {
  state.activeLangKey = langCode;
  const bucket = readLangBucket(langCode);
  const cleanVocab = bucket.vocabList.filter(v => v.traduccion && !v.traduccion.startsWith("("));
  const cleanSrs = bucket.srsCards.filter(c =>
    c.spanish && !c.spanish.startsWith("(") && !SRS_INSTRUCTION_PREFIX.test(c.spanish.trim())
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

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getYesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function computeBestStreakFromDays(daysMap = {}) {
  const activeDates = Object.keys(daysMap)
    .filter(k => Number(daysMap[k] || 0) > 0 && /^\d{4}-\d{2}-\d{2}$/.test(k))
    .sort();
  if (!activeDates.length) return 0;
  let best = 1;
  let run = 1;
  for (let i = 1; i < activeDates.length; i++) {
    const prev = new Date(activeDates[i - 1] + "T12:00:00");
    const curr = new Date(activeDates[i] + "T12:00:00");
    const diffDays = Math.round((curr - prev) / 86400000);
    if (diffDays === 1) {
      run += 1;
      if (run > best) best = run;
    } else if (diffDays > 1) {
      run = 1;
    }
  }
  return best;
}

function readDailyStats() {
  try {
    const raw = JSON.parse(localStorage.getItem("lc_daily_activity") || "{}");
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    const days = (raw.days && typeof raw.days === "object") ? raw.days : {};
    const todayCount = Number(days[today] || 0);
    let streak = Number(raw.streak || 0);
    if (raw.lastActiveDay !== today && raw.lastActiveDay !== yesterday) streak = 0;
    const bestStreak = Math.max(streak, Number(raw.bestStreak || 0), computeBestStreakFromDays(days));
    return { streak, bestStreak, todayCount, dailyGoal: 2, days };
  } catch (e) {
    return { streak: 0, bestStreak: 0, todayCount: 0, dailyGoal: 2, days: {} };
  }
}

function updateTopbarStreak() {
  const daily = readDailyStats();
  const countEl = document.getElementById("topbar-streak-count");
  const btnEl = document.getElementById("btn-streak-calendar");
  if (countEl) countEl.textContent = String(daily.streak);
  if (btnEl) {
    btnEl.classList.toggle("is-lit", daily.streak > 0);
    btnEl.setAttribute("aria-label", t("streak_title", { days: formatDays(daily.streak) }));
    btnEl.title = t("streak_title", { days: formatDays(daily.streak) });
  }
}

function syncOfflineButtonInSettings() {
  const btn = document.getElementById("btn-download-offline");
  if (!btn) return;
  const offlineBtnClass = state.isOfflineOutdated ? "outdated" : state.isCourseOfflineReady ? "ready" : "";
  btn.className = `btn-offline settings-offline-btn ${offlineBtnClass}`.trim();
  btn.innerHTML = renderOfflineButtonInner();
}

let streakCalViewDate = new Date();

function renderStreakCalendar() {
  const daily = readDailyStats();
  const titleEl = document.getElementById("streak-modal-title");
  const bestEl = document.getElementById("streak-best-label");
  const monthLabelEl = document.getElementById("streak-cal-month-label");
  const weekdaysEl = document.getElementById("streak-cal-weekdays");
  const gridEl = document.getElementById("streak-cal-grid");
  if (!gridEl) return;

  if (titleEl) titleEl.textContent = t("streak_title", { days: formatDays(daily.streak) });
  if (bestEl) bestEl.textContent = t("streak_best", { days: formatDays(daily.bestStreak) });

  const uiLang = getEffectiveUiLang();
  const localeMap = { es: "es-ES", en: "en-US", fr: "fr-FR", cs: "cs-CZ" };
  const locale = localeMap[uiLang] || "es-ES";
  const year = streakCalViewDate.getFullYear();
  const month = streakCalViewDate.getMonth();

  if (monthLabelEl) {
    const rawMonth = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(new Date(year, month, 1));
    monthLabelEl.textContent = rawMonth.charAt(0).toUpperCase() + rawMonth.slice(1);
  }

  const labels = WEEK_DAY_LABELS[uiLang] || WEEK_DAY_LABELS.es;
  if (weekdaysEl) {
    weekdaysEl.innerHTML = labels.map(l => `<span>${escapeHtml(l)}</span>`).join("");
  }

  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayKey = getTodayKey();

  const cells = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push(`<div class="streak-cal-cell is-empty" aria-hidden="true"></div>`);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const col = (startOffset + day - 1) % 7;
    const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const prevKey = day > 1 ? `${year}-${String(month + 1).padStart(2, "0")}-${String(day - 1).padStart(2, "0")}` : "";
    const nextKey = day < daysInMonth ? `${year}-${String(month + 1).padStart(2, "0")}-${String(day + 1).padStart(2, "0")}` : "";

    const isDone = Number(daily.days[key] || 0) > 0;
    const isToday = key === todayKey;
    const prevDone = col > 0 && prevKey && Number(daily.days[prevKey] || 0) > 0;
    const nextDone = col < 6 && nextKey && Number(daily.days[nextKey] || 0) > 0;

    let runCls = "";
    if (isDone) {
      if (prevDone && nextDone) runCls = "is-done is-run-mid";
      else if (prevDone) runCls = "is-done is-run-end";
      else if (nextDone) runCls = "is-done is-run-start";
      else runCls = "is-done is-run-single";
    }

    cells.push(`<div class="streak-cal-cell ${runCls} ${isToday ? "is-today" : ""}" role="gridcell"><span>${day}</span></div>`);
  }

  gridEl.innerHTML = cells.join("");
}

function openStreakModal() {
  streakCalViewDate = new Date();
  renderStreakCalendar();
  document.getElementById("streak-modal")?.classList.remove("hidden");
}

function closeStreakModal() {
  document.getElementById("streak-modal")?.classList.add("hidden");
}

function renderWeekStreakHtml(daysMap = {}) {
  const labels = WEEK_DAY_LABELS[getEffectiveUiLang()] || WEEK_DAY_LABELS.es;
  const now = new Date();
  const todayKey = getTodayKey();
  const dayOfWeek = (now.getDay() + 6) % 7;
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOfWeek);

  return `<div class="week-streak-row">` + labels.map((lbl, idx) => {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + idx);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const isDone = Number(daysMap[key] || 0) > 0;
    const isToday = key === todayKey;
    return `<div class="day-pill ${isDone ? "done" : ""} ${isToday ? "today" : ""}"><span>${lbl}</span><span class="day-dot"></span></div>`;
  }).join("") + `</div>`;
}

function renderBoxMeter(box = 1) {
  const level = Math.max(1, Math.min(5, Number(box) || 1));
  const bars = Array.from({ length: 5 }, (_, i) => `<span class="box-bar ${i < level ? "on" : ""}"></span>`).join("");
  return `<span class="box-meter" aria-hidden="true">${bars}</span>`;
}

function recordDailySession() {
  try {
    const raw = JSON.parse(localStorage.getItem("lc_daily_activity") || "{}");
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    const days = (raw.days && typeof raw.days === "object") ? raw.days : {};
    days[today] = Number(days[today] || 0) + 1;

    let streak = Number(raw.streak || 0);
    if (raw.lastActiveDay === today) streak = Math.max(1, streak);
    else if (raw.lastActiveDay === yesterday) streak += 1;
    else streak = 1;

    const bestStreak = Math.max(streak, Number(raw.bestStreak || 0), computeBestStreakFromDays(days));
    localStorage.setItem("lc_daily_activity", JSON.stringify({ streak, bestStreak, lastActiveDay: today, days }));
    updateTopbarStreak();
  } catch (e) {}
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
  const tStr = String(terminacion || "").trim();
  if (!r) return `<span class="ending-part">${escapeHtml(tStr)}</span>`;
  if (!tStr) return `<strong>${escapeHtml(r)}</strong>`;

  const rLow = r.toLowerCase();
  const tLow = tStr.toLowerCase();
  if (
    tStr.startsWith("(") || tStr.startsWith("->") || tStr.includes(" ") || r.includes("/") ||
    tLow.startsWith(rLow) || rLow === "be" ||
    /^(am|is|are|was|were|has|have|had|do|does|did|don't|doesn't|didn't|went|can|will)$/.test(tLow)
  ) {
    return `<span class="ending-part">${escapeHtml(tStr)}</span>`;
  }
  const cleanEnding = tStr.startsWith("-") ? tStr.slice(1) : tStr;
  return `<strong>${escapeHtml(r)}</strong><span class="ending-part">${escapeHtml(cleanEnding)}</span>`;
}

function updateAiButtonUI() {
  if (!el.btnAiSettings) return;
  el.btnAiSettings.classList.remove("ai-active-btn");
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

// === CONFETI, SONIDOS, TOASTS Y COPIA DE SEGURIDAD ===
function launchConfetti() {
  let layer = document.getElementById("confetti-layer");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "confetti-layer";
    layer.className = "confetti-layer";
    document.body.appendChild(layer);
  }
  layer.innerHTML = "";
  const colors = ["#3B82F6", "#10B981", "#F59E0B", "#F97316", "#F43F6E", "#38BDF8"];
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

let audioCtx = null;

function isSfxEnabled() {
  return localStorage.getItem("lc_sfx_enabled") !== "0";
}

function playSfx(type) {
  if (!isSfxEnabled()) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    const playTone = (freq, startOffset, dur, wave = "sine", vol = 0.08) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(vol, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur);
    };

    if (type === "click") playTone(520, 0, 0.055, "sine", 0.045);
    else if (type === "ok") {
      playTone(587.33, 0, 0.11, "sine", 0.075);
      playTone(880, 0.08, 0.16, "sine", 0.08);
    } else if (type === "err") {
      playTone(210, 0, 0.14, "triangle", 0.08);
      playTone(165, 0.1, 0.16, "triangle", 0.07);
    } else if (type === "fanfare") {
      playTone(523.25, 0, 0.12, "sine", 0.075);
      playTone(659.25, 0.1, 0.12, "sine", 0.075);
      playTone(783.99, 0.2, 0.14, "sine", 0.08);
      playTone(1046.5, 0.32, 0.28, "sine", 0.085);
    }
  } catch (e) {}
}

function showToast(msg, type = "info", duration = 2800) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const item = document.createElement("div");
  item.className = `toast-item ${type === "ok" ? "toast-ok" : type === "warn" ? "toast-warn" : type === "err" ? "toast-err" : ""}`;
  item.textContent = msg;
  container.appendChild(item);
  setTimeout(() => {
    item.style.opacity = "0";
    item.style.transition = "opacity 0.25s ease";
    setTimeout(() => item.remove(), 260);
  }, duration);
}

function showConfirmModal(message, title = t("confirm_title")) {
  return new Promise((resolve) => {
    const modal = document.getElementById("confirm-modal");
    const titleEl = document.getElementById("confirm-modal-title");
    const msgEl = document.getElementById("confirm-modal-msg");
    const btnOk = document.getElementById("btn-confirm-ok");
    const btnCancel = document.getElementById("btn-confirm-cancel");
    const btnX = document.getElementById("btn-confirm-cancel-x");

    titleEl.textContent = title;
    msgEl.textContent = message;
    modal.classList.remove("hidden");

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        cleanup(false);
      }
    };

    const cleanup = (val) => {
      modal.classList.add("hidden");
      btnOk.onclick = null;
      btnCancel.onclick = null;
      btnX.onclick = null;
      modal.onclick = null;
      document.removeEventListener("keydown", onKeyDown);
      resolve(val);
    };

    btnOk.onclick = () => cleanup(true);
    btnCancel.onclick = () => cleanup(false);
    btnX.onclick = () => cleanup(false);
    modal.onclick = (e) => { if (e.target === modal) cleanup(false); };
    document.addEventListener("keydown", onKeyDown);
  });
}

function exportProgressBackup() {
  const backup = { version: 1, exportedAt: new Date().toISOString(), data: {} };
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith("lc_") && k !== "lc_gemini_key") {
      backup.data[k] = localStorage.getItem(k);
    }
  }
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Luilingo-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(t("saved_ok"), "ok");
}

function importProgressBackup(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      if (!parsed || typeof parsed.data !== "object") throw new Error("Invalid");
      Object.entries(parsed.data).forEach(([k, v]) => {
        if (k.startsWith("lc_") && k !== "lc_gemini_key" && typeof v === "string") {
          localStorage.setItem(k, v);
        }
      });
      showToast(t("saved_ok"), "ok");
      setTimeout(() => window.location.reload(), 800);
    } catch (e) {
      showToast("Error", "err");
    }
  };
  reader.readAsText(file);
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
  el.ttsVoiceSelect.innerHTML = `<option value="">${escapeHtml(t("auto_voice"))}</option>` +
    voices.map(v => `<option value="${escapeHtml(v.voiceURI)}">${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`).join("");
  el.ttsVoiceSelect.value = state.selectedVoicesByLang[base] || "";
}

const TTS_SLOW_RATE = 0.52;
let activeSpeechBtn = null;
let activeSpeechToken = 0;

function clearActiveSpeechBtn() {
  if (activeSpeechBtn) {
    activeSpeechBtn.classList.remove("is-speaking");
    activeSpeechBtn.setAttribute("aria-pressed", "false");
    activeSpeechBtn = null;
  }
}

function speakCustom(text, langCode, rate = 0.92, triggerBtn = null) {
  if (!("speechSynthesis" in window) || !text) return;
  if (triggerBtn && triggerBtn === activeSpeechBtn) {
    stopAllSpeech();
    return;
  }
  stopAllSpeech();
  const myToken = ++activeSpeechToken;
  if (triggerBtn) {
    activeSpeechBtn = triggerBtn;
    triggerBtn.classList.add("is-speaking");
    triggerBtn.setAttribute("aria-pressed", "true");
  }
  const targetLang = langCode || (state.course ? state.course.idioma_codigo : "en-GB");
  const runSpeak = () => {
    if (myToken !== activeSpeechToken) return;
    window.speechSynthesis.cancel();
    setTimeout(() => {
      if (myToken !== activeSpeechToken) return;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = targetLang;
      const voice = getBestVoice(targetLang);
      if (voice) u.voice = voice;
      u.rate = rate;
      u.onend = () => {
        if (myToken === activeSpeechToken) clearActiveSpeechBtn();
      };
      u.onerror = () => {
        if (myToken === activeSpeechToken) clearActiveSpeechBtn();
      };
      window.speechSynthesis.speak(u);
    }, 55);
  };
  if (!window.speechSynthesis.getVoices().length) setTimeout(runSpeak, 120);
  else runSpeak();
}

function speakText(text, rate = 1.0, triggerBtn = null) {
  if (state.cantListenMode) return;
  speakCustom(text, state.course ? state.course.idioma_codigo : "en-GB", rate, triggerBtn);
}

function stopAllSpeech() {
  activeSpeechToken++;
  clearActiveSpeechBtn();
  try {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  } catch {}
}

function closeAllActionMenus(exceptMenu = null) {
  document.querySelectorAll(".action-overflow-menu:not(.hidden)").forEach(menu => {
    if (menu === exceptMenu) return;
    menu.classList.add("hidden");
    const btn = menu.closest(".action-overflow-wrap")?.querySelector(".action-overflow-btn");
    if (btn) btn.setAttribute("aria-expanded", "false");
  });
}

function toggleActionOverflowMenu(btn) {
  const wrap = btn?.closest(".action-overflow-wrap");
  const menu = wrap?.querySelector(".action-overflow-menu");
  if (!menu) return;
  const willOpen = menu.classList.contains("hidden");
  closeAllActionMenus(willOpen ? menu : null);
  menu.classList.toggle("hidden", !willOpen);
  btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
  if (willOpen) {
    menu.classList.remove("align-right");
    const rect = menu.getBoundingClientRect();
    if (rect.right > window.innerWidth - 12) {
      menu.classList.add("align-right");
    }
  }
}

// === NAVEGACIÓN ===
function isPracticeTab(tabId) {
  return tabId === "write-view" || tabId === "talk-view";
}

function syncPracticeMenuState(activeTab = document.body.dataset.activeTab || "path-view") {
  const inPractice = isPracticeTab(activeTab);
  if (el.btnPracticeMenu) {
    el.btnPracticeMenu.classList.toggle("active", inPractice);
  }
  if (el.tabPracticeSubdot) {
    el.tabPracticeSubdot.classList.toggle("hidden", !inPractice);
  }
  if (el.tabPracticeLabel) {
    const labelKey = activeTab === "write-view"
      ? "tab_write"
      : (activeTab === "talk-view" ? "tab_talk" : "tab_practice");
    el.tabPracticeLabel.textContent = t(labelKey);
  }
  if (el.practicePopover) {
    el.practicePopover.querySelectorAll("[data-practice-tab]").forEach(item => {
      item.classList.toggle("active", item.dataset.practiceTab === activeTab);
    });
  }
}

function closePracticeMenu() {
  if (!el.practicePopover || !el.btnPracticeMenu) return;
  el.practicePopover.classList.add("hidden");
  el.btnPracticeMenu.setAttribute("aria-expanded", "false");
}

function togglePracticeMenu() {
  if (!el.practicePopover || !el.btnPracticeMenu) return;
  const willOpen = el.practicePopover.classList.contains("hidden");
  if (!willOpen) {
    closePracticeMenu();
    return;
  }
  syncPracticeMenuState();
  el.practicePopover.classList.remove("hidden");
  el.btnPracticeMenu.setAttribute("aria-expanded", "true");
}

function activateMainTab(tabId) {
  if (!tabId) return;
  closePracticeMenu();
  stopAllSpeech();
  if (typeof stopTalkRecognition === "function" && tabId !== "talk-view") {
    stopTalkRecognition();
  }
  document.body.dataset.activeTab = tabId;
  el.tabs.forEach(b => {
    if (!b.dataset.tab) return;
    b.classList.toggle("active", b.dataset.tab === tabId);
  });
  syncPracticeMenuState(tabId);
  el.tabContents.forEach(c => c.classList.toggle("active", c.id === tabId));
  if (tabId === "path-view") {
    scheduleCurvedPathRedraw();
  } else if (tabId === "write-view") {
    syncWritingViewUI();
  } else if (tabId === "talk-view") {
    syncTalkViewUI();
  } else if (tabId === "review-view") {
    state.srsPracticeAll = false;
    renderSRSView(true);
  }
}

function setupTabs() {
  el.tabs.forEach(btn => {
    if (!btn.dataset.tab) return;
    btn.addEventListener("click", () => {
      hideWordTooltip();
      activateMainTab(btn.dataset.tab);
    });
  });

  el.btnPracticeMenu?.addEventListener("click", (e) => {
    e.stopPropagation();
    hideWordTooltip();
    togglePracticeMenu();
  });

  el.practicePopover?.addEventListener("click", (e) => {
    const item = e.target.closest("[data-practice-tab]");
    if (!item) return;
    e.stopPropagation();
    hideWordTooltip();
    activateMainTab(item.dataset.practiceTab);
  });

  document.addEventListener("click", (e) => {
    if (!el.practicePopover || el.practicePopover.classList.contains("hidden")) return;
    if (!e.target.closest(".tab-dropdown-wrap")) {
      closePracticeMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && el.practicePopover && !el.practicePopover.classList.contains("hidden")) {
      closePracticeMenu();
      el.btnPracticeMenu?.focus();
    }
  });

  el.nbTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      el.nbTabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.notebookTab = btn.dataset.nbtab;
      state.notebookLimit = 60;
      const isVocab = state.notebookTab === "vocab";
      el.nbSearchWrapper.classList.toggle("hidden", !isVocab);
      document.getElementById("nb-filter-row")?.classList.toggle("hidden", !isVocab);
      renderNotebook();
    });
  });

  document.querySelectorAll(".nb-filter-btn[data-nbfilter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nb-filter-btn[data-nbfilter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.notebookFilter = btn.dataset.nbfilter;
      state.notebookLimit = 60;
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
// TOKENIZACIÓN UNICODE UNIFICADA + DETECCIÓN DE PALABRAS DESCONOCIDAS
// =========================================================================

const UNICODE_EDGE_PUNCT_RE = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;
const UNICODE_WORD_PART_RE = /^([^\p{L}\p{N}]*)([\p{L}\p{N}](?:[\p{L}\p{N}'’\-]*[\p{L}\p{N}])?)([^\p{L}\p{N}]*)$/u;

function normalizeApostrophes(str) {
  return String(str || "").replace(/[’‘`´]/g, "'");
}

function cleanToken(w) {
  return normalizeApostrophes(w).replace(UNICODE_EDGE_PUNCT_RE, "");
}

function splitTokenPunctuation(rawPart) {
  const str = String(rawPart || "");
  const m = str.match(UNICODE_WORD_PART_RE);
  if (!m) return { leadPunct: "", coreWord: "", trailPunct: str };
  return { leadPunct: m[1] || "", coreWord: m[2] || "", trailPunct: m[3] || "" };
}

function tokenizeWords(str) {
  if (!str) return [];
  const out = [];
  normalizeApostrophes(str).split(/[\s/().,;!?¿¡—–]+/).forEach(tok => {
    const clean = cleanToken(tok).toLowerCase();
    if (clean) out.push(clean);
  });
  return out;
}

function getKnownWordsSet() {
  const known = new Set();
  const addTokens = (str) => tokenizeWords(str).forEach(tok => known.add(tok));

  const suffixes = getLangRules().sufijos_flexion || ["s", "es"];

  state.vocabList.forEach(v => {
    addTokens(v.palabra);
    if (v.plural) addTokens(v.plural);
    const base = cleanToken(v.palabra).toLowerCase();
    if (base && !base.includes(" ") && base.length > 2) {
      suffixes.forEach(suf => known.add(`${base}${suf}`));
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
    const parts = tokenizeWords(fullForm);
    if (parts.length && parts.every(p => known.has(p))) known.add(normalizeApostrophes(shortForm).toLowerCase());
  });

  return known;
}

function isWordKnownByUser(rawWord, knownSet, isFirstWord = false) {
  const clean = cleanToken(rawWord).replace(/[’']/g, "'");
  if (!clean || /^\d+$/.test(clean)) return true;
  const low = clean.toLowerCase();
  if (knownSet.has(low)) return true;

  const chatUserNames = new Set();
  state.chatLog.filter(m => m.role === "user").forEach(m => {
    m.text.split(/\s+/).forEach(tok => {
      const c = cleanToken(tok);
      if (c && /^[A-ZÁÉÍÓÚÑČŘŠŽÝŮÚĚĎŤŇ][a-záéíóúñčřšžýůúěďťň]{1,}$/.test(c)) chatUserNames.add(c.toLowerCase());
    });
  });
  if (chatUserNames.has(low)) return true;

  if (!isFirstWord && /^[A-ZÁÉÍÓÚÑČŘŠŽÝŮÚĚĎŤŇ][a-záéíóúñčřšžýůúěďťň]+$/.test(clean) && !getFallbackMeaning(low)) {
    return true;
  }
  return false;
}

function countUnknownWords(sentence) {
  if (!sentence) return 0;
  const knownSet = getKnownWordsSet();
  let count = 0;
  sentence.trim().split(/\s+/).forEach((tok, idx) => {
    const clean = cleanToken(tok);
    if (clean && !isWordKnownByUser(clean, knownSet, idx === 0)) count++;
  });
  return count;
}

function getGlossaryEntry(lowWord) {
  const raw = getBaseGlossary()[lowWord];
  if (raw) {
    if (typeof raw === "string") {
      return { traduccion: raw, ipa: "", aprox: "", categoria: "Vocabulario", plural: "", ejemplo: "", ejemplo_es: "" };
    }
    return {
      traduccion: raw.traduccion || "",
      ipa: raw.ipa || "",
      aprox: raw.aprox || "",
      categoria: raw.categoria || "Vocabulario",
      plural: raw.plural || "",
      ejemplo: raw.ejemplo || "",
      ejemplo_es: raw.ejemplo_es || ""
    };
  }
  const baseLang = (state.course?.idioma_codigo || "").slice(0, 2).toLowerCase();
  const langDict = COMMON_GLOSSARIES_BY_LANG[baseLang];
  if (langDict && langDict[lowWord]) {
    const c = langDict[lowWord];
    return typeof c === "string"
      ? { traduccion: c, ipa: "", aprox: "", categoria: "Vocabulario", plural: "", ejemplo: "", ejemplo_es: "" }
      : { plural: "", ejemplo: "", ejemplo_es: "", ...c };
  }
  return null;
}

function getFallbackMeaning(lowWord) {
  const entry = getGlossaryEntry(lowWord);
  return entry ? entry.traduccion : "";
}

function buildGlossaryForSentence(sentence) {
  const loadedVocab = getKnownAndLoadedVocab();
  const extraGloss = state.activeUnit?.glosario_extra || {};
  const verbFormsMap = {};

  const unitsToScan = [state.activeUnit, ...Object.values(state.unitCache)].filter(Boolean);
  unitsToScan.forEach(u => {
    (u.verbos || []).forEach(vb => {
      (vb.formas || []).forEach(f => {
        const cleanForm = String(f.forma || "").trim();
        const words = cleanForm.split(/\s+/).filter(w => !/^(se|si|to)$/i.test(w));
        const mainWord = (words[0] || cleanForm).toLowerCase();
        if (mainWord && !verbFormsMap[mainWord]) {
          verbFormsMap[mainWord] = {
            traduccion: `${vb.infinitivo} (${vb.traduccion || ""}) · ${translatePersonLabel(f.persona)}`.trim(),
            ipa: "",
            aprox: "",
            categoria: "Verbo"
          };
        }
      });
    });
  });

  // Indexa palabras clave de expresiones de varias palabras presentes en la frase (ej. "v pořádku")
  const sentenceLow = normalizeApostrophes(sentence).toLowerCase();
  const phraseWordMap = {};
  loadedVocab.forEach(v => {
    const phrase = normalizeApostrophes(v.palabra).trim();
    const phraseLow = phrase.toLowerCase();
    if (!phraseLow.includes(" ") || !v.traduccion || v.traduccion.startsWith("(")) return;
    if (!sentenceLow.includes(phraseLow)) return;
    tokenizeWords(phraseLow).forEach(cw => {
      if (cw.length >= 3 && !phraseWordMap[cw]) {
        phraseWordMap[cw] = {
          traduccion: `${phrase} → ${v.traduccion}`,
          ipa: v.ipa || "",
          aprox: v.aprox || "",
          categoria: v.categoria || "Expresión",
          plural: v.plural || "",
          ejemplo: v.ejemplo || "",
          ejemplo_es: v.ejemplo_es || "",
          _sourceVocab: v
        };
      }
    });
  });

  const activeUnitVocab = state.activeUnit?.vocabulario || [];
  const glosario = {};
  tokenizeWords(sentence).forEach(clean => {
    const unitHit = activeUnitVocab.find(v => normalizeApostrophes(v.palabra).toLowerCase() === clean);
    const hit = unitHit || loadedVocab.find(v => normalizeApostrophes(v.palabra).toLowerCase() === clean);
    if (hit && hit.traduccion && !hit.traduccion.startsWith("(") && (hit.ipa || hit.categoria !== "Descubierta")) {
      glosario[clean] = {
        traduccion: hit.traduccion,
        ipa: hit.ipa || "",
        aprox: hit.aprox || "",
        categoria: hit.categoria || "Vocabulario",
        plural: hit.plural || "",
        genero: hit.genero || "",
        ejemplo: hit.ejemplo || "",
        ejemplo_es: hit.ejemplo_es || ""
      };
    } else if (verbFormsMap[clean]) {
      glosario[clean] = verbFormsMap[clean];
    } else if (phraseWordMap[clean]) {
      glosario[clean] = phraseWordMap[clean];
    } else if (extraGloss[clean]) {
      glosario[clean] = typeof extraGloss[clean] === "string"
        ? { traduccion: extraGloss[clean], categoria: "Vocabulario" }
        : { categoria: "Vocabulario", ...extraGloss[clean] };
    } else {
      const fb = getGlossaryEntry(clean);
      if (fb) glosario[clean] = fb;
    }
  });
  return glosario;
}

function registerPendingDiscoveredWord(rawWord, entry) {
  // Si la palabra pertenece a una expresión multipalabra del vocabulario (ej. "v pořádku"), guarda la expresión canónica
  if (entry && typeof entry === "object" && entry._sourceVocab && entry._sourceVocab.palabra) {
    const src = entry._sourceVocab;
    const phraseKey = normalizeApostrophes(src.palabra).trim().toLowerCase();
    if (phraseKey && !state.pendingDiscoveredWords.has(phraseKey) && src.traduccion && !src.traduccion.startsWith("(")) {
      state.pendingDiscoveredWords.set(phraseKey, {
        palabra: src.palabra.trim(),
        traduccion: src.traduccion,
        ipa: src.ipa || "",
        aprox: src.aprox || "",
        categoria: src.categoria || "Expresión",
        genero: src.genero || "",
        plural: src.plural || "",
        ejemplo: src.ejemplo || "",
        ejemplo_es: src.ejemplo_es || ""
      });
    }
    return;
  }

  const clean = cleanToken(rawWord);
  const low = clean.toLowerCase();
  if (!low || state.pendingDiscoveredWords.has(low)) return;

  const unitMatch = (state.activeUnit?.vocabulario || []).find(
    v => normalizeApostrophes(v.palabra).toLowerCase() === low
  );
  const rich = unitMatch
    || ((entry && typeof entry === "object" && (entry.ipa || entry.ejemplo || entry.categoria))
      ? entry
      : (getGlossaryEntry(low) || entry));

  const traduccion = typeof rich === "string"
    ? rich
    : (rich?.traduccion || getFallbackMeaning(low) || "");

  if (!traduccion || traduccion.startsWith("(")) return;

  state.pendingDiscoveredWords.set(low, {
    palabra: unitMatch?.palabra || (clean.length > 1 && clean === clean.toUpperCase() ? clean : (clean === "I" ? "I" : low)),
    traduccion,
    ipa: typeof rich === "object" ? (rich?.ipa || "") : "",
    aprox: typeof rich === "object" ? (rich?.aprox || "") : "",
    categoria: (typeof rich === "object" && rich?.categoria) ? rich.categoria : "Vocabulario",
    genero: typeof rich === "object" ? (rich?.genero || "") : "",
    plural: typeof rich === "object" ? (rich?.plural || "") : "",
    ejemplo: typeof rich === "object" ? (rich?.ejemplo || "") : "",
    ejemplo_es: typeof rich === "object" ? (rich?.ejemplo_es || "") : ""
  });
}

function enrichSavedVocabFromGlossary() {
  let changed = false;
  state.vocabList = state.vocabList.map(v => {
    const low = normalizeApostrophes(v.palabra).toLowerCase();
    const rich = getGlossaryEntry(low);
    if (!rich) return v;

    const needsUpdate = v.categoria === "Descubierta" || !v.ipa || !v.aprox || !v.ejemplo || (v.traduccion || "").startsWith("/");
    if (!needsUpdate) return v;

    changed = true;
    const srsHit = state.srsCards.find(c => c.id === v.key);
    if (srsHit) {
      if (!srsHit.ipa && rich.ipa) srsHit.ipa = rich.ipa;
      if (!srsHit.aprox && rich.aprox) srsHit.aprox = rich.aprox;
      if (!srsHit.ejemplo && rich.ejemplo) {
        srsHit.ejemplo = rich.ejemplo;
        srsHit.ejemplo_es = rich.ejemplo_es || "";
      }
    }

    return {
      ...v,
      traduccion: rich.traduccion || v.traduccion,
      ipa: rich.ipa || v.ipa || "",
      aprox: rich.aprox || v.aprox || "",
      categoria: (v.categoria && v.categoria !== "Descubierta") ? v.categoria : (rich.categoria || "Vocabulario"),
      plural: rich.plural || v.plural || "",
      ejemplo: rich.ejemplo || v.ejemplo || "",
      ejemplo_es: rich.ejemplo_es || v.ejemplo_es || ""
    };
  });

  if (changed) saveLanguageState();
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

function appendInteractiveSegment(container, text, mergedGlossary, knownSet, trackNew, wordCounter) {
  String(text || "").split(/(\s+)/).forEach(part => {
    if (!part) return;
    if (/^\s+$/.test(part)) { container.appendChild(document.createTextNode(part)); return; }
    const { leadPunct, coreWord, trailPunct } = splitTokenPunctuation(part);
    if (leadPunct) container.appendChild(document.createTextNode(leadPunct));
    if (coreWord) {
      const lookupKey = normalizeApostrophes(coreWord).toLowerCase();
      const entry = mergedGlossary[lookupKey] || null;
      const isNew = !isWordKnownByUser(coreWord, knownSet, wordCounter.index === 0);
      wordCounter.index++;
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

function renderInteractiveSentence(container, sentence, glosario = {}, trackNew = true) {
  container.innerHTML = "";
  const mergedGlossary = { ...buildGlossaryForSentence(sentence), ...(glosario || {}) };
  const knownSet = getKnownWordsSet();
  appendInteractiveSegment(container, sentence, mergedGlossary, knownSet, trackNew, { index: 0 });
}

function renderClozeInteractive(container, sentenceWithBlank, infinitivo = "", targetAnswer = "") {
  container.innerHTML = "";
  let cleanText = String(sentenceWithBlank || "").replace(/\s+([.,!?;:])/g, "$1");
  const infClean = String(infinitivo || "").trim();
  if (infClean) {
    const escapedInf = infClean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    cleanText = cleanText.replace(new RegExp(`___\\s*\\(${escapedInf}\\)`, "gi"), "___");
    cleanText = cleanText.replace(new RegExp(`\\(${escapedInf}\\)\\s*___`, "gi"), "___");
  }
  const hideInfChip = Boolean(infClean && targetAnswer && normalize(infClean) === normalize(targetAnswer));
  const segments = cleanText.split("___");
  const mergedGlossary = buildGlossaryForSentence(cleanText.replace(/___/g, " "));
  const knownSet = getKnownWordsSet();
  const wordCounter = { index: 0 };

  segments.forEach((seg, sIdx) => {
    appendInteractiveSegment(container, seg, mergedGlossary, knownSet, true, wordCounter);

    if (sIdx < segments.length - 1) {
      if (infClean && !hideInfChip) {
        const chip = document.createElement("span");
        chip.className = "verb-inf-chip";
        chip.textContent = `(${infClean})`;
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
  const inChat = !el.phaseConversation.classList.contains("hidden");

  if (isNew && inChat && hasRealTranslation) {
    registerPendingDiscoveredWord(rawWord, entry || fallback);
    commitPendingDiscoveredWords();
  }

  const newBadge = isNew ? `<div class="tt-new-badge">${escapeHtml(t("badge_new_word"))}</div>` : "";

  if (!entry) {
    el.wordTooltip.innerHTML = fallback
      ? `${newBadge}<div class="tt-trans">${escapeHtml(trContent(fallback))}</div>`
      : `${newBadge}<div class="tt-trans">${escapeHtml(rawWord)}</div><div class="tt-phon">${icon("speaker", "ui-icon-xs")}</div>`;
  } else if (typeof entry === "string") {
    el.wordTooltip.innerHTML = `${newBadge}<div class="tt-trans">${escapeHtml(trContent(entry))}</div>`;
  } else {
    const phonParts = [];
    if (entry.ipa) phonParts.push(escapeHtml(entry.ipa));
    if (entry.aprox) phonParts.push(`"${escapeHtml(entry.aprox)}"`);
    el.wordTooltip.innerHTML = `
      ${newBadge}
      <div class="tt-trans">${escapeHtml(trContent(entry.traduccion))}</div>
      ${phonParts.length ? `<div class="tt-phon">${phonParts.join(" · ")}</div>` : ""}
    `;
  }

  el.wordTooltip.classList.remove("hidden");
  const rect = targetEl.getBoundingClientRect();
  const clampedX = Math.max(135, Math.min(rect.left + rect.width / 2, window.innerWidth - 135));
  el.wordTooltip.style.left = `${clampedX}px`;
  el.wordTooltip.style.top = `${Math.max(68, rect.top - 8)}px`;
  speakText(rawWord, 0.9);
}

function hideWordTooltip() {
  el.wordTooltip.classList.add("hidden");
  document.querySelectorAll(".word-token.active-word").forEach(n => n.classList.remove("active-word"));
}

// =========================================================================
// RUTA VISUAL CON CURVAS SVG Y GUÍA
// =========================================================================

let curvedPathRafId = 0;
let lastViewportWidth = typeof window !== "undefined" ? window.innerWidth : 0;

function scheduleCurvedPathRedraw() {
  if (curvedPathRafId) return;
  curvedPathRafId = requestAnimationFrame(() => {
    curvedPathRafId = 0;
    lastViewportWidth = window.innerWidth;
    drawCurvedPathLines();
  });
}

function drawCurvedPathLines() {
  const pathDivs = Array.from(document.querySelectorAll(".nodes-path"));
  if (!pathDivs.length) return;

  // Fase 1 (solo lecturas geométricas): solo la unidad activa y las completadas expandidas tienen .nodes-path
  const measurements = [];
  for (let pIdx = 0; pIdx < pathDivs.length; pIdx++) {
    const pathDiv = pathDivs[pIdx];
    const svg = pathDiv.querySelector(".path-svg");
    const wrappers = Array.from(pathDiv.querySelectorAll(".node-wrapper"));
    if (!svg || wrappers.length < 2) continue;

    const pRect = pathDiv.getBoundingClientRect();
    if (pRect.width === 0 || pRect.height === 0) continue;

    const points = wrappers.map(w => {
      const btn = w.querySelector(".node-btn");
      const r = (btn || w).getBoundingClientRect();
      return {
        x: (r.left - pRect.left) + r.width / 2,
        y: (r.top - pRect.top) + r.height / 2,
        completed: Boolean(btn?.classList.contains("completed"))
      };
    });

    measurements.push({ svg, width: pRect.width, height: pRect.height, points });
  }

  // Fase 2 (solo escrituras DOM): actualiza cada SVG sin forzar reflujos intermedios
  for (let mIdx = 0; mIdx < measurements.length; mIdx++) {
    const { svg, width, height, points } = measurements[mIdx];
    const viewBox = `0 0 ${width.toFixed(1)} ${height.toFixed(1)}`;

    let pathsHtml = "";
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      const midY = (a.y + b.y) / 2;
      const d = `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${a.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      if (a.completed) {
        pathsHtml += `<path d="${d}" fill="none" stroke="var(--path-line-done)" stroke-width="3.2" stroke-linecap="round" />`;
      } else {
        pathsHtml += `<path d="${d}" fill="none" stroke="var(--path-line)" stroke-width="2.5" stroke-dasharray="6 7" stroke-linecap="round" />`;
      }
    }

    if (svg.getAttribute("viewBox") !== viewBox) {
      svg.setAttribute("viewBox", viewBox);
    }
    if (svg.dataset.lastPaths !== pathsHtml) {
      svg.innerHTML = pathsHtml;
      svg.dataset.lastPaths = pathsHtml;
    }
  }
}

const UNIT_ACCENT_PALETTE = [
  { accent: "#10B981", lip: "#047857", glow: "rgba(16, 185, 129, 0.28)" },
  { accent: "#3B82F6", lip: "#1D4ED8", glow: "rgba(59, 130, 246, 0.30)" },
  { accent: "#8B5CF6", lip: "#6D28D9", glow: "rgba(139, 92, 246, 0.28)" },
  { accent: "#F43F5E", lip: "#BE123C", glow: "rgba(244, 63, 94, 0.28)" },
  { accent: "#06B6D4", lip: "#0E7490", glow: "rgba(6, 182, 212, 0.28)" }
];

function getUnitAccent(unitIdx = 0) {
  return UNIT_ACCENT_PALETTE[Math.abs(Number(unitIdx) || 0) % UNIT_ACCENT_PALETTE.length];
}

function applyUnitAccentVars(elNode, accentObj) {
  if (!elNode || !accentObj) return;
  elNode.style.setProperty("--unit-accent", accentObj.accent);
  elNode.style.setProperty("--unit-lip", accentObj.lip);
  elNode.style.setProperty("--unit-glow", accentObj.glow);
}

function buildNodesPathElement(unitMeta, unitNodes, activeNodeId) {
  const pathDiv = document.createElement("div");
  pathDiv.className = "nodes-path";
  pathDiv.innerHTML = `<svg class="path-svg" aria-hidden="true"></svg>`;

  unitNodes.forEach((nodeMeta, nodeIdx) => {
    const totalR = getNodeTotalRounds(nodeMeta);
    const doneR = getNodeCompletedRounds(nodeMeta);
    const completed = doneR >= totalR;

    let status = "locked";
    if (completed) status = "completed";
    else if (nodeMeta.id === activeNodeId) status = "current";

    const isFinalFluency = nodeMeta.tipo === "conversacion" || nodeIdx === unitNodes.length - 1;
    const isGoldUnlocked = isFinalFluency && status === "current";

    const tooltipText = doneR > 0 ? t("round_badge", { a: doneR + 1, b: totalR }) : t("start_node");
    const dotsHtml = totalR > 1 && status !== "locked"
      ? `<div class="node-rounds">${Array.from({ length: totalR }, (_, i) => `<span class="round-dot ${i < doneR ? "filled" : ""}"></span>`).join("")}</div>`
      : "";

    const btnInner = status === "completed"
      ? icon("check", "node-svg-icon")
      : status === "locked"
        ? icon("lock", "node-svg-icon")
        : nodeRoleIcon(nodeMeta);

    const wrapper = document.createElement("div");
    wrapper.className = `node-wrapper is-${status}${isGoldUnlocked ? " is-gold" : ""}`;
    wrapper.innerHTML = `
      ${status === "current" ? `<div class="node-tooltip">${escapeHtml(tooltipText)}</div>` : ""}
      <button type="button" class="node-btn ${status}${isGoldUnlocked ? " is-gold" : ""}" ${status === "locked" ? "disabled" : ""} aria-label="${escapeHtml(getLocalizedNodeTitle(nodeMeta))}">
        ${btnInner}
      </button>
      ${dotsHtml}
      <span class="node-label">${escapeHtml(getLocalizedNodeTitle(nodeMeta))}</span>
    `;

    if (status !== "locked") {
      wrapper.querySelector(".node-btn").addEventListener("click", () => startNode(unitMeta, nodeMeta));
    }
    pathDiv.appendChild(wrapper);
  });

  return pathDiv;
}

function renderRoadmap() {
  el.roadmapContainer.innerHTML = "";
  if (!state.course) return;

  const daily = readDailyStats();
  updateTopbarStreak();

  const allUnits = getFixedCourseUnitMetas();
  const allNodes = allUnits.flatMap(u => u.nodos || []);
  const totalCourseRounds = allNodes.reduce((acc, n) => acc + getNodeTotalRounds(n), 0);
  const doneCourseRounds = allNodes.reduce((acc, n) => acc + getNodeCompletedRounds(n), 0);
  const coursePct = totalCourseRounds > 0 ? Math.round((doneCourseRounds / totalCourseRounds) * 100) : 0;

  const activeUnitIdx = allUnits.findIndex(u => (u.nodos || []).some(n => getNodeCompletedRounds(n) < getNodeTotalRounds(n)));
  const resolvedActiveIdx = activeUnitIdx >= 0 ? activeUnitIdx : Math.max(0, allUnits.length - 1);
  const activeUnitObj = allUnits[resolvedActiveIdx] || null;
  const activeUnitAccent = getUnitAccent(resolvedActiveIdx);
  const activeUnitNodes = activeUnitObj?.nodos || [];
  const activeNodeObj = activeUnitNodes.find(n => getNodeCompletedRounds(n) < getNodeTotalRounds(n)) || activeUnitNodes[0] || null;
  const activeUnitTotalR = activeUnitNodes.reduce((acc, n) => acc + getNodeTotalRounds(n), 0);
  const activeUnitDoneR = activeUnitNodes.reduce((acc, n) => acc + getNodeCompletedRounds(n), 0);
  const activeUnitPct = activeUnitTotalR > 0 ? Math.round((activeUnitDoneR / activeUnitTotalR) * 100) : 0;

  const activeSec = activeUnitObj ? (state.course.secciones || [])[activeUnitObj.sectionIndex] : null;
  const activeEntry = (state.catalog || []).find(c => c.ruta === state.activeCourseBase) || null;
  const courseDisplayName = getLocalizedCourseName(activeEntry || state.course);
  const immersionCourseLang = getActiveCourseLang();
  const immersionActiveSupport = getEffectiveContentLang();
  if (state.uiLang === immersionCourseLang) {
    const immBar = document.createElement("div");
    immBar.className = "immersion-bar";
    const immLabel = t("immersion_badge", { lang: immersionActiveSupport.toUpperCase() });
    const immAria = t("immersion_change_aria");
    immBar.innerHTML = `<button id="btn-immersion-lang-path" type="button" class="pill-btn immersion-badge-btn" title="${escapeHtml(immAria)}" aria-label="${escapeHtml(immAria)}">${icon("globe", "ui-icon-xs")}<span>${escapeHtml(immLabel)}</span>${icon("chevron_down", "ui-icon-xs")}</button>`;
    el.roadmapContainer.appendChild(immBar);
    immBar.querySelector("#btn-immersion-lang-path")?.addEventListener("click", () => {
      openImmersionLangModal(immersionCourseLang, true);
    });
  }

  // 1. HERO ACCIONABLE COMPACTO CON ACENTO DINÁMICO DE UNIDAD
  if (activeUnitObj) {
    const activeNodeTotalR = activeNodeObj ? getNodeTotalRounds(activeNodeObj) : 1;
    const activeNodeDoneR = activeNodeObj ? getNodeCompletedRounds(activeNodeObj) : 0;
    const nextRoundNum = Math.min(activeNodeTotalR, activeNodeDoneR + 1);
    const ctaLabel = doneCourseRounds > 0 ? t("continue_lesson_btn") : t("start_lesson_btn");
    const nodeLine = activeNodeObj
      ? `${t("unit_active_badge")} · ${getLocalizedNodeTitle(activeNodeObj)} (${nextRoundNum}/${activeNodeTotalR})`
      : t("unit_active_badge");

    const heroCard = document.createElement("div");
    heroCard.className = "course-hero-card";
    applyUnitAccentVars(heroCard, activeUnitAccent);
    heroCard.innerHTML = `
      <div class="course-hero-eyebrow-row">
        <span class="course-hero-eyebrow">${escapeHtml(getLocalizedSectionTitle(activeSec, courseDisplayName))}</span>
        <span class="course-hero-global-pct" title="${escapeHtml(t("course_progress_label"))}">${coursePct}%</span>
      </div>
      <h2 class="course-hero-title">${escapeHtml(getLocalizedUnitTitle(activeUnitObj))}</h2>
      <div class="course-hero-next-step">${nodeRoleIcon(activeNodeObj)}<span>${escapeHtml(nodeLine)}</span></div>
      <div class="course-hero-actions">
        <button type="button" id="btn-hero-continue" class="btn-primary hero-cta-btn">
          ${icon("play", "ui-icon-sm")}
          <span>${escapeHtml(ctaLabel)}</span>
        </button>
        <button type="button" id="btn-hero-guide" class="btn-secondary hero-guide-btn">
          ${icon("book", "ui-icon-sm")}
          <span>${escapeHtml(t("btn_guide"))}</span>
        </button>
      </div>
      <div class="course-hero-progress">
        <div class="course-hero-track"><div class="course-hero-fill" style="width:${activeUnitPct}%;"></div></div>
        <span class="course-hero-pct">${activeUnitPct}%</span>
      </div>
    `;
    el.roadmapContainer.appendChild(heroCard);
    document.getElementById("btn-hero-continue")?.addEventListener("click", () => {
      if (activeNodeObj) startNode(activeUnitObj, activeNodeObj);
    });
    document.getElementById("btn-hero-guide")?.addEventListener("click", () => openUnitGuide(activeUnitObj));
  }

  // 2. PRUEBA DE NIVEL INICIAL OPCIONAL (cuando el curso tiene 0 progreso)
  const langKey = state.course.idioma_codigo || state.activeCourseBase;
  const hasAnyCourseProgress = doneCourseRounds > 0 || state.completedNodes.length > 0;
  const onboardingDismissed = localStorage.getItem(`lc_onboarding_dismissed_${langKey}`) === "1";
  if (!hasAnyCourseProgress && !onboardingDismissed && allUnits.length >= 2) {
    const qCount = Math.min(6, allUnits.length);
    const onboardCard = document.createElement("div");
    onboardCard.className = "onboarding-placement-card";
    onboardCard.innerHTML = `
      <span class="onboarding-badge">${icon("compass", "ui-icon-xs")}<span>${escapeHtml(t("onboarding_badge"))}</span></span>
      <h3 class="onboarding-title">${escapeHtml(t("onboarding_title", { lang: courseDisplayName }))}</h3>
      <p class="onboarding-desc">${escapeHtml(t("onboarding_desc", { n: qCount }))}</p>
      <div class="onboarding-actions">
        <button type="button" id="btn-start-initial-placement" class="btn-primary">${escapeHtml(t("onboarding_start"))}</button>
        <button type="button" id="btn-skip-initial-placement" class="btn-secondary">${escapeHtml(t("onboarding_skip"))}</button>
      </div>
    `;
    el.roadmapContainer.appendChild(onboardCard);
    document.getElementById("btn-start-initial-placement")?.addEventListener("click", () => runInitialPlacementTest());
    document.getElementById("btn-skip-initial-placement")?.addEventListener("click", () => {
      localStorage.setItem(`lc_onboarding_dismissed_${langKey}`, "1");
      onboardCard.remove();
    });
  }

  // 3. Sincronizar botón offline en Ajustes (sin tarjeta intermedia en Ruta)
  syncOfflineButtonInSettings();

  // 4. SECCIONES Y UNIDADES (completadas plegables · activa ligera con ruta SVG · bloqueadas compactas)
  const activeUnitId = activeUnitObj?.id || "";
  const activeNodeId = activeNodeObj?.id || "";
  let passedActiveUnit = false;
  let globalUnitCursor = 0;

  (state.course.secciones || []).forEach((sec, secIdx) => {
    const secDiv = document.createElement("div");
    secDiv.className = "roadmap-section";

    const sectionNodes = sec.unidades.flatMap(u => u.nodos || []);
    const hasAnyProgressInSec = sectionNodes.some(n => getNodeCompletedRounds(n) > 0);
    const isStageLocked = secIdx > 0 && passedActiveUnit && !hasAnyProgressInSec;

    const headerBar = document.createElement("div");
    headerBar.className = "section-header-bar";
    headerBar.innerHTML = `<h3 class="section-divider">${escapeHtml(getLocalizedSectionTitle(sec))}</h3>`;

    if (isStageLocked) {
      const skipBtn = document.createElement("button");
      skipBtn.type = "button";
      skipBtn.className = "btn-skip-stage";
      skipBtn.innerHTML = `${icon("fast_forward", "ui-icon-xs")}<span>${escapeHtml(t("skip_stage"))}</span>`;
      skipBtn.addEventListener("click", () => startStagePlacement(secIdx));
      headerBar.appendChild(skipBtn);
    }
    secDiv.appendChild(headerBar);

    sec.unidades.forEach(unitMeta => {
      const thisUnitAccent = getUnitAccent(globalUnitCursor++);
      const unitNodes = unitMeta.nodos || [];
      const unitTotalRounds = unitNodes.reduce((acc, n) => acc + getNodeTotalRounds(n), 0);
      const unitDoneRounds = unitNodes.reduce((acc, n) => acc + getNodeCompletedRounds(n), 0);
      const isActiveUnit = unitMeta.id === activeUnitId && unitDoneRounds < unitTotalRounds;
      const isCompletedUnit = unitTotalRounds > 0 && unitDoneRounds >= unitTotalRounds;

      if (isActiveUnit) {
        passedActiveUnit = true;
        const activeBlock = document.createElement("div");
        activeBlock.className = "unit-active-block";
        applyUnitAccentVars(activeBlock, thisUnitAccent);
        activeBlock.innerHTML = `
          <div class="unit-active-marker">
            <div class="unit-active-status-row">
              <span class="unit-active-dot" aria-hidden="true"></span>
              <span class="unit-active-kicker">${escapeHtml(t("unit_active_badge"))}</span>
            </div>
            <span class="unit-active-title">${escapeHtml(getLocalizedUnitTitle(unitMeta))}</span>
          </div>
        `;
        activeBlock.appendChild(buildNodesPathElement(unitMeta, unitNodes, activeNodeId));
        secDiv.appendChild(activeBlock);
        return;
      }

      if (isCompletedUnit) {
        const isExpanded = state.expandedUnitIds.has(unitMeta.id);
        const compWrap = document.createElement("div");
        compWrap.className = `unit-completed-card ${isExpanded ? "is-expanded" : ""}`;
        compWrap.innerHTML = `
          <div class="unit-completed-row">
            <button type="button" class="unit-completed-toggle" aria-expanded="${isExpanded ? "true" : "false"}" title="${escapeHtml(isExpanded ? t("toggle_collapse_nodes") : t("toggle_expand_nodes"))}">
              <span class="unit-seal-done" aria-hidden="true">${icon("check", "ui-icon-xs")}</span>
              <span class="unit-completed-info">
                <span class="unit-completed-title">${escapeHtml(getLocalizedUnitTitle(unitMeta))}</span>
                <span class="unit-completed-meta">${escapeHtml(t("unit_completed_badge"))} · ${unitDoneRounds}/${unitTotalRounds}</span>
              </span>
              <span class="unit-completed-chevron">${icon("chevron_down", "ui-icon-sm")}</span>
            </button>
            <button type="button" class="btn-unit-inline btn-open-guide" title="${escapeHtml(t("btn_guide"))}">
              ${icon("book", "ui-icon-xs")}<span>${escapeHtml(t("btn_guide"))}</span>
            </button>
          </div>
        `;
        if (isExpanded) {
          compWrap.appendChild(buildNodesPathElement(unitMeta, unitNodes, ""));
        }
        compWrap.querySelector(".unit-completed-toggle").addEventListener("click", () => {
          if (state.expandedUnitIds.has(unitMeta.id)) state.expandedUnitIds.delete(unitMeta.id);
          else state.expandedUnitIds.add(unitMeta.id);
          renderRoadmap();
        });
        compWrap.querySelector(".btn-open-guide").addEventListener("click", () => openUnitGuide(unitMeta));
        secDiv.appendChild(compWrap);
        return;
      }

      // Unidad bloqueada / pendiente: tarjeta compacta sin los 5 círculos grises deshabilitados
      passedActiveUnit = true;
      const lockedCard = document.createElement("div");
      lockedCard.className = "unit-locked-card";
      lockedCard.innerHTML = `
        <div class="unit-locked-left">
          <span class="unit-seal-locked" aria-hidden="true">${icon("lock", "ui-icon-xs")}</span>
          <div class="unit-locked-text">
            <h4 class="unit-locked-title">${escapeHtml(getLocalizedUnitTitle(unitMeta))}</h4>
            ${unitMeta.descripcion ? `<p class="unit-locked-desc">${escapeHtml(getLocalizedUnitDesc(unitMeta))}</p>` : ""}
          </div>
        </div>
        <div class="unit-locked-actions">
          <button type="button" class="btn-unit-inline btn-skip-unit">
            ${icon("fast_forward", "ui-icon-xs")}<span>${escapeHtml(t("skip_unit"))}</span>
          </button>
          <button type="button" class="btn-unit-inline btn-open-guide" aria-label="${escapeHtml(t("btn_guide"))}">
            ${icon("book", "ui-icon-xs")}<span>${escapeHtml(t("btn_guide"))}</span>
          </button>
        </div>
      `;
      lockedCard.querySelector(".btn-skip-unit").addEventListener("click", () => startUnitPlacement(unitMeta.id));
      lockedCard.querySelector(".btn-open-guide").addEventListener("click", () => openUnitGuide(unitMeta));
      secDiv.appendChild(lockedCard);
    });

    el.roadmapContainer.appendChild(secDiv);
  });

  scheduleCurvedPathRedraw();
}

async function openUnitGuide(unitMeta) {
  if (!unitMeta) return;
  try {
    const unit = await loadUnitData(unitMeta);
    el.guideModalTitle.textContent = getLocalizedUnitTitle(unit);

    const activeNodeForGuide = (el.activeLessonView && !el.activeLessonView.classList.contains("hidden"))
      ? state.activeNode
      : null;
    const rulesHtml = renderBlockRulesHtml(unit, activeNodeForGuide);
    const verbsHtml = renderVerbsTablesHtml(unit);

    el.guideModalBody.innerHTML = `
      ${rulesHtml}
      ${verbsHtml}
      ${unit.teoria?.conectores?.length ? `
        <h4 class="guide-section-title">${t("nb_connectors")}</h4>
        ${unit.teoria.conectores.map(con => `
          <div class="guide-connector-row">
            <strong>${escapeHtml(con.palabra)}</strong> <span class="muted-text">(${escapeHtml(trContent(con.funcion))})</span> — "${escapeHtml(con.uso)}"
          </div>
        `).join("")}
      ` : ""}
    `;
    el.guideModal.classList.remove("hidden");
  } catch (e) {
    showToast(t("err_connection"), "warn");
  }
}

function renderVerbsTablesHtml(unit) {
  if (Array.isArray(unit.verbos) && unit.verbos.length) {
    return unit.verbos.map(vb => `
      <h4 class="guide-section-title">
        ${escapeHtml(vb.infinitivo)} ${vb.traduccion ? `(${escapeHtml(trContent(vb.traduccion))})` : ""} ${vb.tiempo ? `· ${escapeHtml(translateMetaTerm(vb.tiempo))}` : ""}
      </h4>
      <table class="conj-table">
        <tbody>
          ${(vb.formas || []).map(f => `
            <tr>
              <td class="muted-text">${escapeHtml(translatePersonLabel(f.persona))}</td>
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
      <h4 class="guide-section-title">${escapeHtml(unit.teoria.tabla_verbo.infinitivo)}</h4>
      <table class="conj-table">
        <tbody>
          ${unit.teoria.tabla_verbo.conjugaciones.map(c => `
            <tr>
              <td class="muted-text">${escapeHtml(translatePersonLabel(c.persona))}</td>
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
function saveUnitToNotebook(unit, initialSrsBox = 1, options = {}) {
  const { addToSrs = true, shouldPersist = true } = options || {};
  const existingIdx = state.notebook.findIndex(item => item.id === unit.id);
  const entry = {
    id: unit.id,
    idioma: state.course.idioma_nombre,
    langCode: state.course.idioma_codigo,
    titulo: unit.titulo,
    teoria: unit.teoria || {},
    verbos: unit.verbos || [],
    fullSaved: true
  };
  if (existingIdx >= 0) state.notebook[existingIdx] = entry;
  else if (unit.teoria || unit.verbos) state.notebook.push(entry);

  if (Array.isArray(unit.vocabulario)) {
    unit.vocabulario.forEach(v => saveVocabItem(v, false, initialSrsBox, addToSrs));
  }
  if (shouldPersist) {
    saveLanguageState();
    updateBadges();
    renderNotebook();
  }
}

async function syncCompletedUnitsToNotebook() {
  if (!state.course) return;
  const courseBaseAtStart = state.activeCourseBase;
  const allUnits = getFixedCourseUnitMetas();
  if (!allUnits.length) return;

  const nbById = new Map();
  (state.notebook || []).forEach(entry => {
    if (entry && entry.id) nbById.set(entry.id, entry);
  });

  const missingCompleted = allUnits.filter(um => {
    const nodes = Array.isArray(um?.nodos) ? um.nodos : [];
    if (!nodes.length) return false;
    const isUnitDone = nodes.every(n => state.completedNodes.includes(n.id));
    if (!isUnitDone) return false;
    const existing = nbById.get(um.id);
    if (!existing || !existing.fullSaved) return true;
    const hasVerbs = Array.isArray(existing.verbos) && existing.verbos.length > 0;
    const hasConnectors = Array.isArray(existing.teoria?.conectores) && existing.teoria.conectores.length > 0;
    return !hasVerbs && !hasConnectors;
  });

  if (!missingCompleted.length) return;

  try {
    const settled = await Promise.allSettled(missingCompleted.map(um => loadUnitData(um)));
    if (state.activeCourseBase !== courseBaseAtStart) return;
    let synced = 0;
    settled.forEach(r => {
      if (r.status === "fulfilled" && r.value) {
        saveUnitToNotebook(r.value, 2, { addToSrs: false, shouldPersist: false });
        synced++;
      }
    });
    if (synced > 0) {
      saveLanguageState();
      updateBadges();
      renderNotebook();
    }
  } catch (e) {}
}

function getBlockRelevantVerbs(unit, node) {
  const allVerbs = Array.isArray(unit?.verbos) ? unit.verbos : [];
  if (!allVerbs.length) return [];
  const rol = node?.rol || "";
  const maxBlock = rol === "bloque_1" ? 1 : rol === "bloque_2" ? 2 : 0;
  if (!maxBlock) return allVerbs;

  const blockTokens = new Set();
  const addBlockStr = (str) => {
    String(str || "").replace(/[’']/g, "'").toLowerCase().split(/[\s/().,;!?¿¡]+/).forEach(tok => {
      const c = cleanToken(tok);
      if (c) blockTokens.add(c);
    });
  };

  getNodeCumulativeUnitVocab(unit, node).forEach(v => addBlockStr(v.palabra));
  (unit.frases || []).filter(f => Number(f.bloque) >= 1 && Number(f.bloque) <= maxBlock)
    .forEach(f => addBlockStr(f.objetivo));

  const relevant = allVerbs.filter(vb =>
    (vb.formas || []).some(f => {
      const words = String(f.forma || "").toLowerCase().split(/[\s/]+/).map(cleanToken).filter(w => w && !/^(se|si|to|not)$/i.test(w));
      return words.some(w => blockTokens.has(w));
    })
  );
  return relevant.length ? relevant : allVerbs;
}

function saveProgressiveNodeContent(unit, node) {
  if (!unit || !node) return 0;
  const beforeCount = state.vocabList.length;
  const slice = getNodeVocabSlice(unit, node);
  slice.forEach(v => saveVocabItem(v, false, 1));
  const newlyAdded = Math.max(0, state.vocabList.length - beforeCount);

  const existingIdx = state.notebook.findIndex(item => item.id === unit.id);
  const unlockedVerbs = getBlockRelevantVerbs(unit, node);

  const prevEntry = existingIdx >= 0 ? state.notebook[existingIdx] : null;
  const mergedMap = new Map();
  (prevEntry?.verbos || []).forEach(vb => mergedMap.set((vb.infinitivo || "").toLowerCase(), vb));
  unlockedVerbs.forEach(vb => mergedMap.set((vb.infinitivo || "").toLowerCase(), vb));
  const mergedVerbs = Array.from(mergedMap.values());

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
  return newlyAdded;
}

function saveVocabItem(item, shouldPersist = true, initialSrsBox = 1, addToSrs = true) {
  if (!item || !item.palabra) return;
  const langCode = state.course ? state.course.idioma_codigo : state.activeLangKey;
  const key = `${langCode}::${item.palabra.toLowerCase()}`;
  const hasGender = getLangRules().tiene_genero !== false && !langCode.toLowerCase().startsWith("en");
  const existingIdx = state.vocabList.findIndex(v => v.key === key);

  if (existingIdx < 0) {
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
      genero: hasGender ? (item.genero || "") : "",
      ejemplo: item.ejemplo || "",
      ejemplo_es: item.ejemplo_es || ""
    });
  } else {
    const prev = state.vocabList[existingIdx];
    state.vocabList[existingIdx] = {
      ...prev,
      traduccion: item.traduccion || prev.traduccion,
      ipa: item.ipa || prev.ipa || "",
      aprox: item.aprox || prev.aprox || "",
      categoria: (item.categoria && item.categoria !== "Descubierta") ? item.categoria : prev.categoria,
      plural: item.plural || prev.plural || "",
      genero: hasGender ? (item.genero || prev.genero || "") : "",
      ejemplo: item.ejemplo || prev.ejemplo || "",
      ejemplo_es: item.ejemplo_es || prev.ejemplo_es || ""
    };
  }

  if (addToSrs) {
    upsertSRSCard({
      id: key, tipo: "vocab", langCode,
      target: item.palabra, spanish: item.traduccion || "",
      ipa: item.ipa || "", aprox: item.aprox || "",
      ejemplo: item.ejemplo || "", ejemplo_es: item.ejemplo_es || "",
      box: initialSrsBox, dueNow: false
    }, false, false);
  }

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

const CS_EXCLUSIVE_RE = /[čďěňřšťůýž]/i;
const ES_EXCLUSIVE_RE = /[ñ¿¡]/i;

function escapeRegex(str = "") {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildUnicodeWordRegex(term, global = false) {
  const escaped = escapeRegex(String(term || "").trim());
  if (!escaped) return null;
  return new RegExp(`(^|[^\\p{L}\\p{N}_])(${escaped})(?=$|[^\\p{L}\\p{N}_])`, global ? "giu" : "iu");
}

function replaceUnicodeWord(sentence, term, replacement = "___") {
  const rx = buildUnicodeWordRegex(term, false);
  if (!rx || !sentence) return { matched: false, text: sentence || "" };
  let matched = false;
  const text = String(sentence).replace(rx, (_, lead) => {
    matched = true;
    return `${lead}${replacement}`;
  });
  return { matched, text };
}

function extractVerbFormCandidates(forma = "") {
  const raw = String(forma || "").trim();
  if (!raw) return [];
  const slashParts = raw.split("/").map(p => p.trim()).filter(Boolean);
  const candidates = [];
  const baseTokens = (slashParts[0] || "").split(/\s+/).filter(Boolean);

  slashParts.forEach((part, idx) => {
    if (idx === 0) {
      candidates.push(part);
    } else {
      const partTokens = part.split(/\s+/).filter(Boolean);
      if (baseTokens.length > 1 && partTokens.length < baseTokens.length) {
        candidates.push([...baseTokens.slice(0, baseTokens.length - partTokens.length), ...partTokens].join(" "));
      }
      candidates.push(part);
    }
  });

  slashParts.forEach(part => {
    const nonRefl = part.split(/\s+/).filter(w => !/^(se|si)$/i.test(w));
    if (nonRefl.length && nonRefl.join(" ") !== part) {
      candidates.push(nonRefl.join(" "));
    }
  });

  const seen = new Set();
  return candidates
    .filter(c => {
      const k = c.toLowerCase();
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((a, b) => b.length - a.length);
}

const FR_EXCLUSIVE_RE = /[àâçèêëîïôùûœ]/i;

function scoreSpanishRuntime(text = "") {
  if (!text) return 0;
  if (CS_EXCLUSIVE_RE.test(text) || FR_EXCLUSIVE_RE.test(text)) return 0;
  const courseCode = (state.course?.idioma_codigo || "").toLowerCase();
  const hasSharedAccents = courseCode.startsWith("cs") || courseCode.startsWith("fr");
  let score = ES_EXCLUSIVE_RE.test(text) ? 4 : 0;
  if (!hasSharedAccents && /[áéíóú]/i.test(text)) score += 3;
  if (buildUnicodeWordRegex("sé")?.test(text)) score += 2;
  normalize(text).split(/\s+/).forEach(w => { if (RUNTIME_ES_HINTS.has(w)) score += 2; });
  return score;
}

function scoreTargetRuntime(text = "", targetSet) {
  if (!text) return 0;
  const courseCode = (state.course?.idioma_codigo || "").toLowerCase();
  const isCzechCourse = courseCode.startsWith("cs");
  const isFrenchCourse = courseCode.startsWith("fr");
  let score = ((isCzechCourse && CS_EXCLUSIVE_RE.test(text)) || (isFrenchCourse && FR_EXCLUSIVE_RE.test(text))) ? 4 : 0;
  normalizeKeepDiacritics(text).split(/\s+/).forEach(w => {
    if (w && targetSet.has(w) && !RUNTIME_ES_HINTS.has(normalize(w))) score += 2;
  });
  return score;
}

function buildUnitTargetWordSet(unit) {
  const set = new Set();
  const rules = getLangRules();
  const addWords = (str) => {
    normalizeKeepDiacritics(str || "").split(/\s+/).forEach(w => { if (w) set.add(w); });
  };
  [...(rules.pronombres || []), ...(rules.articulos || []), ...(rules.preposiciones || [])].forEach(addWords);
  Object.values(rules.contracciones || {}).forEach(addWords);
  (unit.vocabulario || []).forEach(v => addWords(v.palabra));
  (unit.verbos || []).forEach(vb => {
    addWords(vb.infinitivo);
    (vb.formas || []).forEach(f => addWords(f.forma));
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
    case "banco_palabras": return Boolean(ex.situacion && ex.solucion && Array.isArray(ex.fichas) && ex.fichas.length >= 2);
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
    const tStr = (v.traduccion || "").trim();
    if (w && tStr && !tStr.startsWith("(") && !seenW.has(w.toLowerCase()) && !seenT.has(tStr.toLowerCase())) {
      seenW.add(w.toLowerCase());
      seenT.add(tStr.toLowerCase());
      unique.push(v);
    }
  });
  const picked = unique.slice(0, 5);
  if (picked.length < 3) return null;

  const actualMode = (modo === "audio_texto" && state.cantListenMode) ? "texto_traduccion" : modo;
  return {
    tipo: "emparejar",
    modo: actualMode,
    pares: picked.map((v, i) => ({
      id: `p${i}`,
      izquierda: v.palabra,
      derecha: actualMode === "audio_texto" ? v.palabra : trContent(v.traduccion),
      audio: v.palabra,
      traduccion: v.traduccion,
      ipa: v.ipa || "",
      aprox: v.aprox || ""
    }))
  };
}

function makeOidoFromVocab(v, allVocab) {
  const distractors = shuffle(
    allVocab.filter(x => x.palabra.toLowerCase() !== v.palabra.toLowerCase() && x.traduccion && !x.traduccion.startsWith("("))
  ).slice(0, 2);
  const fallbacks = (SRS_FALLBACKS_BY_UI[getEffectiveContentLang()] || SRS_FALLBACKS_BY_UI.es).words.map(w => ({ traduccion: w }));
  while (distractors.length < 2) distractors.push(fallbacks[distractors.length]);

  const opciones = shuffle([
    { icono: "", etiqueta: trContent(v.traduccion), correcta: true },
    ...distractors.map(d => ({ icono: "", etiqueta: trContent(d.traduccion), correcta: false }))
  ]);

  return {
    tipo: "oido_concepto",
    audio_texto: v.palabra,
    ipa: v.ipa || "",
    aprox: v.aprox || "",
    opciones,
    explicacion_error: `'${v.palabra}' = ${trContent(v.traduccion)}`
  };
}

function makeClozeFromVocab(v) {
  if (!v.ejemplo || !v.palabra) return null;
  const { matched, text: masked } = replaceUnicodeWord(v.ejemplo, v.palabra, "___");
  if (!matched || masked === v.ejemplo || !masked.includes("___")) return null;
  return {
    tipo: "hueco_activo",
    prompt: `"${trContent(v.ejemplo_es || v.traduccion)}"`,
    frase_con_hueco: masked,
    palabra_objetivo: v.palabra,
    solucion: v.ejemplo,
    solucion_es: v.ejemplo_es || v.traduccion || "",
    ipa: v.ipa || "",
    aprox: v.aprox || "",
    nota_gramatical: `'${v.palabra}' = ${trContent(v.traduccion)}`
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
    situacion: `${t("prompt_express_in", { lang: getLocalizedCourseName(state.course) })} "${trContent(f.es)}"`,
    solucion: f.objetivo,
    solucion_es: f.es,
    soluciones_alternativas: f.objetivo_alt || [],
    nota_gramatical: f.nota || "",
    version_nativa: f.nativa || "",
    version_nativa_es: f.nativa_es || ""
  };
}

function makeWordBankExercise(f, unitVocab = []) {
  if (!f || !f.objetivo || !f.es) return null;
  const words = f.objetivo.trim().split(/\s+/).map(cleanToken).filter(Boolean);
  if (words.length < 3 || words.length > 9) return null;

  const usedLow = new Set(words.map(w => w.toLowerCase()));
  const distractors = shuffle(unitVocab)
    .map(v => cleanToken((v.palabra || "").split(/\s+/)[0]))
    .filter(w => w && w.length >= 2 && !usedLow.has(w.toLowerCase()));

  const uniqueDistractors = [];
  distractors.forEach(d => {
    if (!uniqueDistractors.some(x => x.toLowerCase() === d.toLowerCase()) && uniqueDistractors.length < 2) {
      uniqueDistractors.push(d);
    }
  });

  const allChips = shuffle([...words, ...uniqueDistractors]).map((text, idx) => ({ id: `wb_${idx}`, text }));

  return {
    tipo: "banco_palabras",
    situacion: `${t("prompt_order_in", { lang: getLocalizedCourseName(state.course) })} "${trContent(f.es)}"`,
    solucion: f.objetivo,
    solucion_es: f.es,
    fichas: allChips,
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
      const candidates = extractVerbFormCandidates(f.forma);
      let masked = f.ejemplo;
      let matchedTarget = "";
      for (const cand of candidates) {
        const res = replaceUnicodeWord(f.ejemplo, cand, "___");
        if (res.matched && res.text !== f.ejemplo && res.text.includes("___")) {
          masked = res.text;
          matchedTarget = cand;
          break;
        }
      }
      if (matchedTarget) {
        list.push({
          tipo: "hueco_verbo",
          prompt: f.ejemplo_es ? `"${trContent(f.ejemplo_es)}"` : `${translatePersonLabel(f.persona)}`,
          frase_con_hueco: masked,
          infinitivo: inf || vb.infinitivo,
          palabra_objetivo: matchedTarget,
          solucion: f.ejemplo,
          solucion_es: f.ejemplo_es || "",
          nota_gramatical: `${vb.infinitivo} (${translatePersonLabel(f.persona)}) → ${f.forma}.`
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

  if (Array.isArray(unit.frases)) unit.frases.forEach(pushUnique);
  (unit.vocabulario || []).forEach(v => {
    if (v.ejemplo && v.ejemplo_es) {
      pushUnique({ objetivo: v.ejemplo, es: v.ejemplo_es, nota: `'${v.palabra}' = ${trContent(v.traduccion)}` });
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

function getNodeCumulativeUnitVocab(unit, node) {
  const vocab = unit.vocabulario || [];
  const total = vocab.length;
  const third = Math.ceil(total / 3);
  const half = Math.ceil(total / 2);

  if (node?.rol === "bloque_1") return vocab.slice(0, third);
  if (node?.rol === "bloque_2") return vocab.slice(0, third * 2);
  if (node?.rol === "vocab_a") return vocab.slice(0, half);
  return vocab;
}

function getBlockSentences(unit, node) {
  const all = getUnitSentences(unit);
  const rol = node.rol || "";
  const recentSet = new Set(state.recentSentences);

  const sortPool = (arr) => shuffle(arr).sort((a, b) => {
    const recA = recentSet.has(normalize(a.objetivo)) ? 1 : 0;
    const recB = recentSet.has(normalize(b.objetivo)) ? 1 : 0;
    if (recA !== recB) return recA - recB;
    return countUnknownWords(a.objetivo) - countUnknownWords(b.objetivo);
  });

  const targetBlock = rol === "bloque_1" ? 1 : rol === "bloque_2" ? 2 : rol === "bloque_3" ? 3 : 0;
  if (!targetBlock) return sortPool(all);

  const current = sortPool(all.filter(f => Number(f.bloque) === targetBlock));
  if (!current.length) return sortPool(all);

  // En Bloque 1, solo frases estrictamente de Bloque 1
  if (targetBlock === 1) return current;

  // En Bloques 2 y 3, prioriza el bloque actual y añade ~30% de repaso de bloques previos
  const prev = sortPool(all.filter(f => Number(f.bloque) >= 1 && Number(f.bloque) < targetBlock));
  const reviewLimit = Math.max(2, Math.round(current.length * 0.3));
  return [...current, ...prev.slice(0, reviewLimit)];
}

function composeNodeRoundExercises(unit, node, roundNum) {
  const unitVocab = unit.vocabulario || [];
  const sliceVocab = getNodeVocabSlice(unit, node);
  const cumulativeUnitVocab = getNodeCumulativeUnitVocab(unit, node);
  const priorVocab = state.vocabList.filter(v => !sliceVocab.some(uv => uv.palabra.toLowerCase() === v.palabra.toLowerCase()));
  const mixPool = [...sliceVocab, ...shuffle(priorVocab).slice(0, 4)];
  const distractorVocab = [...sliceVocab, ...priorVocab, ...unitVocab];
  const wbDistractorPool = mixPool.length >= 4 ? mixPool : cumulativeUnitVocab;

  const sentences = getBlockSentences(unit, node);

  // Aislamiento i+1 estricto: solo palabras realmente aprendidas + bloque actual (nunca unitCache futuro)
  const knownSet = getKnownWordsSet();
  const suffixes = getLangRules().sufijos_flexion || ["s", "es"];
  const addKnownStr = (str) => {
    if (!str) return;
    String(str).replace(/[’']/g, "'").toLowerCase().split(/[\s/().,;!?¿¡]+/).forEach(tok => {
      const clean = cleanToken(tok);
      if (clean) knownSet.add(clean);
    });
  };

  cumulativeUnitVocab.forEach(v => {
    addKnownStr(v.palabra);
    if (v.plural) addKnownStr(v.plural);
    const base = (v.palabra || "").replace(/[’']/g, "'").trim().toLowerCase();
    if (base && !base.includes(" ") && base.length > 2) {
      suffixes.forEach(suf => knownSet.add(`${base}${suf}`));
    }
  });

  getBlockRelevantVerbs(unit, node).forEach(vb => {
    addKnownStr(String(vb.infinitivo || "").replace(/^to\s+/i, ""));
    (vb.formas || []).forEach(f => addKnownStr(f.forma));
  });

  if (!["bloque_1", "bloque_2"].includes(node.rol || "")) {
    (unit.teoria?.conectores || []).forEach(c => addKnownStr(c.palabra));
  }

  const contractions = getLangRules().contracciones || {};
  Object.entries(contractions).forEach(([shortForm, fullForm]) => {
    const parts = fullForm.split(/\s+/);
    if (parts.every(p => knownSet.has(p))) knownSet.add(shortForm.replace(/[’']/g, "'"));
  });

  const countUnseen = (text) => {
    if (!text) return 0;
    let unseen = 0;
    String(text).trim().split(/\s+/).forEach((tok, idx) => {
      const clean = cleanToken(tok);
      if (clean && !isWordKnownByUser(clean, knownSet, idx === 0)) unseen++;
    });
    return unseen;
  };

  // Producción libre (escribir sin fichas): CERO palabras sin enseñar
  const strictProdPool = sentences.filter(f => countUnseen(f.objetivo) === 0);
  // Banco de palabras (guiado): como máximo 1 palabra nueva
  const guidedPool = sentences.filter(f => countUnseen(f.objetivo) <= 1);
  const prodPool = guidedPool.length ? guidedPool : sentences;

  const isSafeText = (txt) => countUnseen(txt) === 0;

  // Solo verbos, transformaciones y ráfagas cuyas palabras ya conozca el alumno
  const allVerbClozes = makeVerbClozesFromUnit(unit);
  const safeVerbClozes = allVerbClozes.filter(ex => isSafeText(ex.solucion || ex.frase_con_hueco));
  const softVerbClozes = allVerbClozes.filter(ex => countUnseen(ex.solucion || ex.frase_con_hueco) <= 1);
  const verbClozes = shuffle(safeVerbClozes.length ? safeVerbClozes : softVerbClozes);

  const allTransforms = (unit.transformaciones || []).map(tr => ({ tipo: "transformacion", ...tr }));
  const safeTransforms = allTransforms.filter(tr => isSafeText(tr.base) && isSafeText(tr.solucion));
  const transforms = shuffle(safeTransforms);

  const allRafagas = (unit.rafagas || []).map(r => ({ tipo: "rafaga", ...r }));
  const safeRafagas = allRafagas.filter(r => (r.pasos || []).every(p => isSafeText(p.solucion)));
  const rafagas = shuffle(safeRafagas);

  // Pool seguro para dictados (solo frases 100% conocidas)
  let dictPtr = 0;
  const nextSafeDictation = () => strictProdPool[dictPtr++];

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
    // ESCALÓN 1 · ANCLAJE (Solo reconocimiento pasivo: asociar forma, sonido y significado)
    if (rol === "contexto") {
      add(makeMatchExercise(mixPool, "audio_texto"));
      for (let i = 0; i < 4; i++) add(makeSentenceRead(nextSentence()));
      prodPool.forEach(f => { if (session.length < 10) add(makeWordBankExercise(f, wbDistractorPool)); });
    } else {
      add(makeMatchExercise(sliceVocab.slice(0, 5), "texto_traduccion"));
      if (sliceVocab.length > 5) add(makeMatchExercise([...sliceVocab.slice(3, 7), ...shuffle(priorVocab).slice(0, 2)], "texto_traduccion"));
      shuffle(sliceVocab).slice(0, 3).forEach(v => add(makeOidoFromVocab(v, distractorVocab)));
      for (let i = 0; i < 4; i++) add(makeSentenceRead(nextSentence()));
      // Relleno seguro de reconocimiento si faltan ejercicios hasta 10
      shuffle(sliceVocab).forEach(v => { if (session.length < 10) add(makeOidoFromVocab(v, distractorVocab)); });
      prodPool.forEach(f => { if (session.length < 10) add(makeWordBankExercise(f, wbDistractorPool)); });
    }
  } else if (roundNum === 2) {
    // ESCALÓN 2 · CONSTRUCCIÓN GUIADA (Ordenar fichas, huecos con pista y conjugación)
    if (rol === "contexto") {
      add(makeMatchExercise(mixPool, "audio_texto"));
      verbClozes.slice(0, 2).forEach(ex => add(ex));
      transforms.slice(0, 2).forEach(ex => add(ex));
      for (let i = 0; i < 2; i++) add(makeSentenceDictation(nextSafeDictation()));
      prodPool.forEach(f => { if (session.length < 10) add(makeWordBankExercise(f, wbDistractorPool)); });
    } else {
      add(makeMatchExercise(mixPool, "audio_texto"));
      prodPool.slice(0, 3).forEach(f => add(makeWordBankExercise(f, wbDistractorPool)));
      verbClozes.slice(0, 2).forEach(ex => add(ex));
      shuffle(sliceVocab).slice(0, 2).forEach(v => add(makeClozeFromVocab(v)));
      transforms.slice(0, 2).forEach(ex => add(ex));
      prodPool.forEach(f => { if (session.length < 10) add(makeWordBankExercise(f, wbDistractorPool)); });
    }
  } else {
    // ESCALÓN 3 · PRODUCCIÓN ACTIVA (Escribir frases, dictado, ráfagas y pronunciación)
    for (let i = 0; i < 2; i++) add(makeSentenceDictation(nextSafeDictation()));
    if (rafagas[0]) add(rafagas[0]);
    transforms.slice(0, 2).forEach(ex => add(ex));
    verbClozes.slice(0, 2).forEach(ex => add(ex));
    for (let i = 0; i < 2; i++) add(makeSentencePronunciation(nextSentence()));
    strictProdPool.forEach(f => { if (session.length < 10) add(makeSentenceProduction(f)); });
    // Si no hay suficientes frases 100% conocidas para escribir desde cero, rellena con fichas (nunca a ciegas)
    prodPool.forEach(f => { if (session.length < 10) add(makeWordBankExercise(f, wbDistractorPool)); });
  }

  let fallbackPool;
  if (roundNum === 1) {
    // Ronda 1 nunca introduce producción escrita desde cero ni transformaciones
    fallbackPool = [
      ...sentences.map(makeSentenceRead),
      ...prodPool.map(f => makeWordBankExercise(f, wbDistractorPool)),
      ...shuffle(sliceVocab).map(v => makeOidoFromVocab(v, distractorVocab)),
      makeMatchExercise(mixPool, "texto_traduccion")
    ];
  } else if (roundNum === 2) {
    fallbackPool = [
      ...prodPool.map(f => makeWordBankExercise(f, wbDistractorPool)),
      ...verbClozes,
      ...transforms,
      ...shuffle(sliceVocab).map(makeClozeFromVocab),
      ...sentences.map(makeSentenceRead),
      ...shuffle(sliceVocab).map(v => makeOidoFromVocab(v, distractorVocab))
    ];
  } else {
    fallbackPool = [
      ...verbClozes,
      ...transforms,
      ...strictProdPool.map(makeSentenceProduction),
      ...prodPool.map(f => makeWordBankExercise(f, wbDistractorPool)),
      ...sentences.map(makeSentencePronunciation),
      ...sentences.map(makeSentenceRead),
      ...shuffle(sliceVocab).map(makeClozeFromVocab),
      ...shuffle(cumulativeUnitVocab).map(v => makeOidoFromVocab(v, distractorVocab))
    ];
  }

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

function renderBlockRulesHtml(unit, node) {
  const rol = node?.rol || "";
  const blockNum = rol === "bloque_1" ? 1 : rol === "bloque_2" ? 2 : rol === "bloque_3" ? 3 : null;
  const allRules = unit?.teoria?.reglas_bloque || [];
  const rules = blockNum ? allRules.filter(r => Number(r.bloque) === blockNum) : allRules;

  const lblFormula = typeof t === "function" && t("rule_formula") !== "rule_formula" ? t("rule_formula") : "Fórmula";
  const lblExcep = typeof t === "function" && t("rule_exception") !== "rule_exception" ? t("rule_exception") : "Ojo";

  if (rules.length) {
    return `
      <div class="briefing-rules rule-cards-stack">
        ${rules.map(r => `
          <div class="rule-card">
            <div class="rule-card-title">${icon("note", "ui-icon-sm")}<span>${escapeHtml(trContent(r.titulo || ""))}</span></div>
            ${r.formula ? `<div class="rule-card-formula"><strong>${escapeHtml(lblFormula)}:</strong> <code>${escapeHtml(trContent(r.formula))}</code></div>` : ""}
            ${(r.ejemplos || []).length ? `
              <ul class="rule-card-examples">
                ${r.ejemplos.map(ej => `<li>${escapeHtml(trContent(ej))}</li>`).join("")}
              </ul>
            ` : ""}
            ${r.excepcion ? `<div class="rule-card-exception">${icon("alert", "ui-icon-xs")}<span><strong>${escapeHtml(lblExcep)}:</strong> ${escapeHtml(trContent(r.excepcion))}</span></div>` : ""}
          </div>
        `).join("")}
      </div>
    `;
  }

  if (unit?.teoria?.regla_clave) {
    return `
      <div class="rule-card-key">
        ${icon("note", "ui-icon-sm")}
        <span>${escapeHtml(trContent(unit.teoria.regla_clave))}</span>
      </div>
    `;
  }
  return "";
}

function showNodeBriefing(unit, node, roundNum, onStart) {
  el.phaseExercise.classList.add("hidden");
  el.phaseBriefing.classList.remove("hidden");
  updateProgressBar(0, state.activeExercises.length || 10);

  const slice = getNodeVocabSlice(unit, node);
  const langCode = state.course.idioma_codigo;
  const verbsToShow = getBlockRelevantVerbs(unit, node);
  const rulesHtml = renderBlockRulesHtml(unit, node);

  el.phaseBriefing.innerHTML = `
    <span class="pill-tag">${nodeRoleIcon(node)}<span>${escapeHtml(getLocalizedNodeTitle(node))} · ${escapeHtml(t("round_badge", { a: roundNum, b: getNodeTotalRounds(node) }))}</span></span>
    <h3 class="briefing-title">${escapeHtml(getLocalizedUnitTitle(unit))}</h3>
    ${rulesHtml}
    <div class="briefing-list">
      ${slice.map(v => `
        <div class="briefing-row">
          <div>
            <div>
              <span class="briefing-word">${escapeHtml(v.palabra)}</span>
              <span class="briefing-trans">— ${escapeHtml(trContent(v.traduccion))}</span>
            </div>
            <div class="briefing-phon">
              ${v.ipa ? `<span class="ipa-code">${escapeHtml(v.ipa)}</span>` : ""}
              ${v.aprox ? ` · <span class="aprox-sound">"${escapeHtml(v.aprox)}"</span>` : ""}
              ${v.plural ? ` · Pl: ${escapeHtml(v.plural)}` : ""}
            </div>
          </div>
          <button type="button" class="btn-audio-mini" data-speak="${escapeHtml(v.palabra)}" data-lang="${escapeHtml(langCode)}" aria-label="${escapeHtml(t("btn_listen"))}">${icon("speaker", "ui-icon-sm")}</button>
        </div>
      `).join("")}
    </div>
    ${verbsToShow.length ? renderVerbsTablesHtml({ verbos: verbsToShow }) : ""}
    <button id="btn-start-from-briefing" type="button" class="btn-primary full-btn briefing-start-btn">${escapeHtml(t("btn_continue"))} (${state.activeExercises.length})</button>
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
  await runPlacementTest(priorUnitMetas, targetSectionIndex, "");
}

async function startUnitPlacement(targetUnitId) {
  const allUnits = getFixedCourseUnitMetas();
  const targetIdx = allUnits.findIndex(u => u.id === targetUnitId);
  if (targetIdx <= 0) return;
  await runPlacementTest(allUnits.slice(0, targetIdx), -1, targetUnitId);
}

async function runPlacementTest(priorUnitMetas, targetSectionIndex, targetUnitId) {
  openLessonContainer();
  el.lessonLoading.classList.remove("hidden");
  el.lessonLoadingText.textContent = t("loading_lesson");

  try {
    const loadedUnits = await Promise.all(priorUnitMetas.map(loadUnitData));
    const priorSentences = shuffle(loadedUnits.flatMap(getUnitSentences));
    const priorTransforms = shuffle(loadedUnits.flatMap(u => (u.transformaciones || []).map(tr => ({ tipo: "transformacion", ...tr }))));
    const priorVerbs = shuffle(loadedUnits.flatMap(makeVerbClozesFromUnit));

    const testExercises = [];
    const used = new Set();
    const usedSentKeys = new Set();
    const addUnique = (ex, allowSentReuse = false) => {
      if (!isValidExercise(ex)) return;
      const sig = exerciseSignature(ex);
      if (used.has(sig)) return;
      const sentKey = getExerciseSentenceKey(ex);
      if (sentKey && !allowSentReuse && usedSentKeys.has(sentKey)) return;
      used.add(sig);
      if (sentKey) usedSentKeys.add(sentKey);
      testExercises.push(ex);
    };

    priorVerbs.slice(0, 2).forEach(ex => addUnique(ex));
    priorTransforms.slice(0, 1).forEach(ex => addUnique(ex));
    priorSentences.slice(0, 1).forEach(f => addUnique(makeSentenceRead(f)));
    priorSentences.slice(1, 3).forEach(f => addUnique(makeSentenceProduction(f)));

    // Relleno seguro hasta 5 preguntas si algún pool previo tenía pocos elementos
    for (const f of priorSentences.slice(3)) {
      if (testExercises.length >= 5) break;
      addUnique(testExercises.length % 2 === 0 ? makeSentenceProduction(f) : makeSentenceRead(f));
    }
    for (const ex of [...priorVerbs, ...priorTransforms, ...priorSentences.map(makeSentenceProduction), ...priorSentences.map(makeSentenceRead)]) {
      if (testExercises.length >= 5) break;
      addUnique(ex, true);
    }

    if (!testExercises.length) {
      el.lessonLoading.classList.add("hidden");
      showToast(t("placement_unavailable"), "warn");
      exitLesson();
      return;
    }

    state.sessionMode = "placement";
    state.placementTargetSection = targetSectionIndex;
    state.placementTargetUnitId = targetUnitId;
    state.activeUnit = loadedUnits[loadedUnits.length - 1] || null;
    state.activeNode = null;
    state.activeExercises = testExercises.slice(0, 5);
    state.currentExerciseIndex = 0;
    state.rafagaStepIndex = 0;
    state.sessionHits = 0;
    state.sessionErrors = 0;
    state.missedExercises = [];
    state.isRetryPass = false;
    state.sessionDiscoveredCount = 0;

    el.lessonLoading.classList.add("hidden");
    el.phaseExercise.classList.remove("hidden");
    renderCurrentExercise();
  } catch (e) {
    el.lessonLoading.classList.add("hidden");
    showToast(t("err_connection"), "warn");
    exitLesson();
  }
}

async function finishPlacementTest() {
  const total = state.activeExercises.length;
  const minPass = Math.max(1, Math.ceil(total * 0.8));
  const passed = total > 0 && state.sessionHits >= minPass && state.sessionErrors <= (total - minPass);
  el.phaseExercise.classList.add("hidden");
  el.phaseSummary.classList.remove("hidden");
  updateProgressBar(total, Math.max(1, total));

  const allUnits = getFixedCourseUnitMetas();
  const priorUnitMetas = state.placementTargetUnitId
    ? allUnits.slice(0, Math.max(0, allUnits.findIndex(u => u.id === state.placementTargetUnitId)))
    : allUnits.filter(u => u.sectionIndex < state.placementTargetSection);

  if (passed) {
    launchConfetti();
    playSfx("fanfare");
    recordDailySession();
    const vocabKeysSet = new Set();
    const isLargeJump = priorUnitMetas.length > 10;
    const loadedSkippedUnits = [];

    const settledUnits = await Promise.allSettled(priorUnitMetas.map(um => loadUnitData(um)));
    settledUnits.forEach((r) => {
      if (r.status === "fulfilled" && r.value) {
        const fullU = r.value;
        loadedSkippedUnits.push(fullU);
        (fullU.vocabulario || []).forEach(v => { if (v.palabra) vocabKeysSet.add(v.palabra.toLowerCase()); });
        saveUnitToNotebook(fullU, 2, { addToSrs: !isLargeJump, shouldPersist: false });
      }
    });
    priorUnitMetas.forEach((um) => {
      (um.nodos || []).forEach(n => {
        state.nodeProgress[n.id] = getNodeTotalRounds(n);
        if (!state.completedNodes.includes(n.id)) state.completedNodes.push(n.id);
      });
    });
    saveLanguageState();
    updateBadges();
    renderNotebook();

    const largeJumpOptInHtml = isLargeJump && loadedSkippedUnits.length
      ? `<div class="placement-srs-optin">
           <p class="placement-srs-optin-note">${escapeHtml(t("placement_large_jump_srs_note"))}</p>
           <button id="btn-placement-add-srs" type="button" class="btn-secondary full-btn">${escapeHtml(t("placement_large_jump_add_srs_btn"))}</button>
         </div>`
      : "";

    el.phaseSummary.innerHTML = `
      <div class="celebrate-trophy is-success">${icon("award")}</div>
      <h3 class="summary-title">${escapeHtml(t("placement_passed_title"))} (${state.sessionHits}/${total})</h3>
      <p class="modal-desc">${escapeHtml(t("placement_passed_desc", { u: priorUnitMetas.length, w: vocabKeysSet.size }))}</p>
      ${largeJumpOptInHtml}
      <button id="btn-summary-done" type="button" class="btn-primary full-btn summary-cta-top">${escapeHtml(t("back_to_path"))}</button>
    `;

    document.getElementById("btn-placement-add-srs")?.addEventListener("click", (ev) => {
      const btn = ev.currentTarget;
      if (btn) btn.disabled = true;
      loadedSkippedUnits.forEach(fullU => saveUnitToNotebook(fullU, 2, { addToSrs: true, shouldPersist: false }));
      saveLanguageState();
      updateBadges();
      showToast(t("placement_large_jump_srs_added", { w: vocabKeysSet.size }), "ok", 2200);
    });
  } else {
    el.phaseSummary.innerHTML = `
      <div class="celebrate-trophy">${icon("target")}</div>
      <h3 class="summary-title">${escapeHtml(t("placement_failed_title"))} (${state.sessionHits}/${total})</h3>
      <p class="modal-desc">${escapeHtml(t("placement_failed_desc", { min: minPass, total }))}</p>
      <div class="summary-actions summary-actions-mt">
        <button id="btn-placement-retry" type="button" class="btn-primary full-btn">${escapeHtml(t("placement_retry"))}</button>
        <button id="btn-summary-done" type="button" class="btn-secondary full-btn">${escapeHtml(t("back_to_path"))}</button>
      </div>
    `;
    document.getElementById("btn-placement-retry")?.addEventListener("click", () => {
      runPlacementTest(priorUnitMetas, state.placementTargetSection, state.placementTargetUnitId);
    });
  }
  document.getElementById("btn-summary-done").addEventListener("click", () => exitLesson(false));
}

const PLACEMENT_CATEGORY_CYCLE = ["vocab", "grammar", "translation"];
const PLACEMENT_AUDIO_TYPES = new Set(["oido_concepto", "dictado", "speaking"]);

function countWordsBasic(str) {
  return String(str || "").trim().split(/\s+/).filter(Boolean).length;
}

function isUntranslatedDuplicate(targetText, transText) {
  const a = String(targetText || "").trim();
  const b = String(transText || "").trim();
  if (!a || !b) return true;
  if (a.toLowerCase() === b.toLowerCase()) return true;
  const na = normalize(a);
  const nb = normalize(b);
  return Boolean(na && na === nb);
}

function isCleanPlacementVerbCloze(vc) {
  if (!vc || !vc.frase_con_hueco || !vc.palabra_objetivo) return false;
  const blankText = String(vc.frase_con_hueco);
  const target = String(vc.palabra_objetivo).trim();
  if (!blankText.includes("___") || !target) return false;
  if (countWordsBasic(blankText) > 9 || blankText.length > 68) return false;
  // Evita mostrar ya resuelto el hueco en la frase o revelar la respuesta exacta en (infinitivo)
  const inf = String(vc.infinitivo || "").trim();
  if (inf && normalize(inf) === normalize(target)) return false;
  const stripped = blankText
    .replace(/___/g, " ")
    .replace(/\([^)]*\)/g, " ");
  const rx = buildUnicodeWordRegex(target, false);
  if (rx && rx.test(stripped)) return false;
  if (vc.solucion_es && isUntranslatedDuplicate(vc.solucion || blankText, vc.solucion_es)) return false;
  return true;
}

function buildAdaptivePlacementPool(loadedCheckpoints = []) {
  const pool = [];
  const seenSig = new Set();

  const pushUnique = (ex, category, cp) => {
    if (!ex || PLACEMENT_AUDIO_TYPES.has(ex.tipo) || !isValidExercise(ex)) return;
    if (ex.tipo === "emparejar" && ex.modo === "audio_texto") return;
    const sig = exerciseSignature(ex);
    if (!sig || seenSig.has(sig)) return;
    seenSig.add(sig);
    pool.push({
      ...ex,
      _placementCategory: category,
      _placementUnitIndex: cp.unitIndex,
      _placementTier: cp.tier,
      _placementUnitData: cp.unitData
    });
  };

  loadedCheckpoints.forEach(cp => {
    const u = cp.unitData;
    if (!u) return;

    // 1) Vocabulario ligero: emparejado rápido (4 pares) + clozes cortos con traducción verificada
    const cleanVocab = (Array.isArray(u.vocabulario) ? u.vocabulario : []).filter(v =>
      v && v.palabra && v.traduccion &&
      String(v.palabra).trim().length <= 16 &&
      !isUntranslatedDuplicate(v.palabra, v.traduccion)
    );
    if (cleanVocab.length >= 4) {
      const matchEx = makeMatchExercise(cleanVocab.slice(0, 4), "texto_traduccion");
      if (matchEx) pushUnique(matchEx, "vocab", cp);
    }
    cleanVocab.forEach(v => {
      if (!v.ejemplo || !v.ejemplo_es) return;
      if (countWordsBasic(v.ejemplo) > 8 || String(v.ejemplo).length > 58) return;
      if (isUntranslatedDuplicate(v.ejemplo, v.ejemplo_es)) return;
      const cloze = makeClozeFromVocab(v);
      if (cloze) pushUnique(cloze, "vocab", cp);
    });

    // 2) Gramática básica: huecos verbales limpios y cortos (sin hueco resuelto ni respuesta filtrada)
    makeVerbClozesFromUnit(u).forEach(vc => {
      if (isCleanPlacementVerbCloze(vc)) pushUnique(vc, "grammar", cp);
    });

    // 3) Reconocimiento y construcción ligera: banco de palabras corto y lectura/traducción breve
    const shortSentences = [...getUnitSentences(u)]
      .filter(s =>
        s && s.objetivo && s.es &&
        countWordsBasic(s.objetivo) >= 2 &&
        countWordsBasic(s.objetivo) <= 7 &&
        String(s.objetivo).length <= 54 &&
        !isUntranslatedDuplicate(s.objetivo, s.es)
      )
      .sort((a, b) => String(a.objetivo).length - String(b.objetivo).length)
      .slice(0, 6);

    shortSentences.forEach((s, idx) => {
      const wb = makeWordBankExercise(s, cleanVocab);
      if (wb && countWordsBasic(s.objetivo) <= 6) {
        pushUnique(wb, idx % 2 === 0 ? "grammar" : "translation", cp);
      }
      pushUnique(makeSentenceRead(s), "translation", cp);
    });
  });

  return pool;
}

function pickNextAdaptivePlacementExercise(ipState) {
  if (!ipState || !Array.isArray(ipState.pool) || !ipState.pool.length) return null;
  const desiredCat = PLACEMENT_CATEGORY_CYCLE[ipState.askedCount % PLACEMENT_CATEGORY_CYCLE.length];
  const remaining = ipState.pool.filter((_, idx) => !ipState.usedPoolIndices.has(idx));
  if (!remaining.length) return null;

  const chooseClosest = (candidates) => {
    let best = null;
    let bestDist = Infinity;
    for (const item of candidates) {
      const dist = Math.abs(item._placementTier - ipState.currentTier);
      if (dist < bestDist) {
        bestDist = dist;
        best = item;
      }
    }
    return best;
  };

  const catMatches = remaining.filter(ex => ex._placementCategory === desiredCat);
  const picked = chooseClosest(catMatches.length ? catMatches : remaining);
  if (!picked) return null;

  const origIdx = ipState.pool.indexOf(picked);
  if (origIdx !== -1) ipState.usedPoolIndices.add(origIdx);
  return picked;
}

function estimateAdaptivePlacementResult(history = [], allUnits = [], maxTierOverride = null) {
  const total = history.length;
  const hits = history.filter(h => h.ok).length;
  const byCat = {
    vocab: { hits: 0, total: 0 },
    grammar: { hits: 0, total: 0 },
    translation: { hits: 0, total: 0 }
  };

  let maxObservedTier = 0;
  const passedTiers = [];
  const passedUnitIndices = [];

  history.forEach(h => {
    const cat = byCat[h.category] ? h.category : "translation";
    byCat[cat].total++;
    const tVal = Math.max(0, Number(h.tier) || 0);
    if (tVal > maxObservedTier) maxObservedTier = tVal;
    if (h.ok) {
      byCat[cat].hits++;
      passedTiers.push(tVal);
      passedUnitIndices.push(Math.max(0, Number(h.unitIndex) || 0));
    }
  });

  const maxTier = Math.max(1, Number.isFinite(maxTierOverride) ? maxTierOverride : maxObservedTier);
  const rawRatio = total > 0 ? (hits / total) : 0;

  // Nivel máximo sostenido: mediana de los 3 aciertos de mayor dificultad (evita hundirse por 1-2 fallos)
  const topPassedTiers = [...passedTiers].sort((a, b) => b - a).slice(0, 3);
  const sustainedTier = topPassedTiers.length
    ? topPassedTiers[Math.floor(topPassedTiers.length / 2)]
    : 0;
  const sustainedRatio = Math.min(1, sustainedTier / maxTier);

  const topPassedUnits = [...passedUnitIndices].sort((a, b) => b - a).slice(0, 3);
  const sustainedUnitIdx = topPassedUnits.length
    ? topPassedUnits[Math.floor(topPassedUnits.length / 2)]
    : 0;

  // Precisión en la mitad superior de dificultad
  const highThreshold = Math.max(1, Math.floor(maxTier * 0.5));
  const highItems = history.filter(h => (Number(h.tier) || 0) >= highThreshold);
  const highHits = highItems.filter(h => h.ok).length;
  const highAccuracy = highItems.length >= 2 ? (highHits / highItems.length) : rawRatio;

  const performanceScore = highItems.length >= 2
    ? (rawRatio * 0.40) + (sustainedRatio * 0.35) + (highAccuracy * 0.25)
    : (rawRatio * 0.65) + (sustainedRatio * 0.35);

  const unitCount = Array.isArray(allUnits) ? allUnits.length : 0;
  const maxUnlock = Math.max(0, unitCount - 1);
  // Tope conservador estricto: como mucho el final de Fase 1 (p. ej. U12 -> índice 11, nunca U25 ni Fase 2+)
  const phase1Units = Array.isArray(allUnits)
    ? allUnits.filter(u => Number(u?.sectionIndex) === 0 || Number(u?.etapa_num) === 1)
    : [];
  const phase1Count = phase1Units.length > 0 ? phase1Units.length : Math.min(unitCount, 12);
  const maxInitialJump = unitCount >= 2
    ? Math.max(0, Math.min(maxUnlock, phase1Count - 1))
    : 0;

  let recommendedUnitIndex = 0;
  let cefr = "A1";

  if (unitCount >= 2) {
    if (hits >= 3 && rawRatio >= 0.30) {
      const sustainedUnitRatio = maxInitialJump > 0
        ? Math.min(1, sustainedUnitIdx / maxInitialJump)
        : sustainedRatio;
      const placementProgress = Math.min(1, (performanceScore * 0.55) + (sustainedUnitRatio * 0.45));
      recommendedUnitIndex = Math.max(0, Math.min(maxInitialJump, Math.round(placementProgress * maxInitialJump)));
    }
    // Nivel CEFR orientativo basado en el rendimiento en Fase 1
    if (hits >= 3 && performanceScore >= 0.85 && highAccuracy >= 0.75 && sustainedRatio >= 0.70) {
      cefr = "A2+";
    } else if (hits >= 3 && performanceScore >= 0.65 && sustainedRatio >= 0.45) {
      cefr = "A2";
    } else if (hits >= 3 && performanceScore >= 0.42) {
      cefr = "A1+";
    } else {
      cefr = "A1";
    }
  }

  return {
    total,
    hits,
    rawRatio,
    sustainedTier,
    highAccuracy,
    performanceScore,
    cefr,
    maxInitialJump,
    recommendedUnitIndex,
    byCat
  };
}

function advanceInitialPlacementAdaptive() {
  const ip = state.initialPlacement;
  if (!ip) return false;
  const currentEx = state.activeExercises[state.currentExerciseIndex];
  const wasCorrect = state.sessionHits > ip.lastSeenHits;
  ip.lastSeenHits = state.sessionHits;

  if (currentEx) {
    ip.history.push({
      category: currentEx._placementCategory || "translation",
      unitIndex: Number(currentEx._placementUnitIndex) || 0,
      tier: Number(currentEx._placementTier) || 0,
      ok: wasCorrect
    });
  }

  if (wasCorrect) {
    ip.streakHits = (ip.streakHits || 0) + 1;
    ip.streakMisses = 0;
    const step = ip.streakHits >= 2 ? 2 : 1;
    ip.currentTier = Math.min(ip.maxTier, ip.currentTier + step);
  } else {
    ip.streakHits = 0;
    ip.streakMisses = (ip.streakMisses || 0) + 1;
    // Evita desplomar el nivel por un único fallo tras varios aciertos; baja 1 tier en fallo normal o 2 si encadena fallos
    const drop = ip.streakMisses >= 2 ? 2 : 1;
    ip.currentTier = Math.max(0, ip.currentTier - drop);
  }

  ip.askedCount++;
  if (ip.askedCount >= ip.targetCount) {
    return false;
  }

  const nextEx = pickNextAdaptivePlacementExercise(ip);
  if (!nextEx) return false;
  state.activeExercises.push(nextEx);
  state.activeUnit = nextEx._placementUnitData || state.activeUnit;
  return true;
}

function buildInitialPlacementSampleEntries(allUnits = []) {
  const indexed = allUnits.map((unitMeta, unitIndex) => ({ unitMeta, unitIndex }));
  const phase1Indexed = indexed.filter(
    e => Number(e.unitMeta?.sectionIndex) === 0 || Number(e.unitMeta?.etapa_num) === 1
  );
  const scopeEntries = phase1Indexed.length >= 2
    ? phase1Indexed
    : indexed.slice(0, Math.min(12, indexed.length));

  const playableEntries = scopeEntries.filter(entry => Boolean(entry.unitMeta && entry.unitMeta.archivo));
  const sampleSource = playableEntries.length >= 2 ? playableEntries : scopeEntries;

  const sampledEntries = [];
  const seenIndices = new Set();
  const sampleCount = Math.min(10, sampleSource.length);
  for (let i = 0; i < sampleCount; i++) {
    const pos = sampleCount === 1
      ? 0
      : Math.round((i / (sampleCount - 1)) * (sampleSource.length - 1));
    const entry = sampleSource[pos];
    if (entry && !seenIndices.has(entry.unitIndex)) {
      seenIndices.add(entry.unitIndex);
      sampledEntries.push(entry);
    }
  }
  return sampledEntries;
}

async function runInitialPlacementTest() {
  const allUnits = getFixedCourseUnitMetas();
  if (allUnits.length < 2) {
    showToast(t("placement_unavailable"), "warn");
    return;
  }

  openLessonContainer();
  el.lessonLoading.classList.remove("hidden");
  el.lessonLoadingText.textContent = t("loading_lesson");

  try {
    const sampledEntries = buildInitialPlacementSampleEntries(allUnits);

    const settled = await Promise.allSettled(
      sampledEntries.map(async (entry) => ({
        unitIndex: entry.unitIndex,
        unitMeta: entry.unitMeta,
        unitData: await loadUnitData(entry.unitMeta)
      }))
    );
    const loadedCheckpoints = settled
      .filter(r => r.status === "fulfilled" && r.value && r.value.unitData)
      .map((r, tierIdx) => ({ ...r.value, tier: tierIdx }));

    const pool = buildAdaptivePlacementPool(loadedCheckpoints);
    if (!pool.length) {
      el.lessonLoading.classList.add("hidden");
      showToast(t("placement_unavailable"), "warn");
      exitLesson();
      return;
    }

    const maxTier = Math.max(0, loadedCheckpoints.length - 1);
    const desiredCount = 10;
    const ipState = {
      pool,
      usedPoolIndices: new Set(),
      history: [],
      askedCount: 0,
      targetCount: Math.min(desiredCount, pool.length),
      currentTier: Math.floor(maxTier * 0.35),
      maxTier,
      streakHits: 0,
      streakMisses: 0,
      lastSeenHits: 0
    };

    const firstEx = pickNextAdaptivePlacementExercise(ipState);
    if (!firstEx) {
      el.lessonLoading.classList.add("hidden");
      showToast(t("placement_unavailable"), "warn");
      exitLesson();
      return;
    }

    state.sessionMode = "initial_placement";
    state.initialPlacement = ipState;
    state.activeUnit = firstEx._placementUnitData || loadedCheckpoints[0]?.unitData || null;
    state.activeNode = null;
    state.activeExercises = [firstEx];
    state.currentExerciseIndex = 0;
    state.rafagaStepIndex = 0;
    state.sessionHits = 0;
    state.sessionErrors = 0;
    state.missedExercises = [];
    state.isRetryPass = false;
    state.sessionDiscoveredCount = 0;

    el.lessonLoading.classList.add("hidden");
    el.phaseExercise.classList.remove("hidden");
    renderCurrentExercise();
  } catch (e) {
    el.lessonLoading.classList.add("hidden");
    showToast(t("err_connection"), "warn");
    exitLesson();
  }
}

async function finishInitialPlacementTest() {
  const allUnits = getFixedCourseUnitMetas();
  const ip = state.initialPlacement;
  const history = Array.isArray(ip?.history) ? ip.history : [];
  const res = estimateAdaptivePlacementResult(history, allUnits, ip?.maxTier);

  const langKey = state.course?.idioma_codigo || state.activeCourseBase;
  localStorage.setItem(`lc_onboarding_dismissed_${langKey}`, "1");

  el.phaseExercise.classList.add("hidden");
  el.phaseSummary.classList.remove("hidden");
  updateProgressBar(res.total || 1, Math.max(1, res.total || 1));

  const recIndex = res.recommendedUnitIndex;
  const priorUnitMetas = allUnits.slice(0, recIndex);
  const startUnitMeta = allUnits[Math.min(recIndex, allUnits.length - 1)];
  const startUnitTitle = startUnitMeta ? getLocalizedUnitTitle(startUnitMeta) : "";

  const alreadyAtOrPastRecommended = priorUnitMetas.every(um =>
    (um.nodos || []).every(n => state.completedNodes.includes(n.id))
  );
  const canApplyAdvance = recIndex > 0 && !alreadyAtOrPastRecommended;

  if (res.hits >= 3) {
    launchConfetti();
    playSfx("fanfare");
  }
  recordDailySession();

  const fmtCat = (c) => (c.total > 0 ? `${c.hits}/${c.total}` : "—");
  const levelBadgeText = t("placement_est_level", { level: res.cefr });
  const summaryDesc = recIndex > 0
    ? t("placement_rec_summary", { unit: startUnitTitle, hits: res.hits, total: res.total })
    : t("initial_placement_from_u1");

  el.phaseSummary.innerHTML = `
    <div class="celebrate-trophy ${recIndex > 0 ? "is-success" : ""}">${icon(recIndex > 0 ? "compass" : "book")}</div>
    <span class="placement-level-badge">${escapeHtml(levelBadgeText)}</span>
    <h3 class="summary-title">${escapeHtml(t("initial_placement_title"))} (${res.hits}/${res.total})</h3>
    <p class="modal-desc">${escapeHtml(summaryDesc)}</p>
    <div class="placement-breakdown-grid">
      <div class="placement-breakdown-item">
        <span class="placement-breakdown-label">${escapeHtml(t("placement_cat_vocab"))}</span>
        <span class="placement-breakdown-val">${fmtCat(res.byCat.vocab)}</span>
      </div>
      <div class="placement-breakdown-item">
        <span class="placement-breakdown-label">${escapeHtml(t("placement_cat_grammar"))}</span>
        <span class="placement-breakdown-val">${fmtCat(res.byCat.grammar)}</span>
      </div>
      <div class="placement-breakdown-item">
        <span class="placement-breakdown-label">${escapeHtml(t("placement_cat_translation"))}</span>
        <span class="placement-breakdown-val">${fmtCat(res.byCat.translation)}</span>
      </div>
    </div>
    <p class="placement-note-safe">${escapeHtml(t("placement_safe_note"))}</p>
    <div class="placement-actions-col">
      ${canApplyAdvance ? `<button id="btn-placement-apply" type="button" class="btn-primary full-btn">${escapeHtml(t("placement_btn_apply"))}</button>` : ""}
      <button id="btn-placement-keep" type="button" class="${canApplyAdvance ? "btn-secondary" : "btn-primary"} full-btn">${escapeHtml(t("placement_btn_keep"))}</button>
    </div>
  `;

  document.getElementById("btn-placement-apply")?.addEventListener("click", async (ev) => {
    const btn = ev.currentTarget;
    if (btn) btn.disabled = true;
    try {
      const settled = await Promise.allSettled(priorUnitMetas.map(um => loadUnitData(um)));
      settled.forEach((r) => {
        if (r.status === "fulfilled" && r.value) {
          saveUnitToNotebook(r.value, 2, { addToSrs: false, shouldPersist: false });
        }
      });
    } catch (e) {}

    priorUnitMetas.forEach(um => {
      (um.nodos || []).forEach(n => {
        state.nodeProgress[n.id] = getNodeTotalRounds(n);
        if (!state.completedNodes.includes(n.id)) state.completedNodes.push(n.id);
      });
    });
    saveLanguageState();
    updateBadges();
    renderNotebook();
    showToast(t("placement_applied_toast", { unit: startUnitTitle }), "ok", 2200);
    state.initialPlacement = null;
    exitLesson(false);
  });

  document.getElementById("btn-placement-keep")?.addEventListener("click", () => {
    state.initialPlacement = null;
    exitLesson(false);
  });
}

// =========================================================================
// INICIO, BUCLE DE RECUPERACIÓN Y CIERRE DE LECCIONES
// =========================================================================

function isPlacementSessionMode() {
  return state.sessionMode === "placement" || state.sessionMode === "initial_placement";
}

function isStrictUnitJumpPlacement() {
  return state.sessionMode === "placement";
}

function openLessonContainer() {
  el.tabContents.forEach(c => c.classList.remove("active"));
  el.mainTabs.classList.add("hidden");
  el.activeLessonView.classList.remove("hidden");
  el.lessonLoading.classList.add("hidden");
  el.phaseBriefing.classList.add("hidden");
  el.phaseExercise.classList.add("hidden");
  el.phaseConversation.classList.add("hidden");
  el.phaseSummary.classList.add("hidden");
  if (!state.hasLessonHistoryEntry) {
    history.pushState({ lcView: "lesson" }, "");
    state.hasLessonHistoryEntry = true;
  }
}

function queueMissedExerciseForRetry(rawEx) {
  if (!rawEx || state.sessionMode !== "node") return;
  const sig = exerciseSignature(rawEx);
  if (!state.missedExercises.some(item => exerciseSignature(item) === sig)) {
    state.missedExercises.push(rawEx);
  }
}

async function startNode(unitMeta, nodeMeta) {
  openLessonContainer();
  el.lessonLoading.classList.remove("hidden");
  el.lessonLoadingText.textContent = `${t("loading_lesson")} ${getLocalizedUnitTitle(unitMeta)}`;

  try {
    const unit = await loadUnitData(unitMeta);
    const fullNode = (unit.nodos || []).find(n => n.id === nodeMeta.id) || nodeMeta;
    const totalR = getNodeTotalRounds(fullNode);
    const doneR = getNodeCompletedRounds(fullNode);
    const nextRound = doneR < totalR ? doneR + 1 : 3;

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
    state.missedExercises = [];
    state.isRetryPass = false;
    state.retryTotal = 0;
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
    showToast(t("err_connection"), "warn");
    exitLesson();
  }
}

function exitLesson(fromPopstate = false) {
  const isFromPopstate = fromPopstate === true;
  commitPendingDiscoveredWords();
  hideWordTooltip();
  stopSpeechRecognition();
  window.speechSynthesis.cancel();
  el.activeLessonView.classList.add("hidden");
  el.mainTabs.classList.remove("hidden");
  const hadHistory = state.hasLessonHistoryEntry;
  state.hasLessonHistoryEntry = false;
  if (!isFromPopstate && hadHistory && history.state && history.state.lcView === "lesson") {
    history.back();
  }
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
  if (state.sessionMode === "initial_placement") {
    await finishInitialPlacementTest();
    return;
  }

  if (state.sessionMode === "node" && state.missedExercises.length > 0) {
    state.isRetryPass = true;
    state.retryTotal = state.missedExercises.length;
    state.activeExercises = [...state.missedExercises];
    state.missedExercises = [];
    state.currentExerciseIndex = 0;
    state.rafagaStepIndex = 0;
    showToast(`${t("badge_retry")} (${state.retryTotal})`, "warn", 2200);
    renderCurrentExercise();
    return;
  }

  let totalR = 1;
  let updatedR = 1;
  let justCompletedNode = false;

  if (state.activeNode && state.sessionMode === "node") {
    if (state.activeUnit) {
      const newlySaved = saveProgressiveNodeContent(state.activeUnit, state.activeNode);
      state.sessionDiscoveredCount += newlySaved;
    }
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

  recordDailySession();
  showLessonCompleteSummary(updatedR, totalR, justCompletedNode);
}

function showLessonCompleteSummary(doneR, totalR, nodeFinished) {
  el.phaseExercise.classList.add("hidden");
  el.phaseConversation.classList.add("hidden");
  el.phaseBriefing.classList.add("hidden");
  el.phaseSummary.classList.remove("hidden");

  updateProgressBar(10, 10);
  launchConfetti();
  playSfx("fanfare");

  const totalAnswered = state.sessionHits + state.sessionErrors;
  const accuracy = totalAnswered > 0 ? Math.round((state.sessionHits / totalAnswered) * 100) : 100;
  const title = nodeFinished ? t("node_completed_title") : t("round_badge", { a: doneR, b: totalR });
  const trophySvg = nodeFinished ? icon("award") : accuracy >= 90 ? icon("flame") : icon("check");
  const hasMoreRounds = state.sessionMode === "node" && !nodeFinished && doneR < totalR && state.activeUnitMeta && state.activeNodeMeta;

  let nextNodeMeta = null;
  if (state.sessionMode === "node" && nodeFinished && state.activeUnitMeta) {
    const unitNodes = state.activeUnitMeta.nodos || state.activeUnit?.nodos || [];
    const curIdx = unitNodes.findIndex(n => n.id === state.activeNode?.id);
    if (curIdx >= 0) {
      nextNodeMeta = unitNodes.slice(curIdx + 1).find(n => getNodeCompletedRounds(n) < getNodeTotalRounds(n)) || null;
    }
  }
  const hasPrimaryContinuation = Boolean(hasMoreRounds || nextNodeMeta);

  el.phaseSummary.innerHTML = `
    <div class="celebrate-trophy ${nodeFinished ? "is-success" : ""}">${trophySvg}</div>
    <h3 class="summary-title-lg">${escapeHtml(title)}</h3>
    <p class="modal-desc">${escapeHtml(getLocalizedNodeTitle(state.activeNode))}${state.isRetryPass ? ` · ${escapeHtml(t("badge_retry"))}` : ""}</p>
    <div class="summary-stats-grid">
      <div class="stat-card stat-green">
        <div class="stat-value">${accuracy}%</div>
        <div class="stat-label">${escapeHtml(t("stat_accuracy"))}</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${doneR}/${totalR}</div>
        <div class="stat-label">${escapeHtml(t("stat_rounds"))}</div>
      </div>
      <div class="stat-card stat-amber">
        <div class="stat-value">+${state.sessionDiscoveredCount}</div>
        <div class="stat-label">${escapeHtml(t("stat_new"))}</div>
      </div>
    </div>
    <div class="summary-actions">
      ${hasMoreRounds ? `<button id="btn-next-round-now" type="button" class="btn-primary full-btn">${icon("play", "ui-icon-sm")}<span>${escapeHtml(t("next_round_btn", { a: doneR + 1, b: totalR }))}</span></button>` : ""}
      ${nextNodeMeta ? `<button id="btn-next-node-now" type="button" class="btn-primary full-btn">${icon("arrow_right", "ui-icon-sm")}<span>${escapeHtml(t("next_node_btn", { title: getLocalizedNodeTitle(nextNodeMeta) }))}</span></button>` : ""}
      <button id="btn-summary-done" type="button" class="${hasPrimaryContinuation ? "btn-secondary" : "btn-primary"} full-btn">${escapeHtml(t("back_to_path"))}</button>
    </div>
  `;

  document.getElementById("btn-next-round-now")?.addEventListener("click", () => {
    startNode(state.activeUnitMeta, state.activeNodeMeta);
  });
  document.getElementById("btn-next-node-now")?.addEventListener("click", () => {
    startNode(state.activeUnitMeta, nextNodeMeta);
  });
  document.getElementById("btn-summary-done").addEventListener("click", exitLesson);
}

// =========================================================================
// TABLERO DE EMPAREJAR Y BANCO DE PALABRAS
// =========================================================================

function setBadgeStyle(text, cls = "") {
  el.exerciseTypeBadge.textContent = text;
  el.exerciseTypeBadge.className = cls ? `pill-tag ${cls}` : "pill-tag";
}

function setFeedbackHeader(verdict, text) {
  const iconName = verdict === "correct"
    ? "check_circle"
    : verdict === "almost"
      ? "alert"
      : verdict === "loading"
        ? "spark"
        : "x_circle";
  el.feedbackTitle.innerHTML = `${icon(iconName, "ui-icon-sm")}<span>${escapeHtml(text)}</span>`;
}

function renderMatchExercise(ex) {
  state.matchSelectedLeft = null;
  state.matchSelectedRight = null;
  state.matchSolvedIds = new Set();
  state.matchHadMistake = false;
  state.matchLock = false;

  const isAudioMode = ex.modo === "audio_texto";
  setBadgeStyle(isAudioMode ? t("badge_match_audio") : t("badge_match"), "tag-match");
  el.exercisePrompt.textContent = isAudioMode ? t("prompt_match_audio") : t("prompt_match_text");
  el.exerciseActionsBar.classList.toggle("hidden", state.sessionMode !== "initial_placement");
  el.btnCheckAnswer.classList.add("hidden");
  el.btnPlacementDontKnow?.classList.toggle("hidden", state.sessionMode !== "initial_placement");
  if (isAudioMode) el.btnCantListen.classList.remove("hidden");

  const leftItems = shuffle(ex.pares);
  const rightItems = shuffle(ex.pares);

  el.matchBox.classList.remove("hidden");
  el.matchBox.innerHTML = `
    <div class="match-col" id="match-col-left">
      ${leftItems.map((p, i) => `
        <button type="button" class="match-tile" data-side="left" data-id="${escapeHtml(p.id)}" data-audio="${escapeHtml(p.audio)}">
          ${isAudioMode ? `${icon("speaker", "ui-icon-sm")}<span>Audio ${i + 1}</span>` : escapeHtml(p.izquierda)}
        </button>
      `).join("")}
    </div>
    <div class="match-col" id="match-col-right">
      ${rightItems.map(p => `
        <button type="button" class="match-tile" data-side="right" data-id="${escapeHtml(p.id)}">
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
  playSfx("click");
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
      playSfx("ok");
      state.matchSolvedIds.add(left.id);
      left.btn.classList.remove("selected");
      right.btn.classList.remove("selected");
      left.btn.classList.add("matched");
      right.btn.classList.add("matched");
      left.btn.disabled = true;
      right.btn.disabled = true;

      if (state.matchSolvedIds.size >= ex.pares.length) {
        el.btnPlacementDontKnow?.classList.add("hidden");
        if (!state.matchHadMistake) state.sessionHits++;
        else state.sessionErrors++;
        el.feedbackPanel.classList.remove("hidden", "correct", "almost", "incorrect");
        el.feedbackPanel.classList.add("correct");
        setFeedbackHeader("correct", t("exact_ok"));
        el.diffOutput.innerHTML = ex.pares
          .map(p => `<div class="match-summary-line"><strong>${escapeHtml(p.audio)}</strong> — ${escapeHtml(trContent(p.traduccion))} ${p.aprox ? `<span class="aprox-sound">("${escapeHtml(p.aprox)}")</span>` : ""}</div>`)
          .join("");
        el.feedbackExplanation.innerHTML = "";
        el.nativeBox.classList.add("hidden");
      }
    } else {
      playSfx("err");
      state.matchHadMistake = true;
      state.matchLock = true;
      left.btn.classList.remove("selected");
      right.btn.classList.remove("selected");
      left.btn.classList.add("wrong-flash");
      right.btn.classList.add("wrong-flash");

      const missedPair = ex.pares.find(p => p.id === left.id);
      if (missedPair && !isPlacementSessionMode()) {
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

function renderWordBankUI() {
  el.wordBankAnswer.innerHTML = state.wbSelectedTokens.map((tok, idx) => `
    <button type="button" class="wb-chip in-answer" data-ans-idx="${idx}">${escapeHtml(tok.text)}</button>
  `).join("");

  const usedIds = new Set(state.wbSelectedTokens.map(tok => tok.id));
  el.wordBankPool.innerHTML = state.wbPoolTokens.map(tok => {
    const isUsed = usedIds.has(tok.id);
    return `<button type="button" class="wb-chip ${isUsed ? "used" : ""}" data-pool-id="${escapeHtml(tok.id)}" ${isUsed ? "disabled" : ""}>${escapeHtml(tok.text)}</button>`;
  }).join("");

  el.wordBankAnswer.querySelectorAll("[data-ans-idx]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!el.feedbackPanel.classList.contains("hidden")) return;
      playSfx("click");
      state.wbSelectedTokens.splice(Number(btn.dataset.ansIdx), 1);
      renderWordBankUI();
    });
  });

  el.wordBankPool.querySelectorAll("[data-pool-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!el.feedbackPanel.classList.contains("hidden")) return;
      const tok = state.wbPoolTokens.find(item => item.id === btn.dataset.poolId);
      if (!tok) return;
      playSfx("click");
      speakText(tok.text, 0.98);
      state.wbSelectedTokens.push(tok);
      renderWordBankUI();
    });
  });
}

// =========================================================================
// RENDERIZADO DE EJERCICIOS
// =========================================================================

function triggerStepAnimation() {
  el.phaseExercise.classList.remove("step-enter");
  void el.phaseExercise.offsetWidth;
  el.phaseExercise.classList.add("step-enter");
}

const DIACRITICS_BY_LANG = {
  es: ["á", "é", "í", "ó", "ú", "ü", "ñ", "¿", "¡"],
  cs: ["á", "č", "ď", "é", "ě", "í", "ň", "ó", "ř", "š", "ť", "ú", "ů", "ý", "ž"],
  fr: ["é", "è", "ê", "ë", "à", "â", "ç", "î", "ï", "ô", "ù", "û", "ü", "ÿ", "œ"]
};

function isTouchViewport() {
  return Boolean(
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
    ("ontouchstart" in window && window.innerWidth <= 1024)
  );
}

function insertCharAtCursor(inputEl, char) {
  if (!inputEl) return;
  const val = inputEl.value || "";
  const start = typeof inputEl.selectionStart === "number" ? inputEl.selectionStart : val.length;
  const end = typeof inputEl.selectionEnd === "number" ? inputEl.selectionEnd : start;
  inputEl.value = val.slice(0, start) + char + val.slice(end);
  const nextPos = start + char.length;
  try {
    inputEl.focus({ preventScroll: true });
  } catch {
    inputEl.focus();
  }
  try {
    inputEl.setSelectionRange(nextPos, nextPos);
  } catch {}
  inputEl.dispatchEvent(new Event("input", { bubbles: true }));
}

function syncDiacriticsBar(barEl, inputEl, langCodeOrBool) {
  if (!barEl || !inputEl) return;
  barEl._targetInput = inputEl;
  const baseLang = langCodeOrBool === true
    ? "cs"
    : (typeof langCodeOrBool === "string" ? langCodeOrBool.slice(0, 2).toLowerCase() : "");
  const chars = DIACRITICS_BY_LANG[baseLang];
  if (!chars || !chars.length) {
    barEl.classList.add("hidden");
    return;
  }
  barEl.classList.remove("hidden");
  const langLabel = COURSE_LANG_NAMES[baseLang]?.[getEffectiveUiLang()] || baseLang.toUpperCase();
  barEl.setAttribute("aria-label", t("diacritics_aria", { lang: langLabel }));

  if (barEl.dataset.builtLang !== baseLang) {
    barEl.dataset.builtLang = baseLang;
    barEl._shift = false;
    barEl.innerHTML = "";

    const shiftBtn = document.createElement("button");
    shiftBtn.type = "button";
    shiftBtn.className = "diacritic-key shift-key";
    shiftBtn.textContent = "⇧";
    shiftBtn.setAttribute("aria-label", "Mayúsculas");
    shiftBtn.setAttribute("aria-pressed", "false");
    shiftBtn.dataset.shift = "1";
    barEl.appendChild(shiftBtn);

    chars.forEach((ch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "diacritic-key";
      btn.textContent = ch;
      btn.dataset.char = ch;
      barEl.appendChild(btn);
    });

    const updateKeyCase = () => {
      const upper = Boolean(barEl._shift);
      shiftBtn.classList.toggle("active", upper);
      shiftBtn.setAttribute("aria-pressed", upper ? "true" : "false");
      barEl.querySelectorAll(".diacritic-key[data-char]").forEach((btn) => {
        btn.textContent = upper ? btn.dataset.char.toUpperCase() : btn.dataset.char;
      });
    };
    barEl._resetShift = () => {
      barEl._shift = false;
      updateKeyCase();
    };
    barEl._updateKeyCase = updateKeyCase;

    if (!barEl.dataset.listenersBound) {
      barEl.dataset.listenersBound = "1";
      const preventFocusSteal = (e) => {
        if (e.target.closest(".diacritic-key")) e.preventDefault();
      };
      barEl.addEventListener("pointerdown", preventFocusSteal);
      barEl.addEventListener("mousedown", preventFocusSteal);

      barEl.addEventListener("click", (e) => {
        const keyBtn = e.target.closest(".diacritic-key");
        if (!keyBtn) return;
        e.preventDefault();
        if (keyBtn.dataset.shift === "1") {
          barEl._shift = !barEl._shift;
          if (typeof barEl._updateKeyCase === "function") barEl._updateKeyCase();
          const target = barEl._targetInput;
          if (target) {
            try { target.focus({ preventScroll: true }); } catch { target.focus(); }
          }
          return;
        }
        const baseChar = keyBtn.dataset.char;
        if (!baseChar) return;
        const outChar = barEl._shift ? baseChar.toUpperCase() : baseChar;
        insertCharAtCursor(barEl._targetInput, outChar);
        if (barEl._shift) {
          barEl._shift = false;
          if (typeof barEl._updateKeyCase === "function") barEl._updateKeyCase();
        }
      });
    }
  } else if (typeof barEl._resetShift === "function") {
    barEl._resetShift();
  }
}

function syncCzechDiacriticsBar(barEl, inputEl, shouldShow) {
  return syncDiacriticsBar(barEl, inputEl, shouldShow);
}

let mobileKeyboardScrollTimer = null;
function ensureActiveInputVisible(inputEl) {
  if (!inputEl || !isTouchViewport()) return;
  if (mobileKeyboardScrollTimer) clearTimeout(mobileKeyboardScrollTimer);
  mobileKeyboardScrollTimer = setTimeout(() => {
    const vv = window.visualViewport;
    const viewportHeight = vv ? vv.height : window.innerHeight;
    const topbarHeight = document.querySelector(".topbar")?.getBoundingClientRect().height || 64;

    // Elegimos el bloque inferior relevante (botón de comprobar o fila de chat) para que no quede bajo el teclado
    let bottomAnchor = inputEl;
    if (inputEl.id === "user-answer" && el.exerciseActionsBar && !el.exerciseActionsBar.classList.contains("hidden")) {
      bottomAnchor = el.exerciseActionsBar;
    } else if (inputEl.id === "chat-user-input" && el.chatControlsRow) {
      bottomAnchor = el.chatControlsRow;
    } else if (inputEl.id === "srs-text-input") {
      const srsBtn = document.getElementById("btn-srs-check");
      if (srsBtn && !srsBtn.classList.contains("hidden")) bottomAnchor = srsBtn;
    }

    const inputRect = inputEl.getBoundingClientRect();
    const bottomRect = bottomAnchor.getBoundingClientRect();
    const margin = 16;

    if (bottomRect.bottom > viewportHeight - margin) {
      const delta = bottomRect.bottom - (viewportHeight - margin);
      const promptEl = inputEl.id === "user-answer" ? el.exercisePrompt : null;
      const topAnchor = (promptEl && promptEl.textContent) ? promptEl.getBoundingClientRect() : inputRect;
      const maxUpToKeepPrompt = Math.max(0, topAnchor.top - topbarHeight - 12);
      const maxUpToKeepInput = Math.max(0, inputRect.top - topbarHeight - 16);
      const scrollDelta = maxUpToKeepPrompt > 0 ? Math.min(delta, maxUpToKeepPrompt) : Math.min(delta, maxUpToKeepInput);
      if (scrollDelta > 4) window.scrollBy({ top: scrollDelta, behavior: "smooth" });
    } else if (inputRect.top < topbarHeight + 12) {
      window.scrollBy({ top: inputRect.top - topbarHeight - 24, behavior: "smooth" });
    }
  }, 180);
}

function focusInputSmart(inputEl) {
  if (!inputEl) return;
  if (!isTouchViewport()) {
    try {
      inputEl.focus({ preventScroll: true });
    } catch {
      inputEl.focus();
    }
  }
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
  const targetLangName = getLocalizedCourseName(state.course);
  state.clozeHintLevel = 0;

  triggerStepAnimation();
  const progressTotal = (state.sessionMode === "initial_placement" && state.initialPlacement?.targetCount)
    ? state.initialPlacement.targetCount
    : list.length;
  updateProgressBar(state.currentExerciseIndex + 1, progressTotal);
  setBadgeStyle(state.isRetryPass ? t("badge_retry") : t("badge_build"), state.isRetryPass ? "tag-retry" : "");
  el.exercisePrompt.textContent = "";
  el.feedbackPanel.classList.add("hidden");
  el.exerciseActionsBar.classList.remove("hidden");
  el.btnCheckAnswer.classList.remove("hidden");
  el.btnPlacementDontKnow?.classList.toggle("hidden", state.sessionMode !== "initial_placement");
  el.btnToggleNotebookPeek.classList.toggle("hidden", state.sessionMode === "placement" || state.sessionMode === "initial_placement" || !state.activeUnit);
  el.userAnswer.value = "";
  el.userAnswer.setAttribute("autocapitalize", "sentences");
  const expectsTargetLangInput = rawEx.tipo !== "traduccion_lectura";
  el.userAnswer.setAttribute("lang", expectsTargetLangInput ? state.course.idioma_codigo : getEffectiveContentLang());
  syncDiacriticsBar(
    el.lessonDiacriticsBar,
    el.userAnswer,
    expectsTargetLangInput ? state.course.idioma_codigo : ""
  );
  state.spokenText = "";
  el.speechTranscript.textContent = t("mic_ready");

  el.introCardArea.classList.add("hidden");
  el.matchBox.classList.add("hidden");
  el.audioChoiceArea.classList.add("hidden");
  el.clozeBox.classList.add("hidden");
  el.transformBox.classList.add("hidden");
  el.rafagaBox.classList.add("hidden");
  el.targetSentenceBox.classList.add("hidden");
  el.audioControls.classList.add("hidden");
  el.moldBox.classList.add("hidden");
  el.wordBankBox.classList.add("hidden");
  el.textInputArea.classList.add("hidden");
  el.speechInputArea.classList.add("hidden");
  el.btnCantListen.classList.add("hidden");
  el.btnCantSpeak.classList.add("hidden");

  el.btnCantListen.classList.toggle("tool-active", state.cantListenMode);
  el.btnCantSpeak.classList.toggle("tool-active", state.cantSpeakMode);
  if (state.cantListenMode) el.btnCantListen.classList.remove("hidden");
  if (state.cantSpeakMode) el.btnCantSpeak.classList.remove("hidden");

  if (rawEx.tipo === "emparejar") {
    renderMatchExercise(rawEx);
  } else if (rawEx.tipo === "banco_palabras") {
    setBadgeStyle(state.isRetryPass ? t("badge_retry") : t("badge_order"), state.isRetryPass ? "tag-retry" : "tag-prod");
    el.exercisePrompt.textContent = `${t("prompt_order_in", { lang: targetLangName })} "${trContent(rawEx.solucion_es || "")}"`;
    state.wbSelectedTokens = [];
    state.wbPoolTokens = shuffle(rawEx.fichas);
    el.wordBankBox.classList.remove("hidden");
    renderWordBankUI();
  } else if (rawEx.tipo === "intro_concepto") {
    saveVocabItem(rawEx);
    setBadgeStyle(t("badge_new_word"), "tag-match");
    el.exerciseActionsBar.classList.add("hidden");
    el.introCardArea.classList.remove("hidden");
    el.introCardArea.innerHTML = `
      <div class="intro-icon-badge">${icon("book")}</div>
      <div class="intro-word">${escapeHtml(rawEx.palabra)}</div>
      <div class="intro-translation">${escapeHtml(trContent(rawEx.traduccion))}</div>
      <div class="phonetic-pill">
        <span class="ipa-code">${escapeHtml(rawEx.ipa || "")}</span>
        <span>·</span>
        <span class="aprox-sound">"${escapeHtml(rawEx.aprox || rawEx.palabra)}"</span>
      </div>
      <div class="audio-bar audio-bar-center">
        <button id="btn-intro-normal" type="button" class="pill-btn">${icon("speaker", "ui-icon-sm")}<span>${escapeHtml(t("btn_listen"))}</span></button>
        <button id="btn-intro-slow" type="button" class="pill-btn">${icon("slow", "ui-icon-sm")}<span>${escapeHtml(t("btn_slow"))}</span></button>
      </div>
      <button id="btn-intro-continue" type="button" class="btn-primary full-btn">${escapeHtml(t("btn_continue"))}</button>
    `;
    document.getElementById("btn-intro-normal").addEventListener("click", () => speakText(rawEx.palabra, 0.95));
    document.getElementById("btn-intro-slow").addEventListener("click", () => speakText(rawEx.palabra, TTS_SLOW_RATE));
    document.getElementById("btn-intro-continue").addEventListener("click", nextExercise);
    speakText(rawEx.palabra, 0.95);
  } else if (rawEx.tipo === "oido_concepto") {
    setBadgeStyle(state.isRetryPass ? t("badge_retry") : t("badge_listen"), state.isRetryPass ? "tag-retry" : "tag-audio");
    el.exercisePrompt.textContent = t("prompt_listen_choose");
    el.exerciseActionsBar.classList.add("hidden");
    el.btnCheckAnswer.classList.add("hidden");

    if (state.cantListenMode) {
      el.moldBox.innerHTML = `${icon("mute", "ui-icon-sm")}<strong>${escapeHtml(rawEx.audio_texto)}</strong><span>(${escapeHtml(rawEx.ipa || "")})</span>`;
      el.moldBox.classList.remove("hidden");
    } else {
      el.audioControls.classList.remove("hidden");
      el.btnCantListen.classList.remove("hidden");
      speakText(rawEx.audio_texto, 0.95);
    }

    el.audioChoiceArea.classList.remove("hidden");
    el.audioChoiceArea.innerHTML = rawEx.opciones.map((op, idx) => `
      <button type="button" class="choice-card" data-idx="${idx}">
        <span class="choice-key" aria-hidden="true">${String.fromCharCode(65 + idx)}</span>
        <span class="choice-label">${escapeHtml(trContent(op.etiqueta))}</span>
      </button>
    `).join("");

    el.audioChoiceArea.querySelectorAll(".choice-card").forEach(btn => {
      btn.addEventListener("click", () => handleAudioChoice(rawEx, Number(btn.dataset.idx)));
    });
  } else if (rawEx.tipo === "hueco_activo" || rawEx.tipo === "hueco_verbo") {
    const isVerb = rawEx.tipo === "hueco_verbo";
    setBadgeStyle(state.isRetryPass ? t("badge_retry") : (isVerb ? t("badge_verb") : t("badge_cloze")), state.isRetryPass ? "tag-retry" : (isVerb ? "tag-verb" : "tag-prod"));
    const hintText = rawEx.solucion_es ? `"${trContent(rawEx.solucion_es)}"` : trContent(rawEx.prompt || "");
    el.exercisePrompt.textContent = hintText;
    el.clozeBox.classList.remove("hidden");
    el.clozeHintText.textContent = "";
    renderClozeInteractive(
      el.clozeSentence,
      rawEx.frase_con_hueco,
      isVerb ? (rawEx.infinitivo || "") : "",
      rawEx.palabra_objetivo || ""
    );
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.setAttribute("autocapitalize", rawEx.frase_con_hueco.trim().startsWith("___") ? "sentences" : "off");
    el.userAnswer.placeholder = t("ph_write_here");
    focusInputSmart(el.userAnswer);
  } else if (rawEx.tipo === "transformacion") {
    setBadgeStyle(state.isRetryPass ? t("badge_retry") : t("badge_transform"), state.isRetryPass ? "tag-retry" : "tag-verb");
    el.exercisePrompt.textContent = trContent(rawEx.orden);
    el.transformBox.classList.remove("hidden");
    el.transformBadge.textContent = `↳ ${trContent(rawEx.etiqueta || "")}`;
    renderInteractiveSentence(el.transformBase, rawEx.base, rawEx.glosario, true);
    el.audioControls.classList.remove("hidden");
    el.btnCantListen.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = t("ph_write_here");
    focusInputSmart(el.userAnswer);
    if (state.sessionMode !== "initial_placement") speakText(rawEx.base, 0.98);
  } else if (rawEx.tipo === "rafaga") {
    setBadgeStyle(state.isRetryPass ? t("badge_retry") : t("badge_burst"), state.isRetryPass ? "tag-retry" : "tag-verb");
    el.exercisePrompt.textContent = trContent(rawEx.titulo_rafaga || "") || t("prompt_produce_in", { lang: targetLangName });
    el.rafagaBox.classList.remove("hidden");
    el.rafagaStepLabel.textContent = `${state.rafagaStepIndex + 1} / ${rawEx.pasos.length}`;
    el.rafagaDots.innerHTML = rawEx.pasos.map((_, idx) => {
      const cls = idx < state.rafagaStepIndex ? "done" : idx === state.rafagaStepIndex ? "active" : "";
      return `<span class="rafaga-dot ${cls}"></span>`;
    }).join("");
    el.rafagaPrompt.textContent = trContent(ex.prompt_es);
    el.rafagaHint.textContent = trContent(ex.pista_es || "");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = t("ph_write_here");
    focusInputSmart(el.userAnswer);
  } else if (rawEx.tipo === "produccion_intencion") {
    setBadgeStyle(state.isRetryPass ? t("badge_retry") : t("badge_produce"), state.isRetryPass ? "tag-retry" : "tag-prod");
    el.exercisePrompt.textContent = rawEx.solucion_es
      ? `${t("prompt_express_in", { lang: targetLangName })} "${trContent(rawEx.solucion_es)}"`
      : trContent(rawEx.situacion);
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = t("ph_write_here");
    focusInputSmart(el.userAnswer);
  } else if (rawEx.tipo === "traduccion_lectura") {
    setBadgeStyle(state.isRetryPass ? t("badge_retry") : t("badge_translate"), state.isRetryPass ? "tag-retry" : "tag-audio");
    const supportLang = getEffectiveContentLang();
    const supportLangName = COURSE_LANG_NAMES[supportLang]?.[getEffectiveUiLang()] || supportLang.toUpperCase();
    el.exercisePrompt.textContent = t("prompt_translate_to", { lang: supportLangName });
    el.targetSentenceBox.classList.remove("hidden");
    renderInteractiveSentence(el.targetSentenceBox, rawEx.frase_objetivo, rawEx.glosario, true);
    el.audioControls.classList.remove("hidden");
    el.btnCantListen.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = t("ph_write_here");
    focusInputSmart(el.userAnswer);
    if (state.sessionMode !== "initial_placement") speakText(rawEx.frase_objetivo, 1.0);
  } else if (rawEx.tipo === "dictado") {
    if (state.cantListenMode) {
      setBadgeStyle(t("badge_cloze"), "tag-prod");
      el.exercisePrompt.textContent = t("prompt_produce_in", { lang: targetLangName });
      el.moldBox.textContent = rawEx.solucion.replace(/\p{L}/gu, "_");
      el.moldBox.classList.remove("hidden");
      el.textInputArea.classList.remove("hidden");
    } else {
      setBadgeStyle(state.isRetryPass ? t("badge_retry") : t("badge_dictation"), state.isRetryPass ? "tag-retry" : "tag-audio");
      el.exercisePrompt.textContent = t("prompt_listen_write", { lang: targetLangName });
      el.audioControls.classList.remove("hidden");
      el.btnCantListen.classList.remove("hidden");
      el.textInputArea.classList.remove("hidden");
      el.userAnswer.placeholder = t("ph_write_here");
      speakText(rawEx.audio_texto, 1.0);
    }
    focusInputSmart(el.userAnswer);
  } else if (rawEx.tipo === "pronunciacion") {
    if (state.cantSpeakMode) {
      el.targetSentenceBox.classList.add("hidden");
      const spanishHint = getExerciseSpanishTranslation(rawEx);
      if (spanishHint) {
        setBadgeStyle(t("badge_translate"), "tag-prod");
        el.exercisePrompt.textContent = t("prompt_translate_to", { lang: targetLangName });
        el.moldBox.textContent = trContent(spanishHint);
        el.moldBox.classList.remove("hidden");
      } else {
        setBadgeStyle(t("badge_dictation"), "tag-audio");
        el.exercisePrompt.textContent = t("prompt_listen_write", { lang: targetLangName });
      }
      if (!state.cantListenMode) {
        el.audioControls.classList.remove("hidden");
        el.btnCantListen.classList.remove("hidden");
        speakText(rawEx.audio_texto, 0.98);
      }
      el.textInputArea.classList.remove("hidden");
      el.userAnswer.placeholder = t("ph_write_here");
      focusInputSmart(el.userAnswer);
    } else {
      el.targetSentenceBox.classList.remove("hidden");
      renderInteractiveSentence(el.targetSentenceBox, rawEx.audio_texto, rawEx.glosario, true);
      if (!state.cantListenMode) {
        el.audioControls.classList.remove("hidden");
        el.btnCantListen.classList.remove("hidden");
      }
      setBadgeStyle(state.isRetryPass ? t("badge_retry") : t("badge_speak"), state.isRetryPass ? "tag-retry" : "tag-speak");
      el.exercisePrompt.textContent = t("prompt_read_speak");
      el.btnCantSpeak.classList.remove("hidden");
      el.speechInputArea.classList.remove("hidden");
    }
  } else if (rawEx.tipo === "molde") {
    setBadgeStyle(t("badge_build"), "tag-prod");
    el.exercisePrompt.textContent = trContent(rawEx.prompt || "") || t("prompt_produce_in", { lang: targetLangName });
    el.moldBox.textContent = rawEx.molde;
    el.moldBox.classList.remove("hidden");
    el.textInputArea.classList.remove("hidden");
    el.userAnswer.placeholder = t("ph_write_here");
    focusInputSmart(el.userAnswer);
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
    playSfx("ok");
    if (!state.isRetryPass) state.sessionHits++;
    el.feedbackPanel.classList.add("correct");
    setFeedbackHeader("correct", t("exact_ok"));
  } else {
    playSfx("err");
    if (!state.isRetryPass) state.sessionErrors++;
    queueMissedExerciseForRetry(ex);
    el.feedbackPanel.classList.add("incorrect");
    setFeedbackHeader("incorrect", t("review_points"));
    if (!isPlacementSessionMode()) {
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
      <button type="button" class="btn-audio-mini" data-speak="${escapeHtml(ex.audio_texto)}" data-lang="${escapeHtml(state.course.idioma_codigo)}" aria-label="${escapeHtml(t("btn_listen"))}">${icon("speaker", "ui-icon-sm")}</button>
    </div>
  `;
  el.feedbackExplanation.textContent = trContent(ex.explicacion_error || "");
}

function showClozeHint() {
  const ex = getActiveExerciseStep();
  const target = ex.palabra_objetivo || "";
  state.clozeHintLevel++;
  if (state.clozeHintLevel === 1) el.clozeHintText.textContent = `"${target[0]}..." (${target.length})`;
  else if (state.clozeHintLevel === 2) { el.clozeHintText.textContent = `"${ex.aprox || target}" ${ex.ipa ? `(${ex.ipa})` : ""}`; speakText(target, 0.8); }
  else el.clozeHintText.textContent = `"${target}"`;
}

function getCurrentAudioText(ex) {
  return ex.audio_texto || ex.frase_objetivo || ex.base || ex.palabra || ex.solucion;
}

// === MICRÓFONO ===
function setRecordButtonState(recording) {
  if (!el.btnRecord) return;
  el.btnRecord.classList.toggle("recording", Boolean(recording));
  el.btnRecord.innerHTML = recording
    ? `${icon("stop", "ui-icon-sm")}<span id="btn-record-label">...</span>`
    : `${icon("mic", "ui-icon-sm")}<span id="btn-record-label" data-i18n="btn_mic">${escapeHtml(t("btn_mic"))}</span>`;
}

function toggleSpeechRecognition() {
  if (state.isRecording) { stopSpeechRecognition(); return; }
  startRecognitionInstance((text) => {
    state.spokenText = text;
    el.speechTranscript.textContent = `"${text}"`;
  }, () => {
    state.isRecording = true;
    setRecordButtonState(true);
    el.speechTranscript.textContent = "...";
  }, (errMsg) => {
    state.isRecording = false;
    setRecordButtonState(false);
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
  if (!SR) { onEndUI(t("mic_unavailable")); return; }
  try {
    if (state.activeRecognition) state.activeRecognition.abort();
    const rec = new SR();
    state.activeRecognition = rec;
    rec.lang = state.course.idioma_codigo;
    rec.interimResults = true;
    rec.onstart = onStartUI;
    rec.onresult = (e) => {
      let text = "";
      for (let i = e.resultIndex; i < e.results.length; i++) text += e.results[i][0].transcript;
      onResultText(text);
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
  setRecordButtonState(false);
  el.btnChatMic?.classList.remove("recording");
}

// =========================================================================
// MOTOR DE REGLAS Y EVALUACIÓN MULTIIDIOMA
// =========================================================================

const BUILTIN_CONTRACTIONS_BY_LANG = {
  en: {
    "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is",
    "it's": "it is", "we're": "we are", "they're": "they are",
    "i've": "i have", "you've": "you have", "we've": "we have", "they've": "they have",
    "i'll": "i will", "you'll": "you will", "he'll": "he will", "she'll": "she will", "we'll": "we will", "they'll": "they will",
    "i'd": "i would", "you'd": "you would", "he'd": "he would", "she'd": "she would", "we'd": "we would", "they'd": "they would",
    "don't": "do not", "doesn't": "does not", "didn't": "did not",
    "can't": "can not", "cannot": "can not", "won't": "will not",
    "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not",
    "haven't": "have not", "hasn't": "has not", "hadn't": "had not",
    "wouldn't": "would not", "couldn't": "could not", "shouldn't": "should not",
    "let's": "let us", "that's": "that is", "there's": "there is", "what's": "what is", "who's": "who is", "where's": "where is", "here's": "here is"
  },
  es: { "al": "a el", "del": "de el" },
  fr: {
    "j'ai": "je ai", "j'aime": "je aime", "j'habite": "je habite",
    "c'est": "ce est", "n'est": "ne est", "n'ai": "ne ai", "qu'est": "que est"
  }
};

function expandContractions(str, langOverride = "") {
  let s = String(str || "").toLowerCase().replace(/[’']/g, "'");
  const targetShort = String(langOverride || "").toLowerCase().slice(0, 2);
  const courseShort = String(state.course?.idioma_codigo || "").toLowerCase().slice(0, 2);
  const effectiveLang = targetShort || courseShort;
  const contractions = targetShort && targetShort !== courseShort
    ? (BUILTIN_CONTRACTIONS_BY_LANG[effectiveLang] || {})
    : { ...(BUILTIN_CONTRACTIONS_BY_LANG[effectiveLang] || {}), ...(getLangRules().contracciones || {}) };
  Object.entries(contractions).forEach(([shortForm, fullForm]) => {
    const rx = buildUnicodeWordRegex(shortForm, true);
    if (rx) s = s.replace(rx, `$1${fullForm}`);
  });
  return s;
}

function normalize(str, langOverride = "") {
  const expanded = expandContractions(str, langOverride)
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae");
  return expanded
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:'"«»()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeKeepDiacritics(str, langOverride = "") {
  const expanded = expandContractions(str, langOverride).normalize("NFC");
  return expanded
    .replace(/[¿?¡!.,;:'"«»()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function hasDiacriticMismatch(userStr, solStr) {
  return normalize(userStr) === normalize(solStr) &&
    normalizeKeepDiacritics(userStr) !== normalizeKeepDiacritics(solStr);
}

function countDiacriticMismatches(userStr, solStr) {
  const uTokens = normalizeKeepDiacritics(userStr).split(/\s+/).filter(Boolean);
  const sTokens = normalizeKeepDiacritics(solStr).split(/\s+/).filter(Boolean);
  if (uTokens.length === sTokens.length) {
    let count = 0;
    for (let i = 0; i < uTokens.length; i++) {
      if (hasDiacriticMismatch(uTokens[i], sTokens[i])) count++;
    }
    return count;
  }
  return hasDiacriticMismatch(userStr, solStr) ? 1 : 0;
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
    return trContent(typeof entry === "string" ? entry : entry.traduccion);
  }
  const hit = getKnownAndLoadedVocab().find(v => v.palabra.toLowerCase() === key);
  if (hit && hit.traduccion) return trContent(hit.traduccion);
  const fb = getFallbackMeaning(key);
  return fb ? trContent(fb) : null;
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
  const rules = getLangRules();
  const suffixes = rules.sufijos_flexion || ["s", "es"];
  if (suffixes.some(suf => sNorm === uNorm + suf || uNorm === sNorm + suf)) return true;

  const customPairs = rules.pares_morfologicos || [
    ["have", "has"], ["do", "does"], ["go", "goes"],
    ["am", "is"], ["am", "are"], ["is", "are"], ["was", "were"],
    ["do not", "does not"], ["i", "he"], ["he", "she"]
  ];
  return customPairs.some(([a, b]) => (uNorm === a && sNorm === b) || (uNorm === b && sNorm === a));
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
  const strictDiacritics = Boolean(rules.diacriticos_estrictos);

  const items = [];
  const diffHtmlParts = [];
  let onlyMinorTypos = true;
  let hasAnyDiff = false;
  let diacriticCount = 0;
  let typoCount = 0;

  const allExtra = hunks.filter(h => h.type !== "equal").flatMap(h => h.user).map(normalize).filter(Boolean);
  const allMissing = hunks.filter(h => h.type !== "equal").flatMap(h => h.sol).map(normalize).filter(Boolean);
  const isPureOrderError = allExtra.length > 0 && allExtra.length === allMissing.length && [...allExtra].sort().join("|") === [...allMissing].sort().join("|");
  if (isPureOrderError) { items.push("<strong>Orden:</strong> <code>⇄</code>"); onlyMinorTypos = false; }

  const pronouns = rules.pronombres || [];
  const articles = rules.articulos || [];
  const preps = rules.preposiciones || [];
  const suffixes = rules.sufijos_flexion || ["s", "es"];

  hunks.forEach(h => {
    if (h.type === "equal") {
      diffHtmlParts.push(h.user.map((w, idx) => {
        const sW = h.sol[idx] || w;
        if (isTargetAnswer && strictDiacritics && hasDiacriticMismatch(w, sW)) {
          hasAnyDiff = true;
          diacriticCount++;
          items.push(`<strong>Diacríticos:</strong> <code>${escapeHtml(cleanToken(sW))}</code>`);
          return `<span class="word-typo">${escapeHtml(w)}</span>`;
        }
        return `<span class="word-ok">${escapeHtml(w)}</span>`;
      }).join(" "));
      return;
    }

    hasAnyDiff = true;
    if (h.type === "replace") {
      if (h.user.length === 1 && h.sol.length === 1) {
        const uRaw = h.user[0], sRaw = h.sol[0];
        const uNorm = normalize(uRaw), sNorm = normalize(sRaw);
        if (isTypo(uRaw, sRaw)) {
          typoCount++;
          diffHtmlParts.push(`<span class="word-typo">${escapeHtml(uRaw)}</span>`);
          items.push(`<code>${escapeHtml(cleanToken(uRaw))}</code> → <code>${escapeHtml(cleanToken(sRaw))}</code>`);
          return;
        }
        onlyMinorTypos = false;
        diffHtmlParts.push(`<span class="word-err">${escapeHtml(uRaw)}</span>`);
        if (isPureOrderError) return;

        const missingSuffix = suffixes.find(suf => sNorm === uNorm + suf);
        if (isTargetAnswer && missingSuffix) {
          items.push(`<strong>-${escapeHtml(missingSuffix)}:</strong> <code>${escapeHtml(cleanToken(sRaw))}</code>`);
          return;
        }
        const extraSuffix = suffixes.find(suf => uNorm === sNorm + suf);
        if (isTargetAnswer && extraSuffix) {
          items.push(`<code>${escapeHtml(cleanToken(uRaw))}</code> → <code>${escapeHtml(cleanToken(sRaw))}</code>`);
          return;
        }
        if (isTargetAnswer && pronouns.includes(uNorm) && pronouns.includes(sNorm)) {
          items.push(`${formatWordWithMeaning(uRaw, ex)} → ${formatWordWithMeaning(sRaw, ex)}`);
          return;
        }
        items.push(`${formatWordWithMeaning(uRaw, ex)} → ${formatWordWithMeaning(sRaw, ex)}`);
      } else {
        onlyMinorTypos = false;
        diffHtmlParts.push(h.user.map(w => `<span class="word-err">${escapeHtml(w)}</span>`).join(" "));
        if (!isPureOrderError) items.push(`<code>${escapeHtml(h.user.join(" "))}</code> → <code>${escapeHtml(h.sol.join(" "))}</code>`);
      }
    } else if (h.type === "extra") {
      onlyMinorTypos = false;
      diffHtmlParts.push(h.user.map(w => `<span class="word-err">${escapeHtml(w)}</span>`).join(" "));
      if (!isPureOrderError) items.push(`<strong>−</strong> <code>${escapeHtml(h.user.join(" "))}</code>`);
    } else if (h.type === "missing") {
      onlyMinorTypos = false;
      if (!isPureOrderError) {
        const missingClean = h.sol.map(cleanToken);
        const firstNorm = normalize(missingClean[0] || "");
        if (isTargetAnswer && rules.sujeto_obligatorio && missingClean.length === 1 && pronouns.includes(firstNorm) && !isCloze) {
          items.push(`<strong>+</strong> ${formatWordWithMeaning(missingClean[0], ex)}`);
        } else if (isTargetAnswer && missingClean.length === 1 && (articles.includes(firstNorm) || preps.includes(firstNorm))) {
          items.push(`<strong>+</strong> <code>${escapeHtml(missingClean[0])}</code>`);
        } else {
          items.push(`<strong>+</strong> ${missingClean.map(w => formatWordWithMeaning(w, ex)).join(", ")}`);
        }
      }
    }
  });

  if (diacriticCount >= 2 || (diacriticCount >= 1 && isStrictUnitJumpPlacement())) {
    onlyMinorTypos = false;
  }

  const verdict = !hasAnyDiff ? "correcto" : (onlyMinorTypos ? "casi" : "incorrecto");
  const isDiacriticOnly = diacriticCount > 0 && typoCount === 0 && hunks.every(h => h.type === "equal");
  return { verdict, userDiffHtml: diffHtmlParts.join(" "), items, diacriticCount, isDiacriticOnly };
}

async function evaluateWithGeminiAI(rawInput, ex) {
  const url = getGeminiUrl(state.aiModel);
  const isToUiLang = ex.tipo === "traduccion_lectura";
  const isCloze = ex.tipo === "hueco_activo" || ex.tipo === "hueco_verbo";
  const contentLang = getEffectiveContentLang();
  const uiLangName = UI_LANG_META[contentLang]?.name || "Spanish";
  const strictDiacritics = !isToUiLang && Boolean(getLangRules().diacriticos_estrictos);

  let extraRules = "";
  if (isCloze) {
    const filled = ex.frase_con_hueco
      ? ex.frase_con_hueco.replace("___", rawInput.trim()).replace(/\s+([.,!?;:])/g, "$1")
      : rawInput;
    extraRules = `CLOZE EXERCISE: The student ONLY fills "___".
Sentence with blank: "${ex.frase_con_hueco}"${ex.infinitivo ? ` (requested verb: ${ex.infinitivo})` : ""}
Resulting sentence: "${filled}"
Reference word: "${ex.palabra_objetivo || ex.solucion}"
If the student's answer completes the blank naturally, grammatically AND matches the exact meaning/person of the prompt, set "veredicto": "correcto". Otherwise set "incorrecto".`;
  } else if (isToUiLang) {
    extraRules = `TRANSLATION INTO ${uiLangName.toUpperCase()}: If the student's answer accurately conveys the meaning of the ${state.course.idioma_nombre} sentence, set "veredicto": "correcto". Always return empty strings for "version_nativa", "version_nativa_es", and "traduccion_es".`;
  }

  if (strictDiacritics) {
    extraRules += `\nSTRICT DIACRITICS: ${state.course.idioma_nombre} requires accurate diacritics. Missing diacritics in 1 word -> "veredicto": "casi". Missing diacritics in 2 or more words${isStrictUnitJumpPlacement() ? " (or any missing diacritic in this placement test)" : ""} -> "veredicto": "incorrecto".`;
  }

  const systemPrompt = `You are a concise language tutor. Evaluate ONLY the "Student answer" for a ${uiLangName} speaker learning ${state.course.idioma_nombre}.
Write ALL explanations in ${uiLangName}, directly addressing the student in 2nd person.
${extraRules}
Return ONLY valid JSON:
{
  "veredicto": "correcto" | "casi" | "incorrecto",
  "errores": [{ "categoria": "Grammar | Conjugation | Vocabulary | Spelling", "explicacion": "1 direct sentence in ${uiLangName}" }],
  "correccion": "Full corrected sentence",
  "traduccion_es": "${isToUiLang ? "" : `Natural ${uiLangName} translation of the corrected sentence`}",
  "version_nativa": "${isToUiLang ? "" : `More natural variant in ${state.course.idioma_nombre} (or empty string if already natural)`}",
  "version_nativa_es": "${isToUiLang ? "" : `${uiLangName} translation of version_nativa (or empty string)`}"
}`;

  const userPayload = `Type: ${ex.tipo}
Prompt: ${ex.orden ? `${trContent(ex.orden)} (Base: ${ex.base})` : (ex.situacion || ex.prompt || ex.frase_objetivo || ex.audio_texto || "")}
Reference model: ${isToUiLang ? trContent(ex.solucion) : ex.solucion}
Student answer: ${rawInput}`;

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

function renderSolAudioRow(text, langCode, hideAudio = false, translationText = "") {
  const langTag = UI_LANG_META[getEffectiveContentLang()]?.code || "ES";
  const transHtml = (!hideAudio && translationText)
    ? `<div class="sol-translation-es"><span class="sol-lang-tag">${escapeHtml(langTag)}</span><span>${escapeHtml(trContent(translationText))}</span></div>`
    : "";

  if (hideAudio) {
    return `<div class="sol-audio-row"><span class="word-ok">${escapeHtml(text)}</span></div>`;
  }
  return `
    <div class="sol-audio-row">
      <span class="word-ok">${escapeHtml(text)}</span>
      <div class="sol-audio-actions">
        <button type="button" class="btn-audio-mini" data-speak="${escapeHtml(text)}" data-lang="${escapeHtml(langCode)}" aria-label="${escapeHtml(t("btn_listen"))}">${icon("speaker", "ui-icon-sm")}</button>
        <button type="button" class="btn-audio-mini" data-speak-slow="${escapeHtml(text)}" data-lang="${escapeHtml(langCode)}" aria-label="${escapeHtml(t("btn_slow"))}">${icon("slow", "ui-icon-sm")}</button>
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

function normalizeSpokenNumbers(text) {
  const mapEn = {
    "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four",
    "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten"
  };
  return normalize(text).split(/\s+/).map(w => mapEn[w] || w).join(" ");
}

function skipInitialPlacementQuestion() {
  if (state.sessionMode !== "initial_placement") return;
  if (!el.feedbackPanel.classList.contains("hidden")) return;
  hideWordTooltip();
  stopSpeechRecognition();
  const ex = getActiveExerciseStep();
  if (!ex) return;

  const isToUiLang = ex.tipo === "traduccion_lectura";
  const isCloze = ex.tipo === "hueco_activo" || ex.tipo === "hueco_verbo";
  const displaySol = isToUiLang
    ? trContent(ex.solucion)
    : (isCloze && ex.frase_con_hueco && String(ex.solucion || "").trim().split(/\s+/).length === 1)
      ? buildClozeFilledSentence(ex, ex.solucion)
      : (ex.solucion || "");
  const solEs = getExerciseSpanishTranslation(ex);
  const answerLang = isToUiLang ? (UI_LANG_META[getEffectiveContentLang()]?.tts || "es-ES") : state.course.idioma_codigo;

  el.btnCheckAnswer.classList.add("hidden");
  el.btnPlacementDontKnow?.classList.add("hidden");
  el.speechInputArea.classList.add("hidden");
  el.feedbackPanel.classList.remove("hidden", "correct", "almost", "incorrect");
  el.feedbackPanel.classList.add("incorrect");

  // Registra fallo adaptativo sin penalizar SRS ni Cuaderno
  if (!state.isRetryPass) state.sessionErrors++;
  setFeedbackHeader("incorrect", t("placement_skipped_header"));
  if (ex.tipo === "emparejar" && Array.isArray(ex.pares)) {
    el.matchBox.querySelectorAll(".match-tile").forEach(b => { b.disabled = true; });
    el.diffOutput.innerHTML = ex.pares
      .map(p => `<div class="match-summary-line"><strong>${escapeHtml(p.audio || p.izquierda)}</strong> — ${escapeHtml(trContent(p.traduccion || p.derecha))}</div>`)
      .join("");
  } else {
    el.diffOutput.innerHTML = displaySol
      ? renderSolAudioRow(displaySol, answerLang, isToUiLang, solEs)
      : "";
  }
  const generalRule = trContent(ex.nota_gramatical || ex.explicacion_error || "");
  el.feedbackExplanation.innerHTML = generalRule
    ? `<details class="rule-collapse"><summary>${escapeHtml(t("rule_summary"))}</summary><p>${escapeHtml(generalRule)}</p></details>`
    : "";
  renderNativeBox("", "");
}

async function checkAnswer() {
  hideWordTooltip();
  stopSpeechRecognition();
  const rawEx = state.activeExercises[state.currentExerciseIndex];
  const ex = getActiveExerciseStep();
  if (!ex || ex.tipo === "oido_concepto" || ex.tipo === "intro_concepto" || ex.tipo === "emparejar") return;

  const isVoice = ex.tipo === "pronunciacion" && !state.cantSpeakMode;
  const isWordBank = ex.tipo === "banco_palabras";
  const rawInput = isVoice
    ? state.spokenText
    : isWordBank
      ? state.wbSelectedTokens.map(tok => tok.text).join(" ")
      : el.userAnswer.value;

  if (!rawInput.trim()) return showToast("...", "warn", 1500);

  const isToUiLang = ex.tipo === "traduccion_lectura";
  const isCloze = ex.tipo === "hueco_activo" || ex.tipo === "hueco_verbo";
  const displaySol = isToUiLang
    ? trContent(ex.solucion)
    : (isCloze && ex.frase_con_hueco && ex.solucion.trim().split(/\s+/).length === 1)
      ? buildClozeFilledSentence(ex, ex.solucion)
      : ex.solucion;

  const solEs = getExerciseSpanishTranslation(ex);
  const candidates = isToUiLang
    ? [trContent(ex.solucion), ex.solucion, ...(ex.soluciones_alternativas || []).map(trContent)]
    : [displaySol, ex.solucion, ...(ex.soluciones_alternativas || [])];
  if (isCloze && ex.palabra_objetivo) candidates.unshift(ex.palabra_objetivo);

  const answerLang = isToUiLang ? (UI_LANG_META[getEffectiveContentLang()]?.tts || "es-ES") : state.course.idioma_codigo;
  const evalLangShort = isToUiLang ? getEffectiveContentLang() : String(state.course?.idioma_codigo || "").slice(0, 2);
  const userNorm = isVoice ? normalizeSpokenNumbers(rawInput) : normalize(rawInput, evalLangShort);
  const matchingCandidates = candidates.filter(cand => cand && (isVoice ? normalizeSpokenNumbers(cand) : normalize(cand, evalLangShort)) === userNorm);
  const matchedCandidate = matchingCandidates.sort((a, b) => countDiacriticMismatches(rawInput, a) - countDiacriticMismatches(rawInput, b))[0];

  el.btnCheckAnswer.classList.add("hidden");
  el.btnPlacementDontKnow?.classList.add("hidden");
  el.speechInputArea.classList.add("hidden");
  el.feedbackPanel.classList.remove("hidden", "correct", "almost", "incorrect");

  const generalRule = trContent(ex.nota_gramatical || ex.explicacion_error || "");
  const ruleHtml = generalRule
    ? `<details class="rule-collapse"><summary>${escapeHtml(t("rule_summary"))}</summary><p>${escapeHtml(generalRule)}</p></details>`
    : "";

  if (isVoice && !matchedCandidate) {
    const solWords = normalizeSpokenNumbers(displaySol).split(/\s+/).filter(Boolean);
    const { matchedCount } = alignWordHunks(normalizeSpokenNumbers(rawInput), normalizeSpokenNumbers(displaySol));
    const ratio = solWords.length > 0 ? matchedCount / solWords.length : 0;
    if (ratio >= 0.8) {
      playSfx("ok");
      if (!state.isRetryPass) state.sessionHits++;
      el.feedbackPanel.classList.add("correct");
      setFeedbackHeader("correct", t("exact_ok"));
      el.diffOutput.innerHTML = `<div class="feedback-user-echo">"${escapeHtml(rawInput)}"</div>${renderSolAudioRow(displaySol, answerLang, false, solEs)}`;
      el.feedbackExplanation.innerHTML = ruleHtml;
      renderNativeBox("", "");
      return;
    }
  }

  if (matchedCandidate) {
    const checkDiacritics = !isToUiLang && !isVoice && !isWordBank && Boolean(getLangRules().diacriticos_estrictos);
    const diacriticCount = checkDiacritics ? countDiacriticMismatches(rawInput, matchedCandidate) : 0;

    if (diacriticCount > 0) {
      const localDiag = runLocalPedagogicalEval(rawInput, matchedCandidate, ex);
      const isStrictFail = diacriticCount >= 2 || isStrictUnitJumpPlacement();
      if (isStrictFail) {
        playSfx("err");
        if (!state.isRetryPass) state.sessionErrors++;
        queueMissedExerciseForRetry(rawEx);
        if (!isPlacementSessionMode()) registerFailedExerciseSRS(ex);
        el.feedbackPanel.classList.add("incorrect");
        setFeedbackHeader("incorrect", isStrictUnitJumpPlacement() ? t("almost_accents") : t("almost_accents_retry"));
      } else {
        playSfx("ok");
        if (!state.isRetryPass) state.sessionHits++;
        el.feedbackPanel.classList.add("almost");
        setFeedbackHeader("almost", t("almost_accents"));
      }
      el.diffOutput.innerHTML = `<div>${localDiag.userDiffHtml}</div>${renderSolAudioRow(displaySol, answerLang, isToUiLang, solEs)}`;
      el.feedbackExplanation.innerHTML = `<ul class="diag-list">${localDiag.items.map(it => `<li>${it}</li>`).join("")}</ul>${ruleHtml}`;
      if (!isToUiLang) speakText(displaySol, 0.95);
      const showNat = !isToUiLang && ex.version_nativa && normalize(ex.version_nativa) !== normalize(displaySol);
      renderNativeBox(showNat ? ex.version_nativa : "", showNat ? (ex.version_nativa_es || solEs) : "");
      return;
    }

    playSfx("ok");
    if (!state.isRetryPass) state.sessionHits++;
    el.feedbackPanel.classList.add("correct");
    setFeedbackHeader("correct", t("exact_ok"));
    el.diffOutput.innerHTML = renderSolAudioRow(displaySol, answerLang, isToUiLang, solEs);
    el.feedbackExplanation.innerHTML = ruleHtml;
    if (!isToUiLang) speakText(displaySol, 0.95);
    const showNat = !isToUiLang && ex.version_nativa && normalize(ex.version_nativa) !== normalize(displaySol);
    renderNativeBox(showNat ? ex.version_nativa : "", showNat ? (ex.version_nativa_es || solEs) : "");
    return;
  }

  const compareTarget = isCloze && rawInput.trim().split(/\s+/).length <= 2
    ? (ex.palabra_objetivo || ex.solucion)
    : candidates.reduce((best, cand) =>
        alignWordHunks(rawInput, cand).matchedCount > alignWordHunks(rawInput, best).matchedCount ? cand : best,
      candidates[0]);

  const localEval = runLocalPedagogicalEval(rawInput, compareTarget, ex);

  if (hasAI() && navigator.onLine && !isWordBank) {
    setFeedbackHeader("loading", "...");
    el.diffOutput.innerHTML = escapeHtml(rawInput);
    el.feedbackExplanation.innerHTML = "";
    el.nativeBox.classList.add("hidden");

    try {
      const ai = await evaluateWithGeminiAI(rawInput, ex);
      const finalSol = ai.correccion || displaySol;
      const aiDiff = runLocalPedagogicalEval(rawInput, finalSol, ex);
      let effectiveVerdict = ai.veredicto;
      if (!isToUiLang && getLangRules().diacriticos_estrictos && effectiveVerdict !== "incorrecto") {
        const dc = countDiacriticMismatches(rawInput, finalSol);
        if (dc >= 2 || (dc >= 1 && isStrictUnitJumpPlacement())) effectiveVerdict = "incorrecto";
        else if (dc === 1 && effectiveVerdict === "correcto") effectiveVerdict = "casi";
      }

      const verdictClass = effectiveVerdict === "correcto" ? "correct" : effectiveVerdict === "casi" ? "almost" : "incorrect";
      el.feedbackPanel.classList.add(verdictClass);
      const finalSolEs = ai.traduccion_es || solEs;

      if (effectiveVerdict === "correcto") {
        playSfx("ok");
        if (!state.isRetryPass) state.sessionHits++;
        const okDisplay = (isCloze && ex.frase_con_hueco && rawInput.trim().split(/\s+/).length <= 3)
          ? buildClozeFilledSentence(ex, rawInput)
          : rawInput;
        setFeedbackHeader("correct", t("exact_ok"));
        el.diffOutput.innerHTML = renderSolAudioRow(okDisplay, answerLang, isToUiLang, finalSolEs);
        el.feedbackExplanation.innerHTML = ruleHtml;
        if (!isToUiLang) speakText(okDisplay, 0.95);
      } else {
        if (effectiveVerdict === "casi") {
          playSfx("ok");
          if (!state.isRetryPass) state.sessionHits++;
        } else {
          playSfx("err");
          if (!state.isRetryPass) state.sessionErrors++;
          queueMissedExerciseForRetry(rawEx);
        }
        setFeedbackHeader(
          effectiveVerdict === "casi" ? "almost" : "incorrect",
          effectiveVerdict === "casi"
            ? (aiDiff.isDiacriticOnly ? t("almost_accents") : t("almost_ok"))
            : (aiDiff.isDiacriticOnly ? t("almost_accents_retry") : t("review_points"))
        );
        el.diffOutput.innerHTML = `<div>${aiDiff.userDiffHtml}</div>${renderSolAudioRow(finalSol, answerLang, isToUiLang, finalSolEs)}`;
        const listHtml = (ai.errores || [])
          .map(err => `<li><strong>${escapeHtml(err.categoria)}:</strong> ${escapeHtml(err.explicacion)}</li>`)
          .join("");
        el.feedbackExplanation.innerHTML = `<ul class="diag-list">${listHtml}</ul>${ruleHtml}`;
        if (effectiveVerdict === "incorrecto" && !isPlacementSessionMode()) registerFailedExerciseSRS(ex);
      }

      const nativeFinal = isToUiLang ? "" : (ai.version_nativa || ex.version_nativa || "");
      const showNat = nativeFinal && normalize(nativeFinal) !== normalize(displaySol);
      const nativeEsFinal = ai.version_nativa_es || ex.version_nativa_es || finalSolEs;
      renderNativeBox(showNat ? nativeFinal : "", showNat ? nativeEsFinal : "");
      return;
    } catch (err) {
      console.warn("Fallback offline local:", err);
      showToast(t("err_connection"), "warn", 1800);
    }
  }

  if (localEval.verdict === "casi") {
    playSfx("ok");
    if (!state.isRetryPass) state.sessionHits++;
    el.feedbackPanel.classList.add("almost");
    setFeedbackHeader("almost", localEval.isDiacriticOnly ? t("almost_accents") : t("almost_ok"));
  } else {
    playSfx("err");
    if (!state.isRetryPass) state.sessionErrors++;
    queueMissedExerciseForRetry(rawEx);
    el.feedbackPanel.classList.add("incorrect");
    setFeedbackHeader("incorrect", localEval.isDiacriticOnly ? t("almost_accents_retry") : t("review_points"));
    if (!isPlacementSessionMode()) registerFailedExerciseSRS(ex);
  }

  el.diffOutput.innerHTML = `<div>${localEval.userDiffHtml}</div>${renderSolAudioRow(displaySol, answerLang, isToUiLang, solEs)}`;
  el.feedbackExplanation.innerHTML = `<ul class="diag-list">${localEval.items.map(it => `<li>${it}</li>`).join("")}</ul>${ruleHtml}`;
  const showNat = !isToUiLang && ex.version_nativa && normalize(ex.version_nativa) !== normalize(displaySol);
  renderNativeBox(showNat ? ex.version_nativa : "", showNat ? (ex.version_nativa_es || solEs) : "");
}

function renderNativeBox(text, translationText = "") {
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
      const loc = trContent(translationText);
      if (loc) {
        transEl.textContent = `↳ ${loc}`;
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

  if (state.sessionMode === "initial_placement" && state.initialPlacement) {
    const hasMore = advanceInitialPlacementAdaptive();
    if (hasMore) {
      state.currentExerciseIndex++;
      renderCurrentExercise();
    } else {
      completeCurrentSession();
    }
    return;
  }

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
  el.chatUserInput.setAttribute("lang", state.course.idioma_codigo);
  syncDiacriticsBar(el.chatDiacriticsBar, el.chatUserInput, state.course.idioma_codigo);

  const conv = state.activeNode.conversacion || state.activeUnit.conversacion;
  state.chatLog = [{ role: "assistant", text: conv.pregunta_inicial }];
  state.completedMissions = [];
  state.localChatTurn = 0;

  el.chatContextEs.textContent = trContent(conv.contexto_es || "");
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
    return `<div class="mission-item ${done ? "done" : ""}">${done ? icon("check_circle", "ui-icon-sm") : icon("target", "ui-icon-sm")}<span>${escapeHtml(trContent(m.texto))}</span></div>`;
  }).join("");
}

function appendChatBubble(sender, text, glosario = {}) {
  const bubble = document.createElement("div");
  bubble.className = `chat-msg ${sender}`;
  if (sender === "bot") {
    const textWrap = document.createElement("div");
    renderInteractiveSentence(textWrap, text, glosario, false);
    const audioBtn = document.createElement("button");
    audioBtn.type = "button";
    audioBtn.className = "btn-audio-mini";
    audioBtn.setAttribute("aria-label", t("btn_listen"));
    audioBtn.innerHTML = icon("speaker", "ui-icon-sm");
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

const DEFAULT_LOCAL_CHAT_REPLIES = {
  cs: ["Skvělé! Řekni mi víc.", "Děkuji! Měj se hezky."],
  en: ["Great! Tell me more.", "Thanks! See you soon."],
  fr: ["Très bien ! Dis-moi plus.", "Merci beaucoup ! À bientôt !"],
  es: ["¡Genial! Cuéntame más.", "¡Gracias! Hasta pronto."]
};

function evaluateMissionsLocally(misiones) {
  const userNormHistory = state.chatLog
    .filter(m => m.role === "user")
    .map(m => normalize(m.text))
    .join(" ");

  misiones.forEach(m => {
    if (state.completedMissions.includes(m.id)) return;
    const matched = (m.keywords || []).some(kw => {
      const kwNorm = normalize(kw);
      if (!kwNorm) return false;
      const rx = buildUnicodeWordRegex(kwNorm, false);
      return rx ? rx.test(userNormHistory) : false;
    });
    if (matched) state.completedMissions.push(m.id);
  });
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

  if (hasAI() && navigator.onLine) {
    el.btnSendChat.disabled = true;
    const uiLangName = UI_LANG_META[getEffectiveContentLang()]?.name || "Spanish";
    try {
      const url = getGeminiUrl(state.aiModel);
      const prompt = `You are a native ${state.course.idioma_nombre} speaker in a brief practical chat.
Context: ${conv.contexto_es}
Missions: ${JSON.stringify(misiones)}
Completed: ${JSON.stringify(state.completedMissions)}
History: ${JSON.stringify(state.chatLog)}
ONLY mark a mission ID in misiones_cumplidas_ids if the USER (role: "user") explicitly fulfilled ALL parts of that mission. Never credit the user for things the assistant said. Never use Spanish punctuation (¿, ¡) in ${state.course.idioma_nombre}.
Return ONLY JSON (write resumen_es and version_nativa_es in ${uiLangName}):
{"respuesta_bot":"...","misiones_cumplidas_ids":[],"charla_terminada":false,"resumen_es":"...","version_nativa":"...","version_nativa_es":"translation in ${uiLangName}"}`;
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

  evaluateMissionsLocally(misiones);
  renderMissionsBar(misiones);

  const courseBaseLang = (state.course?.idioma_codigo || "en").slice(0, 2).toLowerCase();
  const localReplies = conv.turnos_locales?.length
    ? conv.turnos_locales
    : (DEFAULT_LOCAL_CHAT_REPLIES[courseBaseLang] || DEFAULT_LOCAL_CHAT_REPLIES.en);
  const botReply = localReplies[Math.min(state.localChatTurn, localReplies.length - 1)];
  state.localChatTurn++;
  setTimeout(() => {
    appendChatBubble("bot", botReply, conv.glosario || {});
    speakText(botReply, 0.98);
    const allDone = misiones.length > 0 && state.completedMissions.length >= misiones.length;
    if (allDone || state.localChatTurn >= localReplies.length) {
      finishChatSession(`${state.completedMissions.length}/${misiones.length}`, conv.ejemplo_nativo, conv.ejemplo_nativo_es || "");
    }
  }, 300);
}

function finishChatSession(summaryEs, nativeExample, nativeExampleEs = "") {
  el.chatDiacriticsBar?.classList.add("hidden");
  el.chatControlsRow.classList.add("hidden");
  el.chatFeedback.classList.remove("hidden");
  el.chatFeedback.innerHTML = `
    <div class="feedback-chat-title">${icon("check_circle", "ui-icon-sm")}<span>${escapeHtml(t("btn_finish_lesson"))}</span></div>
    <div class="feedback-chat-body">${escapeHtml(trContent(summaryEs || ""))}</div>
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
  if (card.tipo !== "frase" && card.ejemplo) {
    const targetWord = cleanToken(card.target);
    const res = replaceUnicodeWord(card.ejemplo, targetWord, "____");
    if (res.matched && res.text !== card.ejemplo && res.text.includes("____")) {
      return {
        masked: res.text,
        answerWord: targetWord,
        fullSentence: card.ejemplo,
        hintEs: card.ejemplo_es || card.spanish
      };
    }
  }

  const rawSentence = card.ejemplo || card.target || "";
  const tokens = rawSentence.trim().split(/\s+/);
  if (tokens.length >= 2) {
    const stopWords = new Set(getLangRules().stop_words || ["i", "a", "an", "the", "to", "is", "am", "are", "it", "in", "on", "at"]);
    let bestWord = "";
    tokens.forEach(tok => {
      const clean = cleanToken(tok);
      if (clean.length < 2) return;
      const isBetter = (!stopWords.has(clean.toLowerCase()) && stopWords.has(bestWord.toLowerCase())) ||
        (stopWords.has(clean.toLowerCase()) === stopWords.has(bestWord.toLowerCase()) && clean.length > bestWord.length);
      if (!bestWord || isBetter) bestWord = clean;
    });

    if (bestWord) {
      const res = replaceUnicodeWord(rawSentence, bestWord, "____");
      if (res.matched && res.text !== rawSentence && res.text.includes("____")) {
        return {
          masked: res.text,
          answerWord: bestWord,
          fullSentence: rawSentence,
          hintEs: card.ejemplo_es || card.spanish
        };
      }
    }
  }
  return null;
}

function getLocalizedCardMeaning(card) {
  if (!card) return "";
  const gloss = state.course?.glosario_base || {};
  const key = String(card.target || "").trim().toLowerCase();
  if (key && gloss[key]?.traduccion) return gloss[key].traduccion;
  return trContent(card.spanish);
}

function getSRSDistractors(card) {
  const targetWords = card.target.trim().split(/\s+/).length;
  const isSentence = card.tipo === "frase" || targetWords >= 3;
  const correctLocalized = getLocalizedCardMeaning(card);
  const correctNorm = normalize(correctLocalized);
  const contentLang = getEffectiveContentLang();
  const fallbacks = SRS_FALLBACKS_BY_UI[contentLang] || SRS_FALLBACKS_BY_UI[state.uiLang] || SRS_FALLBACKS_BY_UI.es;
  const gloss = state.course?.glosario_base || {};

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
    state.srsCards.forEach(c => { if (c.tipo === "frase") pushSent(getLocalizedCardMeaning(c)); });
    state.vocabList.forEach(v => {
      const g = gloss[String(v.palabra || "").trim().toLowerCase()];
      pushSent(g?.ejemplo_es || trContent(v.ejemplo_es));
    });
    fallbacks.sentences.forEach(pushSent);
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
  state.vocabList.forEach(v => {
    const g = gloss[String(v.palabra || "").trim().toLowerCase()];
    pushWord(g?.traduccion || trContent(v.traduccion));
  });
  fallbacks.words.forEach(pushWord);
  return shuffle(wordPool).slice(0, 2);
}

function evaluateSRSWrittenAnswer(val, card, clozeData = null) {
  const userNorm = normalize(val);
  if (!userNorm) return { status: "incorrecto", diffHtml: "", items: [], isDiacriticOnly: false };

  const targets = [card.target];
  if (clozeData) {
    targets.unshift(clozeData.answerWord);
    targets.push(clozeData.fullSentence);
  } else {
    const cardSpanNorm = normalize(card.spanish || "");
    if (cardSpanNorm) {
      state.vocabList.forEach(v => {
        if (normalize(v.traduccion || "") === cardSpanNorm) targets.push(v.palabra);
      });
      state.srsCards.forEach(c => {
        if (normalize(c.spanish || "") === cardSpanNorm) targets.push(c.target);
      });
    }
  }

  const exactHits = targets.filter(item => item && normalize(item) === userNorm);
  const exactHit = exactHits.sort((a, b) => countDiacriticMismatches(val, a) - countDiacriticMismatches(val, b))[0];
  if (exactHit) {
    const diacriticCount = getLangRules().diacriticos_estrictos ? countDiacriticMismatches(val, exactHit) : 0;
    if (diacriticCount > 0) {
      const diag = runLocalPedagogicalEval(val, exactHit, { tipo: clozeData ? "hueco_activo" : "produccion_intencion" });
      return {
        status: diacriticCount >= 2 ? "incorrecto" : "casi",
        matchedWord: exactHit,
        diffHtml: diag.userDiffHtml,
        items: diag.items,
        isDiacriticOnly: true
      };
    }
    return { status: "correcto", matchedWord: exactHit, diffHtml: "", items: [], isDiacriticOnly: false };
  }

  const bestTarget = clozeData
    ? (val.trim().split(/\s+/).length <= 2 ? clozeData.answerWord : clozeData.fullSentence)
    : targets[0];

  const evalRes = runLocalPedagogicalEval(val, bestTarget, { tipo: clozeData ? "hueco_activo" : "produccion_intencion" });
  return {
    status: evalRes.verdict,
    matchedWord: val,
    diffHtml: evalRes.userDiffHtml,
    items: evalRes.items,
    isDiacriticOnly: Boolean(evalRes.isDiacriticOnly)
  };
}

function renderSRSView(resetSession = false) {
  const total = state.srsCards.length;
  if (!total) {
    state.srsSessionQueue = [];
    state.srsSessionActive = false;
    state.srsIndex = 0;
    el.reviewSessionArea.innerHTML = `<p class="empty-state">${t("srs_empty")}</p>`;
    return;
  }

  if (resetSession || !state.srsSessionActive) {
    const due = getDueSRSCards();
    if (!due.length) {
      state.srsSessionQueue = [];
      state.srsSessionActive = false;
      state.srsIndex = 0;
      el.reviewSessionArea.innerHTML = `
        <div class="intro-card">
          <div class="celebrate-trophy is-success">${icon("check")}</div>
          <h3 class="summary-title">${escapeHtml(t("srs_up_to_date"))}</h3>
          <p class="modal-desc">${total}</p>
          <button id="btn-srs-practice-all" type="button" class="pill-btn">${icon("bolt", "ui-icon-xs")}<span>${escapeHtml(t("srs_practice_all", { n: total }))}</span></button>
        </div>
      `;
      document.getElementById("btn-srs-practice-all")?.addEventListener("click", () => {
        state.srsPracticeAll = true;
        renderSRSView(true);
      });
      return;
    }
    state.srsSessionQueue = due.map(c => c.id);
    state.srsIndex = 0;
    state.srsSessionHits = 0;
    state.srsSessionErrors = 0;
    state.srsSessionActive = true;
  }

  while (state.srsIndex < state.srsSessionQueue.length && !state.srsCards.some(c => c.id === state.srsSessionQueue[state.srsIndex])) {
    state.srsIndex++;
  }

  if (state.srsIndex >= state.srsSessionQueue.length) {
    const reviewed = state.srsSessionHits + state.srsSessionErrors;
    const accuracy = reviewed > 0 ? Math.round((state.srsSessionHits / reviewed) * 100) : 100;
    const hadHits = state.srsSessionHits > 0;
    state.srsPracticeAll = false;
    state.srsSessionActive = false;
    state.srsSessionQueue = [];
    state.srsIndex = 0;
    state.srsSessionHits = 0;
    state.srsSessionErrors = 0;

    if (hadHits) {
      recordDailySession();
      launchConfetti();
    }
    playSfx("fanfare");

    const remainingDue = state.srsCards.filter(c => c.dueAt <= Date.now()).length;
    el.reviewSessionArea.innerHTML = `
      <div class="intro-card">
        <div class="celebrate-trophy is-success">${icon("award")}</div>
        <h3 class="summary-title">${escapeHtml(t("srs_session_done"))}</h3>
        <div class="summary-stats-grid summary-stats-two">
          <div class="stat-card stat-green">
            <div class="stat-value">${accuracy}%</div>
            <div class="stat-label">${escapeHtml(t("stat_accuracy"))}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${reviewed}</div>
            <div class="stat-label">${escapeHtml(t("srs_reviewed_count"))}</div>
          </div>
        </div>
        ${remainingDue > 0 ? `<p class="modal-desc">${escapeHtml(t("srs_remaining_due", { n: remainingDue }))}</p>` : ""}
        <button id="btn-srs-finish-all" type="button" class="btn-primary full-btn srs-finish-btn">
          ${escapeHtml(remainingDue > 0 ? t("srs_review_remaining", { n: remainingDue }) : t("btn_continue"))}
        </button>
      </div>
    `;
    document.getElementById("btn-srs-finish-all")?.addEventListener("click", () => renderSRSView(true));
    return;
  }

  const sessionTotal = state.srsSessionQueue.length;
  const card = state.srsCards.find(c => c.id === state.srsSessionQueue[state.srsIndex]);
  const box = card.box || 1;
  const clozeData = box === 2 ? buildSRSClozeData(card) : null;
  const modeLabel = `${escapeHtml(t("box_label", { n: box }))} ${renderBoxMeter(box)}`;

  if (box === 1) {
    const distractors = getSRSDistractors(card);
    const options = shuffle([
      { label: getLocalizedCardMeaning(card), ok: true },
      ...distractors.map(d => ({ label: d, ok: false }))
    ]);

    el.reviewSessionArea.innerHTML = `
      <div class="stage-meta"><span class="pill-tag tag-audio">${modeLabel}</span><span class="step-label">${state.srsIndex + 1} / ${sessionTotal}</span></div>
      <p class="prompt-text">${escapeHtml(t("prompt_listen_choose"))}</p>
      <div class="audio-bar">
        <button id="btn-srs-play" type="button" class="pill-btn">${icon("speaker", "ui-icon-sm")}<span>${escapeHtml(t("btn_listen"))}</span></button>
        <button id="btn-srs-slow" type="button" class="pill-btn">${icon("slow", "ui-icon-sm")}<span>${escapeHtml(t("btn_slow"))}</span></button>
      </div>
      <div class="choice-grid" id="srs-choices">
        ${options.map((op, i) => `<button type="button" class="choice-card" data-ok="${op.ok ? "1" : "0"}" data-idx="${i}"><span class="choice-key" aria-hidden="true">${String.fromCharCode(65 + i)}</span><span class="choice-label">${escapeHtml(op.label)}</span></button>`).join("")}
      </div>
      <div id="srs-feedback" class="feedback-panel hidden"></div>
    `;
    document.getElementById("btn-srs-play").addEventListener("click", () => speakCustom(card.target, card.langCode, 0.95));
    document.getElementById("btn-srs-slow").addEventListener("click", () => speakCustom(card.target, card.langCode, TTS_SLOW_RATE));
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
        handleSRSResult(card, { status: isOk ? "correcto" : "incorrecto", diffHtml: "", items: [], isDiacriticOnly: false });
      });
    });
  } else {
    const isClozeMode = Boolean(box === 2 && clozeData);
    const srsLang = card.langCode || state.course.idioma_codigo;
    const tagCls = isClozeMode ? "tag-verb" : "tag-prod";
    const promptTxt = isClozeMode
      ? escapeHtml(trContent(clozeData.hintEs))
      : escapeHtml(t("prompt_produce_in", { lang: getLocalizedCourseName(state.course) }));
    const stimulusBoxHtml = isClozeMode
      ? `<div class="cloze-box"><div class="cloze-sentence">${escapeHtml(clozeData.masked).replace("____", `<span class="cloze-blank">&nbsp;</span>`).replace(/\s+([.,!?;:])/g, "$1")}</div></div>`
      : `<div class="rafaga-box"><div class="rafaga-prompt">${escapeHtml(getLocalizedCardMeaning(card))}</div></div>`;

    el.reviewSessionArea.innerHTML = `
      <div class="stage-meta"><span class="pill-tag ${tagCls}">${modeLabel}</span><span class="step-label">${state.srsIndex + 1} / ${sessionTotal}</span></div>
      <p class="prompt-text">${promptTxt}</p>
      ${stimulusBoxHtml}
      <div id="srs-diacritics-bar" class="diacritics-bar hidden" role="toolbar"></div>
      <textarea id="srs-text-input" rows="2" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${escapeHtml(t("ph_write_here"))}"></textarea>
      <div class="actions-bottom"><button id="btn-srs-check" type="button" class="btn-primary full-btn">${escapeHtml(t("btn_check"))}</button></div>
      <div id="srs-feedback" class="feedback-panel hidden"></div>
    `;
    const inputEl = document.getElementById("srs-text-input");
    const srsBar = document.getElementById("srs-diacritics-bar");
    const checkBtn = document.getElementById("btn-srs-check");
    inputEl.setAttribute("lang", srsLang);
    syncDiacriticsBar(srsBar, inputEl, srsLang);
    inputEl.addEventListener("focus", () => ensureActiveInputVisible(inputEl));
    focusInputSmart(inputEl);
    const submitWritten = () => {
      const val = inputEl.value.trim();
      if (!val || checkBtn.classList.contains("hidden")) return;
      checkBtn.classList.add("hidden");
      srsBar?.classList.add("hidden");
      handleSRSResult(card, evaluateSRSWrittenAnswer(val, card, isClozeMode ? clozeData : null), val);
    };
    checkBtn.addEventListener("click", submitWritten);
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submitWritten(); }
    });
  }
}

function handleSRSResult(card, evalResult, userText = "") {
  const status = typeof evalResult === "string" ? evalResult : evalResult.status;
  const isPass = status === "correcto" || status === "casi";
  playSfx(isPass ? "ok" : "err");
  if (isPass) state.srsSessionHits++;
  else state.srsSessionErrors++;

  const realIdx = state.srsCards.findIndex(c => c.id === card.id);
  let newBox = 1;
  if (realIdx >= 0) {
    if (status === "correcto") {
      newBox = Math.min(5, (state.srsCards[realIdx].box || 1) + 1);
      state.srsCards[realIdx].box = newBox;
      state.srsCards[realIdx].dueAt = Date.now() + SRS_INTERVALS_MS[newBox];
    } else if (status === "casi") {
      newBox = state.srsCards[realIdx].box || 1;
      state.srsCards[realIdx].dueAt = Date.now() + SRS_INTERVALS_MS[newBox];
    } else {
      newBox = 1;
      state.srsCards[realIdx].box = 1;
      state.srsCards[realIdx].dueAt = Date.now();
    }
    saveLanguageState();
    updateBadges();
  }

  speakCustom(card.target, card.langCode, 0.95);
  const fb = document.getElementById("srs-feedback");
  fb.classList.remove("hidden", "correct", "almost", "incorrect");
  fb.classList.add(status === "correcto" ? "correct" : status === "casi" ? "almost" : "incorrect");

  const nextIntervalDays = isPass ? Math.round(SRS_INTERVALS_MS[newBox] / (24 * 3600 * 1000)) : 0;
  const headerIcon = status === "correcto"
    ? icon("check_circle", "ui-icon-sm")
    : status === "casi"
      ? icon("alert", "ui-icon-sm")
      : icon("x_circle", "ui-icon-sm");
  const headerText = status === "correcto"
    ? `${t("box_label", { n: newBox })} (+${nextIntervalDays}d)`
    : status === "casi"
      ? `${evalResult.isDiacriticOnly ? t("almost_accents") : t("almost_ok")} (${t("box_label", { n: newBox })})`
      : (evalResult.isDiacriticOnly ? `${t("almost_accents_retry")} (${t("box_label", { n: 1 })})` : t("box_label", { n: 1 }));

  const usedSynonym = status === "correcto" && userText && normalize(userText) !== normalize(card.target) && !card.target.toLowerCase().includes(userText.toLowerCase());
  const diffSection = evalResult.diffHtml ? `<div class="srs-diff-wrap">${evalResult.diffHtml}</div>` : "";
  const diagSection = (evalResult.items && evalResult.items.length)
    ? `<ul class="diag-list srs-diag-list">${evalResult.items.map(it => `<li>${it}</li>`).join("")}</ul>`
    : "";

  fb.innerHTML = `
    <div class="feedback-header"><h4>${headerIcon}<span>${escapeHtml(headerText)}</span></h4></div>
    ${diffSection}
    ${renderSolAudioRow(card.target, card.langCode)}
    <div class="srs-meta-row">
      ${usedSynonym ? `<span class="srs-synonym-ok">${icon("check", "ui-icon-xs")} "${escapeHtml(userText)}" · </span>` : ""}
      ${escapeHtml(getLocalizedCardMeaning(card))} ${card.ipa ? `· <span class="ipa-code">${escapeHtml(card.ipa)}</span>` : ""} ${card.aprox ? `· <span class="aprox-sound">"${escapeHtml(card.aprox)}"</span>` : ""}
    </div>
    ${diagSection}
    <button id="btn-srs-next" type="button" class="btn-primary full-btn srs-next-btn">${escapeHtml(t("btn_next"))}</button>
  `;
  document.getElementById("btn-srs-next").addEventListener("click", () => {
    state.srsIndex++;
    renderSRSView(false);
  });
}

// === CUADERNO VIVO ===
function startNotebookMiniDrill(title, customExercises) {
  if (!customExercises.length) return showToast(t("nb_empty_filter"), "warn");
  openLessonContainer();
  state.sessionMode = "drill";
  state.activeUnit = null;
  state.activeUnitMeta = null;
  state.activeNode = { titulo: title, rondas: 1 };
  state.activeNodeMeta = null;
  state.activeRoundNum = 1;
  state.activeExercises = customExercises.slice(0, 8);
  state.currentExerciseIndex = 0;
  state.rafagaStepIndex = 0;
  state.sessionHits = 0;
  state.sessionErrors = 0;
  state.sessionDiscoveredCount = 0;
  state.missedExercises = [];
  state.isRetryPass = false;
  state.pendingDiscoveredWords.clear();
  el.phaseExercise.classList.remove("hidden");
  renderCurrentExercise();
}

const LEGACY_NOTEBOOK_MEANING_LABELS = new Set([
  "versión natural pulida",
  "version natural pulida",
  "natural polished version",
  "version naturelle peaufinée",
  "version naturelle peaufinee",
  "přirozená verze",
  "prirozena verze",
  "corrección",
  "correccion",
  "correction",
  "oprava",
  "hablar",
  "talk",
  "parler",
  "mluvit",
  "escribir",
  "write",
  "écrire",
  "ecrire",
  "psát",
  "psat",
  "gramática",
  "gramatica",
  "grammar",
  "grammaire",
  "gramatika",
  "sintaxis",
  "syntax",
  "syntaxe",
  "calco",
  "calque",
  "kalk"
]);

function normalizeNotebookText(str = "") {
  return String(str || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function isPlaceholderNotebookMeaning(meaning = "", word = "") {
  const norm = normalizeNotebookText(meaning);
  if (!norm) return true;
  if (LEGACY_NOTEBOOK_MEANING_LABELS.has(norm)) return true;
  if (word && norm === normalizeNotebookText(word)) return true;
  if (norm.includes("→")) {
    const right = norm.split("→").pop().trim();
    if (!right || LEGACY_NOTEBOOK_MEANING_LABELS.has(right)) return true;
  }
  return false;
}

function isUserSavedNotebookEntry(v) {
  if (!v) return false;
  return v.source === "writing" || v.source === "talk" || v.source === "manual" ||
    String(v.key || "").startsWith("write::") ||
    String(v.key || "").startsWith("talk::") ||
    String(v.key || "").startsWith("manual::");
}

function getNotebookResolvedTranslation(v, supportLang = getEffectiveContentLang()) {
  if (!v) return "";
  const lang = String(supportLang || getEffectiveContentLang() || "es").slice(0, 2).toLowerCase();
  const glossHit = state.course?.glosario_base?.[normalizeNotebookText(v.palabra)];
  if (glossHit?.traduccion && !isPlaceholderNotebookMeaning(glossHit.traduccion, v.palabra)) {
    return glossHit.traduccion;
  }
  const cachedByLang = v.translations && typeof v.translations === "object" ? v.translations[lang] : "";
  if (cachedByLang && !isPlaceholderNotebookMeaning(cachedByLang, v.palabra)) {
    return String(cachedByLang).trim();
  }
  if (isUserSavedNotebookEntry(v)) {
    const raw = String(v.traduccion || "").trim();
    if (!isPlaceholderNotebookMeaning(raw, v.palabra)) {
      if (!v.translationLang || v.translationLang === lang) {
        return raw;
      }
    }
    return "";
  }
  const baseTrans = trContent(v.traduccion || "");
  return isPlaceholderNotebookMeaning(baseTrans, v.palabra) ? "" : baseTrans;
}

function shouldShowNotebookExample(v, displayTrans = "", displayEjemploEs = "") {
  const ej = String(v?.ejemplo || "").trim();
  if (!ej) return false;
  const sameAsWord = normalizeNotebookText(ej) === normalizeNotebookText(v?.palabra || "");
  if (!sameAsWord) return true;
  const ejEs = String(displayEjemploEs || "").trim();
  if (!ejEs) return false;
  if (isPlaceholderNotebookMeaning(ejEs, v?.palabra || "")) return false;
  if (displayTrans && normalizeNotebookText(ejEs) === normalizeNotebookText(displayTrans)) return false;
  return true;
}

function applyNotebookTranslationToItem(v, translatedText, supportLang = getEffectiveContentLang()) {
  if (!v) return false;
  const clean = String(translatedText || "").trim();
  if (!clean || isPlaceholderNotebookMeaning(clean, v.palabra)) return false;
  const lang = String(supportLang || getEffectiveContentLang() || "es").slice(0, 2).toLowerCase();
  const prevTranslations = (v.translations && typeof v.translations === "object") ? v.translations : {};
  v.translations = { ...prevTranslations, [lang]: clean };

  if (isPlaceholderNotebookMeaning(v.traduccion, v.palabra)) {
    v.traduccion = clean;
    v.translationLang = lang;
  }
  if (isPlaceholderNotebookMeaning(v.ejemplo_es, v.palabra)) {
    v.ejemplo_es = "";
  }

  // Sincroniza tarjeta SRS asociada si tenía significado vacío o placeholder
  const srsCard = (state.srsCards || []).find(c => c && (c.id === v.key || c.id === v.writeKey));
  if (srsCard && isPlaceholderNotebookMeaning(srsCard.spanish, srsCard.target)) {
    srsCard.spanish = clean;
    if (isPlaceholderNotebookMeaning(srsCard.ejemplo_es, srsCard.target)) {
      srsCard.ejemplo_es = clean;
    }
  }
  return true;
}

function parseNotebookTranslationResponse(rawText = "", list = []) {
  const out = {};
  const cleaned = String(rawText || "")
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  if (!cleaned || !list.length) return out;

  let parsed = null;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const objStart = cleaned.indexOf("{");
    const objEnd = cleaned.lastIndexOf("}");
    const arrStart = cleaned.indexOf("[");
    const arrEnd = cleaned.lastIndexOf("]");
    try {
      if (objStart !== -1 && objEnd > objStart) {
        parsed = JSON.parse(cleaned.slice(objStart, objEnd + 1));
      } else if (arrStart !== -1 && arrEnd > arrStart) {
        parsed = JSON.parse(cleaned.slice(arrStart, arrEnd + 1));
      }
    } catch {
      parsed = null;
    }
  }

  if (Array.isArray(parsed)) {
    list.forEach((orig, idx) => {
      const val = parsed[idx];
      if (typeof val === "string" && val.trim()) out[orig] = val.trim();
    });
    return out;
  }

  if (parsed && typeof parsed === "object") {
    list.forEach((orig, idx) => {
      const direct = parsed[String(idx)] ?? parsed[idx] ?? parsed[orig];
      if (typeof direct === "string" && direct.trim()) {
        out[orig] = direct.trim();
      }
    });
    if (!Object.keys(out).length && list.length === 1) {
      const firstStr = Object.values(parsed).find(v => typeof v === "string" && v.trim());
      if (firstStr) out[list[0]] = firstStr.trim();
    }
    return out;
  }

  // Fallback limpio para 1 solo ítem cuando el modelo responde en texto plano
  if (list.length === 1) {
    const singleLine = cleaned.split(/\r?\n/).map(s => s.trim()).find(Boolean) || "";
    const unquoted = singleLine.replace(/^["'«»“”]+|["'«»“”]+$/g, "").trim();
    if (unquoted) out[list[0]] = unquoted;
  }
  return out;
}

async function translateNotebookTextsBatch(words = [], supportLang = getEffectiveContentLang()) {
  const list = (words || []).map(w => String(w || "").trim()).filter(Boolean);
  if (!list.length) return {};
  if (!navigator.onLine) {
    const err = new Error("Offline");
    err.detail = "Sin conexión";
    throw err;
  }
  const courseLang = getActiveCourseLang();
  const targetLang = String(supportLang || getEffectiveContentLang() || "es").slice(0, 2).toLowerCase();
  const srcName = COURSE_LANG_NAMES[courseLang]?.en || state.course?.idioma_nombre || courseLang;
  const destName = UI_LANG_META[targetLang]?.name || targetLang;
  const payload = Object.fromEntries(list.map((txt, idx) => [String(idx), txt]));

  const prompt = list.length === 1
    ? `Translate this ${srcName} word or phrase into concise, natural ${destName}.
Return ONLY strict valid JSON: {"0": "<translation>"} (no markdown, no extra commentary).
Input: ${JSON.stringify(payload)}`
    : `Translate each ${srcName} word or phrase in this JSON object into concise, natural ${destName}.
Return ONLY strict valid JSON with the exact same numeric keys ("0", "1", ...). Do not add labels, notes, or markdown:
${JSON.stringify(payload)}`;

  // expectJson: false evita parseGeminiJsonResponse (específico del esquema de Escribir)
  const rawText = await callWritingGemini({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    temperature: 0.15,
    expectJson: false,
    maxOutputTokens: 2048
  });

  const mapped = parseNotebookTranslationResponse(rawText, list);
  if (!Object.keys(mapped).length) {
    console.warn("[Luilingo Notebook Translate] Respuesta sin traducciones parseables:", rawText);
    const err = new Error("Unparseable translation response");
    err.code = "INVALID_JSON";
    err.detail = "JSON inválido";
    throw err;
  }
  return mapped;
}

let isNotebookBatchTranslating = false;

async function translateNotebookItems(items = [], supportLang = getEffectiveContentLang()) {
  if (isNotebookBatchTranslating || !items.length) return 0;
  isNotebookBatchTranslating = true;
  renderNotebook();
  let updatedCount = 0;
  try {
    const batch = items.slice(0, 25);
    const words = batch.map(v => v.palabra);
    const resultMap = await translateNotebookTextsBatch(words, supportLang);
    batch.forEach(v => {
      const translated = resultMap[v.palabra];
      if (translated && applyNotebookTranslationToItem(v, translated, supportLang)) {
        updatedCount++;
      }
    });
    if (updatedCount > 0) {
      saveLanguageState();
      showToast(t("nb_translate_done", { n: updatedCount }), "ok", 1800);
    } else {
      console.warn("[Luilingo Notebook Translate] Ninguna entrada aceptada tras validar:", { words, resultMap });
      showToast(`${t("nb_translate_err")} (sin cambios)`, "warn", 2400);
    }
  } catch (err) {
    const detail = err?.detail || (err?.status ? `HTTP ${err.status}` : (err?.message || "Error"));
    console.warn("[Luilingo Notebook Translate] Fallo:", { status: err?.status, code: err?.code, detail, err });
    showToast(`${t("nb_translate_err")} (${detail})`, "warn", 2800);
  } finally {
    isNotebookBatchTranslating = false;
    renderNotebook();
  }
  return updatedCount;
}

function deleteNotebookEntry(itemKey) {
  if (!itemKey) return false;
  const idx = (state.vocabList || []).findIndex(v => v && (v.key === itemKey || v.writeKey === itemKey));
  if (idx === -1) return false;
  const [removed] = state.vocabList.splice(idx, 1);
  if (removed) {
    const keysToClean = new Set([removed.key, removed.writeKey, itemKey].filter(Boolean));
    state.srsCards = (state.srsCards || []).filter(c => c && !keysToClean.has(c.id));
  }
  saveLanguageState();
  updateBadges();
  renderNotebook();
  showToast(t("nb_delete_ok"), "info", 1500);
  return true;
}

function buildManualNotebookKey(courseLang, word = "") {
  const lang = String(courseLang || getActiveCourseLang() || "en").slice(0, 2).toLowerCase();
  return `manual::${lang}::${normalizeNotebookText(word)}`;
}

function findDuplicateNotebookEntry(word = "", dedupKey = "") {
  const normWord = normalizeNotebookText(word);
  return (state.vocabList || []).find(v =>
    v && (
      (dedupKey && (v.key === dedupKey || v.writeKey === dedupKey)) ||
      (normWord && normalizeNotebookText(v.palabra) === normWord)
    )
  );
}

function openNotebookAddModal() {
  if (!el.nbAddModal) return;
  const courseCode = state.course?.idioma_codigo || "en-GB";
  if (el.nbAddWord) el.nbAddWord.value = "";
  if (el.nbAddMeaning) el.nbAddMeaning.value = "";
  if (el.nbAddCategory) el.nbAddCategory.value = "";
  if (el.nbAddToSrs) el.nbAddToSrs.checked = true;
  if (el.btnNbAddSave) {
    el.btnNbAddSave.disabled = false;
    el.btnNbAddSave.textContent = t("nb_add_save");
  }
  syncDiacriticsBar(el.nbAddDiacriticsBar, el.nbAddWord, courseCode);
  el.nbAddModal.classList.remove("hidden");
  setTimeout(() => el.nbAddWord?.focus(), 60);
}

function closeNotebookAddModal() {
  el.nbAddModal?.classList.add("hidden");
}

async function handleNotebookAddSubmit(e) {
  e?.preventDefault();
  const word = String(el.nbAddWord?.value || "").trim();
  if (!word) {
    showToast(t("nb_add_empty_err"), "warn", 1600);
    el.nbAddWord?.focus();
    return;
  }

  const courseLang = getActiveCourseLang();
  const supportLang = getEffectiveContentLang();
  const langCode = state.course?.idioma_codigo || UI_LANG_META[courseLang]?.tts || "en-GB";
  const dedupKey = buildManualNotebookKey(courseLang, word);

  if (findDuplicateNotebookEntry(word, dedupKey)) {
    showToast(t("nb_add_dup"), "info", 1700);
    return;
  }

  let meaning = String(el.nbAddMeaning?.value || "").trim();
  const category = String(el.nbAddCategory?.value || "").trim() || t("nb_vocab");
  const sendToSrs = Boolean(el.nbAddToSrs?.checked);

  if (el.btnNbAddSave) {
    el.btnNbAddSave.disabled = true;
    el.btnNbAddSave.textContent = t("nb_add_saving");
  }

  if (!meaning) {
    try {
      const autoMap = await translateNotebookTextsBatch([word], supportLang);
      const autoVal = autoMap[word];
      if (autoVal && !isPlaceholderNotebookMeaning(autoVal, word)) {
        meaning = autoVal;
      }
    } catch { /* fallback limpio a traducción pendiente */ }
  }

  const hasValidMeaning = !isPlaceholderNotebookMeaning(meaning, word);
  const entry = {
    key: dedupKey,
    writeKey: dedupKey,
    idioma: state.course?.idioma_nombre || "",
    langCode,
    palabra: word,
    traduccion: hasValidMeaning ? meaning : "",
    translationLang: hasValidMeaning ? supportLang : "",
    translations: hasValidMeaning ? { [supportLang]: meaning } : {},
    ipa: "",
    aprox: "",
    categoria: category,
    plural: "",
    genero: "",
    ejemplo: "",
    ejemplo_es: "",
    source: "manual"
  };

  state.vocabList.unshift(entry);

  if (sendToSrs) {
    const dupSrs = (state.srsCards || []).some(c => c && (c.id === dedupKey || normalizeNotebookText(c.target) === normalizeNotebookText(word)));
    if (!dupSrs) {
      upsertSRSCard({
        id: dedupKey,
        tipo: word.includes(" ") ? "frase" : "vocab",
        langCode,
        target: word,
        spanish: hasValidMeaning ? meaning : t("nb_pending_label"),
        ipa: "",
        aprox: "",
        ejemplo: word,
        ejemplo_es: hasValidMeaning ? meaning : "",
        box: 1,
        dueNow: true
      }, false, true);
    }
  }

  saveLanguageState();
  updateBadges();
  closeNotebookAddModal();
  renderNotebook();
  showToast(hasValidMeaning ? t("nb_add_ok") : t("nb_add_ok_pending"), hasValidMeaning ? "ok" : "info", 1700);
}

function renderNotebook() {
  if (state.notebookTab === "vocab") {
    const supportLang = getEffectiveContentLang();
    const boxMap = new Map();
    state.srsCards.forEach(c => boxMap.set(c.id, c.box || 1));

    const query = state.notebookSearch.toLowerCase().trim();
    const filtered = state.vocabList.filter(v => {
      const locTrans = getNotebookResolvedTranslation(v, supportLang);
      const matchesText = !query || v.palabra.toLowerCase().includes(query) || locTrans.toLowerCase().includes(query);
      if (!matchesText) return false;
      const box = boxMap.get(v.key) || 1;
      if (state.notebookFilter === "weak") return box === 1;
      if (state.notebookFilter === "mastered") return box >= 4;
      return true;
    });

    if (!filtered.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">${escapeHtml(query || state.notebookFilter !== "all" ? t("nb_empty_filter") : t("nb_empty_vocab"))}</p>`;
      return;
    }

    const pendingItems = filtered.filter(v => !getNotebookResolvedTranslation(v, supportLang));
    const pendingBarHtml = pendingItems.length > 0
      ? `
        <div class="nb-pending-inline-row">
          <button id="btn-nb-translate-pending" type="button" class="nb-pending-inline-btn" ${isNotebookBatchTranslating ? "disabled" : ""}>
            ${escapeHtml(isNotebookBatchTranslating ? t("nb_translating_btn") : t("nb_translate_batch_btn", { n: Math.min(25, pendingItems.length) }))}
          </button>
        </div>
      `
      : "";

    const sortLocale = String(state.course?.idioma_codigo || getEffectiveContentLang() || "es").slice(0, 2);
    const sortedFiltered = [...filtered].sort((a, b) => {
      const boxA = boxMap.get(a.key) || 1;
      const boxB = boxMap.get(b.key) || 1;
      if (boxA !== boxB) return boxA - boxB;
      return String(a.palabra || "").localeCompare(String(b.palabra || ""), sortLocale, { sensitivity: "base" });
    });

    const boxTotals = new Map();
    sortedFiltered.forEach(v => {
      const b = boxMap.get(v.key) || 1;
      boxTotals.set(b, (boxTotals.get(b) || 0) + 1);
    });

    const limit = Math.max(60, state.notebookLimit || 60);
    const visibleItems = sortedFiltered.slice(0, limit);
    const remainingCount = Math.max(0, sortedFiltered.length - visibleItems.length);

    const drillBtnHtml = (state.notebookFilter === "weak" && sortedFiltered.length >= 3)
      ? `<button id="btn-drill-weak-vocab" type="button" class="btn-primary full-btn nb-drill-btn">${icon("bolt", "ui-icon-sm")}<span>${escapeHtml(t("drill_weak_btn", { n: Math.min(8, sortedFiltered.length) }))}</span></button>`
      : "";

    const moreBtnHtml = remainingCount > 0
      ? `<button id="btn-nb-show-more" type="button" class="btn-secondary full-btn nb-more-btn">${escapeHtml(t("nb_show_more", { n: remainingCount }))}</button>`
      : "";

    let lastRenderedBox = null;
    el.notebookEntries.innerHTML = pendingBarHtml + drillBtnHtml + visibleItems.map(v => {
      const box = boxMap.get(v.key) || 1;
      const boxCls = box >= 4 ? "b45" : box >= 2 ? "b23" : "b1";
      const groupHeaderHtml = box !== lastRenderedBox
        ? `<div class="nb-box-group-header ${boxCls}"><span>${escapeHtml(t("box_label", { n: box }))}</span><span class="nb-box-group-count">${boxTotals.get(box) || 0}</span></div>`
        : "";
      lastRenderedBox = box;
      const showGender = getLangRules().tiene_genero !== false && !(v.langCode || "").toLowerCase().startsWith("en");
      const glossHit = state.course?.glosario_base?.[normalizeNotebookText(v.palabra)];
      const displayTrans = getNotebookResolvedTranslation(v, supportLang);
      const isPending = !displayTrans;
      const displayEjemploEs = (glossHit?.ejemplo_es) ? glossHit.ejemplo_es : trContent(v.ejemplo_es || "");
      const showExample = shouldShowNotebookExample(v, displayTrans, displayEjemploEs);
      const isUserEntry = isUserSavedNotebookEntry(v);
      const showTranslateBtn = isPending || isUserEntry;
      const showActions = showTranslateBtn || isUserEntry;
      return `${groupHeaderHtml}
        <div class="acc-item">
          <div class="acc-header">
            <div class="acc-title-group">
              <div class="acc-row-top">
                <span class="acc-main">${escapeHtml(v.palabra)}</span>
                <span class="box-pill ${boxCls}">${escapeHtml(t("box_label", { n: box }))} ${renderBoxMeter(box)}</span>
              </div>
              <span class="acc-sub ${isPending ? "is-pending" : ""}">${escapeHtml(isPending ? t("nb_pending_label") : displayTrans)}</span>
            </div>
            <div class="acc-right"><button type="button" class="btn-audio-mini" data-speak="${escapeHtml(v.palabra)}" data-lang="${escapeHtml(v.langCode)}" aria-label="${escapeHtml(t("btn_listen"))}">${icon("speaker", "ui-icon-sm")}</button><span class="acc-chevron">${icon("chevron_down", "ui-icon-sm")}</span></div>
          </div>
          <div class="acc-body">
            <div class="acc-meta-row">
              <span class="cat-chip">${escapeHtml(translateMetaTerm(glossHit?.categoria || v.categoria))}</span>
              ${(showGender && v.genero) ? `<span class="cat-chip">${escapeHtml(trContent(v.genero))}</span>` : ""}
              ${v.plural ? `<span class="cat-chip">Pl: ${escapeHtml(v.plural)}</span>` : ""}
              ${v.ipa ? `<span class="ipa-code">${escapeHtml(v.ipa)}</span>` : ""}
              ${v.aprox ? `<span class="aprox-sound">"${escapeHtml(v.aprox)}"</span>` : ""}
            </div>
            ${showExample ? `<div class="acc-example"><div><strong>${escapeHtml(v.ejemplo)}</strong><small>${escapeHtml(displayEjemploEs)}</small></div><button type="button" class="btn-audio-mini" data-speak="${escapeHtml(v.ejemplo)}" data-lang="${escapeHtml(v.langCode)}" aria-label="${escapeHtml(t("btn_listen"))}">${icon("speaker", "ui-icon-sm")}</button></div>` : ""}
            ${showActions ? `<div class="nb-item-actions">${showTranslateBtn ? `<button type="button" class="nb-item-translate-btn" data-nb-translate-key="${escapeHtml(v.key)}" ${isNotebookBatchTranslating ? "disabled" : ""}>${escapeHtml(isNotebookBatchTranslating ? t("nb_translating_btn") : t("nb_translate_one_btn", { lang: supportLang.toUpperCase() }))}</button>` : ""}${isUserEntry ? `<button type="button" class="nb-item-delete-btn" data-nb-delete-key="${escapeHtml(v.key)}">${escapeHtml(t("nb_delete_btn"))}</button>` : ""}</div>` : ""}
          </div>
        </div>
      `;
    }).join("") + moreBtnHtml;

    document.getElementById("btn-nb-translate-pending")?.addEventListener("click", () => {
      translateNotebookItems(pendingItems, supportLang);
    });

    el.notebookEntries.querySelectorAll("[data-nb-translate-key]").forEach(btn => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const itemKey = btn.dataset.nbTranslateKey;
        const targetItem = state.vocabList.find(v => v && v.key === itemKey);
        if (targetItem) translateNotebookItems([targetItem], supportLang);
      });
    });

    el.notebookEntries.querySelectorAll("[data-nb-delete-key]").forEach(btn => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        deleteNotebookEntry(btn.dataset.nbDeleteKey);
      });
    });

    document.getElementById("btn-nb-show-more")?.addEventListener("click", () => {
      state.notebookLimit = (state.notebookLimit || 60) + 60;
      renderNotebook();
    });

    document.getElementById("btn-drill-weak-vocab")?.addEventListener("click", () => {
      const slice = shuffle(filtered).slice(0, 8);
      const allKnown = getKnownAndLoadedVocab();
      const exercises = [];
      const matchEx = makeMatchExercise(slice.slice(0, 5), "texto_traduccion");
      if (matchEx) exercises.push(matchEx);
      slice.slice(0, 4).forEach(v => {
        const cloze = makeClozeFromVocab(v);
        if (cloze) exercises.push(cloze);
        else exercises.push(makeOidoFromVocab(v, allKnown));
      });
      slice.slice(0, 3).forEach(v => {
        exercises.push(makeSentenceProduction({ objetivo: v.palabra, es: getNotebookResolvedTranslation(v, supportLang) || v.traduccion }));
      });
      startNotebookMiniDrill(t("filter_weak"), exercises.filter(isValidExercise));
    });
    return;
  }

  if (state.notebookTab === "grammar") {
    if (!state.notebook.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">${escapeHtml(t("nb_empty_grammar"))}</p>`;
      return;
    }
    const unitMetaById = new Map();
    const unitOrderById = new Map();
    let orderPos = 0;
    (state.course?.secciones || []).forEach(sec => {
      (sec.unidades || []).forEach(u => {
        if (u && u.id) {
          unitMetaById.set(u.id, u);
          unitOrderById.set(u.id, orderPos++);
        }
      });
    });
    const orderedEntries = state.notebook
      .map((entry, origIdx) => ({ entry, origIdx }))
      .sort((a, b) => {
        const ordA = unitOrderById.has(a.entry.unitId || a.entry.id) ? unitOrderById.get(a.entry.unitId || a.entry.id) : 9999 + a.origIdx;
        const ordB = unitOrderById.has(b.entry.unitId || b.entry.id) ? unitOrderById.get(b.entry.unitId || b.entry.id) : 9999 + b.origIdx;
        return ordA - ordB;
      });
    el.notebookEntries.innerHTML = orderedEntries.map(({ entry, origIdx }) => {
      const matchedUnit = unitMetaById.get(entry.unitId || entry.id);
      const displayTitle = matchedUnit ? getLocalizedUnitTitle(matchedUnit) : trContent(entry.titulo);
      return `
      <div class="acc-item">
        <div class="acc-header">
          <div class="acc-title-group">
            <span class="acc-main">${escapeHtml(displayTitle)}</span>
            <span class="acc-sub">${entry.verbos?.length ? `· ${entry.verbos.map(v => escapeHtml(v.infinitivo)).join(", ")}` : (entry.teoria?.tabla_verbo?.infinitivo ? `· ${escapeHtml(entry.teoria.tabla_verbo.infinitivo)}` : "")}</span>
          </div>
          <div class="acc-right"><span class="acc-chevron">${icon("chevron_down", "ui-icon-sm")}</span></div>
        </div>
        <div class="acc-body">
          <p class="nb-rule-summary">${escapeHtml(trContent(entry.teoria?.regla_clave || ""))}</p>
          ${renderVerbsTablesHtml(entry)}
          ${entry.verbos?.length ? `<button type="button" class="btn-secondary full-btn btn-drill-verbs" data-nb-idx="${origIdx}">${escapeHtml(t("drill_verbs_btn"))}</button>` : ""}
        </div>
      </div>
    `;
    }).join("");

    el.notebookEntries.querySelectorAll(".btn-drill-verbs").forEach(btn => {
      btn.addEventListener("click", () => {
        const entry = state.notebook[Number(btn.dataset.nbIdx)];
        if (!entry) return;
        const verbExercises = shuffle(makeVerbClozesFromUnit(entry)).filter(isValidExercise);
        startNotebookMiniDrill(trContent(entry.titulo), verbExercises);
      });
    });
    return;
  }

  if (state.notebookTab === "connectors") {
    const connMap = new Map();
    state.notebook.forEach(entry => {
      const langCode = entry.langCode || (state.course ? state.course.idioma_codigo : "en-GB");
      (entry.teoria?.conectores || []).forEach(c => {
        if (!c || !c.palabra) return;
        const key = String(c.palabra).trim().toLowerCase();
        if (!connMap.has(key)) connMap.set(key, { ...c, langCode });
      });
    });
    const sortLocale = String(state.course?.idioma_codigo || getEffectiveContentLang() || "es").slice(0, 2);
    const allConnectors = Array.from(connMap.values()).sort((a, b) =>
      String(a.palabra || "").localeCompare(String(b.palabra || ""), sortLocale, { sensitivity: "base" })
    );
    if (!allConnectors.length) {
      el.notebookEntries.innerHTML = `<p class="empty-state">${escapeHtml(t("nb_empty_connectors"))}</p>`;
      return;
    }
    el.notebookEntries.innerHTML = allConnectors.map(c => `
      <div class="acc-item">
        <div class="acc-header">
          <div class="acc-title-group"><span class="acc-main nb-connector-word">${escapeHtml(c.palabra)}</span><span class="acc-sub">— ${escapeHtml(trContent(c.funcion))}</span></div>
          <div class="acc-right"><button type="button" class="btn-audio-mini" data-speak="${escapeHtml(c.palabra)}" data-lang="${escapeHtml(c.langCode)}" aria-label="${escapeHtml(t("btn_listen"))}">${icon("speaker", "ui-icon-sm")}</button><span class="acc-chevron">${icon("chevron_down", "ui-icon-sm")}</span></div>
        </div>
        <div class="acc-body">
          <div class="acc-example acc-example-flat">
            <span>"${escapeHtml(c.uso)}"</span>
            <button type="button" class="btn-audio-mini" data-speak="${escapeHtml(c.uso)}" data-lang="${escapeHtml(c.langCode)}" aria-label="${escapeHtml(t("btn_listen"))}">${icon("speaker", "ui-icon-sm")}</button>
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

function closeTopModal(allowConfirm = true) {
  const confirmModal = document.getElementById("confirm-modal");
  if (confirmModal && !confirmModal.classList.contains("hidden")) {
    if (allowConfirm) document.getElementById("btn-confirm-cancel")?.click();
    return true;
  }
  if (el.nbAddModal && !el.nbAddModal.classList.contains("hidden")) {
    closeNotebookAddModal();
    return true;
  }
  if (el.courseSwitcherModal && !el.courseSwitcherModal.classList.contains("hidden")) {
    el.courseSwitcherModal.classList.add("hidden");
    return true;
  }
  if (el.guideModal && !el.guideModal.classList.contains("hidden")) {
    el.guideModal.classList.add("hidden");
    return true;
  }
  if (el.aiModal && !el.aiModal.classList.contains("hidden")) {
    el.aiModal.classList.add("hidden");
    return true;
  }
  return false;
}

function isAnyModalOpen() {
  const confirmModal = document.getElementById("confirm-modal");
  return Boolean(
    (confirmModal && !confirmModal.classList.contains("hidden")) ||
    (el.nbAddModal && !el.nbAddModal.classList.contains("hidden")) ||
    (el.courseSwitcherModal && !el.courseSwitcherModal.classList.contains("hidden")) ||
    (el.guideModal && !el.guideModal.classList.contains("hidden")) ||
    (el.aiModal && !el.aiModal.classList.contains("hidden"))
  );
}

// === EVENTOS ===
let nbSearchDebounceId = 0;
function setupEventListeners() {
  el.btnNbAdd?.addEventListener("click", openNotebookAddModal);
  el.btnCloseNbAdd?.addEventListener("click", closeNotebookAddModal);
  el.nbAddModal?.addEventListener("click", (e) => {
    if (e.target === el.nbAddModal) closeNotebookAddModal();
  });
  el.nbAddForm?.addEventListener("submit", handleNotebookAddSubmit);
  window.addEventListener("resize", () => {
    const currentWidth = window.innerWidth;
    if (currentWidth === lastViewportWidth) return;
    lastViewportWidth = currentWidth;
    if (document.getElementById("path-view")?.classList.contains("active")) {
      scheduleCurvedPathRedraw();
    }
  });

  document.addEventListener("click", (e) => {
    const overflowBtn = e.target.closest(".action-overflow-btn");
    if (overflowBtn) {
      e.stopPropagation();
      toggleActionOverflowMenu(overflowBtn);
      return;
    }
    if (!e.target.closest(".action-overflow-wrap")) {
      closeAllActionMenus();
    }
    const speakBtn = e.target.closest("[data-speak]");
    if (speakBtn) { e.stopPropagation(); speakCustom(speakBtn.dataset.speak, speakBtn.dataset.lang, 0.94, speakBtn); return; }
    const speakSlowBtn = e.target.closest("[data-speak-slow]");
    if (speakSlowBtn) { e.stopPropagation(); speakCustom(speakSlowBtn.dataset.speakSlow, speakSlowBtn.dataset.lang, TTS_SLOW_RATE, speakSlowBtn); return; }
    const accHeader = e.target.closest(".acc-header");
    if (accHeader) { accHeader.closest(".acc-item")?.classList.toggle("open"); return; }
    hideWordTooltip();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllActionMenus();
  });

  window.addEventListener("popstate", () => {
    if (closeTopModal(true)) {
      if (!el.activeLessonView.classList.contains("hidden")) {
        history.pushState({ lcView: "lesson" }, "");
        state.hasLessonHistoryEntry = true;
      }
      return;
    }
    if (!el.activeLessonView.classList.contains("hidden")) exitLesson(true);
  });

  el.guideModal?.addEventListener("click", (e) => {
    if (e.target === el.guideModal) el.guideModal.classList.add("hidden");
  });
  el.aiModal?.addEventListener("click", (e) => {
    if (e.target === el.aiModal) el.aiModal.classList.add("hidden");
  });
  el.btnCourseSwitcher?.addEventListener("click", openCourseSwitcherModal);
  el.btnCloseCourseSwitcher?.addEventListener("click", () => el.courseSwitcherModal?.classList.add("hidden"));
  el.courseSwitcherModal?.addEventListener("click", (e) => {
    if (e.target === el.courseSwitcherModal) el.courseSwitcherModal.classList.add("hidden");
  });

  el.userAnswer?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (!el.btnCheckAnswer.classList.contains("hidden")) checkAnswer(); }
  });
  el.userAnswer?.addEventListener("focus", () => ensureActiveInputVisible(el.userAnswer));
  el.chatUserInput?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); handleChatSubmit(); } });
  el.chatUserInput?.addEventListener("focus", () => ensureActiveInputVisible(el.chatUserInput));
  window.visualViewport?.addEventListener("resize", () => {
    const active = document.activeElement;
    if (active && (active.id === "user-answer" || active.id === "chat-user-input" || active.id === "srs-text-input")) {
      ensureActiveInputVisible(active);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!closeTopModal(false)) hideWordTooltip();
      return;
    }

    if (isAnyModalOpen()) return;

    if (e.key === "Enter" && !el.activeLessonView.classList.contains("hidden")) {
      if (!el.feedbackPanel.classList.contains("hidden") && document.activeElement !== el.userAnswer) {
        e.preventDefault();
        nextExercise();
      }
    } else if (e.key === "Enter" && document.getElementById("review-view")?.classList.contains("active")) {
      const srsNext = document.getElementById("btn-srs-next");
      const srsFb = document.getElementById("srs-feedback");
      if (srsNext && srsFb && !srsFb.classList.contains("hidden") && document.activeElement?.id !== "srs-text-input") {
        e.preventDefault();
        srsNext.click();
      }
    }
  });

  document.getElementById("btn-wb-clear")?.addEventListener("click", () => {
    if (!el.feedbackPanel.classList.contains("hidden")) return;
    playSfx("click");
    state.wbSelectedTokens = [];
    renderWordBankUI();
  });

  document.getElementById("btn-force-update")?.addEventListener("click", forceAppUpdate);
  document.getElementById("btn-clear-cache-reload")?.addEventListener("click", clearCacheAndReload);
  document.getElementById("btn-retake-placement")?.addEventListener("click", () => {
    el.aiModal?.classList.add("hidden");
    runInitialPlacementTest();
  });
  document.getElementById("btn-download-offline")?.addEventListener("click", downloadCourseOffline);

  updateTopbarStreak();
  document.getElementById("btn-streak-calendar")?.addEventListener("click", openStreakModal);
  document.getElementById("btn-close-streak")?.addEventListener("click", closeStreakModal);
  document.getElementById("btn-streak-prev-month")?.addEventListener("click", () => {
    streakCalViewDate = new Date(streakCalViewDate.getFullYear(), streakCalViewDate.getMonth() - 1, 1);
    renderStreakCalendar();
  });
  document.getElementById("btn-streak-next-month")?.addEventListener("click", () => {
    streakCalViewDate = new Date(streakCalViewDate.getFullYear(), streakCalViewDate.getMonth() + 1, 1);
    renderStreakCalendar();
  });
  document.getElementById("streak-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "streak-modal") closeStreakModal();
  });

  async function updateSettingsVersionInfo() {
    const infoEl = document.getElementById("app-version-info");
    if (!infoEl) return;
    let appVer = "local";
    try {
      const scripts = Array.from(document.querySelectorAll("script[src]"));
      const appScript = scripts.find(s => /(?:^|\/)app\.js(?:\?|$)/i.test(s.getAttribute("src") || ""));
      const m = appScript && (appScript.getAttribute("src") || "").match(/[?&]v=([^&]+)/i);
      if (m && m[1]) appVer = `v=${m[1]}`;
    } catch { /* ignore */ }

    let swCache = "—";
    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        const appCaches = keys
          .filter(k => /^Luilingo-offline-v\d+/i.test(k))
          .sort((a, b) => {
            const na = Number((a.match(/v(\d+)/i) || [])[1] || 0);
            const nb = Number((b.match(/v(\d+)/i) || [])[1] || 0);
            return nb - na;
          });
        if (appCaches.length) swCache = appCaches[0];
      }
    } catch { /* ignore */ }

    infoEl.textContent = `app.js ${appVer} · SW ${swCache}`;
  }

  el.btnAiSettings?.addEventListener("click", () => {
    populateVoiceSelector();
    syncOfflineButtonInSettings();
    if (el.uiLangSelect) el.uiLangSelect.value = state.uiLang;
    if (el.uiThemeSelect) el.uiThemeSelect.value = state.uiTheme;
    const sfxEl = document.getElementById("toggle-sfx");
    if (sfxEl) sfxEl.checked = isSfxEnabled();
    el.aiApiKeyInput.value = state.aiKey;
    el.aiModelSelect.value = state.aiModel;
    el.aiStatusMsg.textContent = hasAI() ? "IA" : t("local_mode");
    updateSettingsVersionInfo();
    el.aiModal.classList.remove("hidden");
  });

  async function onLanguagePreferenceChanged() {
    applyTranslations();
    updateCourseIdentityUI();
    populateVoiceSelector();
    await refreshActiveCourseLocalization();
    const contentLang = getEffectiveContentLang();
    const baseSupportLang = getCourseBaseSupportLang();
    if (contentLang !== baseSupportLang && hasAI() && !state.overlayCache[`${state.activeCourseBase}:${contentLang}:index.json`]) {
      showToast(t("translating_content"), "info", 2200);
    }
    await syncAllVisibleTranslations(true);
    updateImmersionBadgeUI();
    renderRoadmap();
    renderNotebook();
    renderSRSView(false);
    syncWritingViewUI();
    syncTalkViewUI();
    renderStreakCalendar();
    const courseLang = getActiveCourseLang();
    if (state.uiLang === courseLang && !getSavedImmersionLang(courseLang)) {
      el.aiModal?.classList.add("hidden");
      openImmersionLangModal(courseLang, false);
    }
  }

  el.uiLangSelect?.addEventListener("change", async (e) => {
    state.uiLang = e.target.value;
    localStorage.setItem("lc_ui_lang", state.uiLang);
    await onLanguagePreferenceChanged();
  });

  el.btnImmersionLangNb?.addEventListener("click", () => {
    openImmersionLangModal(getActiveCourseLang(), true);
  });
  el.btnImmersionLangWrite?.addEventListener("click", () => {
    openImmersionLangModal(getActiveCourseLang(), true);
  });
  el.btnImmersionLangTalk?.addEventListener("click", () => {
    openImmersionLangModal(getActiveCourseLang(), true);
  });
  el.btnCloseImmersionLang?.addEventListener("click", closeImmersionLangModal);
  el.immersionLangModal?.addEventListener("click", (e) => {
    if (e.target === el.immersionLangModal) closeImmersionLangModal();
  });

  el.uiThemeSelect?.addEventListener("change", (e) => {
    applyTheme(e.target.value);
  });

  document.getElementById("toggle-sfx")?.addEventListener("change", (e) => {
    localStorage.setItem("lc_sfx_enabled", e.target.checked ? "1" : "0");
    if (e.target.checked) playSfx("ok");
  });

  document.getElementById("btn-export-backup")?.addEventListener("click", exportProgressBackup);
  document.getElementById("btn-import-backup")?.addEventListener("click", () => {
    document.getElementById("input-import-file")?.click();
  });
  document.getElementById("input-import-file")?.addEventListener("change", (e) => {
    importProgressBackup(e.target.files?.[0]);
    e.target.value = "";
  });

  document.getElementById("btn-test-voice")?.addEventListener("click", () => {
    const langCode = state.course ? state.course.idioma_codigo : "en-GB";
    const base = langCode.slice(0, 2).toLowerCase();
    state.selectedVoicesByLang[base] = el.ttsVoiceSelect.value;
    const sampleByLang = {
      es: "Hola, así suena esta voz.",
      cs: "Ahoj, takhle zní tento hlas.",
      fr: "Bonjour, voici comment résonne cette voix.",
      en: "Hello, this is how this voice sounds."
    };
    speakText(sampleByLang[base] || sampleByLang.en, 0.95);
  });

  document.getElementById("btn-close-ai")?.addEventListener("click", () => el.aiModal.classList.add("hidden"));
  document.getElementById("btn-save-ai")?.addEventListener("click", async () => {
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

    if (getEffectiveContentLang() !== getCourseBaseSupportLang() && hasAI()) {
      showToast(t("translating_content"), "info", 2200);
      await syncAllVisibleTranslations(false);
      renderRoadmap();
      renderNotebook();
      renderSRSView(false);
    }
    showToast(t("saved_ok"), "ok", 1400);
  });

  document.getElementById("btn-remove-ai")?.addEventListener("click", () => {
    state.aiKey = "";
    localStorage.removeItem("lc_gemini_key");
    el.aiApiKeyInput.value = "";
    updateAiButtonUI();
    el.aiModal.classList.add("hidden");
  });

  el.langSelector.addEventListener("change", () => loadCourseIndex(el.langSelector.value));
  el.nbSearch.addEventListener("input", (e) => {
    state.notebookSearch = e.target.value;
    state.notebookLimit = 60;
    clearTimeout(nbSearchDebounceId);
    nbSearchDebounceId = setTimeout(() => renderNotebook(), 120);
  });

  document.getElementById("btn-exit-lesson").addEventListener("click", () => exitLesson(false));
  el.btnPlayNormal.addEventListener("click", () => speakText(getCurrentAudioText(getActiveExerciseStep()), 1.0));
  el.btnPlaySlow.addEventListener("click", () => speakText(getCurrentAudioText(getActiveExerciseStep()), TTS_SLOW_RATE));

  el.btnCantListen.addEventListener("click", () => {
    state.cantListenMode = !state.cantListenMode;
    window.speechSynthesis.cancel();
    renderCurrentExercise();
  });

  el.btnCantSpeak.addEventListener("click", () => {
    state.cantSpeakMode = !state.cantSpeakMode;
    stopSpeechRecognition();
    renderCurrentExercise();
  });

  el.btnClozeHint.addEventListener("click", showClozeHint);
  el.btnRecord.addEventListener("click", toggleSpeechRecognition);
  el.btnCheckAnswer.addEventListener("click", checkAnswer);
  el.btnPlacementDontKnow?.addEventListener("click", skipInitialPlacementQuestion);
  el.btnNextExercise.addEventListener("click", nextExercise);
  el.btnPlayNative?.addEventListener("click", (e) => speakText(el.nativeText.textContent, 0.95, e.currentTarget));
  el.btnChatMic?.addEventListener("click", toggleChatMic);
  el.btnSendChat.addEventListener("click", handleChatSubmit);
  el.btnFinishNode.addEventListener("click", completeCurrentSession);
  el.btnToggleNotebookPeek.addEventListener("click", () => openUnitGuide(state.activeUnit));
  document.getElementById("btn-close-guide").addEventListener("click", () => el.guideModal.classList.add("hidden"));

  el.btnClearData?.addEventListener("click", async () => {
    const langName = getLocalizedCourseName(state.course);
    const ok = await showConfirmModal(`${t("btn_reset_progress")} (${langName})?`, t("btn_reset_progress"));
    if (!ok) return;
    state.completedNodes = [];
    state.nodeProgress = {};
    state.recentSentences = [];
    state.notebook = [];
    state.vocabList = [];
    state.srsCards = [];
    state.srsPracticeAll = false;
    state.srsIndex = 0;
    state.srsSessionQueue = [];
    state.srsSessionHits = 0;
    state.srsSessionErrors = 0;
    state.srsSessionActive = false;
    const langKey = state.course?.idioma_codigo || state.activeCourseBase;
    if (langKey) localStorage.removeItem(`lc_onboarding_dismissed_${langKey}`);
    saveLanguageState();
    updateBadges();
    renderNotebook();
    renderSRSView(true);
    renderRoadmap();
    showToast(t("saved_ok"), "ok", 1500);
  });
}

// =========================================================================
// PRÁCTICA Y CORRECCIÓN DE ESCRITURA LIBRE (MULTIMODAL GEMINI)
// =========================================================================

function getWritingMistakesKey(courseLang) {
  const code = String(courseLang || getActiveCourseLang() || "en").slice(0, 2).toLowerCase();
  return `lc_writing_mistakes_${code}`;
}

function loadRecentWritingMistakes(courseLang) {
  try {
    const raw = JSON.parse(localStorage.getItem(getWritingMistakesKey(courseLang)) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .map(x => String(x || "").trim())
      .filter(Boolean)
      .slice(-5);
  } catch {
    return [];
  }
}

function saveRecentWritingMistakes(courseLang, newTags = []) {
  if (!Array.isArray(newTags) || !newTags.length) return;
  const sanitizeTag = (tag) => String(tag || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_ -]/g, "")
    .replace(/[\s-]+/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "")
    .slice(0, 48);

  const cleanedNew = newTags.map(sanitizeTag).filter(Boolean);
  if (!cleanedNew.length) return;

  const prev = loadRecentWritingMistakes(courseLang);
  const merged = [...prev];
  cleanedNew.forEach(tag => {
    const idx = merged.indexOf(tag);
    if (idx !== -1) merged.splice(idx, 1);
    merged.push(tag);
  });
  const finalTags = merged.slice(-5);
  try {
    localStorage.setItem(getWritingMistakesKey(courseLang), JSON.stringify(finalTags));
  } catch { /* quota */ }
}

function countWritingWords(text = "") {
  const clean = String(text || "").trim();
  if (!clean) return 0;
  try {
    const matches = clean.match(/\p{L}[\p{L}\p{N}'’-]*/gu);
    return matches ? matches.length : clean.split(/\s+/).filter(Boolean).length;
  } catch {
    return clean.split(/\s+/).filter(Boolean).length;
  }
}

function formatWritingWordCount(n) {
  const abs = Math.abs(Number(n) || 0);
  if (abs === 1) return t("write_words_one", { n: abs });
  if (getEffectiveUiLang() === "cs" && abs >= 2 && abs <= 4) return t("write_words_few", { n: abs });
  return t("write_words_many", { n: abs });
}

function updateWritingWordCountUI() {
  if (!el.writeWordCount || !el.writeInput) return;
  const count = countWritingWords(el.writeInput.value);
  el.writeWordCount.textContent = formatWritingWordCount(count);
  const hasContent = Boolean(el.writeInput.value.trim() || state.writing.photoBase64 || state.writing.lastResult);
  el.btnWriteClear?.classList.toggle("hidden", !hasContent);
}

function clearWritingError() {
  if (!el.writeErrorBanner) return;
  el.writeErrorBanner.textContent = "";
  el.writeErrorBanner.classList.add("hidden");
}

function showWritingError(msg) {
  if (!el.writeErrorBanner) return;
  el.writeErrorBanner.textContent = msg;
  el.writeErrorBanner.classList.remove("hidden");
}

function clearWritingAttachment() {
  state.writing.photoBase64 = "";
  state.writing.photoMime = "";
  state.writing.photoDataUrl = "";
  state.writing.photoKb = 0;
  state.writing.pendingTranscription = "";
  const camInput = el.writeCameraInput || document.getElementById("write-camera-input");
  const photoInput = el.writePhotoInput || document.getElementById("write-photo-input");
  if (camInput) camInput.value = "";
  if (photoInput) photoInput.value = "";
  const thumb = el.writePhotoThumb || document.getElementById("write-photo-thumb");
  const meta = el.writePhotoMeta || document.getElementById("write-photo-meta");
  const previewWrap = el.writePhotoPreviewWrap || document.getElementById("write-photo-preview-wrap");
  if (thumb) thumb.removeAttribute("src");
  if (meta) meta.textContent = "";
  previewWrap?.classList.add("hidden");
  updateWritingWordCountUI();
}

function clearWritingPhoto() {
  clearWritingAttachment();
}

function clearWritingResultArea() {
  state.writing.lastResult = null;
  state.writing.activeOriginalText = "";
  state.writing.activeHistoryId = "";
  state.writing.chatHistory = [];
  state.writing.pendingTranscription = "";
  const area = el.writeResultArea || document.getElementById("write-result-area");
  if (area) {
    area.innerHTML = "";
    area.classList.add("hidden");
  }
}

function setWritingSubmitting(loading) {
  state.writing.isSubmitting = Boolean(loading);
  if (!el.btnWriteSubmit) return;
  el.btnWriteSubmit.disabled = state.writing.isSubmitting;
  el.btnWriteSubmit.classList.toggle("is-loading", state.writing.isSubmitting);
  if (state.writing.isSubmitting) {
    el.btnWriteSubmit.innerHTML = `${icon("loader", "ui-icon-sm spin-icon")}<span>${escapeHtml(t("write_btn_loading"))}</span>`;
  } else {
    el.btnWriteSubmit.innerHTML = `<span id="write-submit-label">${escapeHtml(t("write_btn_correct"))}</span>`;
    el.writeSubmitLabel = document.getElementById("write-submit-label");
  }
}

function syncWritingViewUI() {
  if (!el.writeInput) return;
  const courseLang = getActiveCourseLang();
  const courseCode = state.course?.idioma_codigo || UI_LANG_META[courseLang]?.tts || "en-GB";
  const courseDisplayName = COURSE_LANG_NAMES[courseLang]?.[getEffectiveUiLang()]
    || getLocalizedCourseName(state.course)
    || courseLang.toUpperCase();

  el.writeInput.setAttribute("lang", courseCode);
  el.writeInput.placeholder = t("write_placeholder", { lang: courseDisplayName });

  if (el.writeTargetPill) {
    el.writeTargetPill.innerHTML = `${courseFlagSvg(courseLang)}<span>${escapeHtml(courseDisplayName)}</span>`;
  }

  syncDiacriticsBar(el.writeDiacriticsBar, el.writeInput, courseCode);

  if (state.writing.photoBase64 && el.writePhotoMeta) {
    el.writePhotoMeta.textContent = t("write_photo_ready", { kb: state.writing.photoKb });
  }

  if (!state.writing.isSubmitting && el.btnWriteSubmit) {
    el.btnWriteSubmit.innerHTML = `<span id="write-submit-label">${escapeHtml(t("write_btn_correct"))}</span>`;
    el.writeSubmitLabel = document.getElementById("write-submit-label");
  }

  updateWritingHistoryButtonUI(courseLang);
  if (state.writing.historyOpen) {
    renderWritingHistoryPanel(courseLang);
  }
  updateWritingWordCountUI();

  if (state.writing.lastResult && state.writing.lastCourseLang === courseLang) {
    renderWritingResult(state.writing.lastResult);
  }
}

function onWritingCourseChanged() {
  const courseLang = getActiveCourseLang();
  if (state.writing.lastCourseLang && state.writing.lastCourseLang !== courseLang) {
    state.writing.lastResult = null;
    state.writing.activeOriginalText = "";
    state.writing.activeHistoryId = "";
    state.writing.chatHistory = [];
    state.writing.historyOpen = false;
    el.writeHistoryPanel?.classList.add("hidden");
    el.btnWriteHistory?.setAttribute("aria-expanded", "false");
    if (el.writeResultArea) {
      el.writeResultArea.innerHTML = "";
      el.writeResultArea.classList.add("hidden");
    }
    clearWritingError();
  }
  state.writing.lastCourseLang = courseLang;
  syncWritingViewUI();
}

function compressImageForGemini(file, maxSide = 1200, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const srcW = img.naturalWidth || img.width || 1;
        const srcH = img.naturalHeight || img.height || 1;
        const scale = Math.min(1, maxSide / Math.max(srcW, srcH));
        const dstW = Math.max(1, Math.round(srcW * scale));
        const dstH = Math.max(1, Math.round(srcH * scale));

        const canvas = document.createElement("canvas");
        canvas.width = dstW;
        canvas.height = dstH;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas context unavailable");
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, dstW, dstH);
        ctx.drawImage(img, 0, 0, dstW, dstH);

        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        const base64 = dataUrl.replace(/^data:image\/jpeg;base64,/, "");
        const kb = Math.max(1, Math.round((base64.length * 3) / 4 / 1024));
        URL.revokeObjectURL(objUrl);
        resolve({ base64, mimeType: "image/jpeg", dataUrl, kb, width: dstW, height: dstH });
      } catch (err) {
        URL.revokeObjectURL(objUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      reject(new Error("Image decode error"));
    };
    img.src = objUrl;
  });
}

function parseGeminiJsonResponse(rawText = "") {
  const stripped = String(rawText || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  let parsed = null;
  try {
    parsed = JSON.parse(stripped);
  } catch {
    const start = stripped.indexOf("{");
    const end = stripped.lastIndexOf("}");
    if (start !== -1 && end > start) {
      parsed = JSON.parse(stripped.slice(start, end + 1));
    } else {
      throw new Error("Invalid JSON response");
    }
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Unexpected JSON structure");
  }

  const normalizeCat = (cat) => {
    const c = String(cat || "").trim().toLowerCase();
    if (c.includes("calqu") || c.includes("calco") || c.includes("kalk")) return "calque";
    if (c.includes("synta") || c.includes("order") || c.includes("slovosled")) return "syntax";
    return "grammar";
  };

  const rawCorrections = Array.isArray(parsed.corrections) ? parsed.corrections : [];
  const corrections = rawCorrections
    .filter(item => item && typeof item === "object" && (item.original || item.fixed || item.explanation))
    .map(item => ({
      category: normalizeCat(item.category),
      original: String(item.original || "").trim(),
      fixed: String(item.fixed || "").trim(),
      explanation: String(item.explanation || "").trim()
    }));

  const rawStrengths = Array.isArray(parsed.strengths) ? parsed.strengths : [];
  const strengths = rawStrengths.map(s => String(s || "").trim()).filter(Boolean);

  const rawTags = Array.isArray(parsed.mistake_tags) ? parsed.mistake_tags : [];
  const mistakeTags = rawTags.map(tag => String(tag || "").trim()).filter(Boolean).slice(0, 4);

  const levelMatch = String(parsed.detected_level || "").toUpperCase().match(/\b(A1|A2|B1|B2|C1|C2)\b/);
  return {
    transcribed_text: String(parsed.transcribed_text || "").trim(),
    detected_level: levelMatch ? levelMatch[1] : (String(parsed.detected_level || "").trim() || "A2"),
    strengths,
    corrections,
    polished_version: String(parsed.polished_version || "").trim(),
    mistake_tags: mistakeTags
  };
}

function buildWritingCorrectionPrompt({
  targetLangCode,
  targetLangName,
  nativeLangCode,
  nativeLangName,
  userLevel,
  recentMistakes,
  userText,
  hasImage
}) {
  const hiddenParams = {
    target_language: `${targetLangCode} (${targetLangName})`,
    native_language: `${nativeLangCode} (${nativeLangName})`,
    user_level: userLevel,
    recent_mistakes: recentMistakes
  };

  const inputSection = hasImage
    ? (userText
      ? `The student attached a handwritten photo AND wrote the following text:\n"""\n${userText}\n"""\nTranscribe the handwritten text in the image into "transcribed_text", and evaluate the complete submission (photo + text).`
      : `The student attached a handwritten photo in ${targetLangName}. First transcribe it accurately into "transcribed_text", then evaluate and polish it.`)
    : `Student text in ${targetLangName}:\n"""\n${userText}\n"""\nThere is no image attached, so set "transcribed_text" to "".`;

  return `You are an encouraging, sharp language tutor for Luilingo.
Hidden pedagogical parameters:
${JSON.stringify(hiddenParams, null, 2)}

Instructions:
1. Write ALL feedback ("strengths" and every "explanation") in natural ${nativeLangName}, addressing the student directly in 2nd person, without heavy linguistic jargon.
2. Keep "transcribed_text", "original", "fixed", and "polished_version" strictly in ${targetLangName}.
3. Level calibration:
   - If "user_level" is "auto", infer the student's real CEFR level ("A1", "A2", "B1", "B2", or "C1") in "detected_level".
   - Otherwise, use "${userLevel}" as the target benchmark in "detected_level".
4. "strengths": give 2 or 3 concrete things the student did well for their level. Check "recent_mistakes": if the student used a structure related to one of those past tags and got it right this time, celebrate that improvement explicitly in "strengths".
5. "corrections": list the most helpful corrections (prioritizing naturalness and real impact). NEVER create a correction just for a missing or extra final period (".") at the end of a sentence. Each "category" MUST be exactly one of: "calque" (literal translation from ${nativeLangName}), "syntax" (word order / phrasing), or "grammar" (conjugation, declension, agreement, articles, diacritics/spelling).
6. "polished_version": rewrite the full text in ${targetLangName} keeping the student's exact voice, tone, and intent, elevating it naturally by one step proportional to "detected_level" (do not turn an A2 diary entry into C2 literature).
7. "mistake_tags": return 2 to 4 short snake_case tags summarizing the main mistakes in this text (e.g. "word_order", "missing_diacritics", "verb_preposition"), or [] if there are no mistakes.
8. Return ONLY strict valid JSON (no markdown fences, no commentary outside JSON) with this exact schema:
{
  "transcribed_text": "",
  "detected_level": "A2",
  "strengths": ["..."],
  "corrections": [
    {
      "category": "calque | syntax | grammar",
      "original": "...",
      "fixed": "...",
      "explanation": "..."
    }
  ],
  "polished_version": "...",
  "mistake_tags": ["..."]
}

${inputSection}`;
}

const WRITING_MODELS_ORDER = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];
const WRITING_HISTORY_MAX = 15;

function extractGeminiCandidateText(data) {
  const cand = data?.candidates?.[0] || {};
  const finishReason = String(cand.finishReason || "").toUpperCase();
  const respParts = Array.isArray(cand?.content?.parts) ? cand.content.parts : [];
  const text = respParts
    .filter(p => p && !p.thought && typeof p.text === "string")
    .map(p => p.text)
    .join("")
    .trim();
  return { text, finishReason };
}

function getWritingProxyUrl(model, forceProxy = false) {
  const m = encodeURIComponent(model || WRITING_MODELS_ORDER[0]);
  if (forceProxy) return `${GEMINI_PROXY_URL}/v1beta/models/${m}:generateContent`;
  return getGeminiUrl(model);
}

async function callWritingGemini({ contents, temperature = 0.35, expectJson = false, rawJson = false, maxOutputTokens = 4096 }) {
  const wantJsonMime = Boolean(expectJson || rawJson);
  const attemptCall = async (model, useMimeType, forceProxy) => {
    const url = getWritingProxyUrl(model, forceProxy);
    const generationConfig = { temperature, maxOutputTokens };
    if (useMimeType) generationConfig.responseMimeType = "application/json";

    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 22000) : null;
    let res;
    try {
      res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents, generationConfig }),
        ...(controller ? { signal: controller.signal } : {})
      });
    } catch (fetchErr) {
      if (fetchErr?.name === "AbortError") {
        const err = new Error("Request timeout (22s)");
        err.status = 504;
        err.detail = "TIMEOUT";
        throw err;
      }
      throw fetchErr;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
    if (!res.ok) {
      let bodySnippet = "";
      try {
        bodySnippet = (await res.text()).slice(0, 180);
      } catch { /* ignore */ }
      const err = new Error(`HTTP ${res.status}${bodySnippet ? `: ${bodySnippet}` : ""}`);
      err.status = res.status;
      err.detail = `HTTP ${res.status}`;
      throw err;
    }

    const data = await res.json();
    const { text, finishReason } = extractGeminiCandidateText(data);
    if (finishReason === "MAX_TOKENS") {
      const err = new Error("Gemini output truncated by MAX_TOKENS");
      err.code = "MAX_TOKENS";
      err.detail = "MAX_TOKENS";
      throw err;
    }
    if (!text) {
      const err = new Error(`Empty model response (finishReason=${finishReason || "none"})`);
      err.status = 502;
      err.detail = finishReason ? `EMPTY:${finishReason}` : "EMPTY";
      throw err;
    }
    if (expectJson) {
      try {
        return parseGeminiJsonResponse(text);
      } catch (parseErr) {
        const err = new Error(`Invalid JSON from ${model}: ${parseErr.message}`);
        err.code = "INVALID_JSON";
        err.detail = "JSON inválido";
        throw err;
      }
    }
    return text;
  };

  let lastErr = null;
  for (const model of WRITING_MODELS_ORDER) {
    try {
      return await attemptCall(model, wantJsonMime, false);
    } catch (err) {
      lastErr = err;
      const hadCustomKey = Boolean((state.aiKey || "").trim());

      // Si había una state.aiKey antigua guardada y falla con 400/403, la limpiamos y reintentamos contra GEMINI_PROXY_URL
      if (hadCustomKey && (err?.status === 400 || err?.status === 403)) {
        state.aiKey = "";
        try { localStorage.removeItem("lc_gemini_key"); } catch { /* ignore */ }
        if (el.aiApiKeyInput) el.aiApiKeyInput.value = "";
        updateAiButtonUI();
        try {
          return await attemptCall(model, wantJsonMime, true);
        } catch (proxyErr) {
          lastErr = proxyErr;
          err = proxyErr;
        }
      }

      // Fallback sin responseMimeType si el endpoint/proxy devuelve 400
      if (wantJsonMime && err?.status === 400) {
        try {
          return await attemptCall(model, false, true);
        } catch (err2) {
          lastErr = err2;
          err = err2;
        }
      }

      // Si falla este modelo, probar el respaldo (gemini-3.8-flash)
      if (
        err?.status === 429 ||
        err?.status === 503 ||
        err?.status === 404 ||
        err?.status === 500 ||
        err?.status === 502 ||
        err?.code === "MAX_TOKENS" ||
        err?.code === "INVALID_JSON"
      ) {
        continue;
      }
      break;
    }
  }
  throw lastErr || new Error("Writing Gemini request failed");
}

async function requestWritingCorrection(parts) {
  return callWritingGemini({
    contents: [{ role: "user", parts }],
    temperature: 0.35,
    expectJson: true,
    maxOutputTokens: 4096
  });
}

function formatWritingError(err) {
  console.error("[Luilingo Write]", err);
  let baseMsg = t("write_err_generic");
  let detail = err?.detail || "";

  if (!navigator.onLine || err instanceof TypeError) {
    baseMsg = t("write_err_network");
    if (!detail) detail = "Network";
  } else if (err?.code === "MAX_TOKENS") {
    baseMsg = t("write_err_max_tokens");
    detail = "MAX_TOKENS";
  } else if (err?.code === "INVALID_JSON") {
    baseMsg = t("write_err_invalid_json");
    detail = "JSON inválido";
  } else if (err?.status === 429) {
    baseMsg = t("write_err_rate_limit");
    detail = "HTTP 429";
  } else if (err?.status === 503) {
    baseMsg = t("write_err_unavailable");
    detail = "HTTP 503";
  } else if (err?.status) {
    detail = `HTTP ${err.status}`;
  } else if (!detail && err?.message) {
    detail = String(err.message).slice(0, 48);
  }

  return detail && !baseMsg.includes(`(${detail})`)
    ? `${baseMsg} (${detail})`
    : baseMsg;
}

// === HISTORIAL LOCAL DE ESCRITURA POR CURSO (MÁX. 15, SIN BASE64) ===
function getWritingHistoryKey(courseLang) {
  const code = String(courseLang || getActiveCourseLang() || "en").slice(0, 2).toLowerCase();
  return `lc_writing_history_${code}`;
}

function loadWritingHistory(courseLang) {
  try {
    const raw = JSON.parse(localStorage.getItem(getWritingHistoryKey(courseLang)) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter(item => item && typeof item === "object" && item.id && item.result).slice(0, WRITING_HISTORY_MAX);
  } catch {
    return [];
  }
}

function persistWritingHistory(courseLang, list) {
  const clean = (Array.isArray(list) ? list : []).slice(0, WRITING_HISTORY_MAX).map(item => ({
    id: String(item.id),
    createdAt: Number(item.createdAt) || Date.now(),
    originalText: String(item.originalText || ""),
    transcribedText: String(item.transcribedText || ""),
    detectedLevel: String(item.detectedLevel || item.result?.detected_level || "A2"),
    result: item.result,
    chatHistory: Array.isArray(item.chatHistory) ? item.chatHistory.slice(-20) : []
  }));
  try {
    localStorage.setItem(getWritingHistoryKey(courseLang), JSON.stringify(clean));
  } catch { /* quota */ }
  return clean;
}

function saveWritingHistoryEntry(courseLang, { originalText, result }) {
  const list = loadWritingHistory(courseLang);
  const entry = {
    id: `wh_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: Date.now(),
    originalText: String(originalText || "").trim(),
    transcribedText: String(result?.transcribed_text || "").trim(),
    detectedLevel: String(result?.detected_level || "A2"),
    result,
    chatHistory: []
  };
  const updated = [entry, ...list].slice(0, WRITING_HISTORY_MAX);
  persistWritingHistory(courseLang, updated);
  updateWritingHistoryButtonUI(courseLang);
  if (state.writing.historyOpen) renderWritingHistoryPanel(courseLang);
  return entry;
}

function updateWritingHistoryChat(courseLang, entryId, chatHistory) {
  if (!entryId) return;
  const list = loadWritingHistory(courseLang);
  const idx = list.findIndex(item => item.id === entryId);
  if (idx === -1) return;
  list[idx].chatHistory = Array.isArray(chatHistory) ? chatHistory.slice(-20) : [];
  persistWritingHistory(courseLang, list);
}

function deleteWritingHistoryEntry(courseLang, entryId) {
  const list = loadWritingHistory(courseLang).filter(item => item.id !== entryId);
  persistWritingHistory(courseLang, list);
  if (state.writing.activeHistoryId === entryId) {
    state.writing.activeHistoryId = "";
  }
  updateWritingHistoryButtonUI(courseLang);
  renderWritingHistoryPanel(courseLang);
}

function formatWritingHistoryDate(ts) {
  const localeMap = { es: "es-ES", en: "en-GB", fr: "fr-FR", cs: "cs-CZ" };
  try {
    return new Intl.DateTimeFormat(localeMap[getEffectiveUiLang()] || "es-ES", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(ts));
  } catch {
    return new Date(ts).toLocaleDateString();
  }
}

function updateWritingHistoryButtonUI(courseLang = getActiveCourseLang()) {
  if (!el.writeHistoryBtnLabel) return;
  const count = loadWritingHistory(courseLang).length;
  el.writeHistoryBtnLabel.textContent = count > 0
    ? `${t("write_history_btn")} (${count})`
    : t("write_history_btn");
}

function openWritingHistoryEntry(entry) {
  if (!entry || !entry.result) return;
  const courseLang = getActiveCourseLang();
  clearWritingError();
  clearWritingPhoto();
  const displaySource = entry.originalText || entry.transcribedText || "";
  if (el.writeInput) el.writeInput.value = displaySource;
  state.writing.lastResult = entry.result;
  state.writing.lastCourseLang = courseLang;
  state.writing.activeOriginalText = displaySource;
  state.writing.activeHistoryId = entry.id;
  state.writing.chatHistory = Array.isArray(entry.chatHistory) ? entry.chatHistory.map(m => ({ ...m })) : [];
  state.writing.historyOpen = false;
  el.writeHistoryPanel?.classList.add("hidden");
  el.btnWriteHistory?.setAttribute("aria-expanded", "false");
  updateWritingWordCountUI();
  renderWritingResult(entry.result);
  el.writeResultArea?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function renderWritingHistoryPanel(courseLang = getActiveCourseLang()) {
  if (!el.writeHistoryPanel) return;
  const list = loadWritingHistory(courseLang);
  if (!list.length) {
    el.writeHistoryPanel.innerHTML = `<p class="write-history-empty">${escapeHtml(t("write_history_empty"))}</p>`;
    return;
  }

  const delLabel = t("write_history_delete");
  el.writeHistoryPanel.innerHTML = list.map(item => {
    const isActive = item.id === state.writing.activeHistoryId;
    const snippet = (item.originalText || item.transcribedText || item.result?.polished_version || "").replace(/\s+/g, " ").trim();
    return `
      <div class="write-history-item ${isActive ? "active" : ""}" data-history-id="${escapeHtml(item.id)}">
        <button type="button" class="write-history-open-btn" data-history-open="${escapeHtml(item.id)}">
          <span class="write-history-meta">
            <span class="write-history-lvl">${escapeHtml(item.detectedLevel || "A2")}</span>
            <span>${escapeHtml(formatWritingHistoryDate(item.createdAt))}</span>
          </span>
          <span class="write-history-snippet">${escapeHtml(snippet)}</span>
        </button>
        <button type="button" class="write-history-del-btn" data-history-del="${escapeHtml(item.id)}" title="${escapeHtml(delLabel)}" aria-label="${escapeHtml(delLabel)}">
          <svg class="ui-icon ui-icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    `;
  }).join("");

  el.writeHistoryPanel.querySelectorAll("[data-history-open]").forEach(btn => {
    btn.addEventListener("click", () => {
      const found = list.find(it => it.id === btn.dataset.historyOpen);
      if (found) openWritingHistoryEntry(found);
    });
  });

  el.writeHistoryPanel.querySelectorAll("[data-history-del]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteWritingHistoryEntry(courseLang, btn.dataset.historyDel);
    });
  });
}

// === MINI-CHAT DE DUDAS RÁPIDAS ===
function formatInlineMarkdown(text = "") {
  let safe = escapeHtml(String(text || ""));
  safe = safe.replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>");
  safe = safe.replace(/(^|[^\w*])\*([^*\n]+?)\*(?=[^\w*]|$)/g, "$1<em>$2</em>");
  return safe;
}

function renderFollowupMarkdown(text = "") {
  const lines = String(text || "").replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  let listItems = [];
  let paraLines = [];

  const flushList = () => {
    if (!listItems.length) return;
    blocks.push(`<ul class="write-followup-list">${listItems.map(li => `<li>${formatInlineMarkdown(li)}</li>`).join("")}</ul>`);
    listItems = [];
  };

  const flushPara = () => {
    if (!paraLines.length) return;
    blocks.push(`<p>${paraLines.map(l => formatInlineMarkdown(l)).join("<br>")}</p>`);
    paraLines = [];
  };

  lines.forEach(rawLine => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList();
      flushPara();
      return;
    }
    const bulletMatch = rawLine.match(/^\s*[*-]\s+(.+)$/);
    if (bulletMatch) {
      flushPara();
      listItems.push(bulletMatch[1].trim());
    } else {
      flushList();
      paraLines.push(trimmed);
    }
  });

  flushList();
  flushPara();
  return blocks.join("");
}

function buildWritingFollowupContents({
  targetLangCode,
  targetLangName,
  nativeLangCode,
  nativeLangName,
  sourceText,
  feedbackJson,
  chatHistory,
  newQuestion
}) {
  const contextPrompt = `You are a concise, helpful language tutor for Luilingo.
Target language being practiced: ${targetLangCode} (${targetLangName}).
Explanation language: ${nativeLangCode} (${nativeLangName}).

Student's original/transcribed text:
"""
${sourceText}
"""

Active correction feedback JSON:
${JSON.stringify(feedbackJson)}

Rules for this follow-up Q&A:
- Answer the student's specific doubt briefly and directly in ${nativeLangName} (2–5 sentences max unless they ask for more examples).
- Stay strictly consistent with the corrections and "polished_version" already shown above; NEVER contradict the temporal context, tense, or facts of the student's text.
- Do NOT re-evaluate the entire text from scratch or repeat the full JSON.
- Give concrete examples in ${targetLangName} when explaining differences between words, word order, prepositions, or more natural alternatives.`;

  const contents = [
    { role: "user", parts: [{ text: contextPrompt }] },
    { role: "model", parts: [{ text: "OK" }] }
  ];

  (chatHistory || []).forEach(turn => {
    if (!turn || !turn.text) return;
    contents.push({
      role: turn.role === "model" ? "model" : "user",
      parts: [{ text: String(turn.text) }]
    });
  });

  contents.push({ role: "user", parts: [{ text: newQuestion }] });
  return contents;
}

function renderWritingFollowupThread() {
  const threadEl = document.getElementById("write-followup-thread");
  if (!threadEl) return;
  threadEl.innerHTML = (state.writing.chatHistory || []).map(msg => {
    const isUser = msg.role === "user";
    const bodyHtml = isUser
      ? `<p>${escapeHtml(msg.text).replace(/\r\n?/g, "\n").replace(/\n/g, "<br>")}</p>`
      : renderFollowupMarkdown(msg.text);
    return `<div class="write-followup-msg ${isUser ? "is-user" : "is-model"}">${bodyHtml}</div>`;
  }).join("");
  threadEl.scrollTop = threadEl.scrollHeight;
}

async function handleWritingFollowupSubmit() {
  if (state.writing.isFollowupLoading || !state.writing.lastResult) return;
  const inputEl = document.getElementById("write-followup-input");
  const sendBtn = document.getElementById("btn-write-followup-send");
  const errEl = document.getElementById("write-followup-error");
  if (!inputEl || !sendBtn) return;

  const question = inputEl.value.trim();
  if (!question) return;

  if (errEl) {
    errEl.textContent = "";
    errEl.classList.add("hidden");
  }

  if (!navigator.onLine) {
    if (errEl) {
      errEl.textContent = formatWritingError(new TypeError("Offline"));
      errEl.classList.remove("hidden");
    }
    return;
  }

  const courseLang = getActiveCourseLang();
  const nativeLang = getEffectiveContentLang();
  const targetLangName = UI_LANG_META[courseLang]?.name || state.course?.idioma_nombre || courseLang;
  const nativeLangName = UI_LANG_META[nativeLang]?.name || "Spanish";
  const sourceText = state.writing.activeOriginalText || state.writing.lastResult.transcribed_text || "";

  const prevHistory = [...(state.writing.chatHistory || [])];
  state.writing.chatHistory.push({ role: "user", text: question });
  inputEl.value = "";
  renderWritingFollowupThread();

  state.writing.isFollowupLoading = true;
  sendBtn.disabled = true;
  sendBtn.innerHTML = `${icon("loader", "ui-icon-xs spin-icon")}<span>${escapeHtml(t("write_followup_thinking"))}</span>`;

  try {
    const contents = buildWritingFollowupContents({
      targetLangCode: courseLang,
      targetLangName,
      nativeLangCode: nativeLang,
      nativeLangName,
      sourceText,
      feedbackJson: state.writing.lastResult,
      chatHistory: prevHistory,
      newQuestion: question
    });
    const reply = await callWritingGemini({
      contents,
      temperature: 0.4,
      expectJson: false,
      maxOutputTokens: 4096
    });
    state.writing.chatHistory.push({ role: "model", text: reply });
    updateWritingHistoryChat(courseLang, state.writing.activeHistoryId, state.writing.chatHistory);
    renderWritingFollowupThread();
  } catch (err) {
    state.writing.chatHistory.pop();
    inputEl.value = question;
    renderWritingFollowupThread();
    if (errEl) {
      errEl.textContent = formatWritingError(err);
      errEl.classList.remove("hidden");
    }
  } finally {
    state.writing.isFollowupLoading = false;
    sendBtn.disabled = false;
    sendBtn.innerHTML = `<span>${escapeHtml(t("write_followup_send"))}</span>`;
  }
}

function getWritingCategoryMeta(cat) {
  if (cat === "calque") return { cls: "write-cat-calque", label: t("write_cat_calque") };
  if (cat === "syntax") return { cls: "write-cat-syntax", label: t("write_cat_syntax") };
  return { cls: "write-cat-grammar", label: t("write_cat_grammar") };
}

function buildWritingCorrectionKey(courseLang, original = "", fixed = "") {
  const normPart = (s) => String(s || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
  const lang = String(courseLang || getActiveCourseLang() || "en").slice(0, 2).toLowerCase();
  return `write::${lang}::${normPart(original)}::${normPart(fixed)}`;
}

function isWritingCorrectionInNotebook(dedupKey) {
  return (state.vocabList || []).some(v => v && (v.key === dedupKey || v.writeKey === dedupKey));
}

function isWritingCorrectionInSRS(dedupKey) {
  return (state.srsCards || []).some(c => c && c.id === dedupKey);
}

function saveWritingCorrectionToNotebook(corr) {
  if (!corr) return { added: false, key: "" };
  const courseLang = getActiveCourseLang();
  const supportLang = getEffectiveContentLang();
  const langCode = state.course?.idioma_codigo || UI_LANG_META[courseLang]?.tts || "en-GB";
  const dedupKey = buildWritingCorrectionKey(courseLang, corr.original, corr.fixed);

  if (isWritingCorrectionInNotebook(dedupKey)) {
    showToast(t("write_toast_notebook_dup"), "info", 1500);
    return { added: false, key: dedupKey };
  }

  const targetPhrase = (corr.fixed || corr.original || "").trim();
  if (!targetPhrase) return { added: false, key: dedupKey };

  const catMeta = getWritingCategoryMeta(corr.category);
  const rawMeaning = (corr.explanation || "").trim();
  const hasRealMeaning = !isPlaceholderNotebookMeaning(rawMeaning, targetPhrase);
  const origDiffers = Boolean(corr.original && normalizeNotebookText(corr.original) !== normalizeNotebookText(targetPhrase));

  state.vocabList.unshift({
    key: dedupKey,
    writeKey: dedupKey,
    idioma: state.course?.idioma_nombre || "",
    langCode,
    palabra: targetPhrase,
    traduccion: hasRealMeaning ? rawMeaning : "",
    translationLang: hasRealMeaning ? supportLang : "",
    translations: hasRealMeaning ? { [supportLang]: rawMeaning } : {},
    ipa: "",
    aprox: "",
    categoria: catMeta.label,
    plural: "",
    genero: "",
    ejemplo: origDiffers ? corr.original.trim() : "",
    ejemplo_es: (origDiffers && hasRealMeaning) ? rawMeaning : "",
    source: "writing"
  });

  saveLanguageState();
  updateBadges();
  renderNotebook();
  showToast(t("write_toast_notebook_ok"), "ok", 1600);
  return { added: true, key: dedupKey };
}

function sendWritingCorrectionToSRS(corr) {
  if (!corr) return { added: false, key: "" };
  const courseLang = getActiveCourseLang();
  const langCode = state.course?.idioma_codigo || UI_LANG_META[courseLang]?.tts || "en-GB";
  const dedupKey = buildWritingCorrectionKey(courseLang, corr.original, corr.fixed);

  if (isWritingCorrectionInSRS(dedupKey)) {
    showToast(t("write_toast_srs_dup"), "info", 1500);
    return { added: false, key: dedupKey };
  }

  const targetPhrase = (corr.fixed || corr.original || "").trim();
  if (!targetPhrase) return { added: false, key: dedupKey };

  const meaning = (corr.explanation || corr.original || "").trim();
  upsertSRSCard({
    id: dedupKey,
    tipo: "frase",
    langCode,
    target: targetPhrase,
    spanish: meaning,
    ipa: "",
    aprox: "",
    ejemplo: targetPhrase,
    ejemplo_es: meaning,
    box: 1,
    dueNow: true
  }, false, true);

  showToast(t("write_toast_srs_ok"), "ok", 1600);
  return { added: true, key: dedupKey };
}

const WRITING_DIFF_MAX_TOKENS = 400;
const NO_SPACE_BEFORE_RE = /^[.,!?;:)\]}»”"’%…]+$/;
const NO_SPACE_AFTER_RE = /^[(\[{«“"¡¿]+$/;

function stripWritingDiacritics(str = "") {
  return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function tokenizeWritingDiff(text = "") {
  const src = String(text || "").trim();
  if (!src) return [];
  const tokens = [];
  let rx;
  try {
    rx = /\p{L}[\p{L}\p{M}\p{N}'’-]*|\p{N}+|[^\p{L}\p{N}\s]/gu;
  } catch {
    rx = /[A-Za-zÀ-ÿ0-9'’-]+|[^\sA-Za-zÀ-ÿ0-9]/g;
  }
  let m;
  while ((m = rx.exec(src)) !== null) {
    const val = m[0];
    const isWord = /[\p{L}\p{N}]/u.test(val);
    tokens.push({ value: val, kind: isWord ? "word" : "punct" });
  }
  return tokens;
}

function joinDiffTokens(tokens = []) {
  let out = "";
  for (let i = 0; i < tokens.length; i++) {
    const val = tokens[i].value;
    if (!out) {
      out = val;
    } else if (NO_SPACE_BEFORE_RE.test(val) || NO_SPACE_AFTER_RE.test(tokens[i - 1].value)) {
      out += val;
    } else {
      out += ` ${val}`;
    }
  }
  return out;
}

function isDiacriticOrCaseOnly(delTokens, insTokens) {
  if (!delTokens.length || delTokens.length !== insTokens.length) return "";
  let hasDiacritic = false;
  let hasCase = false;
  for (let i = 0; i < delTokens.length; i++) {
    const a = delTokens[i];
    const b = insTokens[i];
    if (a.kind !== "word" || b.kind !== "word") return "";
    if (a.value === b.value) continue;
    if (a.value.toLowerCase() === b.value.toLowerCase()) {
      hasCase = true;
      continue;
    }
    if (stripWritingDiacritics(a.value).toLowerCase() === stripWritingDiacritics(b.value).toLowerCase()) {
      hasDiacritic = true;
      continue;
    }
    return "";
  }
  if (hasDiacritic) return "diacritic";
  if (hasCase) return "case";
  return "";
}

function buildWritingDiff(originalText = "", correctedText = "") {
  const origStr = String(originalText || "").trim();
  const corrStr = String(correctedText || "").trim();

  if (!origStr && !corrStr) {
    return { hasChanges: false, isPunctuationOnly: false, usedFallback: false, segments: [], changes: [] };
  }
  const stripTrailingPeriod = (s) => String(s || "").trim().replace(/(?<!\.)\.$/, "").trim();
  const origNoDot = stripTrailingPeriod(origStr);
  const corrNoDot = stripTrailingPeriod(corrStr);

  if (origStr === corrStr || (origNoDot && origNoDot === corrNoDot)) {
    return {
      hasChanges: false,
      isPunctuationOnly: false,
      usedFallback: false,
      segments: [{ type: "equal", orig: corrStr, fixed: corrStr }],
      changes: []
    };
  }
  if (!origStr) {
    const seg = { type: "insert", orig: "", fixed: corrStr };
    return { hasChanges: true, isPunctuationOnly: false, usedFallback: false, segments: [seg], changes: [seg] };
  }
  if (!corrStr) {
    const seg = { type: "delete", orig: origStr, fixed: "" };
    return { hasChanges: true, isPunctuationOnly: false, usedFallback: false, segments: [seg], changes: [seg] };
  }

  const a = tokenizeWritingDiff(origNoDot);
  const b = tokenizeWritingDiff(corrNoDot);
  const m = a.length;
  const n = b.length;

  // Fallback seguro si el texto es muy largo o cambia drásticamente de longitud
  const maxLen = Math.max(m, n);
  const minLen = Math.max(1, Math.min(m, n));
  if (m > WRITING_DIFF_MAX_TOKENS || n > WRITING_DIFF_MAX_TOKENS || (maxLen > 24 && maxLen > minLen * 3.5)) {
    const aWords = a.filter(t => t.kind === "word");
    const bWords = b.filter(t => t.kind === "word");
    const sameWordsExact = aWords.length === bWords.length && aWords.every((w, i) => w.value === bWords[i].value);
    if (sameWordsExact) {
      const seg = { type: "punctuation_only", subkind: "punct", orig: origStr, fixed: corrStr };
      return { hasChanges: true, isPunctuationOnly: true, usedFallback: true, segments: [seg], changes: [seg] };
    }
    const minorKind = isDiacriticOrCaseOnly(aWords, bWords);
    if (minorKind) {
      const seg = { type: "punctuation_only", subkind: minorKind, orig: origStr, fixed: corrStr };
      return { hasChanges: true, isPunctuationOnly: true, usedFallback: true, segments: [seg], changes: [seg] };
    }
    const seg = { type: "replace", orig: origStr, fixed: corrStr };
    return { hasChanges: true, isPunctuationOnly: false, usedFallback: true, segments: [seg], changes: [seg] };
  }

  // Alineación LCS / DP por tokens
  const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1].value === b[j - 1].value) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = dp[i - 1][j] >= dp[i][j - 1] ? dp[i - 1][j] : dp[i][j - 1];
      }
    }
  }

  const rawOps = [];
  let i = m;
  let j = n;
  while (i > 0 && j > 0) {
    if (a[i - 1].value === b[j - 1].value) {
      rawOps.push({ op: "equal", tok: a[i - 1] });
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      rawOps.push({ op: "delete", tok: a[i - 1] });
      i--;
    } else {
      rawOps.push({ op: "insert", tok: b[j - 1] });
      j--;
    }
  }
  while (i > 0) {
    rawOps.push({ op: "delete", tok: a[i - 1] });
    i--;
  }
  while (j > 0) {
    rawOps.push({ op: "insert", tok: b[j - 1] });
    j--;
  }
  rawOps.reverse();

  const segments = [];
  let eqBuf = [];
  let delBuf = [];
  let insBuf = [];

  const flushEq = () => {
    if (!eqBuf.length) return;
    const txt = joinDiffTokens(eqBuf);
    segments.push({ type: "equal", orig: txt, fixed: txt });
    eqBuf = [];
  };

  const flushDiff = () => {
    if (!delBuf.length && !insBuf.length) return;
    const allPunct = [...delBuf, ...insBuf].every(t => t.kind === "punct");
    if (allPunct) {
      segments.push({ type: "punctuation_only", subkind: "punct", orig: joinDiffTokens(delBuf), fixed: joinDiffTokens(insBuf) });
      delBuf = [];
      insBuf = [];
      return;
    }

    // Separa puntuación de apertura/cierre (p. ej. ¿, ¡, !, ?) pegada a un cambio de tildes/palabras
    const leadDel = [];
    const leadIns = [];
    while (delBuf.length && delBuf[0].kind === "punct") leadDel.push(delBuf.shift());
    while (insBuf.length && insBuf[0].kind === "punct") leadIns.push(insBuf.shift());

    const trailDel = [];
    const trailIns = [];
    while (delBuf.length && delBuf[delBuf.length - 1].kind === "punct") trailDel.unshift(delBuf.pop());
    while (insBuf.length && insBuf[insBuf.length - 1].kind === "punct") trailIns.unshift(insBuf.pop());

    if (leadDel.length || leadIns.length) {
      segments.push({
        type: "punctuation_only",
        subkind: "punct",
        orig: joinDiffTokens(leadDel),
        fixed: joinDiffTokens(leadIns)
      });
    }

    if (delBuf.length || insBuf.length) {
      const origTxt = joinDiffTokens(delBuf);
      const fixedTxt = joinDiffTokens(insBuf);
      if (delBuf.length && insBuf.length) {
        const minorKind = isDiacriticOrCaseOnly(delBuf, insBuf);
        if (minorKind) {
          segments.push({ type: "punctuation_only", subkind: minorKind, orig: origTxt, fixed: fixedTxt });
        } else {
          segments.push({ type: "replace", orig: origTxt, fixed: fixedTxt });
        }
      } else if (insBuf.length) {
        segments.push({ type: "insert", orig: "", fixed: fixedTxt });
      } else {
        segments.push({ type: "delete", orig: origTxt, fixed: "" });
      }
    }

    if (trailDel.length || trailIns.length) {
      segments.push({
        type: "punctuation_only",
        subkind: "punct",
        orig: joinDiffTokens(trailDel),
        fixed: joinDiffTokens(trailIns)
      });
    }

    delBuf = [];
    insBuf = [];
  };

  rawOps.forEach(step => {
    if (step.op === "equal") {
      flushDiff();
      eqBuf.push(step.tok);
    } else {
      flushEq();
      if (step.op === "delete") delBuf.push(step.tok);
      else insBuf.push(step.tok);
    }
  });
  flushEq();
  flushDiff();

  // Ignora un punto final (.) añadido o quitado al cierre de la frase
  if (segments.length) {
    const lastSeg = segments[segments.length - 1];
    if (
      lastSeg.type === "punctuation_only" &&
      lastSeg.subkind === "punct" &&
      ((lastSeg.orig === "" && lastSeg.fixed === ".") || (lastSeg.orig === "." && lastSeg.fixed === ""))
    ) {
      if (lastSeg.fixed === ".") {
        segments[segments.length - 1] = { type: "equal", orig: ".", fixed: "." };
      } else {
        segments.pop();
      }
    }
  }

  const changes = segments.filter(s => s.type !== "equal");
  const hasChanges = changes.length > 0;
  const isPunctuationOnly = hasChanges && changes.every(s => s.type === "punctuation_only");

  return { hasChanges, isPunctuationOnly, usedFallback: false, segments, changes };
}

function getWritingMinorNoteLabel(subkind) {
  if (subkind === "diacritic") return t("write_note_diacritic");
  if (subkind === "case") return t("write_note_case");
  return t("write_note_punct");
}

function renderWritingInlineDiffHtml(diff) {
  if (!diff || !diff.segments.length) return "";
  let html = "";
  let prevChar = "";

  diff.segments.forEach(seg => {
    const sample = seg.fixed || seg.orig || "";
    const needsSpace = Boolean(
      html &&
      sample &&
      !NO_SPACE_BEFORE_RE.test(sample[0]) &&
      !NO_SPACE_AFTER_RE.test(prevChar)
    );
    const lead = needsSpace ? " " : "";

    if (seg.type === "equal") {
      html += `${lead}<span class="wd-eq">${escapeHtml(seg.fixed)}</span>`;
      prevChar = seg.fixed.slice(-1);
    } else if (seg.type === "punctuation_only") {
      if (seg.subkind === "punct") {
        const shown = seg.fixed || seg.orig;
        html += `${lead}<span class="wd-punct-add">${escapeHtml(shown)}</span>`;
        prevChar = shown.slice(-1);
      } else {
        html += `${lead}<span class="wd-diacritic-fix" title="${escapeHtml(seg.orig)} → ${escapeHtml(seg.fixed)}">${escapeHtml(seg.fixed)}</span>`;
        prevChar = seg.fixed.slice(-1);
      }
    } else if (seg.type === "replace") {
      html += `${lead}<span class="wd-del-soft">${escapeHtml(seg.orig)}</span> <span class="wd-add">${escapeHtml(seg.fixed)}</span>`;
      prevChar = seg.fixed.slice(-1);
    } else if (seg.type === "insert") {
      html += `${lead}<span class="wd-add">${escapeHtml(seg.fixed)}</span>`;
      prevChar = seg.fixed.slice(-1);
    } else if (seg.type === "delete") {
      html += `${lead}<span class="wd-del-soft">${escapeHtml(seg.orig)}</span>`;
      prevChar = seg.orig.slice(-1);
    }
  });

  return html;
}

function renderWritingChangesListHtml(diff, courseCode) {
  if (!diff || !diff.changes.length) return "";
  return `<div class="write-changes-list">
    ${diff.changes.map(ch => {
      if (ch.type === "punctuation_only") {
        const note = getWritingMinorNoteLabel(ch.subkind);
        if (ch.subkind === "punct") {
          const punctText = ch.orig && ch.fixed
            ? `<span class="wd-punct-add">${escapeHtml(ch.orig)}</span> <span class="write-arrow" aria-hidden="true">→</span> <span class="wd-punct-add">${escapeHtml(ch.fixed)}</span>`
            : `<span class="wd-punct-add">${escapeHtml(ch.fixed || ch.orig)}</span>`;
          return `<span class="write-change-chip is-minor"><span class="write-change-note">${escapeHtml(note)}:</span> ${punctText}</span>`;
        }
        return `<span class="write-change-chip is-minor" lang="${escapeHtml(courseCode)}"><span>${escapeHtml(ch.orig)}</span><span class="write-arrow" aria-hidden="true">→</span><span class="wd-diacritic-fix">${escapeHtml(ch.fixed)}</span><span class="write-change-note">· ${escapeHtml(note)}</span></span>`;
      }
      if (ch.type === "replace") {
        return `<span class="write-change-chip" lang="${escapeHtml(courseCode)}"><span class="wd-del-soft">${escapeHtml(ch.orig)}</span><span class="write-arrow" aria-hidden="true">→</span><span class="wd-add">${escapeHtml(ch.fixed)}</span></span>`;
      }
      if (ch.type === "insert") {
        return `<span class="write-change-chip" lang="${escapeHtml(courseCode)}"><span class="wd-add">+ ${escapeHtml(ch.fixed)}</span></span>`;
      }
      return `<span class="write-change-chip" lang="${escapeHtml(courseCode)}"><span class="wd-del-soft">− ${escapeHtml(ch.orig)}</span></span>`;
    }).join("")}
  </div>`;
}

function renderWritingResult(resData) {
  if (!el.writeResultArea || !resData) return;
  const courseLang = getActiveCourseLang();
  const courseCode = state.course?.idioma_codigo || UI_LANG_META[courseLang]?.tts || "en-GB";

  const transcribedHtml = resData.transcribed_text
    ? `
      <div class="write-res-card">
        <div class="write-res-header">
          <h3 class="write-res-title">${icon("file_text", "ui-icon-sm")}<span>${escapeHtml(t("write_transcribed_title"))}</span></h3>
        </div>
        <p class="write-transcribed-text" lang="${escapeHtml(courseCode)}">${escapeHtml(resData.transcribed_text)}</p>
      </div>
    `
    : "";

  const strengthsHtml = resData.strengths.length
    ? `
      <div class="write-res-card write-strengths-card">
        <div class="write-res-header">
          <h3 class="write-res-title write-strengths-title">${icon("check_circle", "ui-icon-sm")}<span>${escapeHtml(t("write_strengths_title"))}</span></h3>
          <span class="write-level-badge">${escapeHtml(t("write_detected_level", { level: resData.detected_level }))}</span>
        </div>
        <ul class="write-strengths-list">
          ${resData.strengths.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
        </ul>
      </div>
    `
    : `
      <div class="write-res-card">
        <div class="write-res-header">
          <span class="write-level-badge">${escapeHtml(t("write_detected_level", { level: resData.detected_level }))}</span>
        </div>
      </div>
    `;

  const visibleCorrections = (resData.corrections || [])
    .map((c, idx) => ({ c, idx, diff: buildWritingDiff(c.original, c.fixed) }))
    .filter(({ c, diff }) => {
      const orig = String(c.original || "").trim();
      const fixed = String(c.fixed || "").trim();
      if (!diff.hasChanges && orig && fixed && orig !== fixed) return false;
      return true;
    });

  const correctionsBody = visibleCorrections.length
    ? `<div class="write-corrections-list">
        ${visibleCorrections.map(({ c, idx, diff }) => {
          const meta = getWritingCategoryMeta(c.category);
          const dedupKey = buildWritingCorrectionKey(courseLang, c.original, c.fixed);
          const inNb = isWritingCorrectionInNotebook(dedupKey);
          const inSrs = isWritingCorrectionInSRS(dedupKey);
          const minorPill = diff.isPunctuationOnly
            ? `<span class="write-minor-pill">${escapeHtml(getWritingMinorNoteLabel(diff.changes[0]?.subkind))}</span>`
            : (!diff.hasChanges ? `<span class="write-minor-pill">${escapeHtml(t("write_note_style_ok"))}</span>` : "");
          return `
            <div class="write-corr-item">
              <div class="write-corr-top">
                <span class="write-cat-badge ${meta.cls}">${escapeHtml(meta.label)}</span>
                ${minorPill}
              </div>
              ${diff.segments.length ? `
                <div class="write-inline-diff" lang="${escapeHtml(courseCode)}">${renderWritingInlineDiffHtml(diff)}</div>
              ` : ""}
              ${renderWritingChangesListHtml(diff, courseCode)}
              ${c.explanation ? `<p class="write-corr-expl">${escapeHtml(c.explanation)}</p>` : ""}
              ${(c.fixed || c.original) ? `
                <div class="write-corr-actions">
                  <button type="button" class="write-corr-action-btn ${inNb ? "is-saved" : ""}" data-write-save-nb="${idx}">
                    ${icon(inNb ? "check" : "book", "ui-icon-xs")}<span>${escapeHtml(inNb ? t("write_saved_notebook_badge") : t("write_save_notebook"))}</span>
                  </button>
                  <button type="button" class="write-corr-action-btn ${inSrs ? "is-saved" : ""}" data-write-send-srs="${idx}">
                    ${icon(inSrs ? "check" : "layers", "ui-icon-xs")}<span>${escapeHtml(inSrs ? t("write_saved_srs_badge") : t("write_send_srs"))}</span>
                  </button>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>`
    : `<p class="write-no-errors">${escapeHtml(t("write_no_errors"))}</p>`;

  const correctionsHtml = `
    <div class="write-res-card">
      <div class="write-res-header">
        <h3 class="write-res-title">${icon("spark", "ui-icon-sm")}<span>${escapeHtml(t("write_corrections_title"))}</span></h3>
      </div>
      ${correctionsBody}
    </div>
  `;

  const polishedSource = state.writing.activeOriginalText || resData.transcribed_text || "";
  const polishedCorrObj = {
    category: "syntax",
    original: polishedSource,
    fixed: resData.polished_version || "",
    explanation: t("write_polished_title")
  };
  const polishedKey = buildWritingCorrectionKey(courseLang, polishedCorrObj.original, polishedCorrObj.fixed);
  const polishedInNb = isWritingCorrectionInNotebook(polishedKey);
  const polishedInSrs = isWritingCorrectionInSRS(polishedKey);

  const polishedHtml = resData.polished_version
    ? `
      <div class="write-res-card write-polished-card">
        <div class="write-res-header">
          <h3 class="write-res-title">${icon("award", "ui-icon-sm")}<span>${escapeHtml(t("write_polished_title"))}</span></h3>
        </div>
        <p class="write-polished-text" lang="${escapeHtml(courseCode)}">${escapeHtml(resData.polished_version)}</p>
        <div class="write-polished-actions">
          <button type="button" class="pill-btn" data-write-speak="normal" aria-pressed="false">
            ${icon("speaker", "ui-icon-xs")}<span>${escapeHtml(t("btn_listen"))}</span>
          </button>
          <button type="button" class="pill-btn" data-write-speak="slow" aria-pressed="false">
            ${icon("slow", "ui-icon-xs")}<span>${escapeHtml(t("btn_slow"))}</span>
          </button>
          <div class="action-overflow-wrap">
            <button type="button" class="action-overflow-btn" aria-haspopup="menu" aria-expanded="false" aria-label="${escapeHtml(t("more_options"))}" title="${escapeHtml(t("more_options"))}">⋯</button>
            <div class="action-overflow-menu hidden" role="menu">
              <button type="button" class="action-overflow-item" role="menuitem" data-write-copy="1">
                ${icon("copy", "ui-icon-xs")}<span>${escapeHtml(t("write_btn_copy"))}</span>
              </button>
              <button type="button" class="action-overflow-item ${polishedInNb ? "is-saved" : ""}" role="menuitem" data-write-polished-nb="1">
                ${icon(polishedInNb ? "check" : "book", "ui-icon-xs")}<span>${escapeHtml(polishedInNb ? t("talk_saved_nb_label") : t("write_save_notebook"))}</span>
              </button>
              <button type="button" class="action-overflow-item ${polishedInSrs ? "is-saved" : ""}" role="menuitem" data-write-polished-srs="1">
                ${icon(polishedInSrs ? "check" : "layers", "ui-icon-xs")}<span>${escapeHtml(polishedInSrs ? t("talk_saved_srs_label") : t("write_send_srs"))}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `
    : "";

  const followupHtml = `
    <div class="write-res-card write-followup-card">
      <div class="write-res-header">
        <h3 class="write-res-title">${icon("chat", "ui-icon-sm")}<span>${escapeHtml(t("write_followup_title"))}</span></h3>
      </div>
      <p class="write-followup-hint">${escapeHtml(t("write_followup_hint"))}</p>
      <div id="write-followup-thread" class="write-followup-thread" aria-live="polite"></div>
      <div class="write-followup-row">
        <input type="text" id="write-followup-input" class="write-followup-input" autocomplete="off" enterkeyhint="send" placeholder="${escapeHtml(t("write_followup_ph"))}" />
        <button type="button" id="btn-write-followup-send" class="btn-primary write-followup-send">
          <span>${escapeHtml(t("write_followup_send"))}</span>
        </button>
      </div>
      <div id="write-followup-error" class="write-error-banner hidden" role="alert"></div>
    </div>
  `;

  el.writeResultArea.innerHTML = `${transcribedHtml}${strengthsHtml}${correctionsHtml}${polishedHtml}${followupHtml}`;
  el.writeResultArea.classList.remove("hidden");

  renderWritingFollowupThread();

  el.writeResultArea.querySelectorAll("[data-write-save-nb]").forEach(btn => {
    btn.addEventListener("click", () => {
      const corr = resData.corrections[Number(btn.dataset.writeSaveNb)];
      if (!corr) return;
      saveWritingCorrectionToNotebook(corr);
      btn.classList.add("is-saved");
      btn.innerHTML = `${icon("check", "ui-icon-xs")}<span>${escapeHtml(t("write_saved_notebook_badge"))}</span>`;
    });
  });

  el.writeResultArea.querySelectorAll("[data-write-send-srs]").forEach(btn => {
    btn.addEventListener("click", () => {
      const corr = resData.corrections[Number(btn.dataset.writeSendSrs)];
      if (!corr) return;
      sendWritingCorrectionToSRS(corr);
      btn.classList.add("is-saved");
      btn.innerHTML = `${icon("check", "ui-icon-xs")}<span>${escapeHtml(t("write_saved_srs_badge"))}</span>`;
    });
  });

  el.writeResultArea.querySelector("[data-write-polished-nb='1']")?.addEventListener("click", (e) => {
    const btn = e.currentTarget;
    saveWritingCorrectionToNotebook(polishedCorrObj);
    btn.classList.add("is-saved");
    btn.innerHTML = `${icon("check", "ui-icon-xs")}<span>${escapeHtml(t("talk_saved_nb_label"))}</span>`;
    closeAllActionMenus();
  });

  el.writeResultArea.querySelector("[data-write-polished-srs='1']")?.addEventListener("click", (e) => {
    const btn = e.currentTarget;
    sendWritingCorrectionToSRS(polishedCorrObj);
    btn.classList.add("is-saved");
    btn.innerHTML = `${icon("check", "ui-icon-xs")}<span>${escapeHtml(t("talk_saved_srs_label"))}</span>`;
    closeAllActionMenus();
  });

  el.writeResultArea.querySelector("[data-write-speak='normal']")?.addEventListener("click", (e) => {
    speakCustom(resData.polished_version, courseCode, 0.96, e.currentTarget);
  });
  el.writeResultArea.querySelector("[data-write-speak='slow']")?.addEventListener("click", (e) => {
    speakCustom(resData.polished_version, courseCode, TTS_SLOW_RATE, e.currentTarget);
  });
  el.writeResultArea.querySelector("[data-write-copy='1']")?.addEventListener("click", async () => {
    closeAllActionMenus();
    try {
      await navigator.clipboard.writeText(resData.polished_version);
      showToast(t("write_copied"), "ok", 1600);
    } catch {
      showToast(t("write_copied"), "info", 1400);
    }
  });

  const followupInput = document.getElementById("write-followup-input");
  const followupBtn = document.getElementById("btn-write-followup-send");
  followupBtn?.addEventListener("click", handleWritingFollowupSubmit);
  followupInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleWritingFollowupSubmit();
    }
  });
  followupInput?.addEventListener("focus", () => ensureActiveInputVisible(followupInput));
}

async function handleWritingSubmit() {
  if (state.writing.isSubmitting) return;
  clearWritingError();

  const userText = (el.writeInput?.value || "").trim();
  const hasImage = Boolean(state.writing.photoBase64);
  if (!userText && !hasImage) {
    showWritingError(t("write_empty_warn"));
    el.writeInput?.focus();
    return;
  }

  if (!navigator.onLine) {
    showWritingError(formatWritingError(new TypeError("Offline")));
    return;
  }

  // Limpia cualquier adjunto residual si esta corrección es solo texto y vacía el resultado/mini-chat anterior
  if (!hasImage) {
    clearWritingAttachment();
  }
  clearWritingResultArea();

  const courseLang = getActiveCourseLang();
  const nativeLang = getEffectiveContentLang();
  const targetLangName = UI_LANG_META[courseLang]?.name || state.course?.idioma_nombre || courseLang;
  const nativeLangName = UI_LANG_META[nativeLang]?.name || "Spanish";
  const userLevel = el.writeLevelSelect?.value || "auto";
  const recentMistakes = loadRecentWritingMistakes(courseLang);

  const prompt = buildWritingCorrectionPrompt({
    targetLangCode: courseLang,
    targetLangName,
    nativeLangCode: nativeLang,
    nativeLangName,
    userLevel,
    recentMistakes,
    userText,
    hasImage
  });

  const parts = [{ text: prompt }];
  if (hasImage) {
    parts.push({
      inlineData: {
        mimeType: state.writing.photoMime || "image/jpeg",
        data: state.writing.photoBase64
      }
    });
  }

  setWritingSubmitting(true);
  try {
    const result = await requestWritingCorrection(parts);
    if (!hasImage) {
      result.transcribed_text = "";
    }
    const savedEntry = saveWritingHistoryEntry(courseLang, {
      originalText: userText || result.transcribed_text || "",
      result
    });
    state.writing.lastResult = result;
    state.writing.lastCourseLang = courseLang;
    state.writing.activeOriginalText = userText || result.transcribed_text || "";
    state.writing.activeHistoryId = savedEntry.id;
    state.writing.chatHistory = [];
    saveRecentWritingMistakes(courseLang, result.mistake_tags);
    if (hasImage) {
      clearWritingAttachment();
    }
    renderWritingResult(result);
    updateWritingWordCountUI();
    el.writeResultArea?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (err) {
    showWritingError(formatWritingError(err));
  } finally {
    setWritingSubmitting(false);
  }
}

function setupWritingPractice() {
  if (!el.writeInput) return;

  el.writeInput.addEventListener("input", () => {
    clearWritingError();
    updateWritingWordCountUI();
  });

  el.writeInput.addEventListener("focus", () => ensureActiveInputVisible(el.writeInput));

  el.btnWriteHistory?.addEventListener("click", () => {
    state.writing.historyOpen = !state.writing.historyOpen;
    el.writeHistoryPanel?.classList.toggle("hidden", !state.writing.historyOpen);
    el.btnWriteHistory.setAttribute("aria-expanded", state.writing.historyOpen ? "true" : "false");
    if (state.writing.historyOpen) {
      renderWritingHistoryPanel(getActiveCourseLang());
    }
  });

  const handleWritingPhotoFile = async (file) => {
    if (!file) return;
    clearWritingError();
    if (el.writePhotoMeta) el.writePhotoMeta.textContent = t("write_photo_compressing");
    el.writePhotoPreviewWrap?.classList.remove("hidden");
    try {
      const compressed = await compressImageForGemini(file, 1200, 0.75);
      state.writing.photoBase64 = compressed.base64;
      state.writing.photoMime = compressed.mimeType;
      state.writing.photoDataUrl = compressed.dataUrl;
      state.writing.photoKb = compressed.kb;
      if (el.writePhotoThumb) el.writePhotoThumb.src = compressed.dataUrl;
      if (el.writePhotoMeta) el.writePhotoMeta.textContent = t("write_photo_ready", { kb: compressed.kb });
      updateWritingWordCountUI();
    } catch {
      clearWritingAttachment();
      showWritingError(t("write_photo_error"));
    }
  };

  el.btnWriteCamera?.addEventListener("click", () => {
    if (el.writeCameraInput) el.writeCameraInput.value = "";
    el.writeCameraInput?.click();
  });

  el.btnWritePhoto?.addEventListener("click", () => {
    if (el.writePhotoInput) el.writePhotoInput.value = "";
    el.writePhotoInput?.click();
  });

  el.writeCameraInput?.addEventListener("change", (e) => {
    handleWritingPhotoFile(e.target.files?.[0]);
  });

  el.writePhotoInput?.addEventListener("change", (e) => {
    handleWritingPhotoFile(e.target.files?.[0]);
  });

  el.btnWritePhotoRemove?.addEventListener("click", () => {
    clearWritingAttachment();
    clearWritingError();
  });

  el.btnWriteClear?.addEventListener("click", () => {
    if (el.writeInput) el.writeInput.value = "";
    clearWritingAttachment();
    clearWritingResultArea();
    clearWritingError();
    updateWritingWordCountUI();
  });

  el.btnWriteSubmit?.addEventListener("click", handleWritingSubmit);
  syncWritingViewUI();
}

// =========================================================================
// MÓDULO HABLAR / CHAT CON LA IA (MULTI-TURNO + VOZ STT/TTS)
// =========================================================================

const TALK_HISTORY_LIMIT = 30;

const TALK_SCENARIO_PROMPTS = {
  free: "Free everyday conversation about daily life, hobbies, plans, or whatever the student brings up.",
  cafe: "Roleplay at a local café or restaurant: you are a friendly waiter/barista taking orders and chatting briefly.",
  intro: "First meeting / self-introduction: you are a new friendly colleague or neighbor getting to know the student.",
  debate: "Short, friendly opinion exchange on an everyday topic (travel, habits, work, cities, technology): ask for reasons and react naturally."
};

function getTalkStorageKey(courseLang = getActiveCourseLang()) {
  const lang = String(courseLang || "en").slice(0, 2).toLowerCase();
  return `lc_talk_history_${lang}`;
}

function makeTalkMsgId() {
  return `tm_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function normalizeTalkCorrection(rawCorr) {
  if (!rawCorr) return null;
  if (typeof rawCorr === "string") {
    const fixed = rawCorr.trim().slice(0, 600);
    return fixed ? { corrected: fixed, tip: "" } : null;
  }
  if (typeof rawCorr === "object") {
    const fixed = String(rawCorr.corrected || rawCorr.fixed || rawCorr.suggestion || "").trim().slice(0, 600);
    const tip = String(rawCorr.tip || rawCorr.explanation || rawCorr.note || "").trim().slice(0, 400);
    if (fixed || tip) return { corrected: fixed, tip };
  }
  return null;
}

function loadTalkHistory(courseLang = getActiveCourseLang()) {
  const key = getTalkStorageKey(courseLang);
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null");
    if (!raw || typeof raw !== "object") {
      return { scenario: "free", level: "auto", messages: [] };
    }
    const scenario = TALK_SCENARIO_PROMPTS[raw.scenario] ? raw.scenario : "free";
    const level = ["auto", "A1", "A2", "B1", "B2", "C1"].includes(raw.level) ? raw.level : "auto";
    const msgs = Array.isArray(raw.messages)
      ? raw.messages
          .filter(m => m && (m.role === "user" || m.role === "model") && typeof m.text === "string" && m.text.trim() && m.text.trim() !== "[object Object]")
          .slice(-TALK_HISTORY_LIMIT)
          .map((m, idx) => ({
            id: (typeof m.id === "string" && m.id.trim()) ? m.id.trim() : `tm_legacy_${idx}_${Number(m.ts) || 0}`,
            role: m.role,
            text: m.text.trim().slice(0, 2000),
            translation: typeof m.translation === "string" ? m.translation.slice(0, 2000) : "",
            showTranslation: Boolean(m.showTranslation && m.translation),
            correction: normalizeTalkCorrection(m.correction),
            ts: Number(m.ts) || Date.now()
          }))
      : [];
    return { scenario, level, messages: msgs };
  } catch {
    return { scenario: "free", level: "auto", messages: [] };
  }
}

function saveTalkHistory(courseLang = getActiveCourseLang()) {
  const key = getTalkStorageKey(courseLang);
  const trimmed = (state.talk.messages || [])
    .slice(-TALK_HISTORY_LIMIT)
    .map(m => ({
      id: (typeof m.id === "string" && m.id.trim()) ? m.id.trim() : makeTalkMsgId(),
      role: m.role,
      text: String(m.text || "").trim().slice(0, 2000),
      translation: String(m.translation || "").slice(0, 2000),
      showTranslation: Boolean(m.showTranslation && m.translation),
      correction: normalizeTalkCorrection(m.correction),
      ts: Number(m.ts) || Date.now()
    }));
  state.talk.messages = trimmed;
  try {
    localStorage.setItem(key, JSON.stringify({
      scenario: state.talk.scenario || "free",
      level: state.talk.level || "auto",
      messages: trimmed
    }));
  } catch { /* ignore quota */ }
}

function buildTalkPhraseKey(courseLang, text = "") {
  const norm = String(text || "").trim().toLowerCase().replace(/\s+/g, " ");
  const lang = String(courseLang || getActiveCourseLang() || "en").slice(0, 2).toLowerCase();
  return `talk::${lang}::${norm}`;
}

function saveTalkPhraseToNotebook(turn) {
  if (!turn || !turn.text) return { added: false, key: "" };
  const courseLang = getActiveCourseLang();
  const supportLang = getEffectiveContentLang();
  const langCode = state.course?.idioma_codigo || UI_LANG_META[courseLang]?.tts || "en-GB";
  const targetPhrase = String(turn.text || "").trim();
  const dedupKey = buildTalkPhraseKey(courseLang, targetPhrase);

  if (isWritingCorrectionInNotebook(dedupKey)) {
    showToast(t("talk_toast_notebook_dup"), "info", 1500);
    return { added: false, key: dedupKey };
  }

  const rawMeaning = String(turn.translation || "").trim();
  const hasRealMeaning = !isPlaceholderNotebookMeaning(rawMeaning, targetPhrase);
  state.vocabList.unshift({
    key: dedupKey,
    writeKey: dedupKey,
    idioma: state.course?.idioma_nombre || "",
    langCode,
    palabra: targetPhrase,
    traduccion: hasRealMeaning ? rawMeaning : "",
    translationLang: hasRealMeaning ? supportLang : "",
    translations: hasRealMeaning ? { [supportLang]: rawMeaning } : {},
    ipa: "",
    aprox: "",
    categoria: t("tab_talk"),
    plural: "",
    genero: "",
    ejemplo: "",
    ejemplo_es: "",
    source: "talk"
  });

  saveLanguageState();
  updateBadges();
  renderNotebook();
  showToast(t("talk_toast_notebook_ok"), "ok", 1600);
  return { added: true, key: dedupKey };
}

function sendTalkPhraseToSRS(turn) {
  if (!turn || !turn.text) return { added: false, key: "" };
  const courseLang = getActiveCourseLang();
  const langCode = state.course?.idioma_codigo || UI_LANG_META[courseLang]?.tts || "en-GB";
  const targetPhrase = String(turn.text || "").trim();
  const dedupKey = buildTalkPhraseKey(courseLang, targetPhrase);

  if (isWritingCorrectionInSRS(dedupKey)) {
    showToast(t("talk_toast_srs_dup"), "info", 1500);
    return { added: false, key: dedupKey };
  }

  const meaning = String(turn.translation || "").trim() || t("tab_talk");
  upsertSRSCard({
    id: dedupKey,
    tipo: "frase",
    langCode,
    target: targetPhrase,
    spanish: meaning,
    ipa: "",
    aprox: "",
    ejemplo: targetPhrase,
    ejemplo_es: meaning,
    box: 1,
    dueNow: true
  }, false, true);

  saveLanguageState();
  updateBadges();
  showToast(t("talk_toast_srs_ok"), "ok", 1600);
  return { added: true, key: dedupKey };
}

function isTalkSttSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

function getTalkMicLangMeta() {
  const courseLang = getActiveCourseLang();
  const supportLang = getEffectiveContentLang();
  const useSupport = state.talk.micMode === "support" && supportLang && supportLang !== courseLang;
  const code = useSupport ? supportLang : courseLang;
  const bcp47 = useSupport
    ? (UI_LANG_META[supportLang]?.tts || "es-ES")
    : (state.course?.idioma_codigo || UI_LANG_META[courseLang]?.tts || "en-GB");
  return { code, bcp47, isSupport: useSupport };
}

function stopTalkRecognition(isManual = true) {
  if (isManual) state.talk.manualMicStop = true;
  if (state.talk.micRestartTimer) {
    clearTimeout(state.talk.micRestartTimer);
    state.talk.micRestartTimer = null;
  }
  state.talk.micRestartAttempts = 0;
  if (state.talk.recognition) {
    const rec = state.talk.recognition;
    state.talk.recognition = null;
    rec.onend = null;
    rec.onerror = null;
    rec.onresult = null;
    try { rec.stop(); } catch {
      try { rec.abort(); } catch {}
    }
  }
  state.talk.isRecording = false;
  if (el.btnTalkMic) {
    el.btnTalkMic.classList.remove("recording");
    el.btnTalkMic.setAttribute("aria-pressed", "false");
  }
  if (el.talkMicLabel) el.talkMicLabel.textContent = t("talk_mic_start");
  if (el.talkSttStatus && isTalkSttSupported() && !state.talk.micFatalError) {
    el.talkSttStatus.textContent = "";
  }
}

function startTalkRecognitionSession() {
  if (state.talk.manualMicStop || state.talk.micFatalError) return;
  if (document.body.dataset.activeTab !== "talk-view") {
    stopTalkRecognition(true);
    return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    stopTalkRecognition(true);
    return;
  }
  try {
    const rec = new SR();
    const micMeta = getTalkMicLangMeta();
    state.talk.recognition = rec;
    rec.lang = micMeta.bcp47;
    rec.interimResults = true;
    rec.continuous = true;

    let committedText = (el.talkInput?.value || "").trim();

    rec.onstart = () => {
      state.talk.isRecording = true;
      el.btnTalkMic?.classList.add("recording");
      el.btnTalkMic?.setAttribute("aria-pressed", "true");
      if (el.talkMicLabel) el.talkMicLabel.textContent = t("talk_mic_stop");
      if (el.talkSttStatus) el.talkSttStatus.textContent = `${t("talk_stt_listening")} (${micMeta.code.toUpperCase()})`;
    };

    rec.onresult = (e) => {
      let finals = "";
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const piece = e.results[i][0]?.transcript || "";
        if (e.results[i].isFinal) finals += piece;
        else interim += piece;
      }
      if (finals.trim()) {
        state.talk.micRestartAttempts = 0;
        committedText = committedText ? `${committedText} ${finals.trim()}` : finals.trim();
      }
      const combined = interim.trim()
        ? (committedText ? `${committedText} ${interim.trim()}` : interim.trim())
        : committedText;
      if (el.talkInput) el.talkInput.value = combined.trim();
    };

    rec.onerror = (e) => {
      const errCode = String(e?.error || "");
      const fatalErrors = new Set(["not-allowed", "service-not-allowed", "audio-capture", "network"]);
      if (fatalErrors.has(errCode)) {
        state.talk.micFatalError = true;
        state.talk.manualMicStop = true;
        stopTalkRecognition(true);
        if (el.talkSttStatus) {
          el.talkSttStatus.textContent = (errCode === "not-allowed" || errCode === "service-not-allowed")
            ? t("talk_stt_perm_err")
            : `(${errCode})`;
        }
        return;
      }
      if (errCode && errCode !== "aborted" && errCode !== "no-speech") {
        if (el.talkSttStatus) el.talkSttStatus.textContent = `(${errCode})`;
      }
    };

    rec.onend = () => {
      if (state.talk.recognition === rec) state.talk.recognition = null;
      const canAutoRestart =
        !state.talk.manualMicStop &&
        !state.talk.micFatalError &&
        state.talk.isRecording &&
        document.body.dataset.activeTab === "talk-view" &&
        state.talk.micRestartAttempts < 6;

      if (canAutoRestart) {
        const attempt = state.talk.micRestartAttempts++;
        const backoffMs = attempt === 0 ? 250 : (attempt === 1 ? 500 : 900);
        state.talk.micRestartTimer = setTimeout(() => {
          state.talk.micRestartTimer = null;
          startTalkRecognitionSession();
        }, backoffMs);
        return;
      }
      stopTalkRecognition(true);
      el.talkInput?.focus();
    };

    rec.start();
  } catch {
    stopTalkRecognition(true);
  }
}

function toggleTalkMic() {
  if (!isTalkSttSupported()) {
    if (el.talkSttStatus) el.talkSttStatus.textContent = t("talk_stt_unsupported");
    el.talkInput?.focus();
    return;
  }
  if (state.talk.isRecording) {
    stopTalkRecognition(true);
    return;
  }
  stopAllSpeech();
  stopSpeechRecognition();
  state.talk.manualMicStop = false;
  state.talk.micFatalError = false;
  state.talk.micRestartAttempts = 0;
  state.talk.isRecording = true;
  if (el.talkSttStatus) el.talkSttStatus.textContent = "";
  startTalkRecognitionSession();
}

function clearTalkError() {
  if (!el.talkErrorBanner) return;
  el.talkErrorBanner.textContent = "";
  el.talkErrorBanner.classList.add("hidden");
}

function showTalkError(msg) {
  if (!el.talkErrorBanner) return;
  el.talkErrorBanner.textContent = msg;
  el.talkErrorBanner.classList.remove("hidden");
}

function renderTalkMessages() {
  if (!el.talkMessages) return;
  const courseLang = getActiveCourseLang();
  const courseName = getLocalizedCourseName(courseLang, state.course?.idioma_nombre || courseLang.toUpperCase());
  const msgs = state.talk.messages || [];

  if (!msgs.length && !state.talk.isLoading) {
    el.talkMessages.innerHTML = `
      <div class="talk-empty-state">
        <p>${escapeHtml(t("talk_empty_hint", { lang: courseName }))}</p>
        <button id="btn-talk-starter" class="pill-btn talk-starter-btn" type="button">${escapeHtml(t("talk_starter_btn"))}</button>
      </div>
    `;
    el.talkMessages.querySelector("#btn-talk-starter")?.addEventListener("click", () => {
      sendTalkMessage("", true);
    });
    return;
  }

  el.talkMessages.innerHTML = msgs.map((m, idx) => {
    if (m.role === "user") {
      const corr = normalizeTalkCorrection(m.correction);
      const corrHtml = corr
        ? `
          <details class="talk-user-correction">
            <summary>
              <span class="talk-user-correction-label">✏️ ${escapeHtml(t("talk_correction_pill"))}</span>
              ${corr.corrected ? `<span class="talk-user-correction-preview">${escapeHtml(corr.corrected)}</span>` : ""}
              <span class="talk-user-correction-chevron" aria-hidden="true">▾</span>
            </summary>
            <div class="talk-user-correction-body">
              ${corr.corrected ? `<div class="talk-user-correction-fixed">${escapeHtml(corr.corrected)}</div>` : ""}
              ${corr.tip ? `<div class="talk-user-correction-tip">${escapeHtml(corr.tip)}</div>` : ""}
              <div class="talk-user-correction-footer">
                <button class="talk-deep-analyze-btn" type="button" data-talk-act="deep-write" data-idx="${idx}">🔎 ${escapeHtml(t("talk_action_deep_write"))}</button>
              </div>
            </div>
          </details>
        `
        : "";
      return `
        <div class="talk-msg is-user">
          <div class="talk-msg-body">${escapeHtml(m.text)}</div>
          ${corrHtml}
        </div>
      `;
    }
    const dedupKey = buildTalkPhraseKey(courseLang, m.text);
    const inNb = isWritingCorrectionInNotebook(dedupKey);
    const inSrs = isWritingCorrectionInSRS(dedupKey);
    const isTranslating = state.talk.translatingIdx === idx;
    const trLabel = isTranslating
      ? t("talk_action_translating")
      : (m.showTranslation && m.translation ? t("talk_action_hide_tr") : t("talk_action_translate"));

    return `
      <div class="talk-msg is-model" data-talk-idx="${idx}">
        <div class="talk-msg-body">${renderFollowupMarkdown(m.text)}</div>
        ${m.showTranslation && m.translation ? `<div class="talk-msg-translation">${renderFollowupMarkdown(m.translation)}</div>` : ""}
        <div class="talk-msg-actions">
          <button class="talk-action-btn" type="button" data-talk-act="listen" data-idx="${idx}" aria-pressed="false">${escapeHtml(t("talk_action_listen"))}</button>
          <button class="talk-action-btn" type="button" data-talk-act="slow" data-idx="${idx}" aria-pressed="false">${escapeHtml(t("talk_action_slow"))}</button>
          <div class="action-overflow-wrap">
            <button type="button" class="action-overflow-btn" aria-haspopup="menu" aria-expanded="false" aria-label="${escapeHtml(t("more_options"))}" title="${escapeHtml(t("more_options"))}">⋯</button>
            <div class="action-overflow-menu hidden" role="menu">
              <button class="action-overflow-item" type="button" role="menuitem" data-talk-act="translate" data-idx="${idx}" ${isTranslating ? "disabled" : ""}>${escapeHtml(trLabel)}</button>
              <button class="action-overflow-item ${inNb ? "is-saved" : ""}" type="button" role="menuitem" data-talk-act="notebook" data-idx="${idx}">${escapeHtml(inNb ? t("talk_saved_nb_label") : t("talk_action_notebook"))}</button>
              <button class="action-overflow-item ${inSrs ? "is-saved" : ""}" type="button" role="menuitem" data-talk-act="srs" data-idx="${idx}">${escapeHtml(inSrs ? t("talk_saved_srs_label") : t("talk_action_srs"))}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("") + (state.talk.isLoading ? `<div class="talk-typing">${escapeHtml(t("talk_thinking"))}</div>` : "");

  el.talkMessages.scrollTop = el.talkMessages.scrollHeight;
}

function syncTalkViewUI() {
  if (!el.talkMessages) return;
  const courseLang = getActiveCourseLang();
  const courseCode = state.course?.idioma_codigo || UI_LANG_META[courseLang]?.tts || "en-GB";
  const courseName = getLocalizedCourseName(courseLang, state.course?.idioma_nombre || courseLang.toUpperCase());

  if (state.talk.loadedCourseLang !== courseLang) {
    stopTalkRecognition(true);
    stopAllSpeech();
    const loaded = loadTalkHistory(courseLang);
    state.talk.scenario = loaded.scenario;
    state.talk.level = loaded.level;
    state.talk.messages = loaded.messages;
    state.talk.loadedCourseLang = courseLang;
    state.talk.translatingIdx = -1;
    clearTalkError();
  }

  if (el.talkTargetPill) el.talkTargetPill.textContent = `${courseLang.toUpperCase()} · ${courseName}`;
  if (el.talkScenarioSelect) el.talkScenarioSelect.value = state.talk.scenario || "free";
  if (el.talkLevelSelect) el.talkLevelSelect.value = state.talk.level || "auto";
  if (el.btnTalkCorrectToggle) {
    const isOn = state.talk.correctionsEnabled !== false;
    el.btnTalkCorrectToggle.classList.toggle("is-on", isOn);
    el.btnTalkCorrectToggle.setAttribute("aria-pressed", isOn ? "true" : "false");
    el.btnTalkCorrectToggle.textContent = isOn ? t("talk_correct_on") : t("talk_correct_off");
  }
  if (el.talkInput) el.talkInput.placeholder = t("talk_placeholder", { lang: courseName });
  syncDiacriticsBar(el.talkDiacriticsBar, el.talkInput, courseCode);

  const sttOk = isTalkSttSupported();
  if (el.btnTalkMic) el.btnTalkMic.disabled = !sttOk;
  if (el.btnTalkMicLang) {
    const micMeta = getTalkMicLangMeta();
    el.btnTalkMicLang.disabled = !sttOk;
    el.btnTalkMicLang.textContent = `${t("talk_mic_lang_prefix")}: ${micMeta.code.toUpperCase()}`;
  }
  if (el.talkSttStatus && !state.talk.isRecording && !state.talk.micFatalError) {
    el.talkSttStatus.textContent = sttOk ? "" : t("talk_stt_unsupported");
  }

  syncPracticeMenuState();
  renderTalkMessages();
}

function getTalkCorrectionDepthRule(level = "auto") {
  const norm = String(level || "auto").toUpperCase();
  if (norm === "A1" || norm === "A2") {
    return "Correction rigor (A1–A2): Focus ONLY on clear, blocking mistakes (wrong core verb/tense, basic word order, or wrong word that hurts meaning). Keep the corrected version simple and do not nitpick style or advanced phrasing.";
  }
  if (norm === "B1") {
    return "Correction rigor (B1): Correct clear grammar, verb tenses, prepositions, agreement, and obvious direct translations (calques), keeping the corrected version natural and accessible.";
  }
  if (norm === "B2") {
    return "Correction rigor (B2): Correct grammar, verb tenses, prepositions, calques, and noticeably stiff or translated phrasing; suggest a smoother, more natural wording.";
  }
  if (norm === "C1" || norm === "C2") {
    return "Correction rigor (C1): Be thorough on naturalness, idiomatic collocations, register, precision, and cohesion—not only basic grammar. Even if grammatically acceptable, suggest a sharper, more native-sounding wording when a phrase feels flat, imprecise, or calqued.";
  }
  return "Correction rigor (Auto): Match your rigor to the student's apparent level—focus on core mistakes for beginners, and on naturalness/collocations for advanced learners.";
}

function buildTalkSystemInstruction(includeCorrectionJson = false) {
  const courseLang = getActiveCourseLang();
  const supportLang = getEffectiveContentLang();
  const targetName = COURSE_LANG_NAMES[courseLang]?.en || state.course?.idioma_nombre || courseLang;
  const supportName = UI_LANG_META[supportLang]?.name || "Spanish";
  const scenDesc = TALK_SCENARIO_PROMPTS[state.talk.scenario] || TALK_SCENARIO_PROMPTS.free;
  const levelRule = state.talk.level && state.talk.level !== "auto"
    ? `Target CEFR level: ${state.talk.level}. Adapt vocabulary and sentence complexity strictly to ${state.talk.level}.`
    : "Adapt your vocabulary and sentence complexity naturally to match the student's level.";

  if (includeCorrectionJson) {
    const depthRule = getTalkCorrectionDepthRule(state.talk.level);
    return `You are a warm, natural conversation partner and gentle coach in Luilingo practicing ${targetName} (${courseLang}).
Scenario: ${scenDesc}
${levelRule}
Return ONLY valid JSON with this exact schema (no markdown fences, no extra prose):
{
  "reply": "Your natural conversational reply ONLY in ${targetName} (2 to 4 concise sentences, ending with a natural follow-up question).",
  "correction": null OR { "corrected": "More natural/correct version of the student's last message in ${targetName}", "tip": "1 very short, clear explanation in ${supportName} (max 18 words)" }
}
Strict rules for "correction":
- ${depthRule}
- Set "correction" to null if the student's last message already meets that level naturally and accurately.
- Set "correction" to null if the ONLY differences are missing punctuation, capitalization, or minor dictation accent marks (the student may be using voice dictation).
- Only include "correction" for genuine word choice, verb tense/conjugation, preposition, gender/agreement, collocation, register, or unnatural phrasing improvements aligned with the rigor above.
- Never put grammar explanations inside "reply"; keep "reply" 100% natural and conversational in ${targetName}.`;
  }

  return `You are a warm, natural conversation partner in Luilingo practicing ${targetName} (${courseLang}).
Scenario: ${scenDesc}
${levelRule}
Rules:
1. Reply ONLY in natural ${targetName} (2 to 4 concise sentences) and end with a natural follow-up question to keep the conversation flowing.
2. If the student writes in ${supportName} asking how to say something or seems stuck, briefly help them in ${targetName} with a short model phrase they can reuse, keeping the conversation going.
3. Do not output JSON, markdown headings, or long grammar lectures. Be conversational and natural.`;
}

function isOnlyPunctuationOrCaseDiff(a = "", b = "") {
  const stripPunctCase = (s) => String(s || "")
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[¿?¡!.,;:'"«»()\-—–]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const na = stripPunctCase(a);
  const nb = stripPunctCase(b);
  return Boolean(na && na === nb);
}

function parseTalkModelPayload(rawPayload, expectJson = false, originalUserText = "") {
  if (rawPayload == null) return { reply: "", correction: null, diagReason: "empty_payload" };

  const extractStructured = (parsed, fallbackText = "") => {
    const reply = String(parsed?.reply || parsed?.response || parsed?.message || "").trim();
    if (!reply) return { reply: fallbackText, correction: null, diagReason: "missing_reply_field" };

    const normalizedCorr = normalizeTalkCorrection(parsed.correction);
    if (!normalizedCorr) {
      return { reply, correction: null, diagReason: "no_correction_from_model" };
    }
    // Solo descartamos si la corrección es idéntica salvo puntuación/mayúsculas triviales (nunca errores reales como though/thought o taht/that)
    if (
      normalizedCorr.corrected &&
      originalUserText &&
      isOnlyPunctuationOrCaseDiff(normalizedCorr.corrected, originalUserText)
    ) {
      return { reply, correction: null, diagReason: "filtered_punct_only" };
    }
    return { reply, correction: normalizedCorr, diagReason: "ok" };
  };

  if (typeof rawPayload === "object") {
    return extractStructured(rawPayload, "");
  }

  const cleaned = String(rawPayload || "").trim();
  if (!expectJson || !cleaned) {
    return { reply: cleaned, correction: null, diagReason: expectJson ? "empty_text" : "plain_mode" };
  }
  try {
    const stripped = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    const start = stripped.indexOf("{");
    const end = stripped.lastIndexOf("}");
    const jsonSlice = (start >= 0 && end > start) ? stripped.slice(start, end + 1) : stripped;
    return extractStructured(JSON.parse(jsonSlice), cleaned);
  } catch {
    return { reply: cleaned, correction: null, diagReason: "json_parse_fallback" };
  }
}

async function sendTalkMessage(rawText = "", isStarter = false) {
  if (state.talk.isLoading) return;
  const text = String(rawText || "").trim();
  if (!isStarter && !text) return;

  stopTalkRecognition(true);
  stopAllSpeech();
  closeAllActionMenus();
  clearTalkError();

  const courseLang = getActiveCourseLang();
  let userMsgId = "";
  if (!isStarter) {
    userMsgId = makeTalkMsgId();
    state.talk.messages.push({
      id: userMsgId,
      role: "user",
      text,
      translation: "",
      showTranslation: false,
      correction: null,
      ts: Date.now()
    });
    if (el.talkInput) el.talkInput.value = "";
    saveTalkHistory(courseLang);
  }

  state.talk.isLoading = true;
  if (el.btnTalkSend) el.btnTalkSend.disabled = true;
  renderTalkMessages();

  try {
    const wantCorrection = !isStarter && state.talk.correctionsEnabled !== false;
    const sysInstruction = buildTalkSystemInstruction(wantCorrection);
    const recent = state.talk.messages.slice(-14);
    let contents;

    if (wantCorrection) {
      const priorTurns = recent.filter(m => m.id !== userMsgId);
      const transcript = priorTurns.length
        ? priorTurns.map(m => `${m.role === "model" ? "Partner" : "Student"}: ${m.text}`).join("\n")
        : "(Start of conversation)";
      const prompt = `${sysInstruction}

Conversation so far:
${transcript}

Student's latest message (reply to this AND evaluate it for "correction"):
"""
${text}
"""

Respond now with ONLY the JSON object { "reply": "...", "correction": ... }.`;
      contents = [{ role: "user", parts: [{ text: prompt }] }];
    } else if (isStarter) {
      contents = [
        { role: "user", parts: [{ text: `${sysInstruction}\n\nStart the conversation now with a natural greeting and opening question.` }] }
      ];
    } else {
      contents = [
        { role: "user", parts: [{ text: `${sysInstruction}\n\nContinue the conversation below.` }] },
        { role: "model", parts: [{ text: "Understood." }] }
      ];
      recent.forEach(m => {
        const role = m.role === "model" ? "model" : "user";
        const last = contents[contents.length - 1];
        if (last && last.role === role) {
          last.parts[0].text += `\n${m.text}`;
        } else {
          contents.push({ role, parts: [{ text: m.text }] });
        }
      });
    }

    const rawReply = await callWritingGemini({
      contents,
      temperature: wantCorrection ? 0.4 : 0.65,
      expectJson: false,
      rawJson: wantCorrection,
      maxOutputTokens: 1024
    });

    const { reply: cleanReply, correction, diagReason } = parseTalkModelPayload(rawReply, wantCorrection, text);
    if (wantCorrection && !correction) {
      console.info("[Luilingo Talk] Sin corrección aplicada:", {
        diagReason,
        userMsgId,
        rawSnippet: typeof rawReply === "string" ? rawReply.slice(0, 180) : rawReply
      });
    }
    if (userMsgId && correction) {
      const targetMsg = state.talk.messages.find(m => m && m.id === userMsgId);
      if (targetMsg) {
        targetMsg.correction = correction;
      } else {
        console.warn("[Luilingo Talk] No se encontró userMsgId para asociar corrección:", userMsgId);
      }
    }
    if (cleanReply) {
      state.talk.messages.push({
        id: makeTalkMsgId(),
        role: "model",
        text: cleanReply,
        translation: "",
        showTranslation: false,
        correction: null,
        ts: Date.now()
      });
    }
    if (cleanReply || correction) {
      saveTalkHistory(courseLang);
    }
  } catch (err) {
    showTalkError(formatWritingError(err));
  } finally {
    state.talk.isLoading = false;
    if (el.btnTalkSend) el.btnTalkSend.disabled = false;
    renderTalkMessages();
    el.talkInput?.focus();
  }
}

async function translateTalkTurn(idx) {
  const turn = state.talk.messages?.[idx];
  if (!turn || turn.role !== "model") return;

  if (turn.translation) {
    turn.showTranslation = !turn.showTranslation;
    saveTalkHistory(getActiveCourseLang());
    renderTalkMessages();
    return;
  }

  if (state.talk.translatingIdx >= 0) return;
  state.talk.translatingIdx = idx;
  clearTalkError();
  renderTalkMessages();

  try {
    const courseLang = getActiveCourseLang();
    const supportLang = getEffectiveContentLang();
    const targetName = COURSE_LANG_NAMES[courseLang]?.en || courseLang;
    const supportName = UI_LANG_META[supportLang]?.name || "Spanish";
    const prompt = `Translate this ${targetName} message into natural ${supportName} and add 1-2 very short, practical notes on any useful phrase or structure (max 4 lines total, plain markdown with **bold** if helpful):\n"""\n${turn.text}\n"""`;

    const help = await callWritingGemini({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      temperature: 0.25,
      expectJson: false,
      maxOutputTokens: 512
    });

    turn.translation = String(help || "").trim();
    turn.showTranslation = Boolean(turn.translation);
    saveTalkHistory(courseLang);
  } catch (err) {
    showTalkError(formatWritingError(err));
  } finally {
    state.talk.translatingIdx = -1;
    renderTalkMessages();
  }
}

function setupTalkPractice() {
  el.talkScenarioSelect?.addEventListener("change", () => {
    state.talk.scenario = el.talkScenarioSelect.value || "free";
    saveTalkHistory(getActiveCourseLang());
  });

  el.talkLevelSelect?.addEventListener("change", () => {
    state.talk.level = el.talkLevelSelect.value || "auto";
    saveTalkHistory(getActiveCourseLang());
  });

  el.btnTalkCorrectToggle?.addEventListener("click", () => {
    state.talk.correctionsEnabled = !(state.talk.correctionsEnabled !== false);
    localStorage.setItem("lc_talk_corrections", state.talk.correctionsEnabled ? "1" : "0");
    syncTalkViewUI();
  });

  el.btnTalkClear?.addEventListener("click", () => {
    stopTalkRecognition(true);
    stopAllSpeech();
    closeAllActionMenus();
    clearTalkError();
    state.talk.messages = [];
    state.talk.translatingIdx = -1;
    saveTalkHistory(getActiveCourseLang());
    renderTalkMessages();
    showToast(t("talk_toast_cleared"), "info", 1400);
  });

  el.btnTalkMic?.addEventListener("click", toggleTalkMic);

  el.btnTalkMicLang?.addEventListener("click", () => {
    stopTalkRecognition(true);
    state.talk.micMode = state.talk.micMode === "support" ? "target" : "support";
    syncTalkViewUI();
  });

  el.btnTalkSend?.addEventListener("click", () => {
    sendTalkMessage(el.talkInput?.value || "", false);
  });

  el.talkInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendTalkMessage(el.talkInput?.value || "", false);
    }
  });

  el.talkMessages?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-talk-act]");
    if (!btn) return;
    const act = btn.dataset.talkAct;
    const idx = Number(btn.dataset.idx);
    const turn = state.talk.messages?.[idx];
    if (!turn) return;
    const courseLang = getActiveCourseLang();
    const courseCode = state.course?.idioma_codigo || UI_LANG_META[courseLang]?.tts || "en-GB";

    if (act === "listen") {
      speakCustom(turn.text, courseCode, 0.94, btn);
    } else if (act === "slow") {
      speakCustom(turn.text, courseCode, TTS_SLOW_RATE, btn);
    } else if (act === "translate") {
      closeAllActionMenus();
      translateTalkTurn(idx);
    } else if (act === "notebook") {
      closeAllActionMenus();
      saveTalkPhraseToNotebook(turn);
      renderTalkMessages();
    } else if (act === "srs") {
      closeAllActionMenus();
      sendTalkPhraseToSRS(turn);
      renderTalkMessages();
    } else if (act === "deep-write") {
      closeAllActionMenus();
      sendTalkTurnToWrite(turn);
    }
  });

  syncTalkViewUI();
}

function sendTalkTurnToWrite(turn) {
  const sourceText = String(turn?.text || "").trim();
  if (!sourceText) return;
  activateMainTab("write-view");
  clearWritingAttachment();
  clearWritingResultArea();
  clearWritingError();
  if (el.writeLevelSelect) {
    const desiredLevel = state.talk.level || "auto";
    const hasOpt = Array.from(el.writeLevelSelect.options || []).some(o => o.value === desiredLevel);
    el.writeLevelSelect.value = hasOpt ? desiredLevel : "auto";
  }
  if (el.writeInput) {
    el.writeInput.value = sourceText;
    updateWritingWordCountUI();
    el.writeInput.focus();
  }
  const writeView = document.getElementById("write-view");
  if (writeView && typeof writeView.scrollIntoView === "function") {
    writeView.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}