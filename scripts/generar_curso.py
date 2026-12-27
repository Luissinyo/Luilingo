#!/usr/bin/env python3
"""
Generador modular v2 para Luilingo:
Unidades cohesivas en 3 bloques (20 palabras + verbos + 16 frases completas + glosario puente + traducciones nativas).
"""

import argparse
import hashlib
import json
import os
import random
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
IDIOMAS_DIR = ROOT_DIR / "idiomas"

IDIOMAS_CONFIG = {
    "en": {
        "id": "en",
        "nombre": "Inglés",
        "bandera": "🇬🇧",
        "codigo": "en-GB",
        "objetivo_palabras": 1500,
        "notas_idioma": "Sujeto obligatorio siempre (I, you, he, it...). 'To be' significa tanto ser como estar. Sin género gramatical en sustantivos. Auxiliares do/does/did para negar y preguntar.",
        "pistas_idioma": [
            "the", "and", "you", "that", "this", "from", "with", "have", "are", "is", "am",
            "hello", "hi", "bye", "goodbye", "please", "thanks", "thank", "sorry", "excuse",
            "yes", "my", "your", "his", "her", "our", "their", "they", "she", "he", "we",
            "here", "there", "good", "morning", "night", "fine", "welcome", "name", "what",
            "where", "who", "how", "want", "need", "like", "not", "don't", "doesn't"
        ],
        "reglas_motor": {
            "sujeto_obligatorio": True,
            "tiene_genero": False,
            "diacriticos_estrictos": False,
            "detectar_tiempos_en": True,
            "contracciones": {
                "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is",
                "it's": "it is", "we're": "we are", "they're": "they are",
                "don't": "do not", "doesn't": "does not", "didn't": "did not",
                "can't": "cannot", "won't": "will not", "isn't": "is not", "aren't": "are not"
            },
            "pronombres": ["i", "you", "he", "she", "it", "we", "they"],
            "articulos": ["a", "an", "the"],
            "preposiciones": ["to", "in", "on", "at", "for", "of", "with", "from"],
            "sufijos_flexion": ["s", "es"],
            "pares_morfologicos": [
                ["have", "has"], ["do", "does"], ["go", "goes"],
                ["am", "is"], ["am", "are"], ["is", "are"], ["was", "were"],
                ["do not", "does not"], ["i", "he"], ["he", "she"]
            ],
            "stop_words": ["i", "a", "an", "the", "to", "is", "am", "are", "it", "in", "on", "at"]
        }
    },
    "cs": {
        "id": "cs",
        "nombre": "Checo",
        "bandera": "🇨🇿",
        "codigo": "cs-CZ",
        "objetivo_palabras": 1500,
        "notas_idioma": "El checo tiene 3 géneros gramaticales (masculino animado/inanimado, femenino, neutro), 7 casos y diacríticos estrictos (á, č, ď, é, ě, í, ň, ó, ř, š, ť, ú, ů, ý, ž). El pronombre sujeto suele omitirse porque la terminación verbal ya indica la persona. La negación se forma con el prefijo 'ne-' pegado al verbo.",
        "pistas_idioma": [
            "ahoj", "dobrý", "den", "děkuji", "prosím", "ano", "ne", "jsem", "jsi", "je",
            "jsme", "jste", "jsou", "já", "ty", "on", "ona", "ono", "my", "vy", "oni",
            "tady", "tam", "tohle", "tenhle", "kde", "co", "kdo", "jak", "proč", "chci",
            "potřebuji", "mám", "rád", "ráda", "můžu", "mluvím", "rozumím", "dnes", "tady"
        ],
        "reglas_motor": {
            "sujeto_obligatorio": False,
            "tiene_genero": True,
            "diacriticos_estrictos": True,
            "detectar_tiempos_en": False,
            "contracciones": {},
            "pronombres": ["já", "ty", "on", "ona", "ono", "my", "vy", "oni", "ony", "ona"],
            "articulos": [],
            "preposiciones": ["v", "ve", "na", "do", "z", "ze", "s", "se", "u", "o", "pro", "od"],
            "sufijos_flexion": ["u", "e", "í", "á", "ou", "eme", "ete", "ají", "ou"],
            "pares_morfologicos": [
                ["jsem", "jsi"], ["jsi", "je"], ["jsem", "je"], ["jsme", "jste"], ["je", "jsou"],
                ["mám", "máš"], ["máš", "má"], ["mám", "má"], ["máme", "máte"], ["má", "mají"],
                ["chci", "chceš"], ["chceš", "chce"], ["chci", "chce"], ["chceme", "chcete"], ["chce", "chtějí"],
                ["rád", "ráda"], ["unavený", "unavená"]
            ],
            "stop_words": ["já", "ty", "on", "ona", "to", "je", "jsem", "jsi", "v", "na", "do", "a"]
        }
    },
    "fr": {
        "id": "fr",
        "nombre": "Francés",
        "bandera": "🇫🇷",
        "codigo": "fr-FR",
        "objetivo_palabras": 1500,
        "notas_idioma": "Sujeto obligatorio siempre (je, tu, il, elle, on, nous, vous, ils, elles). Dos géneros gramaticales (masculino/femenino). Elisiones obligatorias ante vocal o h muda (j'ai, l'eau, c'est, d'un). Diacríticos clave (é, è, ê, ë, à, â, ç, î, ï, ô, ù, û, ü, ÿ, œ). Negación en dos partes (ne ... pas) y artículos partitivos/contractos (du, de la, des, au, aux).",
        "pistas_idioma": [
            "bonjour", "bonsoir", "salut", "merci", "pardon", "excusez", "oui", "non",
            "je", "tu", "il", "elle", "on", "nous", "vous", "ils", "elles",
            "suis", "es", "est", "sommes", "êtes", "sont", "ai", "as", "a", "avons", "avez", "ont",
            "le", "la", "les", "un", "une", "des", "du", "au", "aux", "dans", "avec", "pour",
            "mais", "très", "bien", "ici", "là", "pas", "ne", "c'est", "j'ai", "aujourd'hui"
        ],
        "reglas_motor": {
            "sujeto_obligatorio": True,
            "tiene_genero": True,
            "diacriticos_estrictos": True,
            "detectar_tiempos_en": False,
            "contracciones": {
                "j'ai": "je ai", "j'aime": "je aime", "j'habite": "je habite",
                "c'est": "ce est", "n'est": "ne est", "n'ai": "ne ai",
                "qu'est": "que est", "l'eau": "la eau", "l'ami": "le ami"
            },
            "pronombres": ["je", "tu", "il", "elle", "on", "nous", "vous", "ils", "elles"],
            "articulos": ["le", "la", "les", "un", "une", "des", "du", "au", "aux"],
            "preposiciones": ["à", "de", "en", "dans", "pour", "avec", "sur", "chez", "sans", "par"],
            "sufijos_flexion": ["s", "e", "es", "x", "ent", "ons", "ez"],
            "pares_morfologicos": [
                ["suis", "es"], ["es", "est"], ["suis", "est"], ["sommes", "êtes"], ["est", "sont"],
                ["ai", "as"], ["as", "a"], ["ai", "a"], ["avons", "avez"], ["a", "ont"],
                ["vais", "vas"], ["vas", "va"], ["allons", "allez"], ["va", "vont"],
                ["le", "la"], ["un", "une"], ["mon", "ma"], ["ton", "ta"], ["du", "de la"]
            ],
            "stop_words": ["je", "tu", "il", "elle", "on", "le", "la", "les", "un", "une", "de", "à", "et", "est", "en"]
        }
    },
    "es": {
        "id": "es",
        "nombre": "Español",
        "bandera": "🇪🇸",
        "codigo": "es-ES",
        "objetivo_palabras": 1500,
        "notas_idioma": "El sujeto suele omitirse porque la terminación verbal ya indica la persona. Dos géneros gramaticales (masculino/femenino) con concordancia en artículos y adjetivos. Diferencia esencial entre ser (identidad/origen) y estar (estado/ubicación). Tildes obligatorias (á, é, í, ó, ú, ñ, ü) y signos de apertura (¿, ¡).",
        "pistas_idioma": [
            "hola", "gracias", "por", "favor", "buenos", "días", "buenas", "tardes", "noches",
            "soy", "eres", "es", "somos", "sois", "son", "estoy", "estás", "está", "estamos",
            "tengo", "tienes", "tiene", "quiero", "necesito", "puedo", "voy", "tengo", "hay",
            "pero", "porque", "también", "aquí", "allí", "dónde", "cómo", "cuándo", "quién"
        ],
        "reglas_motor": {
            "sujeto_obligatorio": False,
            "tiene_genero": True,
            "diacriticos_estrictos": True,
            "detectar_tiempos_en": False,
            "contracciones": {"al": "a el", "del": "de el"},
            "pronombres": ["yo", "tú", "él", "ella", "usted", "nosotros", "nosotras", "vosotros", "vosotras", "ellos", "ellas", "ustedes"],
            "articulos": ["el", "la", "los", "las", "un", "una", "unos", "unas"],
            "preposiciones": ["a", "de", "en", "con", "por", "para", "sin", "sobre", "desde", "hasta"],
            "sufijos_flexion": ["o", "as", "es", "a", "e", "amos", "emos", "imos", "an", "en", "s"],
            "pares_morfologicos": [
                ["soy", "estoy"], ["eres", "estás"], ["es", "está"], ["somos", "estamos"], ["son", "están"],
                ["el", "la"], ["un", "una"], ["los", "las"], ["por", "para"], ["mi", "mis"], ["tu", "tus"]
            ],
            "stop_words": ["el", "la", "los", "las", "un", "una", "de", "a", "en", "y", "o", "es", "no", "que"]
        }
    }
}

FASES_META = {
    1: ("Fase 1: Kit de Conversación Base", "#8b5cf6"),
    2: ("Fase 2: Expansión de Vocabulario y Mundo Real", "#10b981"),
    3: ("Fase 3: Tiempos Verbales y Relatos", "#3b82f6"),
    4: ("Fase 4: Cohesión y Registro Nativo", "#f59e0b"),
    5: ("Fase 5: Profundización Continua", "#ec4899"),
}

FASES_META_I18N = {
    1: {"es": "Fase 1: Kit de Conversación Base", "en": "Phase 1: Core Conversation Kit", "fr": "Phase 1 : Kit de conversation de base", "cs": "Fáze 1: Základní konverzační sada"},
    2: {"es": "Fase 2: Expansión de Vocabulario y Mundo Real", "en": "Phase 2: Vocabulary Expansion & Real World", "fr": "Phase 2 : Vocabulaire et monde réel", "cs": "Fáze 2: Rozšíření slovní zásoby a reálný svět"},
    3: {"es": "Fase 3: Tiempos Verbales y Relatos", "en": "Phase 3: Verb Tenses & Storytelling", "fr": "Phase 3 : Temps verbaux et récits", "cs": "Fáze 3: Slovesné časy a vyprávění"},
    4: {"es": "Fase 4: Cohesión y Registro Nativo", "en": "Phase 4: Cohesion & Native Register", "fr": "Phase 4 : Cohésion et registre natif", "cs": "Fáze 4: Soudržnost a přirozený styl"},
    5: {"es": "Fase 5: Profundización Continua", "en": "Phase 5: Continuous Mastery", "fr": "Phase 5 : Approfondissement continu", "cs": "Fáze 5: Pokračující prohlubování"},
}

DIACRITICS_BY_LANG = {
    "cs": set("áčďéěíňóřšťúůýžÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ"),
    "fr": set("àâæçéèêëîïôœùûüÿÀÂÆÇÉÈÊËÎÏÔŒÙÛÜŸ"),
    "es": set("áéíóúüñÁÉÍÓÚÜÑ¿¡"),
}

TEMARIO_BASE = [
    # FASE 1 (U1-U12)
    (1, 1, "Presentarse, saludos y ser/estar", "to be (am, is, are)", "Saludos, cortesía, pronombres yo/tú/él/ella, verbo ser/estar afirmativo, origen y estados básicos."),
    (2, 1, "Esto, eso, negar y preguntar con ser/estar", "to be (negativo y preguntas)", "Señaladores (esto/eso, aquí/allí), adjetivos cotidianos, negar y preguntar con ser/estar."),
    (3, 1, "Querer y necesitar en el día a día", "to want, to need", "Pedir cosas reales (agua, café, ayuda, comida, tiempo), artículos básicos y frases afirmativas."),
    (4, 1, "Tener, posesión y cantidad básica", "to have, there is / there are", "Expresar lo que tienes y lo que hay en un lugar, números 1–10 y posesivos (mi, tu)."),
    (5, 1, "Negar y preguntar con verbos", "do / don't (preguntas y negación)", "Negar verbos motor y hacer preguntas directas de sí/no con respuestas cortas naturales."),
    (6, 1, "Gustos, preferencias y conectores", "to like, to prefer", "Hablar de gustos, comida, planes y unir ideas con y, o, pero, porque."),
    (7, 1, "Ir, venir y moverse", "to go, to come", "Lugares cotidianos (casa, trabajo, universidad, tienda, estación) y preposiciones a/en/de."),
    (8, 1, "Hacer, trabajar y estudiar", "to do, to work, to study", "Rutina diaria básica, días de la semana y partes del día."),
    (9, 1, "Poder: habilidad y peticiones educadas", "can / can't", "Pedir favores, preguntar si puedes hacer algo y expresar habilidades."),
    (10, 1, "Hablar, entender, saber y preguntar", "to speak, to understand, to know", "Desenvolverse al hablar el idioma, pedir que repitan y preguntas con qué/dónde/quién."),
    (11, 1, "Tercera persona (él/ella) y familia", "3ª persona (-s, has, doesn't)", "Hablar de amigos y familia usando correctamente la 3ª persona singular en afirmativo y negativo."),
    (12, 1, "Nosotros/ellos y conversación completa", "presente completo (todas las personas)", "Integrar los 12 verbos motor en una charla natural de presentación, rutina y planes."),

    # FASE 2 (U13-U30)
    (13, 2, "Plurales regulares e irregulares", "to see, to find", "Plurales regulares (-s/-es) e irregulares frecuentes (people, men, women, children) en contexto."),
    (14, 2, "Pronombres objeto y relaciones", "to help, to call, to meet", "Me, te, lo, la, nos, les detrás de verbos y preposiciones en conversaciones cotidianas."),
    (15, 2, "La hora, horarios y frecuencia", "to start, to finish, to wake up", "Decir la hora, siempre/a veces/nunca, temprano/tarde y organizar el día."),
    (16, 2, "Restaurante, comer y beber", "to eat, to drink, to order", "Pedir en bares/restaurantes, platos, sabores, cuenta y peticiones amables."),
    (17, 2, "Compras, dinero y precios", "to buy, to pay, to cost", "Números hasta 1000, caro/barato, ropa, tallas y pagar en tienda."),
    (18, 2, "La casa y objetos cotidianos", "to live, to stay, to clean", "Habitaciones, muebles, llaves, puertas y preposiciones de lugar (sobre, debajo, cerca, dentro)."),
    (19, 2, "La ciudad y direcciones", "to walk, to turn, to take", "Dar y entender indicaciones, calles, transporte urbano, paradas y distancias."),
    (20, 2, "Describir personas y carácter", "to look, to seem, to feel", "Adjetivos físicos y de personalidad, posición del adjetivo y matices (muy, bastante)."),
    (21, 2, "Comparativos: más que y mejor que", "to compare, to choose", "Comparar objetos, ciudades y opciones (más barato, mejor, peor, tan... como)."),
    (22, 2, "Superlativos y extremos", "to think, to believe", "Expresar el mejor, el más grande y dar opiniones sencillas."),
    (23, 2, "Deber, obligación y normas", "must, have to", "Expresar obligaciones, falta de obligación y reglas prácticas."),
    (24, 2, "Consejos y sugerencias", "should, would like", "Dar recomendaciones, proponer planes y aceptar/rechazar con tacto."),
    (25, 2, "Preguntas abiertas avanzadas", "to ask, to answer, to explain", "Por qué, cómo, cuánto tiempo, con qué frecuencia y respuestas bien estructuradas."),
    (26, 2, "Salud, cuerpo y farmacia", "to hurt, to feel, to rest", "Partes del cuerpo, síntomas habituales y explicar qué te pasa."),
    (27, 2, "Tiempo libre, deporte y aficiones", "to play, to watch, to listen", "Gimnasio, música, cine, paseos, leer y planes de fin de semana."),
    (28, 2, "Trabajo, estudios y tecnología", "to use, to send, to write", "Correo, ordenador, archivos, exámenes, reuniones y plazos."),
    (29, 2, "Viajes, trenes y aeropuertos", "to travel, to arrive, to leave", "Billetes, maletas, retrasos, reservas y horarios de viaje."),
    (30, 2, "Causa, consecuencia y síntesis", "to try, to remember, to forget", "Unir ideas con because, so, then y resolver escenas prácticas completas."),

    # FASE 3 (U31-U48)
    (31, 3, "Pasado de ser y estar", "was / were (afirm., neg., preg.)", "Describir dónde estabas y cómo fueron situaciones pasadas."),
    (32, 3, "Pasado simple regular", "pasado regular (-ed)", "Contar acciones terminadas ayer/la semana pasada y pronunciación de -ed."),
    (33, 3, "Pasado irregular esencial I", "went, had, did, said, saw", "Los verbos irregulares más frecuentes en relatos cotidianos."),
    (34, 3, "Pasado irregular esencial II", "came, gave, took, knew, got, made", "Ampliación de verbos irregulares clave en frases completas."),
    (35, 3, "Pasado irregular esencial III", "ate, drank, bought, found, felt, left", "Contar viajes, compras y salidas del fin de semana en pasado."),
    (36, 3, "Negar y preguntar en pasado", "didn't / Did you...?", "Mantener el verbo en forma base con did/didn't sin mezclar el pasado."),
    (37, 3, "Acciones ahora mismo (continuo)", "be + -ing (presente continuo)", "Describir lo que está pasando en este instante frente a hábitos."),
    (38, 3, "Presente simple vs. continuo", "contraste hábito vs. momento", "Elegir el tiempo correcto según intención y verbos de estado."),
    (39, 3, "Pasado continuo y contexto", "was/were + -ing + while/when", "Narrar una escena de fondo interrumpida por un hecho puntual."),
    (40, 3, "Futuro de planes e intenciones", "be going to + infinitivo", "Hablar de planes decididos, estudios, viajes y objetivos próximos."),
    (41, 3, "Futuro espontáneo y promesas", "will / won't", "Decisiones en el momento, predicciones, ofrecimientos y promesas."),
    (42, 3, "Organizar agendas y citas", "presente continuo con valor futuro", "Quedar con alguien, confirmar horas y cambiar planes."),
    (43, 3, "Experiencias vitales (Perf. I)", "have/has + participio (ever/never)", "Hablar de cosas que has hecho o nunca has hecho en tu vida."),
    (44, 3, "Acciones recientes (Perf. II)", "already, yet, just", "Decir qué acabas de hacer, qué ya está listo y qué falta todavía."),
    (45, 3, "Duración y origen temporal", "for / since + presente perfecto", "Expresar desde cuándo haces algo y cuánto tiempo llevas haciéndolo."),
    (46, 3, "Pasado simple vs. Presente perfecto", "contraste temporal", "Distinguir cuándo importa la fecha concreta y cuándo importa el resultado actual."),
    (47, 3, "Secuencia narrativa y biografía", "to grow up, to move, to become", "Encadenar historias con primero, luego, después, antes y finalmente."),
    (48, 3, "Gimnasio total de tiempos verbales", "presente / pasado / futuro / perfecto", "Saltar con soltura entre los 4 tiempos principales con la misma frase."),

    # FASE 4 (U49-U65)
    (49, 4, "Contraste y concesión", "although, though, however, despite", "Matizar argumentos y contraponer ideas con naturalidad."),
    (50, 4, "Condicional real (1º condicional)", "if + presente -> will/can", "Negociar condiciones reales, advertencias y consecuencias."),
    (51, 4, "Condicional hipotético (2º cond.)", "if + pasado -> would/could", "Imaginar situaciones irreales, deseos y consejos (If I were you...)."),
    (52, 4, "Oraciones relativas", "who, which, that, where, whose", "Definir personas, objetos y lugares sin cortar las frases."),
    (53, 4, "Infinitivo vs. gerundio", "verb + to do vs. verb + doing", "Patrones verbales clave (enjoy doing, decide to do, stop doing/to do)."),
    (54, 4, "Deducción y probabilidad", "might, may, must be, can't be", "Expresar duda, certeza y suposiciones lógicas."),
    (55, 4, "Estilo indirecto cotidiano", "said that, told me, asked if", "Contar lo que otra persona dijo, pidió o preguntó."),
    (56, 4, "Voz pasiva funcional", "is made, was built, has been done", "Hablar de procesos, productos y noticias cuando importa el hecho."),
    (57, 4, "Verbos compuestos I (rutina)", "get up, go out, come back, turn on/off", "Phrasal verbs esenciales de la vida diaria en contexto real."),
    (58, 4, "Verbos compuestos II (comunicación)", "find out, figure out, look for, give up", "Phrasal verbs de trabajo, estudio y resolución de problemas."),
    (59, 4, "Colocaciones naturales", "make vs. do, take vs. get", "Combinaciones fijas que evitan traducciones literales del español."),
    (60, 4, "Opinión, debate y matiz", "in my view, on the other hand, actually", "Defender una postura, discrepar con educación y reformular."),
    (61, 4, "Emociones y relaciones profundas", "to trust, to support, to appreciate", "Hablar de amistad, límites personales, confianza y empatía."),
    (62, 4, "Registro formal vs. coloquial", "peticiones, correos y charla informal", "Adaptar la misma idea para un amigo o para un contexto profesional."),
    (63, 4, "Imprevistos y reclamaciones", "to complain, to refund, to sort out", "Resolver errores en hoteles, envíos, vuelos y malentendidos."),
    (64, 4, "Entrevistas, metas y proyectos", "to achieve, to improve, to manage", "Hablar de tu experiencia, estudios, objetivos y puntos fuertes."),
    (65, 4, "Fluidez abierta y registro nativo", "síntesis integral de modismos y tiempos", "Integración completa de tiempos, conectores, phrasal verbs y charla libre.")
]

