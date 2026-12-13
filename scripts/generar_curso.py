#!/usr/bin/env python3
"""
Generador modular de cursos offline para LinguaCore.
Crea unidades u1.json ... u100.json siguiendo una progresión de 8 etapas (~1.500 palabras)
y reconstruye automáticamente idiomas/<lang>/index.json y idiomas/cursos.json.
"""

import argparse
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
IDIOMAS_DIR = ROOT_DIR / "idiomas"

# Configuración específica por idioma (añade aquí cualquier idioma nuevo en el futuro)
IDIOMAS_CONFIG = {
    "en": {
        "id": "en",
        "nombre": "Inglés",
        "bandera": "🇬🇧",
        "codigo": "en-GB",
        "objetivo_palabras": 1500,
        "notas_idioma": "El inglés no tiene género gramatical en sustantivos, el sujeto es obligatorio (I, he, it...) y usa auxiliares (do/does/did) para negar y preguntar.",
        "reglas_motor": {
            "sujeto_obligatorio": True,
            "detectar_tiempos_en": True,
            "contracciones": {
                "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is",
                "it's": "it is", "we're": "we are", "they're": "they are",
                "don't": "do not", "doesn't": "does not", "didn't": "did not",
                "can't": "cannot", "won't": "will not", "isn't": "is not", "aren't": "are not"
            },
            "pronombres": ["i", "you", "he", "she", "it", "we", "they"],
            "articulos": ["a", "an", "the"],
            "preposiciones": ["to", "in", "on", "at", "for", "of", "with", "from"]
        }
    }
}

ETAPAS_META = {
    1: ("Etapa 1: Primer contacto y ser/estar", "#8b5cf6"),
    2: ("Etapa 2: Cosas, género, cantidad y posesión", "#10b981"),
    3: ("Etapa 3: Verbos motor y polaridad", "#0ea5e9"),
    4: ("Etapa 4: Personas, lugar y rutina", "#3b82f6"),
    5: ("Etapa 5: Vida práctica, modales y preguntas", "#f59e0b"),
    6: ("Etapa 6: Tiempo: pasado y futuro", "#6366f1"),
    7: ("Etapa 7: Cohesión, hipótesis y matices", "#ec4899"),
    8: ("Etapa 8: Fluidez y registro nativo", "#14b8a6"),
}