TEMARIO_CS = [
    # BLOQUE INICIAL: Cero absoluto (U1-U3)
    (1, 1, "Primeros saludos y ser/estar (singular)", "být solo en singular (jsem, jsi, je)", "Nivel cero absoluto: saludos básicos (ahoj, dobrý den), cortesía (prosím, děkuji, ano, ne) y frases cortas de 2-4 palabras con jsem/jsi/je. NO usar jmenovat se ni plurales ni casos complejos."),
    (2, 1, "Presentarse, negar y preguntar", "být negativo (nejsem, nejsi, není) y jmenovat se (singular)", "Decir cómo te llamas (jmenuju se, jmenuješ se, jmenuje se), preguntar (jak se máš, kdo jsi, odkud jsi) y negar con ne-."),
    (3, 1, "Plurales, trato formal y tener", "být plural (jsme, jste, jsou) y mít (mám, máš, má)", "Hablar en plural y formal (vy/jste), expresar lo que tienes con mít y sustantivos cotidianos (voda, káva, čas, práce)."),

    # BLOQUE MOTOR: Necesidades y acción diaria (U4-U6)
    (4, 1, "Querer, necesitar y pedir cosas", "chtít (chci, chceš, chce) y potřebovat", "Pedir cosas reales en cafetería o día a día (agua, café, ayuda, billete). Introducir el acusativo femenino (-a -> -u: vodu, kávu) de forma natural y sin jerga."),
    (5, 1, "Gustos, preferencias y conectores", "mít rád / ráda + conectores (a, ale, nebo, protože)", "Expresar qué te gusta o no te gusta (comida, música, planes) y unir dos frases cortas con y, pero, o, porque."),
    (6, 1, "Hablar, entender y sobrevivir", "mluvit, rozumět, vědět", "Frases de supervivencia al hablar checo: no entiendo, más despacio, hablo un poco, ¿qué significa esto? y preguntas (co, kde, kdy, proč)."),

    # BLOQUE ESPACIO Y RUTINA: Moverse y hacer (U7-U9)
    (7, 1, "Ir a pie, ir en transporte y lugares", "jít (a pie) vs. jet (en transporte)", "Diferencia clave del checo entre ir andando e ir en coche/tren/bus. Lugares básicos (domů, práce, obchod, nádraží) con preposición do / na."),
    (8, 1, "Trabajo, estudios y rutina diaria", "dělat, pracovat, studovat", "Hablar de qué haces cada día, días de la semana y partes del día (ráno, odpoledne, večer, dnes, zítra)."),
    (9, 1, "Poder, deber y peticiones educadas", "moci (můžu, můžeš...) y muset (musím...)", "Pedir favores con educación, preguntar si puedes hacer algo y expresar obligaciones sencillas."),

    # BLOQUE CONSOLIDACIÓN: Tiempo, personas y fluidez base (U10-U12)
    (10, 1, "La hora, números y quedar con alguien", "začínat, končit, čekat", "Números 1–20, decir la hora básica, siempre/a veces/nunca y quedar a una hora concreta."),
    (11, 1, "Familia, amigos y describir personas", "bydlet, znát + adjetivos básicos", "Hablar de familia y amigos usando 3ª persona singular/plural y concordancia básica masculino/femenino (dobrý/dobrá, unavený/unavená)."),
    (12, 1, "Conversación completa de Fase 1", "repaso activo de todos los verbos motor en presente", "Integrar saludos, presentación, rutina, gustos y planes en una charla natural de 3 misiones sin introducir gramática nueva."),

    # FASE 2: EXPANSIÓN Y MUNDO REAL (U13-U30)
    (13, 2, "Acusativo en acción: pedir y elegir", "dát si, koupit, platit", "Consolidar el acusativo singular (femenino -a -> -u, masculino inanimado sin cambio y neutro) pidiendo comida y bebida."),
    (14, 2, "Restaurante, sabores y la cuenta", "jíst, pít, objednávat", "Vocabulario de bares y restaurantes en Chequia, pedir la cuenta (zaplatím), sabores y alergias o preferencias."),
    (15, 2, "Compras, precios y números hasta 1000", "stát (costar), hledat, vybrat", "Números 20–1000, preguntar cuánto cuesta (kolik to stojí), ropa, tallas y pagar en tienda o efectivo/tarjeta."),
    (16, 2, "La casa y dónde están las cosas (Locativo)", "bydlet, ležet, stát", "Habitaciones, muebles y preposiciones de lugar estático (v/ve, na + locativo: v pokoji, na stole, v práci)."),
    (17, 2, "La ciudad, transporte y direcciones", "nastoupit, vystoupit, zahnout", "Moverse por ciudad en tranvía/metro/bus, dar indicaciones (rovně, doleva, doprava) y destino con do / na."),
    (18, 2, "Con quién y en qué transporte (Instrumental)", "jezdit, chodit, psát", "Usar el instrumental para medios de transporte (vlakem, tramvají, autem) y compañía (s kamarádem, s mlékem)."),
    (19, 2, "Origen, ausencia y cercanía (Genitivo)", "vrátit se, chybět, potřebovat", "Preposiciones clave con genitivo: z/ze (de), do (hacia), bez (sin), od (desde), u (cerca de/en casa de)."),
    (20, 2, "Pronombres objeto: me, te, lo, la", "vidět, znát, slyšet, potkat", "Pronombres personales en acusativo (mě, tě, ho, ji, nás, vás, je) en conversaciones cotidianas."),
    (21, 2, "Posesivos y pertenencia", "patřit, půjčit, hledat", "Posesivos en singular (můj/moje, tvůj/tvoje, jeho, její, náš/naše, váš/vaše) y hablar de tus cosas."),
    (22, 2, "Salud, cuerpo y farmacia", "bolet, cítit se, odpočívat", "Partes del cuerpo, expresar dolor (bolí mě hlava), síntomas frecuentes y pedir ayuda en la farmacia."),
    (23, 2, "Tiempo libre, deporte y aficiones", "hrát, sledovat, poslouchat, číst", "Gimnasio, música, cine, paseos, leer y proponer planes de fin de semana."),
    (24, 2, "El clima, las estaciones y la ropa", "pršet, sněžit, nosit, oblékat se", "Hablar del tiempo (je zima, je teplo, prší), meses/estaciones y qué ropa ponerse."),
    (25, 2, "Trabajo, estudios y tecnología", "používat, posílat, psát, učit se", "Universidad, exámenes, correo, ordenador, archivos, plazos y oficina."),
    (26, 2, "Viajes, trenes y alojamiento", "cestovat, přijet, odjet, rezervovat", "Billetes, maletas, retrasos, andenes (nástupiště), reservas de hotel y horarios."),
    (27, 2, "Comparativos: más grande y mejor", "myslet si, porovnávat, vybrat si", "Comparar opciones, ciudades y precios (lepší, horší, větší, menší, levnější, dražší + než)."),
    (28, 2, "Superlativos y dar tu opinión", "věřit, souhlasit, zdát se", "Formar superlativos con nej- (nejlepší, největší) y expresar acuerdo o desacuerdo con tacto."),
    (29, 2, "Plurales cotidianos", "mít, vidět, koupit", "Plurales frecuentes en nominativo y acusativo para hablar de varias cosas o personas con naturalidad."),
    (30, 2, "Síntesis práctica de Fase 2", "repaso activo de casos y verbos de Fase 2", "Resolver escenas reales (restaurante, transporte, compras y planes) combinando todo lo visto en Fase 2."),

    # FASE 3: TIEMPOS VERBALES, ASPECTO Y RELATOS (U31-U48)
    (31, 3, "Pasado básico (participio en -l)", "byl jsem, dělal jsem, pracoval jsem", "Formar el pasado en checo (-l/-la/-li + jsem/jsi en 1ª y 2ª persona; sin auxiliar en 3ª persona)."),
    (32, 3, "La regla de la 2ª posición en pasado", "měl jsem, chtěl jsem, viděl jsem", "Colocar correctamente jsem/jsi/se siempre en la segunda posición de la frase (Včera jsem byl doma)."),
    (33, 3, "Negar y preguntar en pasado", "nebyl jsem, neměl jsem, nepracoval jsem", "Negación en pasado con ne- en el participio y preguntas directas sobre ayer o la semana pasada."),
    (34, 3, "Pasados irregulares esenciales", "jít (šel), jíst (jedl), pít (pil), číst (četl), psát (psal)", "Los participios pasados irregulares más usados en historias cotidianas."),
    (35, 3, "Contar el fin de semana y anécdotas", "potkat, užít si, navštívit", "Encadenar acciones pasadas con včera, minulý týden, pak y potom."),
    (36, 3, "Futuro de ser/estar (budu)", "být en futuro (budu, budeš, bude, budeme, budete, budou)", "Hablar de dónde estarás, cómo será un plan y estados futuros."),
    (37, 3, "Futuro compuesto (budu + infinitivo)", "budu pracovat, budu studovat, budu bydlet", "Expresar acciones futuras en progreso o habituales con verbos imperfectivos."),
    (38, 3, "Futuro de verbos de movimiento", "půjdu, pojedu, poletím", "Formas especiales de futuro para ir a pie, en transporte o en avión sin usar budu."),
    (39, 3, "Aspecto verbal I: proceso vs. resultado", "dělat / udělat, psát / napsat, číst / přečíst", "Entender de forma práctica la diferencia entre acción en curso (imperfectivo) y acción completada (perfectivo)."),
    (40, 3, "Futuro simple con verbos perfectivos", "koupím, zavolám, pomůžu, řeknu", "Usar el presente de un verbo perfectivo para expresar futuro puntual y completado."),
    (41, 3, "Pares aspectuales del día a día", "dávat / dát, brát / vzít, říkat / říct", "Elegir el par correcto en pasado y futuro según si hablas de hábito o de un hecho concreto."),
    (42, 3, "Condicional: deseos y cortesía (bych)", "chtěl bych, mohl bys, rád bych", "Formar peticiones muy educadas y expresar deseos con bych, bys, by, bychom, byste."),
    (43, 3, "Hipótesis y consejos (kdybych)", "kdybych měl, kdybych byl", "Hablar de situaciones hipotéticas y dar consejos (Kdybych byl tebou...)."),
    (44, 3, "Imperativo: instrucciones y avisos", "pojď, dej, řekni, počkej, nechoď", "Dar órdenes suaves, indicaciones y consejos en tú (ty) y usted/vosotros (vy)."),
    (45, 3, "Dativo en profundidad (a quién)", "dát, poslat, koupit, říct, pomoct", "Usar pronombres (mi, ti, mu, jí, nám, vám, jim) y sustantivos en dativo con verbos de comunicación y entrega."),
    (46, 3, "Vocativo: dirigirse a personas", "ahoj Petře, pane Nováku, paní Nováková, kamaráde", "Cómo cambia el nombre o título al llamar a alguien directamente en checo."),
    (47, 3, "Narrar historias y conectores de tiempo", "nejdřív, pak, mezitím, zatímco, nakonec", "Construir relatos completos conectando pasado, contexto y desenlace."),
    (48, 3, "Gimnasio total de tiempos y aspectos", "presente / pasado / futuro / condicional", "Saltar con soltura entre los 4 tiempos y elegir el aspecto adecuado en escenas reales."),

    # FASE 4: COHESIÓN, REGISTRO Y DOMINIO REAL EN CHECO (U49-U65)
    (49, 4, "Conectores de causa, contraste y condición", "protože, i když, přestože, kdyby, aby", "Unir cláusulas largas con matices de causa, concesión y finalidad usando aby correctamente."),
    (50, 4, "Checo coloquial vs. formal (obecná čeština)", "dobrej/dobrý, velký/velké, můžu/mohu, jo/ano", "Reconocer y usar el registro natural de la calle frente al checo estándar escrito."),
    (51, 4, "Verbos reflexivos (se / si) y reciprocidad", "těšit se, bát se, pamatovat si, domluvit se", "Dominar la diferencia práctica entre se y si y su posición obligatoria en la frase."),
    (52, 4, "Verbos de movimiento con prefijos", "přijít, odejít, vejít, vyjít, projít, dojít", "Cómo los prefijos transforman el sentido espacial de jít y jet en situaciones reales."),
    (53, 4, "Pasiva y expresiones impersonales", "říká se, dělá se, je otevřeno, bylo napsáno", "Describir normas, procesos, carteles y noticias sin mencionar un sujeto concreto."),
    (54, 4, "Trabajo, reuniones y correo profesional", "domluvit, navrhnout, poslat, vyřešit, schválit", "Redactar correos claros, pactar plazos y negociar soluciones en un entorno laboral checo."),
    (55, 4, "Burocracia, vivienda y alquiler", "podepsat, pronajmout, nahlásit, vyřídit", "Contratos de piso, empadronamiento, fianza, facturas y trámites habituales en Chequia."),
    (56, 4, "Salud avanzada y emergencias", "vyšetřit, předepsat, zotavit se, poradit", "Explicar síntomas con precisión al médico, seguros, recetas y urgencias."),
    (57, 4, "Debate, argumentos y matizar opiniones", "tvrdit, pochybovat, souhlasit, namítnout", "Defender un punto de vista con educación, ceder parcialmente y contraargumentar."),
    (58, 4, "Noticias, sociedad y actualidad", "oznámit, rozhodnout, ovlivnit, změnit se", "Comprender titulares, economía básica, medioambiente y temas sociales."),
    (59, 4, "Cultura, cine, libros y reseñas", "doporučit, zapůsobit, odehrávat se, líbit se", "Recomendar películas, series, música o libros detallando qué te gustó o falló."),
    (60, 4, "Viajes complejos e imprevistos", "zrušit, přeložit, stihnout, ztratit, reklamovat", "Gestionar vuelos cancelados, equipaje perdido y reclamaciones con calma."),
    (61, 4, "Expresiones idiomáticas y humor checo", "mít štěstí, stát za to, přijít vhod, nevadí", "Frases hechas de uso diario que hacen sonar tu checo verdaderamente natural."),
    (62, 4, "Oraciones de relativo y descripciones precisas", "který, která, které, jenž, co", "Enlazar descripciones ricas declinando který según el caso de la subordinada."),
    (63, 4, "Estilo indirecto y contar lo que dijeron", "říkal, že..., ptal se, jestli..., slíbil, že...", "Transmitir conversaciones, preguntas y promesas ajenas sin errores de concordancia."),
    (64, 4, "Negociación, diplomacia y cortesía avanzada", "mohl bych poprosit, nevadilo by vám, domnívám se", "Suavizar peticiones, rechazar propuestas con tacto y llegar a acuerdos."),
    (65, 4, "Maestría práctica: entrevista y relato libre", "síntesis integral de casos, aspecto y registros", "Sostener una conversación completa sobre tu trayectoria, proyectos y planes de futuro."),
]

TEMARIO_FR = [
    # FASE 1: KIT DE CONVERSACIÓN BASE EN FRANCÉS (U1-U12)
    (1, 1, "Saludos, cortesía y ser/estar (être)", "être (suis, es, est, sommes, êtes, sont)", "Saludos (bonjour, salut, merci), pronombres sujeto (je/tu/il/elle/on/nous/vous), verbo être y fonética de letras mudas finales."),
    (2, 1, "Presentaciones, elisiones y negación (ne...pas)", "être negativo, s'appeler", "Elisión obligatoria (j'ai, c'est, l'ami), negar con ne...pas, preguntas con est-ce que y presentarse."),
    (3, 1, "Tener (avoir), artículos y género", "avoir (ai, as, a, avons, avez, ont)", "Artículos definidos e indefinidos (le/la/l'/les, un/une/des), expresar edad y posesiones cotidianas."),
    (4, 1, "Pedir comida y artículos partitivos", "vouloir, prendre, boire", "Artículos partitivos (du, de la, de l', des) en el café y restaurante, cortesía con je voudrais."),
    (5, 1, "Verbos regulares en -er y rutina", "parler, habiter, travailler, aimer", "Conjugación del 1er grupo (-er) y sus terminaciones silenciosas (-e, -es, -e, -ent), hablar de tu día."),
    (6, 1, "Ir a sitios (aller) y artículos contractos", "aller (vais, vas, va, allons, allez, vont)", "Contracciones obligatorias (au, à la, à l', aux) y lugares de la ciudad."),
    (7, 1, "Hacer (faire), actividades y el tiempo", "faire (fais, fais, fait, faisons, faites, font)", "Expresiones con faire (faire du sport, il fait beau) y planes habituales."),
    (8, 1, "Poder, deber y saber (modales)", "pouvoir, devoir, savoir", "Pedir permiso, obligaciones y habilidades con verbo modal + infinitivo."),
    (9, 1, "Preguntas reales (où, quand, comment, pourquoi)", "venir, comprendre, connaître", "Formular preguntas naturales (entonación, est-ce que) y usar liaison básica."),
    (10, 1, "Posesivos y familia", "avoir, vivre, présenter", "Adjetivos posesivos (mon/ma/mes, ton/ta/tes, son/sa/ses, notre/votre/leur) y relaciones."),
    (11, 1, "Números, la hora y horarios", "commencer, finir, ouvrir, fermer", "Decir la hora (il est...), días de la semana, citas y horarios de tiendas."),
    (12, 1, "Síntesis práctica de Fase 1", "être, avoir, aller, faire, vouloir, poder", "Supervivencia real en francés combinando cortesía, pedidos, horarios y presentaciones."),

    # FASE 2: EXPANSIÓN DE VOCABULARIO Y MUNDO REAL (U13-U30)
    (13, 2, "La casa, habitaciones y preposiciones", "habiter, chercher, trouver, mettre", "Describir tu piso y situar objetos (dans, sur, sous, devant, derrière, à côté de)."),
    (14, 2, "Transporte, direcciones y la ciudad", "prendre, tourner, traverser, descendre", "Moverse en metro/tren/bus, pedir indicaciones y usar imperativo básico (tournez, prenez)."),
    (15, 2, "Compras, ropa y precios", "acheter, payer, essayer, coûter", "Tallas, colores con concordancia de género, pagar con tarjeta y preguntar precios."),
    (16, 2, "Comida, mercado y cantidades", "manger, cuisiner, préparer, choisir", "Cantidades con de (un kilo de, beaucoup de, un peu de) y hacer la compra."),
    (17, 2, "Verbos reflexivos y rutina diaria", "se lever, se laver, s'habiller, se coucher", "Rutinas de mañana y noche con pronombres reflexivos (me, te, se, nous, vous)."),
    (18, 2, "El cuerpo, la salud y la farmacia", "avoir mal, se sentir, dormir, respirer", "Expresar dolor (j'ai mal à la tête / au dos) y pedir consejo médico."),
    (19, 2, "Tiempo libre, cine, música y deporte", "jouer, regarder, écouter, lire", "Diferencia entre jouer à (deporte) y jouer de (instrumento), invitar a planes."),
    (20, 2, "El clima, estaciones y vacaciones", "pleuvoir, neiger, partir, voyager", "Hablar del tiempo, meses, maletas y destinos de vacaciones."),
    (21, 2, "Trabajo, estudios y oficina", "étudier, écrire, envoyer, organiser", "Profesiones sin artículo (je suis ingénieur), reuniones, correos y tecnología."),
    (22, 2, "Futuro próximo (aller + infinitif)", "aller + infinitivo", "Hablar de planes inmediatos y próximos con estructura natural (je vais partir)."),
    (23, 2, "Pasado reciente (venir de + infinitif)", "venir de + infinitivo", "Expresar acciones que acaban de ocurrir (je viens d'arriver)."),
    (24, 2, "Pronombres COD (me, te, le, la, les)", "voir, appeler, inviter, écouter", "Evitar repeticiones colocando el pronombre objeto directo delante del verbo."),
    (25, 2, "Pronombres COI (me, te, lui, leur)", "parler à, téléphoner à, donner à, écrire à", "Distinguir lui/leur y combinar respuestas rápidas en conversación."),
    (26, 2, "Los pronombres mágicos Y y EN", "y aller, en vouloir, en avoir, en parler", "Sustituir lugares con y y cantidades/partitivos con en (j'y vais, j'en veux)."),
    (27, 2, "Comparativos y superlativos", "préférer, comparer, choisir, valoir", "Comparar con plus/moins/aussi... que, meilleur/mieux y formar superlativos."),
    (28, 2, "Adjetivos irregulares y posición", "être, devenir, paraître, rester", "Adjetivos antes del sustantivo (beau/nouveau/vieux, petit/grand) y concordancia."),
    (29, 2, "Negaciones avanzadas (jamais, plus, rien, personne)", "ne...jamais, ne...plus, ne...rien, ne...personne", "Matizar negaciones en el día a día y en respuestas cortas."),
    (30, 2, "Síntesis práctica de Fase 2", "repaso activo de pronombres, rutina y planes", "Resolver escenas completas de ciudad, compras, salud y ocio en francés."),

    # FASE 3: TIEMPOS VERBALES Y RELATOS (U31-U48)
    (31, 3, "Passé composé I: verbos con avoir", "parler, finir, manger, acheter (passé composé)", "Formar el pasado más usado en francés con avoir + participio pasado regular."),
    (32, 3, "Passé composé II: participios irregulares", "faire (fait), voir (vu), prendre (pris), boire (bu), dire (dit)", "Dominar los participios irregulares imprescindibles para contar tu día."),
    (33, 3, "Passé composé III: verbos con être", "aller, venir, arriver, partir, entrer, sortir, rester", "Verbos de movimiento y reflexivos con être y concordancia de género/número."),
    (34, 3, "Imparfait: hábitos y descripciones del pasado", "être (étais), avoir (avais), faire (faisais), aller (allais)", "Describir recuerdos, infancia, paisajes y rutinas pasadas con el imparfait."),
    (35, 3, "Passé composé vs. Imparfait en relatos", "contraste acción puntual vs. contexto", "Combinar ambos pasados para contar anécdotas fluidas como un nativo."),
    (36, 3, "Futur simple I: planes y predicciones", "parlerai, finirai, serai, aurai, irai, ferai", "Formar el futuro simple regular e irregular para proyectos a medio y largo plazo."),
    (37, 3, "Futur simple II: hipótesis reales (si + présent)", "si + presente → futuro simple", "Expresar condiciones reales y planes sujetos a una condición."),
    (38, 3, "Conditionnel présent: cortesía y deseos", "voudrais, pourrais, devrais, aimerais", "Pedir cosas con elegancia, dar consejos (tu devrais) y expresar deseos."),
    (39, 3, "Hipótesis imaginarias (si + imparfait → conditionnel)", "si j'avais..., je ferais...", "Imaginar escenarios alternativos y responder a qué harías si..."),
    (40, 3, "Plus-que-parfait: el pasado anterior", "avais fait, étais parti", "Ordenar acontecimientos en una historia indicando qué ocurrió antes."),
    (41, 3, "Subjonctif présent I: necesidad y deseo", "il faut que, je veux que, j'aimerais que", "Introducir el subjuntivo francés en expresiones cotidianas de obligación y deseo."),
    (42, 3, "Subjonctif présent II: emociones y duda", "je suis content que, j'ai peur que, je ne pense pas que", "Expresar sentimientos, sorpresa o incertidumbre con subjuntivo."),
    (43, 3, "Pronombres relativos (qui, que, où, dont)", "relativos en descripciones largas", "Unir frases elegantes y precisas evitando cortes artificiales."),
    (44, 3, "Voz pasiva y construcciones con ON", "on dit que, c'est fait, être + participio", "Usar on de forma natural y comprender titulares y procesos en pasiva."),
    (45, 3, "El gerundio (en + participe présent)", "en marchant, en travaillant, en faisant", "Expresar simultaneidad, manera o condición con en + -ant."),
    (46, 3, "Estilo indirecto en presente y pasado", "il a dit que, elle a demandé si", "Contar lo que otra persona dijo, preguntó o recomendó."),
    (47, 3, "Conectores de relato y tiempo", "d'abord, ensuite, puis, pendant que, enfin, depuis", "Estructurar historias claras con marcadores temporales precisos."),
    (48, 3, "Gimnasio total de tiempos en francés", "présent / passé composé / imparfait / futur / conditionnel", "Alternar tiempos verbales con precisión en conversaciones y relatos reales."),

    # FASE 4: COHESIÓN, REGISTRO Y DOMINIO NATIVO (U49-U65)
    (49, 4, "Conectores lógicos de causa y consecuencia", "parce que, puisque, grâce à, à cause de, donc, alors", "Construir explicaciones matizadas distinguiendo causas positivas y negativas."),
    (50, 4, "Conectores de contraste y concesión", "mais, pourtant, cependant, bien que (+ subj.), malgré", "Matizar ideas, contrastar argumentos y usar bien que correctamente."),
    (51, 4, "Francés coloquial vs. estándar (familier / soutenu)", "ça va / comment allez-vous, bosser / travailler, bouffer / manger", "Comprender el francés hablado real (omisión de ne, ça, on) sin perder registro formal."),
    (52, 4, "Doble pronombre (je te le donne, il m'en parle)", "orden de pronombres combinados", "Combinar dos pronombres delante del verbo con fluidez en respuestas rápidas."),
    (53, 4, "Conditionnel passé y reproches / arrepentimientos", "j'aurais dû, tu aurais pu, si j'avais su", "Hablar de cosas que debiste hacer o hipótesis en el pasado."),
    (54, 4, "Trabajo, entrevistas y correo profesional", "postuler, gérer, proposer, convenir, rédiger", "Formulas de cortesía en correos, entrevistas y reuniones en francés."),
    (55, 4, "Vivienda, alquiler y trámites en Francia", "louer, signer, déclarer, renouveler", "Contratos, fianza, seguro, banco y gestiones administrativas cotidianas."),
    (56, 4, "Salud, bienestar y sistema sanitario", "consulter, prescrire, guérir, prévenir", "Explicar síntomas complejos, citas médicas y hábitos de salud."),
    (57, 4, "Debate, argumentación y matices", "à mon avis, il me semble que, d'un côté... de l'autre", "Defender posturas, discrepar con diplomacia y estructurar un argumento."),
    (58, 4, "Actualidad, sociedad y medioambiente", "l'environnement, l'économie, les médias, agir", "Comentar noticias, retos ecológicos y cambios sociales con vocabulario preciso."),
    (59, 4, "Cultura, cine, gastronomía y reseñas", "recommander, critiquer, savourer, émouvoir", "Hablar de libros, cine, arte y cocina francesa con adjetivos expresivos."),
    (60, 4, "Viajes complejos e imprevistos", "annuler, rembourser, reporter, réclamer", "Resolver retrasos, reservas, equipaje perdido y reclamaciones."),
    (61, 4, "Expresiones idiomáticas francesas esenciales", "avoir la pêche, coûter les yeux de la tête, laisser tomber", "Modismos frecuentes que dan naturalidad y color al francés hablado."),
    (62, 4, "Pronombres relativos compuestos (lequel, auquel, duquel)", "avec lequel, auquel, à laquelle", "Precisar referencias tras preposiciones en registro cuidado."),
    (63, 4, "Subjonctif passé y concordancia avanzada", "bien qu'il soit parti, avant qu'il ne vienne", "Expresar anterioridad y matices temporales en subordinadas."),
    (64, 4, "Negociación, persuasión y diplomacia", "serait-il possible de, je vous propose de, convenons de", "Negociar acuerdos, suavizar negativas y liderar conversaciones."),
    (65, 4, "Maestría práctica: conversación abierta y síntesis", "síntesis integral de tiempos, pronombres y registros", "Sostener una charla completa sobre tu experiencia, valores y proyectos en francés."),
]

TEMARIO_ES = [
    # FASE 1 (U1-U12)
    (1, 1, "Greetings, Politeness & Ser / Estar", "ser, estar (presente)", "Essential greetings, Spanish vowels, and the core difference between ser (identity) and estar (state/location)."),
    (2, 1, "Introducing Yourself, Tener & Questions", "tener, llamarse (presente)", "Share your name, origin, and age with tener, and ask clear questions using ¿dónde?, ¿cómo?, and ¿quién?."),
    (3, 1, "At the Café, Articles & Ordering", "querer, necesitar (presente)", "Order drinks and food with querer and necesitar, and master masculine/feminine articles (el/la, un/una)."),
    (4, 1, "Numbers, Prices & Hay (There is / are)", "haber (hay), costar (presente)", "Count 1–100, ask prices, talk about what exists in a place with hay, and use basic possessives (mi, tu, su)."),
    (5, 1, "Regular -ar Verbs & Daily Actions", "hablar, trabajar, estudiar, comprar", "Conjugate regular -ar verbs in the present tense, negate with no, and ask direct yes/no questions."),
    (6, 1, "Regular -er / -ir Verbs & Preferences", "comer, beber, vivir, escribir, abrir", "Conjugate regular -er and -ir verbs, express likes/preferences, and connect ideas with y, o, pero, porque."),
    (7, 1, "Going Places: Ir, Venir & Prepositions", "ir, venir (presente + a/de/en)", "Talk about everyday places (casa, trabajo, estación, tienda) and use contractions al and del."),
    (8, 1, "Gustar & Talking About Likes", "gustar, encantar (me/te/le gusta/gustan)", "Express likes and dislikes naturally with gustar/encantar and indirect object pronouns."),
    (9, 1, "Time, Days & Everyday Routine", "hacer, salir, empezar (presente)", "Tell the time, name days of the week, and describe your schedule with stem-changing verbs."),
    (10, 1, "Can, Must & Know: Poder, Deber, Saber", "poder, deber, saber, conocer", "Express ability, obligation, and the difference between saber (facts/skills) and conocer (people/places)."),
    (11, 1, "Family, People & Describing Appearance", "parecerse, llevar, tener", "Describe family members and friends with accurate gender/number agreement in adjectives."),
    (12, 1, "Phase 1 Synthesis: Real-Life Dialogue", "ser/estar, tener, ir, querer, gustar", "Combine greetings, ordering, directions, routines, and likes in natural everyday conversations."),
    # FASE 2 (U13-U30)
    (13, 2, "Reflexive Verbs & Morning Routine", "levantarse, ducharse, vestirse, acostarse", "Describe daily personal habits using reflexive pronouns (me, te, se, nos, os, se)."),
    (14, 2, "Home, Rooms & Furniture", "estar + preposiciones de lugar, limpiar, ordenar", "Describe apartments, rooms, and where objects are located (encima, debajo, al lado, enfrente)."),
    (15, 2, "Food, Cooking & Supermarket Shopping", "cocinar, probar, pedir, traer", "Buy groceries, talk about ingredients, quantities, and order full meals at a restaurant."),
    (16, 2, "Near Future: Ir a + Infinitive", "ir a + infinitivo, pensar + infinitivo", "Talk clearly about upcoming plans, intentions, and weekend arrangements."),
    (17, 2, "Present Continuous: Estar + Gerundio", "estar + -ando / -iendo (leyendo, durmiendo)", "Describe actions happening right now and contrast them with habitual present tense."),
    (18, 2, "Weather, Seasons & Outdoor Plans", "hacer (calor/frío), llover, nevar", "Discuss the forecast, seasons, and adapt plans depending on the weather."),
    (19, 2, "Clothing, Colors & Shopping in Stores", "probarse, quedar bien, cambiar, pagar", "Shop for clothes, ask for sizes and colors, and express how something fits."),
    (20, 2, "City, Directions & Public Transport", "seguir, girar, cruzar, bajar, subir", "Ask for and give clear street directions and navigate metro, bus, and train travel."),
    (21, 2, "Health, Body Parts & At the Pharmacy", "doler (me duele/duelen), sentirse, descansar", "Explain common symptoms, aches, and ask for basic help at a doctor or pharmacy."),
    (22, 2, "Direct Object Pronouns (lo, la, los, las)", "ver, comprar, buscar, entender + pronombres OD", "Avoid repeating nouns by placing direct object pronouns naturally before conjugated verbs or attached to infinitives."),
    (23, 2, "Indirect Object Pronouns (me, te, le, nos)", "dar, decir, preguntar, regalar, enviar", "Talk about giving, telling, and asking things to people using indirect object pronouns."),
    (24, 2, "Comparisons & Superlatives", "más... que, menos... que, tan... como, el más", "Compare places, prices, and habits, including irregulars mejor, peor, mayor, menor."),
    (25, 2, "Hobbies, Sports & Free Time", "jugar, practicar, tocar, quedar con", "Talk about sports, music, and making social plans with friends."),
    (26, 2, "Work, Professions & Office Life", "trabajar de, dedicarse a, reunirse, preparar", "Describe your job, workplace tasks, colleagues, and professional routines."),
    (27, 2, "Technology, Phone & Online Communication", "enviar, descargar, conectar, buscar, apagar", "Handle everyday tech, messages, calls, and basic troubleshooting in Spanish."),
    (28, 2, "Por vs. Para: Core Everyday Uses", "viajar por, trabajar para, gracias por, es para", "Master the essential difference between por (cause, exchange, route) and para (purpose, recipient, deadline)."),
    (29, 2, "Affirmative Imperative & Giving Advice", "ven, haz, pon, di, sigue, escucha", "Give friendly instructions, recipes, and directions with tú and usted commands."),
    (30, 2, "Phase 2 Synthesis: City & Daily Life", "ir a, estar + gerundio, por/para, pronombres", "Navigate real-world errands, plans, and social interactions smoothly."),
    # FASE 3 (U31-U48)
    (31, 3, "Present Perfect: Pretérito Perfecto", "haber (he, has, ha...) + participio (-ado/-ido)", "Talk about recent experiences and things you have done today, this week, or in your life."),
    (32, 3, "Irregular Participles & Life Experiences", "hecho, dicho, visto, escrito, vuelto, abierto", "Use common irregular participles with ya, todavía no, alguna vez, and nunca."),
    (33, 3, "Simple Past: Pretérito Indefinido (Regular)", "hablé, comí, viví (ayer, la semana pasada)", "Narrate completed past events clearly with time markers like ayer, anoche, and hace dos días."),
    (34, 3, "Key Irregulars in Pretérito Indefinido", "fui, tuve, estuve, hice, pude, puse, vine, dije", "Master the highest-frequency irregular past stems in everyday storytelling."),
    (35, 3, "Imperfect Tense: Pretérito Imperfecto", "hablaba, comía, era, iba, veía", "Describe childhood habits, ongoing past states, age, time, and background scenes."),
    (36, 3, "Indefinido vs. Imperfecto in Stories", "cuando + indefinido / mientras + imperfecto", "Combine background descriptions (imperfecto) with interrupting events (indefinido) naturally."),
    (37, 3, "Pluperfect: Pretérito Pluscuamperfecto", "había + participio", "Explain what had already happened before another past event in clear narratives."),
    (38, 3, "Simple Future: Futuro Simple", "hablaré, tendré, haré, podré, saldré", "Make predictions, promises, and express probability about the present."),
    (39, 3, "Simple Conditional: Condicional Simple", "me gustaría, podría, debería, haría", "Make polite requests, give advice, and talk about hypothetical wishes."),
    (40, 3, "Double Object Pronouns (se lo / me la)", "dárselo, decírmelo, traértela", "Combine indirect and direct object pronouns naturally, including le/les -> se."),
    (41, 3, "Negative Imperative & Prohibitions", "no hables, no vayas, no digas, no te preocupes", "Give warnings, set boundaries, and offer reassurance using negative commands."),
    (42, 3, "Introduction to Present Subjunctive (Wishes)", "querer que, esperar que, ojalá + subjuntivo", "Express wishes, hopes, and preferences about what others do."),
    (43, 3, "Subjunctive for Emotions & Value Judgments", "me alegra que, es importante que, siento que", "React emotionally and evaluate situations using subjunctive triggers."),
    (44, 3, "Subjunctive for Doubt, Denial & Uncertainty", "no creo que, dudo que, puede que, quizás", "Contrast indicative certainty (creo que) with subjunctive doubt (no creo que)."),
    (45, 3, "Time Clauses: Cuando, Hasta que, En cuanto", "cuando llegue, antes de que, después de que", "Link future events smoothly using subjunctive in forward-looking time clauses."),
    (46, 3, "Relative Clauses (que, quien, donde, cuyo)", "el lugar donde, la persona que, lo que", "Connect ideas into richer sentences without choppy repetition."),
    (47, 3, "Travel Stories, Anecdotes & Unexpected Events", "perder, retrasarse, equivocarse, solucionar", "Tell detailed travel stories mixing past tenses and natural reactions."),
    (48, 3, "Phase 3 Synthesis: Past, Future & Subjunctive", "indefinido/imperfecto, futuro, condicional, subjuntivo", "Weave past narratives, future plans, and opinions into fluid conversation."),
    # FASE 4 (U49-U65)
    (49, 4, "Logical Connectors: Cause & Consequence", "ya que, puesto que, por eso, así que, por lo tanto", "Build nuanced explanations and structured arguments in speech and writing."),
    (50, 4, "Contrast & Concession (Aunque + Ind./Subj.)", "aunque, sin embargo, a pesar de, no obstante", "Contrast viewpoints and master aunque with indicative vs. subjunctive."),
    (51, 4, "Imperfect Subjunctive & Polite Requests", "quisiera, pudiera, si tuviera, como si fuera", "Form the imperfect subjunctive and use it for courtesy and unreal comparisons."),
    (52, 4, "Conditional Sentences (Si + Imperfecto Subj.)", "si tuviera tiempo, viajaría; si pudiera, lo haría", "Discuss unlikely or imaginary scenarios fluently with type 2 conditionals."),
    (53, 4, "Past Hypotheticals & Regrets", "si hubiera sabido, habría ido; deberías haber...", "Express past regrets, hindsight, and type 3 conditional scenarios."),
    (54, 4, "Passive Voice & Impersonal 'Se'", "se vende, se dice que, fue construido por", "Use natural Spanish passive 'se' and impersonal structures instead of literal English passives."),
    (55, 4, "Verbal Periphrases (Llevar, Seguir, Acabar de)", "llevar + gerundio, dejar de, volver a, ponerse a", "Express duration, change of state, and repetition like a native speaker."),
    (56, 4, "Verbs of Change (Ponerse, Volverse, Hacerse)", "ponerse nervioso, hacerse rico, quedarse sorprendido", "Choose the right 'to become' verb depending on emotion, effort, or lasting change."),
    (57, 4, "Reported Speech: Estilo Indirecto", "me dijo que vendría, preguntó si había llegado", "Relay what someone else said with accurate tense shifts and time references."),
    (58, 4, "Colloquial vs. Formal Spanish Registers", "tú vs. usted, quedar, molar, dar igual, estimar", "Switch naturally between relaxed everyday Spanish and polished formal communication."),
    (59, 4, "Work, Interviews & Professional Emails", "solicitar, gestionar, proponer, acordar, redactar", "Handle job interviews, meetings, and courteous professional emails in Spanish."),
    (60, 4, "Housing, Contracts & Bureaucracy", "alquilar, firmar, empadronarse, renovar, reclamar", "Navigate leases, deposits, banking, and administrative procedures confidently."),
    (61, 4, "Debate, Persuasion & Nuanced Opinions", "en mi opinión, conviene que, por un lado... por otro", "Defend positions, disagree diplomatically, and hedge claims naturally."),
    (62, 4, "News, Society & Environment", "sostenibilidad, economía, medios, debatir, impulsar", "Discuss current events, social trends, and environmental challenges with precision."),
    (63, 4, "Culture, Cinema, Gastronomy & Reviews", "recomendar, emocionar, criticar, saborear, destacar", "Review films, books, music, and Spanish/Latin American cuisine expressively."),
    (64, 4, "Essential Spanish Idioms & Discourse Markers", "echar una mano, no pasa nada, en fin, o sea, por supuesto", "Sound genuinely natural with high-frequency idioms and conversational fillers."),
    (65, 4, "Practical Mastery: Open Conversation & Synthesis", "síntesis integral de tiempos, subjuntivo y registros", "Hold an open, nuanced conversation about your background, values, and future goals in Spanish."),
]