# Temario maestro de 100 unidades: (num_unidad, etapa, titulo, foco_gramatical_y_lexico)
TEMARIO_100 = [
    # ETAPA 1 (U1-U8): Sin charlas, sin auxiliares complejos
    (1, 1, "Saludos, cortesía y sí/no", "Primeros sonidos, saludar, despedirse, dar gracias, disculparse, sí/no y cortesía esencial."),
    (2, 1, "Yo, tú y el verbo ser/estar", "Pronombres yo/tú y presente afirmativo de ser/estar para presentarse y decir origen."),
    (3, 1, "Esto, eso, aquí y allí", "Señaladores básicos y verbo ser/estar en 3ª persona singular para identificar objetos y lugares."),
    (4, 1, "Estados y sensaciones", "Adjetivos de estado físico y emocional (cansado, bien, ocupado, listo, feliz, enfermo)."),
    (5, 1, "Cualidades cotidianas", "Pares de adjetivos frecuentes (grande/pequeño, nuevo/viejo, bueno/malo, fácil/difícil)."),
    (6, 1, "Clima, momento y ambiente", "Expresar tiempo atmosférico básico y momentos (frío, calor, lluvia, sol, día, noche)."),
    (7, 1, "Negar con ser/estar", "Primera negación simple con ser/estar (no soy, no estoy, no es) reutilizando adjetivos previos."),
    (8, 1, "Preguntar con ser/estar", "Preguntas simples de sí/no con ser/estar y respuestas cortas naturales."),

    # ETAPA 2 (U9-U18): Sustantivos, artículos, género, plurales y posesivos
    (9, 2, "Bebidas, comida básica y artículos", "Sustantivos esenciales de comida/bebida y uso del artículo indefinido (un/una) o su equivalencia."),
    (10, 2, "Objetos del entorno y artículo definido", "Objetos cotidianos (casa, mesa, puerta, calle, coche, teléfono, llave) y artículo definido."),
    (11, 2, "Números del 1 al 10 y cantidad", "Contar del 1 al 10 y cuantificadores básicos (uno, dos, mucho, poco, todo)."),
    (12, 2, "Plurales regulares", "Formación del plural regular en sustantivos y concordancia básica con números."),
    (13, 2, "Personas, familia y género", "Vocabulario de personas y familia (hombre, mujer, amigo, madre, padre, hermano) y género."),
    (14, 2, "Plurales irregulares y colectivos", "Plurales irregulares de altísima frecuencia (personas/gente, niños, hombres, mujeres)."),
    (15, 2, "Posesivos básicos", "Expresar pertenencia (mi, tu, su, nuestro) con familia y objetos del día a día."),
    (16, 2, "Colores, precio y posición de adjetivos", "Colores principales, caro/barato, rápido/lento y colocación natural del adjetivo."),
    (17, 2, "Números hasta 100 y dinero", "Decenas, precios, pagar, cuenta, dinero y cantidades cotidianas."),
    (18, 2, "Consolidación de objetos y cantidad", "Recombinación intensiva de género, plurales, posesivos y descripciones."),

    # ETAPA 3 (U19-U30): Verbos motor en presente (polaridad separada)
    (19, 3, "Querer y necesitar (afirmativo)", "Construir frases SVO afirmativas con los verbos querer y necesitar + sustantivos conocidos."),
    (20, 3, "Tener y haber/existir", "Expresar posesión (tener) y existencia (hay) con tiempo, dinero y objetos."),
    (21, 3, "Gustar y preferir", "Expresar preferencias personales y gustos cotidianos."),
    (22, 3, "Negación de verbos en presente", "Negar verbos de acción en presente (yo/tú) sin calcos del español."),
    (23, 3, "Preguntas de sí/no con verbos", "Transformar afirmaciones en preguntas directas con verbos en presente."),
    (24, 3, "Conectores de coordinación", "Unir ideas con y, o, pero y también en frases compuestas."),
    (25, 3, "Comer, beber, comprar y pagar", "Verbos de consumo diario en tiendas y bares."),
    (26, 3, "Ir, venir, salir y volver", "Verbos de movimiento frecuentes y direcciones básicas."),
    (27, 3, "Saber, entender, hablar y leer", "Verbos de comunicación, estudio e idioma."),
    (28, 3, "Hacer, trabajar, estudiar y vivir", "Verbos de actividad y rutina principal."),
    (29, 3, "Ver, escuchar, dar, tomar y usar", "Verbos transitivos de altísima frecuencia cotidiana."),
    (30, 3, "Recombinación de verbos motor", "Mezcla fluida de verbos afirmativos, negativos y preguntas en micro-diálogo."),

    # ETAPA 4 (U31-U44): Personas, espacio, tiempo y rutinas (charlas 3 turnos)
    (31, 4, "Tercera persona: él y ella", "Conjugación en 3ª persona singular con verbos regulares e irregulares clave."),
    (32, 4, "Nosotros y ellos", "Conjugación en plural y acciones en grupo."),
    (33, 4, "Negar y preguntar en 3ª persona", "Auxiliares y concordancia al negar o preguntar sobre él/ella/ellos."),
    (34, 4, "Pronombres objeto", "Uso de me, te, lo, la, nos, les después de verbo y preposición."),
    (35, 4, "Preposiciones de lugar", "Ubicar cosas y personas (en, sobre, debajo, cerca, lejos, entre, delante, detrás)."),
    (36, 4, "Preposiciones de dirección y compañía", "Usar a/hacia, de/desde, con, sin y para en frases de movimiento."),
    (37, 4, "La ciudad y lugares clave", "Estación, tienda, oficina, universidad, hospital, banco, parque y calle."),
    (38, 4, "Días de la semana y partes del día", "Lunes a domingo, mañana, tarde, noche, fin de semana."),
    (39, 4, "Horas, puntualidad y momentos", "Decir la hora, temprano, tarde, ahora, hoy, mañana."),
    (40, 4, "Frecuencia y hábitos diarios", "Adverbios de frecuencia (siempre, a menudo, a veces, nunca, cada día) y su posición."),
    (41, 4, "Causa y consecuencia: porque y así que", "Justificar acciones y expresar consecuencias lógicas."),
    (42, 4, "La casa y las habitaciones", "Vocabulario del hogar, habitaciones y tareas cotidianas."),
    (43, 4, "Tiempo libre, deporte y aficiones", "Hablar de hobbies, gimnasio, música, paseos y planes con amigos."),
    (44, 4, "Charla y rutina completa", "Integración de personas, horarios, lugares y conectores causales."),

    # ETAPA 5 (U45-U58): Vida práctica, modales y preguntas abiertas
    (45, 5, "Poder: habilidad y permiso", "Verbo modal poder en afirmativo, negativo y peticiones."),
    (46, 5, "Deber y tener que: obligación", "Expresar obligaciones, normas y necesidad urgente."),
    (47, 5, "Consejo y peticiones educadas", "Uso de debería, me gustaría y fórmulas amables de petición."),
    (48, 5, "Preguntas abiertas I: qué, quién, cuál", "Formular preguntas de información concreta sobre personas y cosas."),
    (49, 5, "Preguntas abiertas II: dónde, cuándo, cuánto", "Preguntar por lugares, momentos, precios y cantidades."),
    (50, 5, "Preguntas abiertas III: por qué y cómo", "Pedir explicaciones, motivos y maneras de hacer algo."),
    (51, 5, "Comparativos de superioridad e igualdad", "Comparar dos cosas o personas (más que, menos que, mejor, peor, tan como)."),
    (52, 5, "Superlativos y grado", "Expresar extremos (el más, el mejor) e intensificadores (muy, demasiado, bastante)."),
    (53, 5, "Restaurante y comida fuera", "Pedir platos, explicar preferencias/alergias y pedir la cuenta."),
    (54, 5, "Compras, ropa y tallas", "Comprar ropa, tallas, probarse cosas y preguntar precios."),
    (55, 5, "Transporte y moverse por la ciudad", "Tren, autobús, billetes, paradas, girar, seguir recto y horarios."),
    (56, 5, "Salud, cuerpo y farmacia", "Partes del cuerpo, síntomas básicos y pedir ayuda médica."),
    (57, 5, "Estudios, trabajo y tecnología", "Ordenador, correo, examen, proyecto, reunión y problemas técnicos básicos."),
    (58, 5, "Supervivencia práctica diaria", "Escenas combinadas de compras, transporte, restaurantes y modales."),

    # ETAPA 6 (U59-U74): Pasado, progreso y futuro
    (59, 6, "Pasado de ser y estar", "Describir estados, lugares y situaciones en pasado."),
    (60, 6, "Pasado simple regular", "Formación del pasado regular en afirmaciones y pronunciación final."),
    (61, 6, "Pasado irregular esencial I", "Pasado de verbos nucleares (ir, tener, hacer, decir, ver)."),
    (62, 6, "Pasado irregular esencial II", "Pasado de verbos cotidianos (venir, dar, tomar, saber, comer, beber, encontrar)."),
    (63, 6, "Negar y preguntar en pasado", "Construir negativas y preguntas en pasado manteniendo el verbo correcto."),
    (64, 6, "Marcadores temporales de pasado", "Ayer, anoche, la semana pasada, hace unos días, el año pasado."),
    (65, 6, "Acciones en progreso ahora mismo", "Presente continuo / gerundio para describir qué ocurre en este instante."),
    (66, 6, "Hábito vs. momento actual", "Contrastar presente simple (rutina) frente a acción en progreso."),
    (67, 6, "Contexto en pasado (mientras...)", "Combinar acción en curso en pasado con acción puntual."),
    (68, 6, "Futuro de planes e intenciones", "Expresar planes ya decididos (voy a...) y agenda próxima."),
    (69, 6, "Futuro de decisiones y predicciones", "Decisiones espontáneas, promesas y predicciones futuras."),
    (70, 6, "Organizar citas y viajes", "Acordar día, hora, lugar y planes de viaje con otras personas."),
    (71, 6, "Secuencia narrativa", "Ordenar historias con primero, luego, después, antes y al final."),
    (72, 6, "Contar un viaje o fin de semana", "Relatar experiencias pasadas encadenando varios hechos."),
    (73, 6, "Biografía y cambios personales", "Nacer, crecer, mudarse, estudiar, empezar y terminar etapas."),
    (74, 6, "Control de tiempos verbales", "Transformaciones fluidas entre pasado, presente y futuro."),

    # ETAPA 7 (U75-U88): Cohesión, hipótesis y matices
    (75, 7, "Experiencias conectadas al presente", "Hablar de experiencias vitales (nunca, ya, todavía, alguna vez)."),
    (76, 7, "Duración y origen temporal", "Expresar desde cuándo y durante cuánto tiempo ocurre algo."),
    (77, 7, "Contraste y concesión (aunque / sin embargo)", "Unir ideas opuestas con aunque, sin embargo y a pesar de."),
    (78, 7, "Condicional real (si + presente)", "Expresar condiciones probables, consecuencias y advertencias."),
    (79, 7, "Condicional hipotético", "Imaginar escenarios irreales, deseos y consejos (si yo fuera...)."),
    (80, 7, "Oraciones relativas", "Describir personas, objetos y lugares con que, quien y donde."),
    (81, 7, "Opinión, acuerdo y desacuerdo", "Expresar postura personal, matizar y debatir con educación."),
    (82, 7, "Probabilidad y deducción", "Expresar duda o certeza (quizás, probablemente, debe de ser, puede que)."),
    (83, 7, "Estilo indirecto cotidiano", "Contar lo que dijo o preguntó otra persona."),
    (84, 7, "Voz pasiva funcional", "Hablar de procesos, materiales y hechos donde importa la acción."),
    (85, 7, "Emociones y relaciones personales", "Matices emocionales, amistad, confianza y conflictos cotidianos."),
    (86, 7, "Actualidad, sociedad y entorno", "Noticias generales, ciudad, medio ambiente y vida pública."),
    (87, 7, "Cultura, cine, libros y reseñas", "Recomendar y criticar películas, series, música o libros."),
    (88, 7, "Argumentación cohesionada", "Unir causa, contraste, condición y opinión en un mismo discurso."),

    # ETAPA 8 (U89-U100): Fluidez y registro nativo
    (89, 8, "Verbos compuestos de rutina y movimiento", "Phrasal verbs o verbos prefijados esenciales del día a día."),
    (90, 8, "Verbos compuestos de trabajo y comunicación", "Expresiones verbales frecuentes en proyectos, llamadas y estudio."),
    (91, 8, "Colocaciones naturales clave", "Combinaciones fijas de verbo + sustantivo que evitan calcos literales."),
    (92, 8, "Registro formal vs. coloquial", "Adaptar la misma idea para un amigo o para un contexto profesional."),
    (93, 8, "Marcadores discursivos nativos", "Usar de hecho, por cierto, en realidad, o sea y bueno con soltura."),
    (94, 8, "Énfasis, matices y ritmo hablado", "Suavizar afirmaciones, enfatizar ideas y sonar menos robótico."),
    (95, 8, "Resolver imprevistos y reclamaciones", "Gestionar retrasos, errores en pedidos y malentendidos con tacto."),
    (96, 8, "Entrevistas y presentaciones breves", "Hablar de tus objetivos, experiencia y puntos fuertes."),
    (97, 8, "Tecnología, ciencia y tendencias", "Vocabulario moderno sobre software, internet e innovación."),
    (98, 8, "Vivienda, trámites y vida práctica", "Alquiler, contratos, bancos y gestiones administrativas."),
    (99, 8, "Expresiones idiomáticas de alta frecuencia", "Modismos cotidianos que los nativos usan constantemente."),
    (100, 8, "Síntesis global y fluidez libre", "Integración abierta de tiempos, matices y registro natural.")
]