# =========================================================================
# DETECCIÓN DIFERENCIAL DE IDIOMA (es / fr / cs / en)
# =========================================================================

# Tokens funcionales y léxico de alta frecuencia exclusivos de cada idioma
# (se excluyen homógrafos compartidos con español como un, la, de, en, tu, me, te, se, si, son, es, no, a, bien, mal, que, café)
LANG_EXCLUSIVE_TOKENS = {
    "es": {
        "el", "los", "las", "una", "unos", "unas", "del", "al", "con", "para", "por", "sin",
        "sobre", "entre", "desde", "hacia", "yo", "tú", "él", "ella", "ellos", "ellas",
        "nosotros", "nosotras", "vosotros", "usted", "ustedes", "esto", "eso", "aquello",
        "este", "esta", "estos", "estas", "ese", "esa", "esos", "esas", "mis", "tus", "sus",
        "nuestro", "nuestra", "nuestros", "nuestras", "lo", "les", "algo", "nada", "todo",
        "todos", "todas", "alguien", "nadie", "mucho", "mucha", "muchos", "muchas", "poco",
        "poca", "pocos", "pocas", "muy", "más", "menos", "también", "tampoco", "siempre",
        "nunca", "todavía", "aún", "aquí", "allí", "ahí", "hoy", "mañana", "ayer", "ahora",
        "después", "antes", "luego", "pronto", "tarde", "temprano", "pero", "porque", "aunque",
        "cuando", "cuándo", "donde", "dónde", "como", "cómo", "quien", "quién", "qué", "cuál",
        "cuánto", "cuánta", "cuántos", "cuántas", "sí", "hola", "adiós", "gracias", "perdón",
        "disculpa", "favor", "buenos", "buenas", "días", "tardes", "noches",
        "soy", "eres", "somos", "estoy", "estás", "está", "estamos", "están",
        "tengo", "tienes", "tiene", "tenemos", "tienen", "quiero", "quieres", "quiere",
        "queremos", "quieren", "necesito", "necesitas", "necesita", "necesitamos",
        "puedo", "puedes", "puede", "podemos", "pueden", "debo", "debes", "debe", "debemos",
        "voy", "vas", "va", "vamos", "van", "hago", "haces", "hace", "hacemos", "hacen", "hacer",
        "digo", "dices", "dice", "decimos", "sabe", "sabes", "sabemos", "saben", "saber",
        "entiendo", "entiendes", "entiende", "entendemos", "comprendo", "comprendes", "comprende",
        "comprender", "gusta", "gustan", "hay", "había", "será", "estará", "tomo", "tomas",
        "toma", "tomamos", "busco", "buscas", "busca", "buscamos", "trabajo", "trabajas",
        "trabaja", "trabajamos", "vivo", "vives", "vive", "vivimos", "hablo", "hablas", "habla",
        "hablamos", "llamo", "llamas", "llama", "encantado", "encantada", "cansado", "cansada",
        "buen", "bueno", "buena", "malo", "mala", "nuevo", "nueva", "viejo", "vieja",
        "pequeño", "pequeña", "amigo", "amiga", "casa", "calle", "ciudad", "agua", "comida",
        "dinero", "tiempo", "llave", "cocina", "pregunta", "preguntas", "respuesta", "coche",
        "estación", "aeropuerto", "tienda", "oficina", "escuela", "médico", "hermano", "hermana",
        "padre", "madre", "hijo", "hija", "hombre", "mujer", "niño", "niña", "gente", "cosa",
        "cosas", "vez", "veces", "año", "años", "mes", "meses", "semana", "semanas", "hora",
        "horas", "noche", "día", "españa"
    },
    "fr": {
        "je", "vous", "nous", "ils", "elles", "suis", "sommes", "êtes", "sont", "avons", "avez",
        "ont", "dois", "doit", "devons", "devez", "peux", "peut", "pouvons", "pouvez", "veux",
        "veut", "voulons", "voulez", "faut", "pas", "très", "avec", "dans", "pour", "chez",
        "mais", "aussi", "toujours", "jamais", "comprendre", "comprends", "comprend", "question",
        "voilà", "merci", "bonjour", "bonsoir", "salut", "oui", "non", "beaucoup", "trop", "peu",
        "tout", "tous", "rien", "maintenant", "demain", "hier", "cet", "cette", "ces", "mon",
        "mes", "ton", "tes", "notre", "votre", "leur", "leurs", "du", "des", "au", "aux", "est",
        "était", "étais", "vont", "vais", "allons", "allez", "venir", "viens", "vient", "faire",
        "fais", "fait", "dire", "dis", "dit", "savoir", "sais", "sait", "voir", "vois", "voit",
        "aller", "être", "avoir", "où", "quand", "comment", "pourquoi", "qui", "quoi", "quel",
        "quelle", "quels", "quelles", "parce", "donc", "alors", "puis", "ensuite", "pendant",
        "depuis", "avant", "après", "encore", "déjà", "ici", "là", "aujourd", "hui", "soir",
        "matin", "semaine", "mois", "année", "heure", "temps", "maison", "travail", "ami",
        "amie", "femme", "homme", "enfant", "rue", "ville", "gare", "voiture", "train", "clé",
        "cuisine", "eau", "pain", "vin", "fromage", "petit", "petite", "grand", "grande",
        "bon", "bonne", "mauvais", "nouveau", "nouvelle", "vieux", "vieille", "cher", "chère"
    },
    "cs": {
        "já", "ty", "ona", "ono", "my", "vy", "oni", "ony", "jsem", "jsi", "jsme", "jste",
        "jsou", "není", "nejsem", "nejsi", "nejsme", "nejste", "nejsou", "mám", "máš", "má",
        "máme", "máte", "mají", "nemám", "chci", "chceš", "chce", "chceme", "chcete", "chtějí",
        "nechci", "musím", "musíš", "musí", "musíme", "musíte", "můžu", "můžeš", "může",
        "můžeme", "můžete", "jdu", "jdeš", "jde", "jdeme", "jdete", "jdou", "jedu", "jedeš",
        "jede", "jedeme", "jedete", "jedou", "dělám", "děláš", "dělá", "děláme", "nedělám",
        "mluvím", "mluvíš", "mluví", "mluvíme", "rozumím", "rozumíš", "rozumí", "nerozumím",
        "vím", "víš", "ví", "nevím", "potřebuji", "potřebuješ", "potřebuje", "bydlím", "pracuji",
        "studuji", "ahoj", "dobrý", "dobrá", "dobré", "dobře", "špatně", "děkuji", "díky",
        "prosím", "ano", "tady", "tam", "kde", "kam", "kdy", "proč", "jak", "co", "kdo",
        "kolik", "dnes", "zítra", "včera", "teď", "vždycky", "nikdy", "často", "trochu",
        "hodně", "málo", "velmi", "moc", "taky", "také", "ale", "protože", "nebo", "když",
        "jestli", "že", "tento", "tato", "toto", "tohle", "tenhle", "můj", "moje", "tvůj",
        "tvoje", "náš", "naše", "váš", "vaše", "práce", "domů", "doma", "město", "ulice",
        "obchod", "nádraží", "vlak", "autobus", "škola", "kancelář", "voda", "káva", "pivo",
        "jídlo", "polévka", "účet", "chutná", "česky", "anglicky", "rád", "ráda", "všechno",
        "nic", "něco", "nikdo", "někdo", "být", "mít", "jít", "jet", "chtít", "muset", "moci"
    },
    "en": {
        "the", "and", "you", "your", "yours", "that", "this", "these", "those", "with", "from",
        "they", "them", "their", "she", "her", "his", "him", "our", "ours", "are", "were", "was",
        "been", "being", "have", "has", "had", "does", "did", "will", "would", "could", "should",
        "must", "can", "not", "but", "because", "what", "where", "when", "why", "who", "how",
        "which", "here", "there", "very", "good", "bad", "please", "thank", "thanks", "sorry",
        "excuse", "hello", "hi", "bye", "goodbye", "want", "wants", "need", "needs", "like",
        "likes", "know", "knows", "think", "thinks", "work", "works", "working", "going", "go",
        "goes", "went", "today", "tomorrow", "yesterday", "always", "never", "often", "sometimes",
        "really", "something", "nothing", "everything", "someone", "anyone", "everyone",
        "understand", "speak", "speaks", "english", "my", "we", "he", "it", "its", "is", "am",
        "of", "to", "in", "on", "at", "for", "by", "about", "into", "out", "up", "down", "off",
        "over", "under", "again", "still", "just", "now", "then", "only", "also", "too", "much",
        "many", "some", "any", "every", "each", "all", "both", "few", "more", "most", "other",
        "such", "own", "same", "so", "than", "if", "or", "as", "yes", "yeah", "home", "house",
        "work", "time", "day", "week", "month", "year", "morning", "night", "water", "coffee",
        "food", "friend", "friends", "name", "live", "lives", "make", "makes", "take", "takes",
        "get", "gets", "give", "gives", "look", "looks", "come", "comes", "see", "sees"
    },
}

HOMOGRAFOS_CON_ES = {
    "fr": {"un", "la", "de", "en", "tu", "me", "te", "se", "si", "son", "es", "no", "a", "mi", "le", "nos", "su", "para", "par", "bien", "mal", "que", "café", "taxi", "hotel", "bus", "metro", "menu", "bar", "film", "normal", "total", "real", "local", "final", "animal", "hospital", "urgent"},
    "en": {"no", "a", "me", "bus", "taxi", "hotel", "bar", "menu", "club", "plan", "normal", "total", "real", "local", "final", "animal", "hospital", "simple", "control", "color", "doctor", "actor", "error", "motor", "radio", "video", "piano", "idea", "extra", "super", "ok"},
    "cs": {"no", "a", "se", "si", "do", "to", "je", "ne", "ten", "ta", "mi", "ti", "te", "me", "na", "za", "od", "po", "pro", "v", "s", "z", "k", "u", "o", "bus", "taxi", "hotel", "bar", "film", "plan", "radio", "video", "piano", "metro", "menu"},
}

LANG_ORTHO_RE = {
    "es_excl": re.compile(r"[ñ¿¡]"),
    "es_acute": re.compile(r"[áéíóú]"),
    "fr_excl": re.compile(r"[çèêëàâôûùîïœ]"),
    "fr_elision": re.compile(r"\b(?:qu|[cdjlmnst])[’'][a-zà-ÿ]", re.IGNORECASE),
    "cs_excl": re.compile(r"[ěščřžýůďťň]"),
    "en_contraction": re.compile(
        r"\b(?:i'm|you're|he's|she's|it's|we're|they're|don't|doesn't|didn't|won't|can't|"
        r"couldn't|wouldn't|shouldn't|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|"
        r"i've|you've|we've|they've|i'll|you'll|he'll|she'll|we'll|they'll|let's|that's|"
        r"there's|what's|where's|who's)\b",
        re.IGNORECASE,
    ),
}

LANG_MORPH_RE = {
    "es": re.compile(r"\b[a-záéíóúñü]{3,}(?:amos|emos|imos|ando|iendo|ción|sión|mente|ado|ada|ido|ida)\b", re.IGNORECASE),
    "fr": re.compile(r"\b[a-zà-ÿ]{3,}(?:eau|eaux|aux|eux|aient|ions|iez|oir|ment)\b", re.IGNORECASE),
    "cs": re.compile(r"\b[a-záčďéěíňóřšťúůýž]{3,}(?:ím|íš|áme|áte|ají|eme|ete|ovat|nout|ství|ost)\b", re.IGNORECASE),
    "en": re.compile(r"\b(?:th[aeiou][a-z]*|[a-z]{3,}(?:ing|tion|ness|ful|less))\b", re.IGNORECASE),
}


def puntuar_idioma(
    texto: str,
    lang: str,
    vocab_extra: set[str] | None = None,
    idioma_contraste: str = "",
) -> float:
    """Puntúa la evidencia exclusiva de que `texto` pertenece al idioma `lang` ('es'|'fr'|'cs'|'en')."""
    if not texto or not lang:
        return 0.0
    low = texto.lower().replace("’", "'")
    lang = lang.lower()
    score = 0.0

    has_fr_excl = bool(LANG_ORTHO_RE["fr_excl"].search(low) or LANG_ORTHO_RE["fr_elision"].search(low))
    has_cs_excl = bool(LANG_ORTHO_RE["cs_excl"].search(low))
    has_es_excl = bool(LANG_ORTHO_RE["es_excl"].search(low))

    # 1. Señales ortográficas exclusivas
    if lang == "es":
        if has_fr_excl or has_cs_excl:
            return 0.0
        if has_es_excl:
            score += 6.0
    elif lang == "fr":
        if has_es_excl or has_cs_excl:
            return 0.0
        if LANG_ORTHO_RE["fr_excl"].search(low):
            score += 6.0
        if LANG_ORTHO_RE["fr_elision"].search(low):
            score += 5.0
    elif lang == "cs":
        if has_es_excl or has_fr_excl:
            return 0.0
        if has_cs_excl:
            score += 6.0
    elif lang == "en":
        if has_es_excl or has_fr_excl or has_cs_excl:
            return 0.0
        if LANG_ORTHO_RE["en_contraction"].search(low):
            score += 5.0

    # 2. Tokens funcionales y léxico exclusivo (excluyendo homógrafos del par)
    homografos = set()
    if lang == "es" and idioma_contraste in HOMOGRAFOS_CON_ES:
        homografos = HOMOGRAFOS_CON_ES[idioma_contraste]
    elif lang in HOMOGRAFOS_CON_ES:
        homografos = HOMOGRAFOS_CON_ES[lang]

    lex = LANG_EXCLUSIVE_TOKENS.get(lang, set())
    tokens = re.findall(r"[^\W\d_']+", low)
    word_hits = 0
    for tok in tokens:
        if tok in homografos:
            continue
        if tok in lex:
            score += 2.5
            word_hits += 1
        elif vocab_extra and lang != "es":
            if tok in vocab_extra and tok not in LANG_EXCLUSIVE_TOKENS["es"]:
                score += 2.0
                word_hits += 1
            elif lang == "cs":
                cand = tok[2:] if tok.startswith("ne") and len(tok) >= 5 else tok
                if len(cand) >= 4:
                    pref = cand[:4]
                    if any(len(w) >= 4 and w.startswith(pref) for w in vocab_extra):
                        score += 1.5
                        word_hits += 1

    # 3. Morfología característica (útil en frases cortas sin diacríticos)
    morph_re = LANG_MORPH_RE.get(lang)
    if morph_re:
        morph_hits = 0
        for m in morph_re.findall(low):
            if m not in homografos and (lang != "fr" or m not in LANG_EXCLUSIVE_TOKENS["es"]):
                morph_hits += 1
        score += min(4.5, morph_hits * 1.5)

    # 4. Tildes agudas compartidas (áéíóú): solo como refuerzo menor si ya hay señal léxica/morfológica
    if lang == "es" and score > 0 and LANG_ORTHO_RE["es_acute"].search(low):
        score += 1.0
    elif lang == "cs" and score > 0 and LANG_ORTHO_RE["es_acute"].search(low):
        score += 1.0

    return score


def esta_invertido(
    texto_obj: str,
    texto_es: str,
    vocab_objetivo: set[str] | None = None,
    lang_id: str = "",
) -> bool:
    """Detecta inversión objetivo↔soporte por puntuación diferencial (matemáticamente idempotente)."""
    if not texto_obj or not texto_es:
        return False
    target = (lang_id or "").lower()
    if target not in ("fr", "cs", "en", "es"):
        return False
    support = "en" if target == "es" else "es"

    s_obj_target = puntuar_idioma(texto_obj, target, vocab_objetivo, idioma_contraste=support)
    s_es_support = puntuar_idioma(texto_es, support, idioma_contraste=target)
    s_obj_support = puntuar_idioma(texto_obj, support, idioma_contraste=target)
    s_es_target = puntuar_idioma(texto_es, target, vocab_objetivo, idioma_contraste=support)

    ajuste_actual = (s_obj_target + s_es_support) - (s_obj_support + s_es_target)
    ajuste_invertido = -ajuste_actual
    return ajuste_invertido >= 3.0 and (s_es_target >= 2.0 or s_obj_support >= 2.0)


def _normalizar_para_igualdad(texto: str) -> str:
    return re.sub(r"[^\w\s]+", " ", (texto or "").lower()).strip()


def es_sin_traducir(
    texto_obj: str,
    texto_es: str,
    vocab_objetivo: set[str] | None = None,
    lang_id: str = "",
) -> bool:
    """Marca error solo si el campo traducción está vacío, copiado de `objetivo` o claramente en el idioma objetivo."""
    if not texto_es or not str(texto_es).strip():
        return True
    if not texto_obj or not str(texto_obj).strip():
        return False

    t1 = _normalizar_para_igualdad(texto_obj)
    t2 = _normalizar_para_igualdad(texto_es)
    if t1 and t1 == t2 and len(t1.split()) >= 2:
        return True

    target = (lang_id or "").lower()
    if target not in ("fr", "cs", "en", "es"):
        return False
    support = "en" if target == "es" else "es"

    s_es_target = puntuar_idioma(texto_es, target, vocab_objetivo, idioma_contraste=support)
    s_es_support = puntuar_idioma(texto_es, support, idioma_contraste=target)
    return s_es_target >= 4.0 and (s_es_target - s_es_support) >= 2.0


MODELOS_RESPALDO = [
    "gemini-3.8-flash",
    "gemini-3.5-flash-lite",
]


def contiene_termino_unicode(oracion: str, termino: str) -> bool:
    """Replica replaceUnicodeWord de app.js: comprueba que termino aparezca como palabra completa Unicode."""
    if not oracion or not termino:
        return False
    norm_s = oracion.replace("’", "'")
    norm_t = termino.strip().replace("’", "'")
    if not norm_t:
        return False
    pat = rf"(?<![\w])({re.escape(norm_t)})(?![\w])"
    return bool(re.search(pat, norm_s, flags=re.IGNORECASE | re.UNICODE))


def llamar_gemini(api_key: str, modelo: str, prompt: str, temperature: float = 0.35) -> dict:
    candidatos = [modelo] + [m for m in MODELOS_RESPALDO if m != modelo]
    ultimo_error = None

    for mod in candidatos:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{mod}:generateContent?key={api_key}"
        gen_cfg = {
            "responseMimeType": "application/json",
            "temperature": temperature,
            "maxOutputTokens": 16384,
        }

        payload = {
            "contents": [{"role": "user", "parts": [{ "text": prompt }]}],
            "generationConfig": gen_cfg,
        }

        for sub_intento in range(1, 3):
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=90) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                cand = (data.get("candidates") or [{}])[0]
                finish_reason = cand.get("finishReason", "")
                if finish_reason == "MAX_TOKENS":
                    raise RuntimeError(f"Salida truncada por MAX_TOKENS ({mod}).")
                parts = (cand.get("content") or {}).get("parts") or []
                if not parts or "text" not in parts[0]:
                    raise RuntimeError(f"Respuesta vacía de {mod} (finishReason={finish_reason}).")
                raw_text = parts[0]["text"]
                cleaned = re.sub(r"^```json\s*|\s*```$", "", raw_text.strip())
                if mod != modelo:
                    print(f"[usando {mod}] ", end="", flush=True)
                return json.loads(cleaned)
            except urllib.error.HTTPError as e:
                detalle = e.read().decode("utf-8", errors="ignore").strip()
                ultimo_error = RuntimeError(f"HTTP {e.code} ({mod}): {detalle[:180]}")
                if e.code in (429, 500, 503) and sub_intento == 1:
                    retry_hdr = e.headers.get("Retry-After") if e.headers else None
                    try:
                        base_wait = float(retry_hdr) if retry_hdr else (12.0 if e.code == 429 else 5.0)
                    except ValueError:
                        base_wait = 10.0
                    espera = min(45.0, base_wait + random.uniform(0.4, 1.8))
                    time.sleep(espera)
                    continue
                if e.code in (400, 404, 429, 500, 503):
                    break
                raise ultimo_error from e
            except (TimeoutError, urllib.error.URLError, RuntimeError, json.JSONDecodeError) as e:
                ultimo_error = RuntimeError(f"Fallo ({mod}): {e}")
                if sub_intento == 1:
                    time.sleep(2.0 + random.uniform(0.2, 1.0))
                    continue
                break

    raise ultimo_error or RuntimeError("Ningún modelo respondió correctamente.")


def cargar_vocabulario_previo(lang_dir: Path, hasta_unidad: int) -> list[str]:
    conocidas, vistas = [], set()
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


def cargar_set_vocabulario_previo(lang_dir: Path, hasta_unidad: int) -> set[str]:
    vistas: set[str] = set()
    for n in range(1, hasta_unidad):
        ufile = lang_dir / f"u{n}.json"
        if not ufile.exists():
            continue
        try:
            u = json.loads(ufile.read_text(encoding="utf-8"))
            for v in u.get("vocabulario", []):
                w = (v.get("palabra") or "").strip().lower()
                if w:
                    vistas.add(w)
        except Exception:
            pass
    return vistas


def obtener_spec_unidad(num: int, idioma: str = "en") -> tuple[int, int, str, str, str]:
    if idioma == "cs":
        for item in TEMARIO_CS:
            if item[0] == num:
                return item
        for item in TEMARIO_BASE:
            if item[0] == num:
                return (num, item[1], item[2], "slovesa a tvary dle tématu", item[4])
    elif idioma == "fr":
        for item in TEMARIO_FR:
            if item[0] == num:
                return item
        for item in TEMARIO_BASE:
            if item[0] == num:
                return (num, item[1], item[2], "verbes et formes selon le thème", item[4])
    elif idioma == "es":
        for item in TEMARIO_ES:
            if item[0] == num:
                return item
        for item in TEMARIO_BASE:
            if item[0] == num:
                return (num, item[1], item[2], "verbos y estructuras según el tema", item[4])
    else:
        for item in TEMARIO_BASE:
            if item[0] == num:
                return item

    temas_extra = [
        ("Noticias, sociedad y debate", "verbos de opinión y matiz", "Vocabulario actual, argumentación y matices avanzados."),
        ("Ciencia, tecnología y proyectos", "verbos técnicos y procesos", "Explicar problemas técnicos, soluciones y sistemas."),
        ("Cultura, cine y literatura", "verbos de valoración y relato", "Reseñar obras, matizar emociones y discutir ideas."),
        ("Viajes complejos e imprevistos", "condicionales y modales pasados", "Resolver situaciones reales fuera de casa con fluidez."),
        ("Negociación y vida profesional", "registro diplomático y phrasal verbs", "Acuerdos, propuestas, entrevistas y reuniones.")
    ]
    t, v, f = temas_extra[(num - 66) % len(temas_extra)]
    return (num, 5, f"{t} ({num - 65})", v, f)


def construir_prompt_unidad(
    cfg: dict,
    num: int,
    fase: int,
    titulo: str,
    verbos_clave: str,
    foco: str,
    prev_vocab: list[str],
    feedback_reintento: str = "",
) -> str:
    es_curso_espanol = cfg["id"] == "es"
    fase_titulo_es, color = FASES_META[fase]
    fase_i18n = FASES_META_I18N.get(fase, {"es": fase_titulo_es, "en": f"Phase {fase}", "fr": f"Phase {fase}", "cs": f"Fáze {fase}"})
    fase_titulo = fase_i18n.get("en", fase_titulo_es) if es_curso_espanol else fase_titulo_es
    soporte_nombre = "inglés" if es_curso_espanol else "español"
    soporte_upper = "INGLÉS" if es_curso_espanol else "ESPAÑOL"
    publico_meta = "angloparlantes" if es_curso_espanol else "hispanohablantes"
    titulo_unidad_base = f"Unit {num}: {titulo}" if es_curso_espanol else f"Unidad {num}: {titulo}"
    misiones_cnt = 2 if fase == 1 and num <= 4 else 3
    total_prev = len(prev_vocab)

    texto_meta = f"{titulo} {verbos_clave} {foco}".lower()
    es_sintesis_o_gramatica = any(
        kw in texto_meta
        for kw in (
            "síntesis", "sintesis", "synthesis", "repaso", "conversación completa", "conversacion completa",
            "futuro", "future", "pasado", "past", "imparfait", "passé", "pronombre", "pronoun", "condicional", "conditional",
            "subjuntivo", "subjunctive", "subjonctif", "imperativo", "imperative", "comparativo", "comparison", "superlativo", "superlative",
            "acusativo", "genitivo", "dativo", "locativo", "instrumental",
            "aspecto", "sintaxis", "voz pasiva", "passive", "relativo", "relative", "venir de", "aller +",
            "en train de", "y / en", "y/en", "clítico", "clitico", "modo", "por vs", "reflexive", "gerundio"
        )
    )
    bloque_sintesis = ""
    if es_sintesis_o_gramatica:
        bloque_sintesis = (
            "\n⚠️ ENFOQUE LÉXICO PARA UNIDAD GRAMATICAL / SÍNTESIS:\n"
            "- Las \"frases\", \"ejercicios_verbo\", \"transformaciones\", \"rafagas\" y \"conversacion\" practican libremente la estructura protagonista con vocabulario de uso diario.\n"
            "- Para \"vocabulario\", elige 18-20 palabras y expresiones CONCRETAS, ESPECÍFICAS y de nivel propio de la Unidad {num} (Fase {fase}): marcadores temporales precisos, verbos específicos menos básicos, sustantivos concretos de situaciones reales, adjetivos matizados y expresiones puente.\n"
        ).format(num=num, fase=fase)

    bloque_reintento = ""
    if feedback_reintento:
        bloque_reintento = (
            "\n🚨 AJUSTE PARA ESTE REINTENTO:\n"
            f"{feedback_reintento}\n"
            "- Propón un campo léxico completamente distinto, más concreto y específico para la Unidad {num}.\n"
        ).format(num=num)

    guia_cs = ""
    if cfg["id"] == "cs":
        guia_cs = (
            "\n    GUÍA OBLIGATORIA PARA CHECO (evita declinaciones y saltos de clítico):"
            "\n    - Sustantivos: úsalos SIEMPRE como sujeto en NOMINATIVO (ej. \"Ta polévka je horká.\", \"Studená voda je dobrá.\", \"Pokladna je tam.\"), NUNCA como objeto directo ni tras preposición (donde cambia a acusativo/genitivo)."
            "\n    - Verbos reflexivos (\"... se\" / \"... si\"): para evitar que el clítico salte a la 2.ª posición (\"Chci se zeptat\"), coloca el infinitivo al INICIO de la oración (ej. \"Zeptat se je snadné.\", \"Vybrat si není lehké.\")."
            "\n    - Verbos modales (\"chtít\", \"muset\", \"moci\"): usa el futuro con \"budu/budeš\" + infinitivo (ej. \"Budeš chtít kávu?\")."
        )
    elif cfg["id"] == "es":
        guia_cs = (
            "\n    GUÍA OBLIGATORIA PARA ESPAÑOL (clozes y explicaciones en inglés):"
            "\n    - Para verbos en infinitivo en \"vocabulario\", usa estructuras con modal/auxiliar que mantengan el infinitivo literal (ej. \"Quiero hablar contigo.\", \"Necesito comprar pan.\", \"Voy a llegar pronto.\")."
            "\n    - Todas las explicaciones, títulos, notas y campos \"es\" / \"ejemplo_es\" / \"solucion_es\" / \"nativa_es\" / \"traduccion\" DEBEN ir en INGLÉS natural (nunca en español), manteniendo las claves JSON exactas."
        )

    guia_nivel_positivo = (
        "Unidad 1 desde cero absoluto: introduce saludos y vocabulario de supervivencia inicial."
        if num == 1 or total_prev == 0
        else (
            f"El alumno ya domina ~{total_prev} palabras básicas de unidades 1–{num - 1}. "
            f"Elige en \"vocabulario\" 18-20 palabras/expresiones CONCRETAS, ESPECÍFICAS y de nivel creciente para la Unidad {num} (Fase {fase}): "
            "evita sustantivos/verbos elementales de supervivencia (familia, comida/bebida básica, saludos, verbos auxiliares o adverbios ultra-comunes) y apuesta por léxico preciso y expresivo del tema."
        )
    )

    return f"""Eres un diseñador curricular experto en adquisición de idiomas para {publico_meta}.
Diseña la Unidad {num} del curso de {cfg['nombre']} ({cfg['codigo']}) optimizada para conectar vocabulario, verbos/conjugaciones y FRASES COMPLETAS naturales en 3 bloques progresivos.

CONTEXTO:
- Fase: {fase_titulo}
- Título: {titulo_unidad_base}
- Verbos / tiempo protagonista: {verbos_clave}
- Foco pedagógico: {foco}
- Notas del idioma: {cfg['notas_idioma']}
- Progresión léxica: {guia_nivel_positivo}{bloque_sintesis}{bloque_reintento}

REGLAS CRÍTICAS DE CALIDAD:
1. NATURALIDAD 100 %: Cada frase en {cfg['nombre']} debe sonar totalmente natural y gramatical para un nativo. PROHIBIDO frases rotas o traducciones literales artificiales.
2. IDIOMA ESTRICTO POR CAMPO (NUNCA INVERTIR): "objetivo", "ejemplo", "solucion", "nativa", "version_nativa" y "ejemplo_nativo" van SIEMPRE en {cfg['nombre']}. "es", "es_alt", "ejemplo_es", "solucion_es", "nativa_es", "version_nativa_es" y "ejemplo_nativo_es" van SIEMPRE en {soporte_nombre} natural (sin notas entre paréntesis como "(primitivo)" o "(literal)").
3. PROTOCOLO COHESIVO EN 3 BLOQUES: Genera 18-20 palabras/expresiones NUEVAS y específicas en "vocabulario" ordenadas en 3 bloques conectados (1-7 = Bloque 1, 8-14 = Bloque 2, 15-20 = Bloque 3), mezclando en CADA bloque vocabulario útil + algún verbo específico o conector para poder formar frases naturales.
4. PALABRAS PUENTE CON GLOSARIO: Si alguna frase usa una palabra natural que NO está en "vocabulario" ni en las palabras ya conocidas, inclúyela en "glosario_extra" (clave en minúsculas) con su traducción en {soporte_nombre}, ipa y aprox para que el usuario pueda tocarla en ámbar y entenderla al instante.
5. En "verbos", incluye 2 verbos protagonistas con todas sus formas relevantes (cada forma con ejemplo en {cfg['nombre']} y traducción en {soporte_nombre}). Mantén SIEMPRE el mismo patrón sintáctico y semántico en todas las personas de cada tabla (p. ej. verbo + preposición/lugar, verbo + objeto o verbo + adjetivo), sin mezclar categorías distintas; PERO aplica siempre la concordancia gramatical obligatoria de género, número, reflexivos, casos y pronombres en cada persona (p. ej. "Soy estudiante / Somos estudiantes", "Je suis prêt / Nous sommes prêts", "Jsem připravený / Jsme připravení", "Me llamo Luis / Te llamas Ana"), sin forzar nunca una copia literal que rompa la gramática.
6. En "frases", incluye EXACTAMENTE 16 FRASES COMPLETAS etiquetadas con "bloque": 1 (5 frases), 2 (5 frases) o 3 (6 frases). Cada frase lleva "objetivo" (EN {cfg['nombre']}), "es" (EN {soporte_upper}), "es_alt" (1-2 variantes EN {soporte_upper}), "nota" (EN {soporte_upper}), "nativa" (variante coloquial EN {cfg['nombre']} o "") y "nativa_es" (traducción AL {soporte_upper} de "nativa", o "" si "nativa" está vacía).
7. En "ejercicios_verbo", incluye 5 huecos de conjugación ("frase_con_hueco" con "___", "infinitivo", "palabra_objetivo", "solucion" = frase completa EN {cfg['nombre']}, "solucion_es" = traducción completa AL {soporte_upper}).
8. En "transformaciones", incluye 4 transformaciones claras (con "solucion_es" y "version_nativa_es" en {soporte_nombre}).
9. En "rafagas", incluye 1 ráfaga de 4 pasos cambiando persona, polaridad o tiempo del mismo verbo.
10. En "conversacion", incluye una charla de {misiones_cnt} misiones adaptada a la Unidad {num} con 3 "turnos_locales", "ejemplo_nativo" y "ejemplo_nativo_es".
11. AISLAMIENTO ESTRICTO POR BLOQUE (i+1): Las 5 frases con "bloque": 1 SOLO pueden usar las palabras 1-7 de "vocabulario" (más palabras ya conocidas de unidades anteriores). Las de "bloque": 2 solo usan 1-14, y las de "bloque": 3 usan 1-20. En Unidades 1 a 3, mantén las frases entre 2 y 5 palabras como máximo.
12. MICRO-FÓRMULAS JUST-IN-TIME ("reglas_bloque"): En "teoria.reglas_bloque", incluye 1 tarjeta breve por cada bloque que introduzca una mecánica nueva (cómo negar, cómo preguntar, orden de palabras, cambio de terminación, etc.). Cada tarjeta debe leerse en 10 segundos: "titulo", "formula" (esquema visual corto), "ejemplos" (2 ejemplos claros con traducción) y "excepcion" (o "" si no hay).
13. METADATOS MULTILINGÜES (i18n): Rellena "titulo_i18n" y "descripcion_i18n" con claves exactas "es", "en", "fr" y "cs" (en "es" usa "Unidad {num}: ...", en "en" usa "Unit {num}: ...", en "fr" usa "Unité {num} : ..." y en "cs" usa "Jednotka {num}: ...").
14. CLOZE LITERAL OBLIGATORIO EN "vocabulario[].ejemplo": La cadena exacta de "palabra" DEBE aparecer de forma LITERAL dentro de "ejemplo", sin conjugarla ni cambiarla de plural, género o caso (el motor crea un hueco literal buscando exactamente "palabra"). Para verbos en infinitivo, usa estructuras naturales con auxiliar/modal que conserven el infinitivo exacto (ej. en FR "Je veux partir demain.", "Il faut devoir...", "Je peux aider."; en CS "Chci jít domů.", "Musím mluvit česky."; en EN "I want to leave."; en ES "Quiero hablar contigo."). Además, "ejemplo" debe corresponder exactamente al significado de "traduccion" (nunca usar un homónimo de otra categoría).{guia_cs}

Devuelve ÚNICAMENTE un JSON válido con esta estructura EXACTA:
{{
  "id": "{cfg['id']}-u{num}",
  "etapa_num": {fase},
  "etapa_titulo": "{fase_titulo}",
  "etapa_titulo_i18n": {json.dumps(fase_i18n, ensure_ascii=False)},
  "titulo": "{titulo_unidad_base}",
  "titulo_i18n": {{ "es": "Unidad {num}: ...", "en": "Unit {num}: ...", "fr": "Unité {num} : ...", "cs": "Jednotka {num}: ..." }},
  "descripcion": "1 frase concisa en {soporte_nombre} (máx 95 caracteres)",
  "descripcion_i18n": {{ "es": "descripción en español", "en": "concise English description", "fr": "brève description en français", "cs": "stručný popis v češtině" }},
  "color": "{color}",
  "teoria": {{
    "regla_clave": "Explicación práctica y clara en {soporte_nombre} (2-3 frases).",
    "reglas_bloque": [
      {{
        "bloque": 1,
        "titulo": "Cómo funciona X en este bloque (en {soporte_nombre})",
        "formula": "esquema visual corto (ej. ne- + verbo)",
        "ejemplos": ["ejemplo 1 EN {cfg['nombre']} (traducción en {soporte_nombre})", "ejemplo 2 EN {cfg['nombre']} (traducción en {soporte_nombre})"],
        "excepcion": "excepción clave en {soporte_nombre} o vacío"
      }}
    ],
    "conectores": [
      {{ "palabra": "conector o marcador EN {cfg['nombre']}", "funcion": "función en {soporte_nombre}", "uso": "frase natural EN {cfg['nombre']}" }}
    ]
  }},
  "verbos": [
    {{
      "infinitivo": "...",
      "traduccion": "en {soporte_nombre}",
      "tiempo": "{'Present | Past | Future | ...' if es_curso_espanol else 'Presente | Pasado | Futuro | ...'}",
      "formas": [
        {{ "persona": "{'yo (I)' if es_curso_espanol else 'Já (yo)'}", "forma": "...", "ejemplo": "frase EN {cfg['nombre']}", "ejemplo_es": "traducción AL {soporte_upper}" }}
      ]
    }}
  ],
  "vocabulario": [
    {{
      "palabra": "palabra NUEVA EN {cfg['nombre']}",
      "traduccion": "en {soporte_nombre}",
      "ipa": "/.../",
      "aprox": "suena así en {soporte_nombre}",
      "categoria": "Verbo | Sustantivo | Adjetivo | Pronombre | Conector | Preposición | Expresión",
      "genero": "",
      "plural": "",
      "ejemplo": "frase natural EN {cfg['nombre']}",
      "ejemplo_es": "traducción AL {soporte_upper}"
    }}
  ],
  "glosario_extra": {{
    "palabra_puente": {{ "traduccion": "en {soporte_nombre}", "ipa": "/.../", "aprox": "..." }}
  }},
  "frases": [
    {{
      "bloque": 1,
      "objetivo": "frase completa EN {cfg['nombre']}",
      "es": "traducción natural AL {soporte_upper}",
      "es_alt": ["otra traducción válida AL {soporte_upper}"],
      "nota": "nota breve en {soporte_nombre}",
      "nativa": "variante más coloquial EN {cfg['nombre']} o vacío",
      "nativa_es": "traducción natural AL {soporte_upper} de nativa (o vacío)"
    }}
  ],
  "ejercicios_verbo": [
    {{
      "prompt": "Conjuga para ... ('traducción en {soporte_nombre}')",
      "frase_con_hueco": "frase EN {cfg['nombre']} con ___",
      "infinitivo": "verbo base EN {cfg['nombre']}",
      "palabra_objetivo": "forma conjugada EN {cfg['nombre']}",
      "solucion": "frase completa EN {cfg['nombre']}",
      "solucion_es": "traducción completa AL {soporte_upper}",
      "soluciones_alternativas": [],
      "nota_gramatical": "en {soporte_nombre}"
    }}
  ],
  "transformaciones": [
    {{
      "base": "frase base EN {cfg['nombre']}",
      "orden": "orden clara en {soporte_nombre}",
      "etiqueta": "ej. Afirmativo → Negativo | Singular → Plural",
      "solucion": "frase transformada EN {cfg['nombre']}",
      "solucion_es": "traducción completa AL {soporte_upper} de solucion",
      "soluciones_alternativas": [],
      "nota_gramatical": "en {soporte_nombre}",
      "version_nativa": "variante natural EN {cfg['nombre']}",
      "version_nativa_es": "traducción AL {soporte_upper} de version_nativa"
    }}
  ],
  "rafagas": [
    {{
      "titulo_rafaga": "{'Verb sprint — change the form each time:' if es_curso_espanol else 'Ráfaga verbal — cambia la forma cada vez:'}",
      "pasos": [
        {{ "prompt_es": "frase 1 en {soporte_nombre}", "pista_es": "pista breve en {soporte_nombre}", "solucion": "EN {cfg['nombre']}", "soluciones_alternativas": [], "version_nativa": "", "version_nativa_es": "" }},
        {{ "prompt_es": "frase 2 en {soporte_nombre}", "pista_es": "pista breve en {soporte_nombre}", "solucion": "EN {cfg['nombre']}", "soluciones_alternativas": [], "version_nativa": "", "version_nativa_es": "" }},
        {{ "prompt_es": "frase 3 en {soporte_nombre}", "pista_es": "pista breve en {soporte_nombre}", "solucion": "EN {cfg['nombre']}", "soluciones_alternativas": [], "version_nativa": "", "version_nativa_es": "" }},
        {{ "prompt_es": "frase 4 en {soporte_nombre}", "pista_es": "pista breve en {soporte_nombre}", "solucion": "EN {cfg['nombre']}", "soluciones_alternativas": [], "version_nativa": "", "version_nativa_es": "" }}
      ]
    }}
  ],
  "conversacion": {{
    "contexto_es": "situación práctica en {soporte_nombre}",
    "misiones": [
      {{ "id": "m1", "texto": "objetivo claro en {soporte_nombre}", "keywords": ["palabras clave EN {cfg['nombre']}"] }}
    ],
    "pregunta_inicial": "pregunta inicial natural EN {cfg['nombre']}",
    "turnos_locales": ["réplica 1 EN {cfg['nombre']}", "réplica 2 EN {cfg['nombre']}", "despedida EN {cfg['nombre']}"],
    "ejemplo_nativo": "respuesta modelo natural EN {cfg['nombre']}",
    "ejemplo_nativo_es": "traducción AL {soporte_upper} de ejemplo_nativo"
  }}
}}"""