def llamar_gemini(api_key: str, modelo: str, prompt: str) -> dict:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{modelo}:generateContent?key={api_key}"
    payload = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseMimeType": "application/json",
            "temperature": 0.35
        }
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST"
    )
    with urllib.request.urlopen(req, timeout=90) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    raw_text = data["candidates"][0]["content"]["parts"][0]["text"]
    cleaned = re.sub(r"^```json\s*|\s*```$", "", raw_text.strip())
    return json.loads(cleaned)


def cargar_vocabulario_previo(lang_dir: Path, hasta_unidad: int) -> list[str]:
    conocidas = []
    vistas = set()
    for n in range(1, hasta_unidad):
        ufile = lang_dir / f"u{n}.json"
        if not ufile.exists():
            continue
        try:
            u = json.loads(ufile.read_text(encoding="utf-8"))
            for v in u.get("vocabulario", []):
                w = (v.get("palabra") or "").strip()
                if w and w.lower() not in vistas:
                    vistas.add(w.lower())
                    conocidas.append(f"{w} ({v.get('traduccion', '')})")
        except Exception:
            pass
    return conocidas


def construir_prompt_unidad(cfg: dict, num: int, etapa: int, titulo: str, foco: str, prev_vocab: list[str]) -> str:
    etapa_titulo, color = ETAPAS_META[etapa]
    permite_transform = etapa >= 2
    permite_charla = etapa >= 4
    permite_micro_charla = (etapa == 3 and num >= 26)

    # Limitar lista de contexto para mantener el prompt ágil (últimas 180 palabras + primeras 40)
    if len(prev_vocab) > 220:
        vocab_ctx = prev_vocab[:40] + ["..."] + prev_vocab[-180:]
    else:
        vocab_ctx = prev_vocab

    reglas_etapa = []
    if etapa == 1:
        reglas_etapa.append("- NIVEL CERO ABSOLUTO: frases muy cortas (2 a 5 palabras). NO metas nodos de conversación ni transformaciones complejas.")
        reglas_etapa.append("- Crea 3 nodos de tipo 'ejercicios' que introduzcan 4 palabras nuevas cada uno (12 palabras en total) usando intro_concepto, oido_concepto, hueco_activo, traduccion_lectura y pronunciacion.")
    elif etapa == 2:
        reglas_etapa.append("- Nivel inicial-bajo: frases de 3 a 6 palabras. Incluye 3 transformaciones sencillas de singular/plural, género o artículos.")
        reglas_etapa.append("- Crea 3 nodos de tipo 'ejercicios' (12-14 palabras nuevas repartidas en bloques de 4) combinando intro_concepto, oido_concepto, transformacion, hueco_activo y pronunciacion. SIN nodo de conversación todavía.")
    elif etapa == 3:
        reglas_etapa.append("- Nivel base combinatorio: separa bien la polaridad según el foco de la unidad. Incluye 3 transformaciones y 1 ráfaga de recombinación de 3 pasos.")
        if permite_micro_charla:
            reglas_etapa.append("- Crea 3 nodos de 'ejercicios' + 1 nodo corto de 'conversacion' (2 misiones muy simples).")
        else:
            reglas_etapa.append("- Crea 3 nodos de 'ejercicios' (sin conversación libre aún).")
    else:
        reglas_etapa.append("- Nivel progresivo completo: combina vocabulario nuevo (12-15 palabras) con palabras ya conocidas en frases realistas.")
        reglas_etapa.append("- Incluye 3-4 transformaciones gramaticales claras, 1 ráfaga de 3 pasos, dictado, lectura, pronunciación y producción libre.")
        reglas_etapa.append("- Crea 3 nodos de 'ejercicios' + 1 nodo final de 'conversacion' con 3 misiones concretas y 3 turnos_locales offline.")

    return f"""Eres un diseñador curricular experto en adquisición de segundas lenguas para hispanohablantes.
Genera el JSON completo de la Unidad {num} (de 100) del curso de {cfg['nombre']} ({cfg['codigo']}).

CONTEXTO DE LA UNIDAD:
- Etapa: {etapa_titulo}
- Título: Unidad {num}: {titulo}
- Foco pedagógico único: {foco}
- Notas del idioma: {cfg['notas_idioma']}
- Palabras que el alumno YA CONOCE (NO las pongas como palabras nuevas en "vocabulario", pero SÍ reutilízalas en ejemplos y ejercicios):
  {', '.join(vocab_ctx) if vocab_ctx else 'NINGUNA (esta es la Unidad 1 desde cero absoluto).'}

REGLAS ESTRICTAS DE ESTA ETAPA:
{chr(10).join(reglas_etapa)}
- NATURALIDAD OBLIGATORIA: Todas las frases en {cfg['nombre']} deben ser 100 % gramaticales y reales (PROHIBIDO inventar "I am name", "No, hi.", "Yes, hello." o "Hello, please."). Si hace falta una palabra puente mínima ("my", "a", "is") para que el ejemplo sea natural, úsala.
- NUNCA escribas notas meta entre paréntesis en las traducciones al español (como "(primitivo)" o "(literal)").
- Cuando expliques el verbo "to be" (am/is/are), indica siempre que significa tanto "ser" como "estar", nunca solo uno de los dos.
- En "oido_concepto", deja siempre "icono": "" en todas las opciones. En "traduccion_lectura", deja "version_nativa": "" y añade 2-3 "soluciones_alternativas" en español. En "hueco_activo", incluye sinónimos naturales en "soluciones_alternativas" (ej. "thank you" si el objetivo es "thanks") y pon la frase completa en "solucion".
- Regla de oro: UNA sola fricción gramatical nueva en esta unidad. Nada de vocabulario decorativo inútil; prioriza palabras de altísima frecuencia combinables entre sí.
- Doble fonética OBLIGATORIA en cada palabra de "vocabulario" y en cada "intro_concepto": "ipa" (transcripción AFI entre barras) y "aprox" (aproximación legible de cómo suena para un hispanohablante).
- Toda explicación, consigna y traducción debe estar en español natural y conciso.

FORMATO JSON EXACTO (devuelve SOLO JSON válido, sin comentarios):
{{
  "id": "{cfg['id']}-u{num}",
  "etapa_num": {etapa},
  "etapa_titulo": "{etapa_titulo}",
  "titulo": "Unidad {num}: {titulo}",
  "descripcion": "1 frase concisa en español (máx 100 caracteres)",
  "color": "{color}",
  "teoria": {{
    "regla_clave": "Explicación clara y práctica en español (2-3 frases).",
    "tabla_verbo": {{
      "infinitivo": "Verbo o patrón central de esta unidad",
      "raiz": "raíz común o cadena vacía si no aplica",
      "conjugaciones": [
        {{ "persona": "etiqueta", "terminacion": "forma destacada", "ejemplo": "frase corta en {cfg['nombre']}" }}
      ]
    }},
    "conectores": [
      {{ "palabra": "conector o marcador útil", "funcion": "uso en español", "uso": "ejemplo breve en {cfg['nombre']}" }}
    ]
  }},
  "vocabulario": [
    {{
      "palabra": "palabra nueva en {cfg['nombre']}",
      "traduccion": "significado en español",
      "ipa": "/.../",
      "aprox": "suena así en español",
      "categoria": "Verbo | Sustantivo | Adjetivo | Pronombre | Conector | Preposición | Expresión",
      "genero": "opcional (m./f./n.) o vacío",
      "plural": "opcional o vacío",
      "frecuencia": {num * 15},
      "nota_fonetica": "consejo breve de pronunciación en español",
      "ejemplo": "frase sencilla en {cfg['nombre']} usando palabras conocidas + esta",
      "ejemplo_es": "traducción natural al español"
    }}
  ],
  "transformaciones": [
    {{
      "base": "frase base en {cfg['nombre']}",
      "orden": "orden clara en español",
      "etiqueta": "ej. Singular → Plural | Afirmativo → Negativo",
      "solucion": "frase transformada en {cfg['nombre']}",
      "soluciones_alternativas": [],
      "nota_gramatical": "explicación breve en español",
      "version_nativa": "variante más natural en {cfg['nombre']}"
    }}
  ],
  "nodos": [
    {{
      "id": "{cfg['id']}-u{num}-n1",
      "titulo": "Título corto del nodo",
      "icono": "🌱",
      "tipo": "ejercicios",
      "ejercicios": [
        {{ "tipo": "intro_concepto", "icono": "✨", "palabra": "palabra EN {cfg['nombre']}", "traduccion": "en español", "ipa": "/.../", "aprox": "...", "categoria": "...", "genero": "", "plural": "", "nota_fonetica": "en español", "ejemplo": "frase EN {cfg['nombre']} (NUNCA en español)", "ejemplo_es": "traducción AL ESPAÑOL" }},
        {{ "tipo": "oido_concepto", "audio_texto": "texto EN {cfg['nombre']}", "ipa": "/.../", "aprox": "...", "prompt": "Escucha y elige el significado:", "opciones": [{{"icono":"🎯","etiqueta":"en español","correcta":true}},{{"icono":"🔹","etiqueta":"en español","correcta":false}},{{"icono":"🔹","etiqueta":"en español","correcta":false}}], "explicacion_error": "en español" }},
        {{ "tipo": "hueco_activo", "prompt": "Completa en {cfg['nombre']}: 'traducción en español'", "frase_con_hueco": "frase EN {cfg['nombre']} con ___", "palabra_objetivo": "palabra EN {cfg['nombre']}", "solucion": "frase completa EN {cfg['nombre']}", "ipa": "/.../", "aprox": "...", "nota_gramatical": "en español", "version_nativa": "en {cfg['nombre']}" }},
        {{ "tipo": "traduccion_lectura", "frase_objetivo": "frase EN {cfg['nombre']} (NUNCA en español)", "solucion": "traducción natural AL ESPAÑOL", "soluciones_alternativas": ["otra traducción válida AL ESPAÑOL"], "nota_gramatical": "en español", "version_nativa": "variante más natural EN {cfg['nombre']}" }},
        {{ "tipo": "pronunciacion", "audio_texto": "frase EN {cfg['nombre']}", "solucion": "misma frase EN {cfg['nombre']}", "nota_gramatical": "en español", "version_nativa": "en {cfg['nombre']}" }}
      ]
  ]
}}

Tipos permitidos en "ejercicios": intro_concepto, oido_concepto, hueco_activo, traduccion_lectura, dictado, pronunciacion, molde, produccion_intencion{", transformacion, rafaga" if permite_transform else ""}.
{"Si incluyes nodo de conversacion, usa: { \"id\": \"...\", \"titulo\": \"Charla real\", \"icono\": \"💬\", \"tipo\": \"conversacion\", \"conversacion\": { \"contexto_es\": \"...\", \"misiones\": [{\"id\":\"m1\",\"texto\":\"...\",\"keywords\":[\"...\"]}], \"pregunta_inicial\": \"...\", \"turnos_locales\": [\"...\",\"...\",\"...\"], \"ejemplo_nativo\": \"...\" } }" if (permite_charla or permite_micro_charla) else "NO incluyas ningún nodo de tipo conversacion en esta unidad."}
Asegúrate de incluir entre 10 y 15 palabras NUEVAS en "vocabulario"."""


SPANISH_HINTS = {
    "hola", "adios", "adiós", "gracias", "por", "favor", "buenos", "buenas", "dias", "días",
    "tardes", "noches", "perdón", "perdon", "disculpa", "sí", "yo", "tú", "tu", "él",
    "ella", "nosotros", "ellos", "soy", "eres", "es", "estoy", "estás", "está", "son",
    "están", "esto", "eso", "aquí", "aqui", "allí", "alli", "el", "la", "los", "las", "un",
    "una", "unos", "unas", "de", "del", "en", "con", "sin", "para", "que", "qué", "cómo",
    "como", "muy", "bien", "mal", "agua", "café", "cafe", "tiempo", "tengo", "quiero",
    "necesito", "mi", "mis", "su", "sus", "pero", "porque", "aunque", "hoy", "mañana",
    "ayer", "frío", "frio", "calor", "cansado", "cansada", "feliz", "grande", "pequeño",
    "pequeña", "nuevo", "nueva", "viejo", "vieja", "bueno", "buena", "malo", "mala",
    "hasta", "luego", "muchas", "mucho", "nada", "todo", "donde", "dónde", "quién"
}


def puntaje_espanol(texto: str) -> int:
    if not texto:
        return 0
    score = 3 if re.search(r"[áéíóúñ¿¡]", texto.lower()) else 0
    for p in re.findall(r"[a-záéíóúñü]+", texto.lower()):
        if p in SPANISH_HINTS:
            score += 2
    return score