def validar_y_sanear_unidad(
    data: dict,
    cfg: dict,
    num: int,
    fase: int,
    titulo: str,
    vocab_extra: set[str] | None = None,
    vocab_previo: set[str] | None = None,
) -> tuple[dict, int]:
    es_curso_espanol = cfg["id"] == "es"
    fase_titulo_es, color = FASES_META[fase]
    fase_i18n = dict(FASES_META_I18N.get(fase, {"es": fase_titulo_es, "en": f"Phase {fase}", "fr": f"Phase {fase}", "cs": f"Fáze {fase}"}))
    fase_titulo = fase_i18n.get("en", fase_titulo_es) if es_curso_espanol else fase_titulo_es
    uid = f"{cfg['id']}-u{num}"
    data["id"] = uid
    data["etapa_num"] = fase
    data["etapa_titulo"] = fase_titulo
    data["etapa_titulo_i18n"] = fase_i18n
    data["color"] = color
    data["titulo"] = f"Unit {num}: {titulo}" if es_curso_espanol else f"Unidad {num}: {titulo}"

    raw_tit_i18n = data.get("titulo_i18n") if isinstance(data.get("titulo_i18n"), dict) else {}
    base_lang = "en" if es_curso_espanol else "es"
    tit_i18n = {base_lang: data["titulo"]}
    for lc in ("es", "en", "fr", "cs"):
        if lc == base_lang:
            continue
        val = (raw_tit_i18n.get(lc) or "").strip()
        if val:
            tit_i18n[lc] = val
    data["titulo_i18n"] = tit_i18n

    desc_base = (data.get("descripcion") or "").strip()
    raw_desc_i18n = data.get("descripcion_i18n") if isinstance(data.get("descripcion_i18n"), dict) else {}
    desc_i18n = {base_lang: desc_base} if desc_base else {}
    for lc in ("es", "en", "fr", "cs"):
        if lc == base_lang:
            continue
        val = (raw_desc_i18n.get(lc) or "").strip()
        if val:
            desc_i18n[lc] = val
    if desc_i18n:
        data["descripcion_i18n"] = desc_i18n

    vocab = data.get("vocabulario")
    if not isinstance(vocab, list) or len(vocab) < 12:
        raise ValueError(f"Menos de 12 palabras en vocabulario ({len(vocab) if isinstance(vocab, list) else 0}).")

    # Deduplicación intra-unidad y contra unidades previas (cuando vocab_previo se pasa en generación)
    prev_set = vocab_previo or set()
    seen_in_unit: set[str] = set()
    dedup_vocab = []
    repetidas_previas = []
    reparados = 0
    for v in vocab:
        w_clean = (v.get("palabra") or "").strip()
        w_low = w_clean.lower()
        if not w_low or w_low in seen_in_unit:
            reparados += 1
            continue
        if w_low in prev_set:
            repetidas_previas.append(w_clean)
            continue
        seen_in_unit.add(w_low)
        v["palabra"] = w_clean
        dedup_vocab.append(v)

    if len(dedup_vocab) < 12:
        raise ValueError(
            f"Tras deduplicar vocabulario quedan {len(dedup_vocab)} palabras nuevas "
            f"(repetidas de unidades previas: {', '.join(repetidas_previas)})."
        )
    if repetidas_previas:
        reparados += len(repetidas_previas)
    vocab = dedup_vocab
    data["vocabulario"] = vocab

    frases = data.get("frases")
    if not isinstance(frases, list) or len(frases) < 8:
        raise ValueError("Menos de 8 frases completas en 'frases'.")

    conv = data.get("conversacion") or {}
    if not conv.get("pregunta_inicial"):
        raise ValueError("Falta 'conversacion.pregunta_inicial'.")

    patrones_rotos = [r"\bi am name\b", r"\bno,\s*hi\b", r"\byes,\s*hello\b", r"\bhello,\s*please\b", r"\(primitivo\)", r"\(literal\)"]
    blob = json.dumps(data, ensure_ascii=False).lower()
    for pat in patrones_rotos:
        if re.search(pat, blob):
            raise ValueError(f"Frase artificial detectada ({pat}).")

    vocab_objetivo = set(vocab_extra or set()) | set(cfg.get("pistas_idioma") or [])
    for v in vocab:
        for tok in re.findall(r"[^\W\d_']+", (v.get("palabra") or "").lower()):
            vocab_objetivo.add(tok)

    lang_id = cfg["id"]
    clozes_rotos = []
    for v in vocab:
        if not cfg.get("reglas_motor", {}).get("tiene_genero", True):
            v["genero"] = ""
        if esta_invertido(v.get("ejemplo", ""), v.get("ejemplo_es", ""), vocab_objetivo, lang_id=lang_id):
            v["ejemplo"], v["ejemplo_es"] = v["ejemplo_es"], v["ejemplo"]
            reparados += 1
        ej = (v.get("ejemplo") or "").strip()
        pal = (v.get("palabra") or "").strip()
        if vocab_previo is not None and ej and pal and not contiene_termino_unicode(ej, pal):
            clozes_rotos.append(pal)

    if len(clozes_rotos) > 4:
        raise ValueError(f"Demasiados ejemplos sin la palabra literal para cloze ({len(clozes_rotos)}): {', '.join(clozes_rotos)}")

    for f in frases:
        if esta_invertido(f.get("objetivo", ""), f.get("es", ""), vocab_objetivo, lang_id=lang_id):
            f["objetivo"], f["es"] = f["es"], f["objetivo"]
            f["es_alt"] = []
            reparados += 1
        if f.get("nativa") and f.get("nativa_es") and esta_invertido(f.get("nativa", ""), f.get("nativa_es", ""), vocab_objetivo, lang_id=lang_id):
            f["nativa"], f["nativa_es"] = f["nativa_es"], f["nativa"]
            reparados += 1
        if es_sin_traducir(f.get("objetivo", ""), f.get("es", ""), vocab_objetivo, lang_id=lang_id):
            raise ValueError(f"Frase sin traducir al español: {f.get('objetivo')} / {f.get('es')}")

    for ev in data.get("ejercicios_verbo", []):
        hueco = ev.get("frase_con_hueco") or ""
        sol = (ev.get("solucion") or "").strip()
        if "___" in hueco and len(sol.split()) == 1:
            ev["palabra_objetivo"] = ev.get("palabra_objetivo") or sol
            ev["solucion"] = hueco.replace("___", ev["palabra_objetivo"])
            reparados += 1

    data["nodos"] = [
        {"id": f"{uid}-n1", "titulo": "Bloque 1 · Base", "icono": "🌱", "tipo": "ejercicios", "rol": "bloque_1", "rondas": 3},
        {"id": f"{uid}-n2", "titulo": "Bloque 2 · Estructuras", "icono": "🧩", "tipo": "ejercicios", "rol": "bloque_2", "rondas": 3},
        {"id": f"{uid}-n3", "titulo": "Bloque 3 · Conexión", "icono": "⚡", "tipo": "ejercicios", "rol": "bloque_3", "rondas": 3},
        {"id": f"{uid}-n4", "titulo": "Fluidez y Voz", "icono": "🎧", "tipo": "ejercicios", "rol": "contexto", "rondas": 3},
        {"id": f"{uid}-n5", "titulo": "Charla práctica", "icono": "💬", "tipo": "conversacion", "rol": "conversacion", "rondas": 1, "conversacion": conv}
    ]

    data.setdefault("glosario_extra", {})
    data.setdefault("verbos", [])
    data.setdefault("transformaciones", [])
    data.setdefault("ejercicios_verbo", [])
    data.setdefault("rafagas", [])
    data.setdefault("teoria", {})
    data["teoria"].setdefault("reglas_bloque", [])
    return data, reparados


PERSON_SLOT_PATTERNS = {
    "1sg": re.compile(r"\b(yo|i|je|j'|já)\b", re.IGNORECASE),
    "2sg": re.compile(r"\b(tú|tu|ty|you(?!\s*pl\b))\b", re.IGNORECASE),
    "3sg": re.compile(r"\b(él|ella|usted|he|she|it|il|elle|on|ona|ono)\b", re.IGNORECASE),
    "1pl": re.compile(r"\b(nosotros|nosotras|we|nous|my)\b", re.IGNORECASE),
    "3pl": re.compile(r"\b(ellos|ellas|ustedes|they|ils|elles|oni|ony)\b", re.IGNORECASE),
}