def puntaje_objetivo(texto: str, vocab_objetivo: set[str]) -> int:
    if not texto:
        return 0
    palabras = re.findall(r"[a-zA-ZÀ-ÿ']+", texto.lower())
    return sum(2 for p in palabras if p in vocab_objetivo)


def esta_invertido(texto_objetivo: str, texto_es: str, vocab_objetivo: set[str]) -> bool:
    if not texto_objetivo or not texto_es:
        return False
    es_en_obj = puntaje_espanol(texto_objetivo)
    es_en_es = puntaje_espanol(texto_es)
    obj_en_obj = puntaje_objetivo(texto_objetivo, vocab_objetivo)
    obj_en_es = puntaje_objetivo(texto_es, vocab_objetivo)
    return (es_en_obj > es_en_es and obj_en_es >= obj_en_obj) or (obj_en_es > obj_en_obj and es_en_obj >= es_en_es)


def validar_y_sanear_unidad(data: dict, cfg: dict, num: int, etapa: int, titulo: str, vocab_extra: set[str] | None = None) -> tuple[dict, int]:
    etapa_titulo, color = ETAPAS_META[etapa]
    data["id"] = f"{cfg['id']}-u{num}"
    data["etapa_num"] = etapa
    data["etapa_titulo"] = etapa_titulo
    data["color"] = color
    if not data.get("titulo"):
        data["titulo"] = f"Unidad {num}: {titulo}"

    vocab = data.get("vocabulario")
    if not isinstance(vocab, list) or len(vocab) < 6:
        raise ValueError("La unidad tiene menos de 6 palabras en 'vocabulario'.")

    nodos = data.get("nodos")
    if not isinstance(nodos, list) or len(nodos) < 2:
        raise ValueError("La unidad tiene menos de 2 nodos.")

    vocab_objetivo = set(vocab_extra or set())
    for v in vocab:
        for tok in re.findall(r"[a-zA-ZÀ-ÿ']+", (v.get("palabra") or "").lower()):
            vocab_objetivo.add(tok)

    reparados = 0

    # Comprobar dirección en vocabulario (ejemplo = idioma objetivo, ejemplo_es = español)
    for v in vocab:
        if esta_invertido(v.get("ejemplo", ""), v.get("ejemplo_es", ""), vocab_objetivo):
            v["ejemplo"], v["ejemplo_es"] = v["ejemplo_es"], v["ejemplo"]
            reparados += 1

    for idx, nodo in enumerate(nodos, start=1):
        nodo["id"] = f"{cfg['id']}-u{num}-n{idx}"
        nodo.setdefault("icono", "💬" if nodo.get("tipo") == "conversacion" else ["🌱", "🧩", "⚡", "🎯"][(idx - 1) % 4])
        if nodo.get("tipo") == "conversacion":
            conv = nodo.get("conversacion") or {}
            if not conv.get("pregunta_inicial"):
                raise ValueError(f"Nodo conversación {nodo['id']} sin pregunta_inicial.")
        else:
            nodo["tipo"] = "ejercicios"
            if not isinstance(nodo.get("ejercicios"), list) or not nodo["ejercicios"]:
                raise ValueError(f"Nodo {nodo['id']} sin ejercicios.")

            for ej in nodo["ejercicios"]:
                tipo = ej.get("tipo")
                if tipo == "traduccion_lectura":
                    if esta_invertido(ej.get("frase_objetivo", ""), ej.get("solucion", ""), vocab_objetivo):
                        ej["frase_objetivo"], ej["solucion"] = ej["solucion"], ej["frase_objetivo"]
                        ej["soluciones_alternativas"] = []
                        ej.pop("glosario", None)
                        reparados += 1
                elif tipo == "intro_concepto":
                    if esta_invertido(ej.get("ejemplo", ""), ej.get("ejemplo_es", ""), vocab_objetivo):
                        ej["ejemplo"], ej["ejemplo_es"] = ej["ejemplo_es"], ej["ejemplo"]
                        reparados += 1

    data.setdefault("transformaciones", [])
    patrones_rotos = [
        r"\bi am name\b",
        r"\bno,\s*hi\b",
        r"\byes,\s*hello\b",
        r"\bhello,\s*please\b",
        r"\(primitivo\)",
        r"\(literal\)"
    ]
    blob = json.dumps(data, ensure_ascii=False).lower()
    for pat in patrones_rotos:
        if re.search(pat, blob):
            raise ValueError(f"Ejemplo artificial o metadato detectado ({pat}); reintentando generación.")
    return data, reparados