def auditar_tablas_verbos(unidad: dict, ufile_name: str, lang_dir: Path) -> list[str]:
    """Valida cobertura mínima de personas en tablas de verbos y consistencia de overlays i18n."""
    avisos: list[str] = []
    verbos = unidad.get("verbos") or []
    if not isinstance(verbos, list) or not verbos:
        return avisos

    for vi, vb in enumerate(verbos):
        if not isinstance(vb, dict):
            continue
        inf = (vb.get("infinitivo") or f"verbos[{vi}]").strip()
        formas = vb.get("formas") or []
        if not isinstance(formas, list) or len(formas) < 3:
            avisos.append(f"{ufile_name}: verbo '{inf}' con pocas formas ({len(formas) if isinstance(formas, list) else 0})")
            continue

        slots_vistos: set[str] = set()
        for fi, frm in enumerate(formas):
            persona = str((frm or {}).get("persona") or "").strip()
            forma = str((frm or {}).get("forma") or "").strip()
            ejemplo = str((frm or {}).get("ejemplo") or "").strip()
            if not persona or not forma or not ejemplo:
                avisos.append(f"{ufile_name}: '{inf}' forma[{fi}] incompleta (persona/forma/ejemplo)")
            for slot, rx in PERSON_SLOT_PATTERNS.items():
                if rx.search(persona):
                    slots_vistos.add(slot)

        # Si es una tabla conjugada completa (>=4 formas), avisa si faltan personas base clave
        if len(formas) >= 4:
            faltantes = [s for s in ("1sg", "2sg", "3sg") if s not in slots_vistos]
            if faltantes:
                avisos.append(f"{ufile_name}: '{inf}' sin persona(s) esperada(s) ({', '.join(faltantes)})")

    # Comprueba consistencia de overlays existentes (en, fr, cs, es)
    i18n_root = lang_dir / "i18n"
    if i18n_root.is_dir():
        for ov_lang_dir in sorted(p for p in i18n_root.iterdir() if p.is_dir()):
            ov_path = ov_lang_dir / ufile_name
            if not ov_path.exists():
                continue
            try:
                ov = json.loads(ov_path.read_text(encoding="utf-8"))
            except Exception as exc:
                avisos.append(f"{ufile_name} [{ov_lang_dir.name}]: JSON inválido ({exc})")
                continue
            ov_verbos = ov.get("verbos")
            if not isinstance(ov_verbos, list) or len(ov_verbos) != len(verbos):
                avisos.append(f"{ufile_name} [{ov_lang_dir.name}]: verbos desalineados ({len(ov_verbos) if isinstance(ov_verbos, list) else 'N/A'} vs {len(verbos)})")
                continue
            for vi, (vb, ov_vb) in enumerate(zip(verbos, ov_verbos)):
                inf = (vb.get("infinitivo") or f"verbos[{vi}]").strip()
                orig_f = vb.get("formas") or []
                ov_f = (ov_vb.get("formas") if isinstance(ov_vb, dict) else None) or []
                if len(ov_f) != len(orig_f):
                    avisos.append(f"{ufile_name} [{ov_lang_dir.name}]: '{inf}' formas desalineadas ({len(ov_f)} vs {len(orig_f)})")
                    continue
                seen_tr: dict[str, str] = {}
                for fi, (ofrm, ov_frm) in enumerate(zip(orig_f, ov_f)):
                    orig_ej = str((ofrm or {}).get("ejemplo") or "").strip()
                    ov_ej = str((ov_frm or {}).get("ejemplo_es") or "").strip()
                    if orig_ej and not ov_ej:
                        avisos.append(f"{ufile_name} [{ov_lang_dir.name}]: '{inf}' forma[{fi}] sin ejemplo_es")
                    elif orig_ej and ov_ej.lower() == orig_ej.lower() and len(orig_ej.split()) >= 2:
                        avisos.append(f"{ufile_name} [{ov_lang_dir.name}]: '{inf}' forma[{fi}] ejemplo sin traducir")
                    elif orig_ej and ov_ej:
                        low_tr = ov_ej.lower()
                        if low_tr in seen_tr and seen_tr[low_tr].lower() != orig_ej.lower():
                            avisos.append(f"{ufile_name} [{ov_lang_dir.name}]: '{inf}' traducción duplicada '{ov_ej}' para personas distintas")
                        seen_tr[low_tr] = orig_ej

    return avisos


def reconstruir_indice_y_catalogo(cfg: dict, lang_dir: Path):
    archivos = sorted(
        lang_dir.glob("u*.json"),
        key=lambda p: int(re.search(r"u(\d+)\.json$", p.name).group(1))
    )
    secciones_map = {}
    glosario_base = {}
    total_lecciones = 0

    for ufile in archivos:
        u = json.loads(ufile.read_text(encoding="utf-8"))
        etapa_num = int(u.get("etapa_num", 1))
        etapa_titulo, default_color = FASES_META.get(etapa_num, (f"Fase {etapa_num}", "#3b82f6"))
        etapa_titulo_i18n = (
            u.get("etapa_titulo_i18n")
            if isinstance(u.get("etapa_titulo_i18n"), dict) and u["etapa_titulo_i18n"].get("en")
            else dict(FASES_META_I18N.get(etapa_num, {"es": u.get("etapa_titulo") or etapa_titulo}))
        )

        if etapa_num not in secciones_map:
            secciones_map[etapa_num] = {
                "id": f"{cfg['id']}-fase-{etapa_num}",
                "titulo": u.get("etapa_titulo") or etapa_titulo,
                "etapa_titulo_i18n": etapa_titulo_i18n,
                "unidades": []
            }

        for v in u.get("vocabulario", []):
            w = (v.get("palabra") or "").strip().lower()
            t_val = (v.get("traduccion") or "").strip()
            if w and t_val and w not in glosario_base:
                glosario_base[w] = {
                    "traduccion": t_val,
                    "ipa": (v.get("ipa") or "").strip(),
                    "aprox": (v.get("aprox") or "").strip(),
                    "categoria": (v.get("categoria") or "Vocabulario").strip(),
                    "plural": (v.get("plural") or "").strip(),
                    "ejemplo": (v.get("ejemplo") or "").strip(),
                    "ejemplo_es": (v.get("ejemplo_es") or "").strip()
                }

        for k_extra, val_extra in (u.get("glosario_extra") or {}).items():
            w = k_extra.strip().lower()
            if not w or w in glosario_base:
                continue
            if isinstance(val_extra, dict) and val_extra.get("traduccion"):
                glosario_base[w] = {
                    "traduccion": val_extra["traduccion"].strip(),
                    "ipa": (val_extra.get("ipa") or "").strip(),
                    "aprox": (val_extra.get("aprox") or "").strip(),
                    "categoria": (val_extra.get("categoria") or "Vocabulario").strip(),
                    "plural": "",
                    "ejemplo": "",
                    "ejemplo_es": ""
                }
            elif isinstance(val_extra, str) and val_extra.strip():
                glosario_base[w] = {
                    "traduccion": val_extra.strip(),
                    "ipa": "",
                    "aprox": "",
                    "categoria": "Vocabulario",
                    "plural": "",
                    "ejemplo": "",
                    "ejemplo_es": ""
                }

        nodos_ligeros = []
        for n in u.get("nodos", []):
            rondas = int(n.get("rondas", 1 if n.get("tipo") == "conversacion" else 3))
            total_lecciones += rondas
            nodos_ligeros.append({
                "id": n["id"],
                "titulo": n.get("titulo", "Lección"),
                "icono": n.get("icono", "✨"),
                "tipo": n.get("tipo", "ejercicios"),
                "rol": n.get("rol", ""),
                "rondas": rondas
            })

        unit_entry = {
            "id": u["id"],
            "titulo": u["titulo"],
            "descripcion": u.get("descripcion", ""),
            "color": u.get("color", default_color),
            "archivo": ufile.name,
            "nodos": nodos_ligeros
        }
        if isinstance(u.get("titulo_i18n"), dict) and u["titulo_i18n"]:
            unit_entry["titulo_i18n"] = u["titulo_i18n"]
        if isinstance(u.get("descripcion_i18n"), dict) and u["descripcion_i18n"]:
            unit_entry["descripcion_i18n"] = u["descripcion_i18n"]
        secciones_map[etapa_num]["unidades"].append(unit_entry)

    hasher = hashlib.sha1()
    for ufile in archivos:
        hasher.update(ufile.read_bytes())
    version_curso = hasher.hexdigest()[:10]

    index_data = {
        "idioma_base": "es-ES",
        "idioma_codigo": cfg["codigo"],
        "idioma_nombre": cfg["nombre"],
        "objetivo_palabras": cfg["objetivo_palabras"],
        "reglas_motor": cfg["reglas_motor"],
        "glosario_base": glosario_base,
        "secciones": [secciones_map[k] for k in sorted(secciones_map.keys())],
        "version_curso": version_curso
    }
    (lang_dir / "index.json").write_text(json.dumps(index_data, ensure_ascii=False, indent=2), encoding="utf-8")

    # Actualiza idiomas/cursos.json in-place preservando el orden canónico existente
    cursos_path = IDIOMAS_DIR / "cursos.json"
    cursos_data = json.loads(cursos_path.read_text(encoding="utf-8")) if cursos_path.exists() else {"cursos": []}
    entry = {"id": cfg["id"], "nombre": cfg["nombre"], "bandera": cfg["bandera"], "codigo": cfg["codigo"], "ruta": f"idiomas/{cfg['id']}"}
    existentes = list(cursos_data.get("cursos", []))
    reemplazado = False
    for idx, item in enumerate(existentes):
        if item.get("id") == cfg["id"]:
            existentes[idx] = entry
            reemplazado = True
            break
    if not reemplazado:
        existentes.append(entry)
    canonical_rank = {k: i for i, k in enumerate(IDIOMAS_CONFIG.keys())}
    existentes.sort(key=lambda c: canonical_rank.get(c.get("id", ""), 999))
    cursos_path.write_text(json.dumps({"cursos": existentes}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"\n✅ index.json actualizado: {len(archivos)} unidades · {total_lecciones} lecciones reales · {len(glosario_base)} palabras en glosario offline.")


def _extract_tokens_unicode(text: str, lang_id: str) -> list[str]:
    clean = str(text or "").replace("’", "'")
    # En francés, separa elisiones (l', d', j', n', s', c', qu', m', t')
    if lang_id == "fr":
        clean = re.sub(r"\b(?:qu|[cdjlmnst])'", " ", clean, flags=re.IGNORECASE)
    return re.findall(r"[A-Za-zÀ-ÖØ-öø-ÿĀ-ž]+", clean)


def _stem_match_known(token: str, known_set: set[str], lang_id: str) -> bool:
    low = token.lower()
    if len(low) <= 2 or low in known_set:
        return True
    candidates = [low]
    if lang_id == "cs" and low.startswith("ne") and len(low) >= 5:
        candidates.append(low[2:])
    for cand in candidates:
        if cand in known_set:
            return True
        prefix_len = 4 if len(cand) >= 5 else 3
        pref = cand[:prefix_len]
        for kw in known_set:
            if len(kw) >= prefix_len and (kw.startswith(pref) or cand.startswith(kw[:max(3, min(len(kw), prefix_len))])):
                return True
    return False


def backfill_i18n_curso(cfg: dict, lang_dir: Path, api_key: str, modelo: str):
    archivos = sorted(
        lang_dir.glob("u*.json"),
        key=lambda p: int(re.search(r"u(\d+)\.json$", p.name).group(1))
    )
    pendientes = []
    for ufile in archivos:
        u = json.loads(ufile.read_text(encoding="utf-8"))
        tit_i18n = u.get("titulo_i18n") if isinstance(u.get("titulo_i18n"), dict) else {}
        desc_i18n = u.get("descripcion_i18n") if isinstance(u.get("descripcion_i18n"), dict) else {}
        etapa_i18n = u.get("etapa_titulo_i18n") if isinstance(u.get("etapa_titulo_i18n"), dict) else {}
        needs_tit = not (tit_i18n.get("en") and tit_i18n.get("cs"))
        needs_desc = bool((u.get("descripcion") or "").strip()) and not (desc_i18n.get("en") and desc_i18n.get("cs"))
        needs_etapa = not (etapa_i18n.get("en") and etapa_i18n.get("cs"))
        if needs_tit or needs_desc or needs_etapa:
            pendientes.append((ufile, u, needs_tit or needs_desc))

    if not pendientes:
        print(f"✓ {cfg['nombre']}: todas las unidades ya tienen titulo_i18n, descripcion_i18n y etapa_titulo_i18n.")
        reconstruir_indice_y_catalogo(cfg, lang_dir)
        return

    a_traducir = [(uf, u) for (uf, u, need_llm) in pendientes if need_llm]
    traducidos_map: dict[str, dict] = {}
    batch_size = 40

    for i in range(0, len(a_traducir), batch_size):
        lote = a_traducir[i:i + batch_size]
        payload_in = {}
        for uf, u in lote:
            payload_in[uf.stem] = {
                "titulo_es": u.get("titulo", ""),
                "descripcion_es": u.get("descripcion", "")
            }
        prompt = f"""Traduce los títulos y descripciones de estas unidades de un curso de idiomas al inglés (en) y al checo (cs).
Reglas:
- En inglés usa el prefijo "Unit N: ..." (respetando el número N de "Unidad N: ...").
- En checo usa el prefijo "Jednotka N: ..." (nunca "Lekce N: ...").
- Mantén las descripciones concisas y naturales.
- Devuelve ÚNICAMENTE un JSON válido con las mismas claves ({', '.join(payload_in.keys())}), donde cada valor tenga exactamente:
  {{"titulo_en": "...", "titulo_cs": "...", "descripcion_en": "...", "descripcion_cs": "..."}}

Entrada:
{json.dumps(payload_in, ensure_ascii=False, indent=2)}"""

        print(f"🌐 Backfill i18n ({cfg['nombre']}): traduciendo lote {i + 1}-{i + len(lote)} de {len(a_traducir)} en 1 llamada...", end=" ", flush=True)
        resp = llamar_gemini(api_key, modelo, prompt)
        if not isinstance(resp, dict):
            raise RuntimeError("Respuesta inesperada del LLM en --backfill-i18n.")
        traducidos_map.update(resp)
        print("OK")

    actualizadas = 0
    for ufile, u, _ in pendientes:
        etapa_num = int(u.get("etapa_num", 1))
        fase_titulo, _ = FASES_META.get(etapa_num, (f"Fase {etapa_num}", "#3b82f6"))
        u["etapa_titulo_i18n"] = dict(FASES_META_I18N.get(etapa_num, {"es": u.get("etapa_titulo") or fase_titulo}))

        tr = traducidos_map.get(ufile.stem) if isinstance(traducidos_map.get(ufile.stem), dict) else {}
        tit_i18n = dict(u.get("titulo_i18n")) if isinstance(u.get("titulo_i18n"), dict) else {}
        tit_i18n["es"] = u.get("titulo", "")
        if tr.get("titulo_en"):
            tit_i18n["en"] = str(tr["titulo_en"]).strip()
        if tr.get("titulo_cs"):
            tit_i18n["cs"] = str(tr["titulo_cs"]).strip()
        u["titulo_i18n"] = tit_i18n

        desc_es = (u.get("descripcion") or "").strip()
        if desc_es:
            desc_i18n = dict(u.get("descripcion_i18n")) if isinstance(u.get("descripcion_i18n"), dict) else {}
            desc_i18n["es"] = desc_es
            if tr.get("descripcion_en"):
                desc_i18n["en"] = str(tr["descripcion_en"]).strip()
            if tr.get("descripcion_cs"):
                desc_i18n["cs"] = str(tr["descripcion_cs"]).strip()
            u["descripcion_i18n"] = desc_i18n

        ufile.write_text(json.dumps(u, ensure_ascii=False, indent=2), encoding="utf-8")
        actualizadas += 1

    print(f"✅ Backfill i18n completado en {cfg['nombre']}: {actualizadas} unidades actualizadas.")
    reconstruir_indice_y_catalogo(cfg, lang_dir)


def main():
    parser = argparse.ArgumentParser(description="Generador modular v2 para Luilingo")
    parser.add_argument("--idioma", default="en", choices=list(IDIOMAS_CONFIG.keys()))
    parser.add_argument("--desde", type=int, default=1)
    parser.add_argument("--hasta", type=int, default=6)
    parser.add_argument("--modelo", default="gemini-3.5-flash-lite")
    parser.add_argument("--forzar", action="store_true")
    parser.add_argument("--reparar", action="store_true", help="Audita y corrige inversiones en u*.json existentes")
    parser.add_argument("--pausa", type=float, default=2.5)
    parser.add_argument("--auditar", action="store_true", help="Audita duplicados, clozes, huecos, diacríticos, cobertura i+1 y traducciones")
    parser.add_argument("--strict", action="store_true", help="Con --auditar, devuelve código de salida 1 si hay huecos/clozes/traducciones rotas")
    parser.add_argument("--backfill-i18n", action="store_true", help="Rellena titulo_i18n y descripcion_i18n en unidades existentes por lote sin regenerarlas")
    args = parser.parse_args()

    cfg = IDIOMAS_CONFIG[args.idioma]
    lang_dir = IDIOMAS_DIR / cfg["id"]
    lang_dir.mkdir(parents=True, exist_ok=True)

    if args.backfill_i18n:
        api_key = os.environ.get("GEMINI_API_KEY", "").strip()
        if not api_key:
            print('❌ Falta GEMINI_API_KEY. En PowerShell: $env:GEMINI_API_KEY="TU_CLAVE"')
            sys.exit(1)
        backfill_i18n_curso(cfg, lang_dir, api_key, args.modelo)
        return

    if args.auditar:
        archivos = sorted(lang_dir.glob("u*.json"), key=lambda p: int(re.search(r"u(\d+)\.json$", p.name).group(1)))
        vistas_vocab = {}
        duplicados = []
        clozes_vocab_rotos = []
        huecos_rotos = []
        sin_traducir = []
        avisos_diacriticos = []
        avisos_cobertura_i1 = []
        avisos_verbos = []
        total_frases = 0

        # Léxico base conocido del motor (pronombres, artículos, preposiciones, stop_words, pistas)
        reglas = cfg.get("reglas_motor") or {}
        known_cumulative: set[str] = set()
        for bucket in ("pronombres", "articulos", "preposiciones", "stop_words"):
            for w in (reglas.get(bucket) or []):
                for tok in _extract_tokens_unicode(w, cfg["id"]):
                    known_cumulative.add(tok.lower())
        for w in (cfg.get("pistas_idioma") or []):
            for tok in _extract_tokens_unicode(w, cfg["id"]):
                known_cumulative.add(tok.lower())

        diac_chars = DIACRITICS_BY_LANG.get(cfg["id"])
        min_diac_ratio = 0.025 if cfg["id"] == "cs" else (0.015 if cfg["id"] == "fr" else 0.0)

        for ufile in archivos:
            u = json.loads(ufile.read_text(encoding="utf-8"))
            avisos_verbos.extend(auditar_tablas_verbos(u, ufile.name, lang_dir))
            vocab_obj = set(cfg.get("pistas_idioma") or [])
            unit_known = set(known_cumulative)

            for v in u.get("vocabulario", []):
                raw_w = (v.get("palabra") or "").strip()
                w = raw_w.lower()
                if not w:
                    continue
                vocab_obj.add(w)
                for tok in _extract_tokens_unicode(raw_w, cfg["id"]):
                    unit_known.add(tok.lower())
                if v.get("plural"):
                    for tok in _extract_tokens_unicode(v["plural"], cfg["id"]):
                        unit_known.add(tok.lower())
                if w in vistas_vocab:
                    duplicados.append(f"{w} ({vistas_vocab[w]} y {ufile.name})")
                else:
                    vistas_vocab[w] = ufile.name
                ej = (v.get("ejemplo") or "").strip()
                if ej and not contiene_termino_unicode(ej, raw_w):
                    clozes_vocab_rotos.append(f"{ufile.name}: '{raw_w}' no literal en '{ej}'")

            for vb in u.get("verbos", []):
                for tok in _extract_tokens_unicode(vb.get("infinitivo", ""), cfg["id"]):
                    unit_known.add(tok.lower())
                for frm in vb.get("formas", []):
                    for tok in _extract_tokens_unicode(frm.get("forma", ""), cfg["id"]):
                        unit_known.add(tok.lower())

            for k_extra in (u.get("glosario_extra") or {}).keys():
                for tok in _extract_tokens_unicode(k_extra, cfg["id"]):
                    unit_known.add(tok.lower())

            for con in (u.get("teoria") or {}).get("conectores", []):
                for tok in _extract_tokens_unicode(con.get("palabra", ""), cfg["id"]):
                    unit_known.add(tok.lower())

            frases_objetivo = []
            uncovered_tokens = []
            for f in u.get("frases", []):
                total_frases += 1
                obj_txt = f.get("objetivo", "")
                frases_objetivo.append(obj_txt)
                if es_sin_traducir(obj_txt, f.get("es", ""), vocab_obj, lang_id=cfg["id"]):
                    sin_traducir.append(f"{ufile.name}: {obj_txt} -> {f.get('es')}")
                for tok in _extract_tokens_unicode(obj_txt, cfg["id"]):
                    if not _stem_match_known(tok, unit_known, cfg["id"]):
                        uncovered_tokens.append(tok.lower())

            for tr in u.get("transformaciones", []):
                sol_txt = tr.get("solucion", "")
                for tok in _extract_tokens_unicode(sol_txt, cfg["id"]):
                    if not _stem_match_known(tok, unit_known, cfg["id"]):
                        uncovered_tokens.append(tok.lower())

            if diac_chars and frases_objetivo:
                joined = " ".join(frases_objetivo)
                letters = [ch for ch in joined if ch.isalpha()]
                diac_count = sum(1 for ch in letters if ch in diac_chars)
                ratio = (diac_count / len(letters)) if letters else 0.0
                if len(letters) >= 40 and (diac_count == 0 or ratio < min_diac_ratio):
                    avisos_diacriticos.append(f"{ufile.name}: {diac_count}/{len(letters)} letras acentuadas ({ratio*100:.1f}%)")

            if uncovered_tokens:
                uniq_unc = sorted(set(uncovered_tokens))
                if len(uniq_unc) >= 4:
                    avisos_cobertura_i1.append(f"{ufile.name}: {len(uniq_unc)} posibles términos fuera de i+1 ({', '.join(uniq_unc[:6])})")

            known_cumulative.update(unit_known)

            for ev in u.get("ejercicios_verbo", []):
                hueco = ev.get("frase_con_hueco", "")
                obj = (ev.get("palabra_objetivo") or "").strip().lower()
                sol = (ev.get("solucion") or "").strip().lower()
                if "___" not in hueco or (obj and obj not in sol):
                    huecos_rotos.append(f"{ufile.name}: {hueco} (obj={obj}, sol={sol})")

        print(f"\n📊 Auditoría de {cfg['nombre']}: {len(archivos)} unidades · {len(vistas_vocab)} palabras únicas · {total_frases} frases.")
        print(f"   • Vocabulario duplicado entre unidades: {len(duplicados)}" + (f" -> {', '.join(duplicados[:10])}" if duplicados else ""))
        print(f"   • Clozes de vocabulario sin coincidencia literal: {len(clozes_vocab_rotos)}" + (f" -> {clozes_vocab_rotos[:5]}" if clozes_vocab_rotos else ""))
        print(f"   • Huecos verbales inconsistentes: {len(huecos_rotos)}" + (f" -> {huecos_rotos[:5]}" if huecos_rotos else ""))
        print(f"   • Frases sin traducir al español: {len(sin_traducir)}" + (f" -> {sin_traducir[:5]}" if sin_traducir else ""))
        if diac_chars:
            print(f"   • [Warning] Diacríticos sospechosamente bajos ({cfg['id']}): {len(avisos_diacriticos)}" + (f" -> {avisos_diacriticos[:5]}" if avisos_diacriticos else ""))
        print(f"   • [Warning] Cobertura léxica i+1 (raíces no vistas): {len(avisos_cobertura_i1)}" + (f" -> {avisos_cobertura_i1[:5]}" if avisos_cobertura_i1 else ""))
        print(f"   • [Warning] Tablas de verbos y consistencia de overlays: {len(avisos_verbos)}" + (f" -> {avisos_verbos[:5]}" if avisos_verbos else ""))
        reconstruir_indice_y_catalogo(cfg, lang_dir)
        if args.strict and (clozes_vocab_rotos or huecos_rotos or sin_traducir):
            sys.exit(1)
        return

    if args.reparar:
        api_key = os.environ.get("GEMINI_API_KEY", "").strip()
        for ufile in sorted(lang_dir.glob("u*.json"), key=lambda p: int(re.search(r"u(\d+)\.json$", p.name).group(1))):
            num = int(re.search(r"u(\d+)\.json$", ufile.name).group(1))
            u = json.loads(ufile.read_text(encoding="utf-8"))
            try:
                u_ok, rep = validar_y_sanear_unidad(u, cfg, num, int(u.get("etapa_num", 1)), u.get("titulo", "").split(": ", 1)[-1])
                modificado = bool(rep)
                rotos = []
                for idx_v, v in enumerate(u_ok.get("vocabulario", [])):
                    raw_w = (v.get("palabra") or "").strip()
                    ej = (v.get("ejemplo") or "").strip()
                    if raw_w and ej and not contiene_termino_unicode(ej, raw_w):
                        rotos.append((idx_v, v))

                clozes_corregidos = 0
                if rotos:
                    if not api_key:
                        lista = ", ".join(f"'{v.get('palabra')}'" for _, v in rotos)
                        print(f"⚠️  {ufile.name}: {len(rotos)} cloze(s) sin coincidencia literal ({lista}). Exporta GEMINI_API_KEY para repararlos automáticamente.")
                    else:
                        reglas_cs_rep = ""
                        if cfg["id"] == "cs":
                            reglas_cs_rep = (
                                "\nREGLAS ESPECÍFICAS PARA CHECO (OBLIGATORIAS):"
                                "\n- Sustantivos: usa SIEMPRE el sustantivo como SUJETO EN NOMINATIVO (ej. \"Ta polévka je horká.\", \"Studená voda je dobrá.\", \"Pokladna je tam.\"), NUNCA como objeto directo ni tras preposición (donde se declina a acusativo/genitivo)."
                                "\n- Verbos reflexivos (\"... se\" / \"... si\"): para evitar que el clítico salte a la 2.ª posición (\"Chci se zeptat\"), coloca el infinitivo al INICIO de la oración (ej. \"Zeptat se je snadné.\", \"Vybrat si není lehké.\")."
                                "\n- Verbos modales (\"chtít\", \"muset\", \"moci\"): usa el futuro con \"budu/budeš\" + infinitivo (ej. \"Budeš chtít kávu?\")."
                            )

                        pendientes_lote = [
                            (idx_v, v, "") for idx_v, v in rotos
                        ]
                        for pasada in (1, 2):
                            if not pendientes_lote:
                                break
                            lote_in = {}
                            for idx_v, v, motivo in pendientes_lote:
                                item = {
                                    "palabra": (v.get("palabra") or "").strip(),
                                    "traduccion": (v.get("traduccion") or "").strip(),
                                    "categoria": (v.get("categoria") or "").strip(),
                                    "ejemplo_actual": (v.get("ejemplo") or "").strip()
                                }
                                if motivo:
                                    item["motivo_fallo_anterior"] = motivo
                                lote_in[str(idx_v)] = item

                            prompt_cloze = f"""Reescribe únicamente "ejemplo" y "ejemplo_es" para estas entradas de vocabulario del curso de {cfg['nombre']} ({cfg['codigo']}).
REGLAS ESTRICTAS:
1. La cadena EXACTA de "palabra" DEBE aparecer de forma LITERAL como palabra completa dentro de "ejemplo" (sin conjugarla, sin pasarla a plural y sin cambiar de caso).
2. Si "palabra" es un verbo en infinitivo, usa una estructura natural con verbo modal/auxiliar que mantenga el infinitivo exacto (ej. en FR "Je veux ...", "Il faut ...", "Je peux ..."; en CS "Chci ...", "Musím ...", "Můžu ..."; en EN "I want to ...").
3. "ejemplo" debe sonar 100 % natural en {cfg['nombre']} y reflejar exactamente el significado de "traduccion" (nunca otro homónimo).
4. "ejemplo_es" debe ser la traducción natural al español de "ejemplo".{reglas_cs_rep}
5. Devuelve ÚNICAMENTE un JSON válido con las mismas claves ({', '.join(lote_in.keys())}), donde cada valor tenga exactamente:
   {{"ejemplo": "...", "ejemplo_es": "..."}}

Entradas a corregir:
{json.dumps(lote_in, ensure_ascii=False, indent=2)}"""

                            etiqueta = "reparando" if pasada == 1 else "reintentando"
                            print(f"🩹 {ufile.name}: {etiqueta} {len(pendientes_lote)} cloze(s) de vocabulario [pasada {pasada}]...", end=" ", flush=True)
                            resp = llamar_gemini(api_key, args.modelo, prompt_cloze)
                            rechazados = []
                            corregidos_pasada = 0
                            if isinstance(resp, dict):
                                for idx_v, v, _ in pendientes_lote:
                                    raw_w = (v.get("palabra") or "").strip()
                                    fix = resp.get(str(idx_v))
                                    if not isinstance(fix, dict):
                                        rechazados.append((idx_v, v, f"El modelo no devolvió entrada para '{raw_w}'."))
                                        continue
                                    new_ej = (fix.get("ejemplo") or "").strip()
                                    new_es = (fix.get("ejemplo_es") or "").strip()
                                    if new_ej and new_es and contiene_termino_unicode(new_ej, raw_w):
                                        u_ok["vocabulario"][idx_v]["ejemplo"] = new_ej
                                        u_ok["vocabulario"][idx_v]["ejemplo_es"] = new_es
                                        clozes_corregidos += 1
                                        corregidos_pasada += 1
                                        modificado = True
                                    else:
                                        motivo = f"Falló: en '{new_ej}' no aparece literalmente '{raw_w}' (se declinó, conjugó o se separó el clítico)."
                                        rechazados.append((idx_v, v, motivo))
                                        if pasada == 2:
                                            print(f"\n   ⚠️  Rechazado definitivamente para '{raw_w}': {motivo}")
                            print(f"corregidos {corregidos_pasada}/{len(pendientes_lote)}.")
                            pendientes_lote = rechazados

                if modificado:
                    ufile.write_text(json.dumps(u_ok, ensure_ascii=False, indent=2), encoding="utf-8")
                    total_adj = rep + clozes_corregidos
                    print(f"🔧 {ufile.name}: {total_adj} ajuste(s) aplicado(s) (saneado: {rep}, clozes: {clozes_corregidos}).")
                elif not rotos:
                    print(f"✓ {ufile.name}: OK")
            except ValueError as err:
                print(f"⚠️  {ufile.name} necesita regenerarse (--desde {num} --hasta {num} --forzar): {err}")
        reconstruir_indice_y_catalogo(cfg, lang_dir)
        return

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print('❌ Falta GEMINI_API_KEY. En PowerShell: $env:GEMINI_API_KEY="TU_CLAVE"')
        sys.exit(1)

    print(f"🚀 Generando {cfg['nombre']} v2 · Unidades {args.desde} a {args.hasta} ({args.modelo})...\n")

    for num in range(args.desde, args.hasta + 1):
        _, fase, titulo, verbos_clave, foco = obtener_spec_unidad(num, args.idioma)
        ufile = lang_dir / f"u{num}.json"
        if ufile.exists() and not args.forzar:
            print(f"⏭️  u{num}.json ya existe (usa --forzar para regenerar).")
            continue

        prev_vocab = cargar_vocabulario_previo(lang_dir, num)
        prev_vocab_set = cargar_set_vocabulario_previo(lang_dir, num)

        exito = False
        feedback_historial: list[str] = []
        temperaturas = {1: 0.7, 2: 0.9, 3: 1.05}
        for intento in range(1, 4):
            temp_actual = temperaturas.get(intento, 0.9)
            try:
                feedback_reintento = "\n".join(feedback_historial[-2:])
                prompt = construir_prompt_unidad(
                    cfg, num, fase, titulo, verbos_clave, foco, prev_vocab,
                    feedback_reintento=feedback_reintento,
                )
                print(f"⚙️  U{num:02d} (Fase {fase}): {titulo} [intento {intento}, T={temp_actual}]...", end=" ", flush=True)
                raw = llamar_gemini(api_key, args.modelo, prompt, temperature=temp_actual)

                # Relleno incremental de vocabulario: si tras deduplicar quedan <12 palabras nuevas,
                # añade entradas nuevas en hasta 2 micro-rondas en vez de descartar toda la unidad.
                raw_vocab = raw.get("vocabulario") if isinstance(raw.get("vocabulario"), list) else []
                aceptadas: list[dict] = []
                seen_local: set[str] = set()
                for v in raw_vocab:
                    w_clean = (v.get("palabra") or "").strip()
                    w_low = w_clean.lower()
                    if not w_low or w_low in seen_local or w_low in prev_vocab_set:
                        continue
                    seen_local.add(w_low)
                    v["palabra"] = w_clean
                    aceptadas.append(v)

                if len(aceptadas) < 12:
                    subtemas_relleno = [
                        f"objetos concretos, acciones específicas y marcadores temporales precisos de '{titulo}'",
                        f"expresiones cotidianas, conectores de discurso, adjetivos matizados y verbos de nivel intermedio útiles para '{titulo}'",
                    ]
                    guia_cs_extra = (
                        "\n- En checo: sustantivos en NOMINATIVO como sujeto; verbos reflexivos ('... se'/'... si') al inicio de la frase; modales con futuro 'budu/budeš'."
                        if cfg["id"] == "cs"
                        else ""
                    )
                    for ronda_fill in range(2):
                        if len(aceptadas) >= 12:
                            break
                        pedir_n = max(10, 14 - len(aceptadas))
                        ya_en_unidad = [v["palabra"] for v in aceptadas[:12]]
                        prompt_fill = f"""Genera EXACTAMENTE {pedir_n} entradas NUEVAS de vocabulario en {cfg['nombre']} ({cfg['codigo']}) para la Unidad {num} (Fase {fase}: {titulo}).
Subtema léxico concreto: {subtemas_relleno[ronda_fill]}.
REGLAS ESTRICTAS:
1. Elige palabras y expresiones CONCRETAS, ESPECÍFICAS y de nivel creciente (evita vocabulario elemental de supervivencia como familia, comida/bebida básica, saludos o verbos auxiliares).
2. NO repitas ninguna de estas palabras ya incluidas en esta unidad: {', '.join(ya_en_unidad) if ya_en_unidad else '(ninguna)'}.
3. La cadena EXACTA de "palabra" DEBE aparecer LITERALMENTE dentro de "ejemplo" sin conjugarla ni declinarla (para verbos en infinitivo usa modal/auxiliar como 'aller + infinitif', 'venir de + infinitif', 'il faut + infinitif', 'Chci...', 'I want to...').{guia_cs_extra}
4. Devuelve ÚNICAMENTE un JSON válido con formato:
{{"vocabulario": [{{"palabra": "...", "traduccion": "en español", "ipa": "/.../", "aprox": "...", "categoria": "Sustantivo | Verbo | Adjetivo | Adverbio | Expresión", "genero": "", "plural": "", "ejemplo": "frase en {cfg['nombre']}", "ejemplo_es": "traducción en español"}}]}}"""

                        print(f"\n   ➕ Relleno incremental [{ronda_fill + 1}/2] (actuales: {len(aceptadas)}, pidiendo {pedir_n})...", end=" ", flush=True)
                        resp_fill = llamar_gemini(api_key, args.modelo, prompt_fill, temperature=min(1.05, temp_actual + 0.15))
                        extra_list = resp_fill.get("vocabulario") if isinstance(resp_fill, dict) and isinstance(resp_fill.get("vocabulario"), list) else []
                        anadidas = 0
                        for v_new in extra_list:
                            if not isinstance(v_new, dict):
                                continue
                            w_clean = (v_new.get("palabra") or "").strip()
                            w_low = w_clean.lower()
                            ej_new = (v_new.get("ejemplo") or "").strip()
                            if not w_low or w_low in seen_local or w_low in prev_vocab_set:
                                continue
                            if ej_new and not contiene_termino_unicode(ej_new, w_clean):
                                continue
                            seen_local.add(w_low)
                            v_new["palabra"] = w_clean
                            aceptadas.append(v_new)
                            anadidas += 1
                        print(f"+{anadidas} válidas (total: {len(aceptadas)}).", end=" ", flush=True)

                    raw["vocabulario"] = aceptadas

                unidad, rep = validar_y_sanear_unidad(raw, cfg, num, fase, titulo, vocab_previo=prev_vocab_set)
                ufile.write_text(json.dumps(unidad, ensure_ascii=False, indent=2), encoding="utf-8")
                nota = f" [auto-corregidos: {rep}]" if rep else ""
                print(f"OK ({len(unidad['vocabulario'])} pal., {len(unidad['frases'])} frases, {len(unidad['verbos'])} verbos){nota}")
                exito = True
                break
            except urllib.error.HTTPError as err:
                espera = min(45.0, (10.0 * (2 ** (intento - 1)) if err.code in (429, 503) else 5.0) + random.uniform(0.3, 1.5))
                print(f"Error: HTTP Error {err.code}: {err.reason} (esperando {espera:.1f}s)")
                time.sleep(espera)
            except (urllib.error.URLError, json.JSONDecodeError, ValueError, KeyError, RuntimeError) as err:
                if isinstance(err, ValueError):
                    msg_err = str(err)
                    # Evita listas largas de palabras prohibidas en el feedback (efecto elefante rosa)
                    if "repetidas de unidades previas:" in msg_err:
                        nota_fb = f"- Intento {intento} rechazado: demasiadas palabras básicas ya vistas en unidades previas. Usa vocabulario más específico y avanzado."
                    elif "sin la palabra literal para cloze" in msg_err:
                        nota_fb = (
                            f"- Intento {intento} rechazado: {msg_err[:180]}\n"
                            "  Recordatorio anti-conjugación: si una entrada de \"vocabulario\" es un verbo en infinitivo, "
                            "su \"ejemplo\" DEBE contener ese INFINITIVO LITERAL sin conjugar "
                            "(ej. tras verbo modal, 'aller + infinitif', 'venir de + infinitif' o 'il faut + infinitif')."
                        )
                    else:
                        nota_fb = f"- Intento {intento} rechazado: {msg_err[:180]}"
                    feedback_historial.append(nota_fb)
                es_rate_limit = "429" in str(err) or "503" in str(err)
                espera = min(50.0, (14.0 * (2 ** (intento - 1)) if es_rate_limit else 6.0) + random.uniform(0.3, 1.5))
                print(f"Error: {err} (esperando {espera:.1f}s)")
                time.sleep(espera)

        if not exito:
            print(f"❌ No se pudo generar u{num}.json tras 3 intentos.")
        time.sleep(args.pausa)

    reconstruir_indice_y_catalogo(cfg, lang_dir)


if __name__ == "__main__":
    main()