def reconstruir_indice_y_catalogo(cfg: dict, lang_dir: Path):
    archivos = sorted(
        lang_dir.glob("u*.json"),
        key=lambda p: int(re.search(r"u(\d+)\.json$", p.name).group(1))
    )

    secciones_map = {}
    glosario_base = {}

    for ufile in archivos:
        u = json.loads(ufile.read_text(encoding="utf-8"))
        etapa_num = int(u.get("etapa_num", 1))
        etapa_titulo, default_color = ETAPAS_META.get(etapa_num, (f"Etapa {etapa_num}", "#3b82f6"))

        if etapa_num not in secciones_map:
            secciones_map[etapa_num] = {
                "id": f"{cfg['id']}-etapa-{etapa_num}",
                "titulo": u.get("etapa_titulo") or etapa_titulo,
                "unidades": []
            }

        # Acumular glosario offline automáticamente
        for v in u.get("vocabulario", []):
            w = (v.get("palabra") or "").strip().lower()
            t = (v.get("traduccion") or "").strip()
            if w and t and w not in glosario_base:
                glosario_base[w] = t

        nodos_ligeros = [
            {
                "id": n["id"],
                "titulo": n.get("titulo", "Lección"),
                "icono": n.get("icono", "✨"),
                "tipo": n.get("tipo", "ejercicios")
            }
            for n in u.get("nodos", [])
        ]

        secciones_map[etapa_num]["unidades"].append({
            "id": u["id"],
            "titulo": u["titulo"],
            "descripcion": u.get("descripcion", ""),
            "color": u.get("color", default_color),
            "archivo": ufile.name,
            "nodos": nodos_ligeros
        })

    secciones = [secciones_map[k] for k in sorted(secciones_map.keys())]

    index_data = {
        "idioma_base": "es-ES",
        "idioma_codigo": cfg["codigo"],
        "idioma_nombre": cfg["nombre"],
        "objetivo_palabras": cfg["objetivo_palabras"],
        "reglas_motor": cfg["reglas_motor"],
        "glosario_base": glosario_base,
        "secciones": secciones
    }

    index_path = lang_dir / "index.json"
    index_path.write_text(json.dumps(index_data, ensure_ascii=False, indent=2), encoding="utf-8")

    # Registrar curso en idiomas/cursos.json si no está
    cursos_path = IDIOMAS_DIR / "cursos.json"
    cursos_data = {"cursos": []}
    if cursos_path.exists():
        cursos_data = json.loads(cursos_path.read_text(encoding="utf-8"))

    entry = {
        "id": cfg["id"],
        "nombre": cfg["nombre"],
        "bandera": cfg["bandera"],
        "codigo": cfg["codigo"],
        "ruta": f"idiomas/{cfg['id']}"
    }
    cursos = [c for c in cursos_data.get("cursos", []) if c.get("id") != cfg["id"]]
    cursos.append(entry)
    cursos_path.write_text(json.dumps({"cursos": cursos}, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"\n✅ index.json actualizado ({len(archivos)} unidades, {len(glosario_base)} palabras en glosario offline).")


def reparar_unidades_existentes(cfg: dict, lang_dir: Path):
    archivos = sorted(
        lang_dir.glob("u*.json"),
        key=lambda p: int(re.search(r"u(\d+)\.json$", p.name).group(1))
    )
    vocab_global = set()
    for ufile in archivos:
        u = json.loads(ufile.read_text(encoding="utf-8"))
        for v in u.get("vocabulario", []):
            for tok in re.findall(r"[a-zA-ZÀ-ÿ']+", (v.get("palabra") or "").lower()):
                vocab_global.add(tok)

    total_reparados = 0
    for ufile in archivos:
        num = int(re.search(r"u(\d+)\.json$", ufile.name).group(1))
        u = json.loads(ufile.read_text(encoding="utf-8"))
        etapa = int(u.get("etapa_num", 1))
        u_saneada, rep = validar_y_sanear_unidad(u, cfg, num, etapa, u.get("titulo", ""), vocab_global)
        if rep > 0:
            ufile.write_text(json.dumps(u_saneada, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"🔧 {ufile.name}: {rep} campo(s) invertido(s) corregido(s).")
            total_reparados += rep

    reconstruir_indice_y_catalogo(cfg, lang_dir)
    print(f"✨ Revisión terminada. Total corregidos: {total_reparados}.")


def main():
    parser = argparse.ArgumentParser(description="Generador modular de unidades LinguaCore")
    parser.add_argument("--idioma", default="en", choices=list(IDIOMAS_CONFIG.keys()), help="Código del idioma (ej. en)")
    parser.add_argument("--desde", type=int, default=1, help="Unidad inicial (1..100)")
    parser.add_argument("--hasta", type=int, default=8, help="Unidad final (1..100)")
    parser.add_argument("--modelo", default="gemini-3.5-flash-lite", help="Modelo de Gemini API")
    parser.add_argument("--forzar", action="store_true", help="Sobrescribe unidades ya existentes")
    parser.add_argument("--reparar", action="store_true", help="Corrige ejercicios invertidos en unidades existentes sin usar API")
    parser.add_argument("--pausa", type=float, default=2.5, help="Segundos de pausa entre llamadas")
    args = parser.parse_args()

    cfg = IDIOMAS_CONFIG[args.idioma]
    lang_dir = IDIOMAS_DIR / cfg["id"]
    lang_dir.mkdir(parents=True, exist_ok=True)

    if args.reparar:
        reparar_unidades_existentes(cfg, lang_dir)
        return

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("❌ Falta la variable de entorno GEMINI_API_KEY.")
        print('   En PowerShell ejecútalo así: $env:GEMINI_API_KEY="TU_CLAVE_AQUI"')
        sys.exit(1)

    objetivos = [u for u in TEMARIO_100 if args.desde <= u[0] <= args.hasta]
    if not objetivos:
        print("❌ Rango de unidades vacío (usa valores entre 1 y 100).")
        sys.exit(1)

    print(f"🚀 Generando {cfg['nombre']} · Unidades {args.desde} a {args.hasta} con {args.modelo}...\n")

    for num, etapa, titulo, foco in objetivos:
        ufile = lang_dir / f"u{num}.json"
        if ufile.exists() and not args.forzar:
            print(f"⏭️  u{num}.json ya existe (usa --forzar para regenerarla).")
            continue

        prev_vocab = cargar_vocabulario_previo(lang_dir, num)
        prompt = construir_prompt_unidad(cfg, num, etapa, titulo, foco, prev_vocab)

        exito = False
        for intento in range(1, 4):
            try:
                print(f"⚙️  U{num:02d} (Etapa {etapa}): {titulo} [intento {intento}]...", end=" ", flush=True)
                raw = llamar_gemini(api_key, args.modelo, prompt)
                unidad, rep = validar_y_sanear_unidad(raw, cfg, num, etapa, titulo)
                ufile.write_text(json.dumps(unidad, ensure_ascii=False, indent=2), encoding="utf-8")
                nota_rep = f" [auto-corregidos: {rep}]" if rep else ""
                print(f"OK ({len(unidad['vocabulario'])} palabras, {len(unidad['nodos'])} nodos){nota_rep}")
                exito = True
                break
            except (urllib.error.URLError, json.JSONDecodeError, ValueError, KeyError) as err:
                print(f"Error: {err}")
                time.sleep(3)

        if not exito:
            print(f"❌ No se pudo generar u{num}.json tras 3 intentos.")

        time.sleep(args.pausa)

    reconstruir_indice_y_catalogo(cfg, lang_dir)


if __name__ == "__main__":
    main()