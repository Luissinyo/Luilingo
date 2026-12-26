#!/usr/bin/env python3
"""
Generador incremental de overlays de traducción (i18n) para los cursos de Luilingo.

Traduce únicamente los campos pedagógicos en español de:
  - idiomas/{curso}/index.json  -> idiomas/{curso}/i18n/{lang}/index.json
  - idiomas/{curso}/u{N}.json   -> idiomas/{curso}/i18n/{lang}/u{N}.json

Reglas estrictas:
  - Nunca modifica los archivos originales en idiomas/{curso}/.
  - Nunca altera palabras, frases, soluciones ni huecos del idioma objetivo.
  - Valida que todas las listas mantengan exactamente la misma longitud que el original.
  - Incremental y reanudable: salta unidades ya traducidas y válidas salvo --forzar.
"""

import argparse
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

MODELOS_RESPALDO = [
    "gemini-3.8-flash",
    "gemini-3.5-flash-lite",
]

IDIOMAS_NOMBRE = {
    "es": "español",
    "en": "inglés (English)",
    "fr": "francés (Français)",
    "cs": "checo (Čeština)",
}


def llamar_gemini(api_key: str, modelo: str, prompt: str, temperature: float = 0.25) -> dict:
    candidatos = [modelo] + [m for m in MODELOS_RESPALDO if m != modelo]
    ultimo_error = None

    for mod in candidatos:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{mod}:generateContent?key={api_key}"
        payload = {
            "contents": [{"role": "user", "parts": [{"text": prompt}]}],
            "generationConfig": {
                "responseMimeType": "application/json",
                "temperature": temperature,
                "maxOutputTokens": 16384,
            },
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


def extraer_campos_unidad(unidad: dict) -> dict:
    """
    Extrae únicamente los campos traducibles (en español) de una unidad,
    añadiendo contexto de solo lectura (_ref) cuando ayuda a desambiguar.
    """
    payload: dict = {
        "etapa_titulo": unidad.get("etapa_titulo", ""),
        "titulo": unidad.get("titulo", ""),
        "descripcion": unidad.get("descripcion", ""),
    }

    teoria = unidad.get("teoria")
    if isinstance(teoria, dict):
        teo_out: dict = {}
        if teoria.get("regla_clave"):
            teo_out["regla_clave"] = teoria["regla_clave"]
        if isinstance(teoria.get("reglas_bloque"), list):
            teo_out["reglas_bloque"] = [
                {
                    "titulo": rb.get("titulo", ""),
                    "formula": rb.get("formula", ""),
                    "ejemplos": rb.get("ejemplos", []) if isinstance(rb.get("ejemplos"), list) else [],
                    "excepcion": rb.get("excepcion", ""),
                }
                for rb in teoria["reglas_bloque"]
            ]
        if isinstance(teoria.get("conectores"), list):
            teo_out["conectores"] = [
                {
                    "_ref": c.get("palabra", ""),
                    "funcion": c.get("funcion", ""),
                }
                for c in teoria["conectores"]
            ]
        payload["teoria"] = teo_out

    if isinstance(unidad.get("verbos"), list):
        verbos_out = []
        for vb in unidad["verbos"]:
            item = {
                "_ref": vb.get("infinitivo", ""),
                "traduccion": vb.get("traduccion", ""),
                "tiempo": vb.get("tiempo", ""),
            }
            if isinstance(vb.get("formas"), list):
                formas_out = []
                for f in vb["formas"]:
                    f_item = {
                        "_ref": f.get("forma", ""),
                        "persona": f.get("persona", ""),
                    }
                    if f.get("ejemplo_es"):
                        f_item["ejemplo_es"] = f["ejemplo_es"]
                    formas_out.append(f_item)
                item["formas"] = formas_out
            verbos_out.append(item)
        payload["verbos"] = verbos_out

    if isinstance(unidad.get("vocabulario"), list):
        vocab_out = []
        for v in unidad["vocabulario"]:
            item = {
                "_ref": v.get("palabra", ""),
                "traduccion": v.get("traduccion", ""),
                "categoria": v.get("categoria", ""),
                "ejemplo_es": v.get("ejemplo_es", ""),
            }
            if v.get("genero"):
                item["genero"] = v["genero"]
            vocab_out.append(item)
        payload["vocabulario"] = vocab_out

    if isinstance(unidad.get("glosario_extra"), dict) and unidad["glosario_extra"]:
        gloss_out = {}
        for k, g in unidad["glosario_extra"].items():
            if isinstance(g, dict) and g.get("traduccion"):
                gloss_out[k] = {"traduccion": g["traduccion"]}
            elif isinstance(g, str) and g:
                gloss_out[k] = {"traduccion": g}
        if gloss_out:
            payload["glosario_extra"] = gloss_out

    if isinstance(unidad.get("frases"), list):
        frases_out = []
        for f in unidad["frases"]:
            item = {
                "_ref": f.get("objetivo", ""),
                "es": f.get("es", ""),
            }
            if isinstance(f.get("es_alt"), list) and f["es_alt"]:
                item["es_alt"] = f["es_alt"]
            if f.get("nota"):
                item["nota"] = f["nota"]
            if f.get("nativa_es"):
                item["nativa_es"] = f["nativa_es"]
            frases_out.append(item)
        payload["frases"] = frases_out

    if isinstance(unidad.get("ejercicios_verbo"), list):
        ev_out = []
        for ev in unidad["ejercicios_verbo"]:
            item = {"_ref": ev.get("frase_con_hueco", "")}
            if ev.get("prompt"):
                item["prompt"] = ev["prompt"]
            if ev.get("solucion_es"):
                item["solucion_es"] = ev["solucion_es"]
            if ev.get("nota_gramatical"):
                item["nota_gramatical"] = ev["nota_gramatical"]
            ev_out.append(item)
        payload["ejercicios_verbo"] = ev_out

    if isinstance(unidad.get("transformaciones"), list):
        tr_out = []
        for tr in unidad["transformaciones"]:
            item = {
                "_ref": tr.get("solucion", ""),
                "etiqueta": tr.get("etiqueta", ""),
                "orden": tr.get("orden", ""),
                "solucion_es": tr.get("solucion_es", ""),
            }
            if tr.get("nota_gramatical"):
                item["nota_gramatical"] = tr["nota_gramatical"]
            if tr.get("version_nativa_es"):
                item["version_nativa_es"] = tr["version_nativa_es"]
            tr_out.append(item)
        payload["transformaciones"] = tr_out

    if isinstance(unidad.get("rafagas"), list):
        rf_out = []
        for rf in unidad["rafagas"]:
            pasos_out = []
            for p in rf.get("pasos", []):
                p_item = {
                    "_ref": p.get("solucion", ""),
                    "prompt_es": p.get("prompt_es", ""),
                }
                if p.get("pista_es"):
                    p_item["pista_es"] = p["pista_es"]
                if p.get("version_nativa_es"):
                    p_item["version_nativa_es"] = p["version_nativa_es"]
                pasos_out.append(p_item)
            rf_out.append({
                "titulo_rafaga": rf.get("titulo_rafaga", ""),
                "pasos": pasos_out,
            })
        payload["rafagas"] = rf_out

    conv = unidad.get("conversacion")
    if isinstance(conv, dict):
        conv_out: dict = {}
        if conv.get("contexto_es"):
            conv_out["contexto_es"] = conv["contexto_es"]
        if conv.get("ejemplo_nativo_es"):
            conv_out["ejemplo_nativo_es"] = conv["ejemplo_nativo_es"]
        if isinstance(conv.get("misiones"), list):
            conv_out["misiones"] = [
                {"id": m.get("id", f"m{i + 1}"), "texto": m.get("texto", "")}
                for i, m in enumerate(conv["misiones"])
            ]
        payload["conversacion"] = conv_out

    return payload


def limpiar_refs(obj):
    """Elimina claves auxiliares _ref antes de guardar el overlay en disco."""
    if isinstance(obj, dict):
        return {k: limpiar_refs(v) for k, v in obj.items() if k != "_ref"}
    if isinstance(obj, list):
        return [limpiar_refs(x) for x in obj]
    return obj


def validar_overlay_unidad(original: dict, overlay: dict) -> list[str]:
    """
    Valida que el overlay tenga exactamente el mismo número de elementos en cada lista
    que la unidad original y conserve la estructura esperada por aplicarTraduccionUnidad.
    """
    errores: list[str] = []
    if not isinstance(overlay, dict):
        return ["El overlay raíz no es un objeto JSON."]

    for campo in ("etapa_titulo", "titulo", "descripcion"):
        if original.get(campo) and not isinstance(overlay.get(campo), str):
            errores.append(f"Falta campo de texto '{campo}'.")

    orig_teo = original.get("teoria")
    if isinstance(orig_teo, dict):
        ov_teo = overlay.get("teoria")
        if not isinstance(ov_teo, dict):
            errores.append("Falta objeto 'teoria'.")
        else:
            if isinstance(orig_teo.get("reglas_bloque"), list):
                ov_rb = ov_teo.get("reglas_bloque")
                if not isinstance(ov_rb, list) or len(ov_rb) != len(orig_teo["reglas_bloque"]):
                    errores.append(
                        f"teoria.reglas_bloque: esperados {len(orig_teo['reglas_bloque'])}, recibidos {len(ov_rb) if isinstance(ov_rb, list) else 'N/A'}."
                    )
            if isinstance(orig_teo.get("conectores"), list):
                ov_c = ov_teo.get("conectores")
                if not isinstance(ov_c, list) or len(ov_c) != len(orig_teo["conectores"]):
                    errores.append(
                        f"teoria.conectores: esperados {len(orig_teo['conectores'])}, recibidos {len(ov_c) if isinstance(ov_c, list) else 'N/A'}."
                    )

    listas_planas = [
        "vocabulario",
        "frases",
        "ejercicios_verbo",
        "transformaciones",
    ]
    for clave in listas_planas:
        orig_lst = original.get(clave)
        if isinstance(orig_lst, list):
            ov_lst = overlay.get(clave)
            if not isinstance(ov_lst, list) or len(ov_lst) != len(orig_lst):
                errores.append(
                    f"{clave}: esperados {len(orig_lst)}, recibidos {len(ov_lst) if isinstance(ov_lst, list) else 'N/A'}."
                )

    orig_verbos = original.get("verbos")
    if isinstance(orig_verbos, list):
        ov_verbos = overlay.get("verbos")
        if not isinstance(ov_verbos, list) or len(ov_verbos) != len(orig_verbos):
            errores.append(
                f"verbos: esperados {len(orig_verbos)}, recibidos {len(ov_verbos) if isinstance(ov_verbos, list) else 'N/A'}."
            )
        else:
            for i, (ovb, ov_vb) in enumerate(zip(orig_verbos, ov_verbos)):
                orig_f = ovb.get("formas")
                if isinstance(orig_f, list):
                    ov_f = ov_vb.get("formas") if isinstance(ov_vb, dict) else None
                    if not isinstance(ov_f, list) or len(ov_f) != len(orig_f):
                        errores.append(
                            f"verbos[{i}].formas: esperados {len(orig_f)}, recibidos {len(ov_f) if isinstance(ov_f, list) else 'N/A'}."
                        )
                    else:
                        for j, (ofrm, ov_frm) in enumerate(zip(orig_f, ov_f)):
                            orig_ej = str(ofrm.get("ejemplo") or "").strip() if isinstance(ofrm, dict) else ""
                            ov_ej = str(ov_frm.get("ejemplo_es") or "").strip() if isinstance(ov_frm, dict) else ""
                            if orig_ej and not ov_ej:
                                errores.append(f"verbos[{i}].formas[{j}].ejemplo_es vacío.")
                            elif orig_ej and ov_ej.lower() == orig_ej.lower() and len(orig_ej.split()) >= 2:
                                errores.append(f"verbos[{i}].formas[{j}].ejemplo_es sin traducir ('{ov_ej}').")

    orig_rafagas = original.get("rafagas")
    if isinstance(orig_rafagas, list):
        ov_rafagas = overlay.get("rafagas")
        if not isinstance(ov_rafagas, list) or len(ov_rafagas) != len(orig_rafagas):
            errores.append(
                f"rafagas: esperados {len(orig_rafagas)}, recibidos {len(ov_rafagas) if isinstance(ov_rafagas, list) else 'N/A'}."
            )
        else:
            for i, (orf, ov_rf) in enumerate(zip(orig_rafagas, ov_rafagas)):
                orig_p = orf.get("pasos")
                if isinstance(orig_p, list):
                    ov_p = ov_rf.get("pasos") if isinstance(ov_rf, dict) else None
                    if not isinstance(ov_p, list) or len(ov_p) != len(orig_p):
                        errores.append(
                            f"rafagas[{i}].pasos: esperados {len(orig_p)}, recibidos {len(ov_p) if isinstance(ov_p, list) else 'N/A'}."
                        )

    orig_conv = original.get("conversacion")
    if isinstance(orig_conv, dict):
        ov_conv = overlay.get("conversacion")
        if not isinstance(ov_conv, dict):
            errores.append("Falta objeto 'conversacion'.")
        elif isinstance(orig_conv.get("misiones"), list):
            ov_m = ov_conv.get("misiones")
            if not isinstance(ov_m, list) or len(ov_m) != len(orig_conv["misiones"]):
                errores.append(
                    f"conversacion.misiones: esperados {len(orig_conv['misiones'])}, recibidos {len(ov_m) if isinstance(ov_m, list) else 'N/A'}."
                )

    return errores


def idioma_soporte_origen(curso: str) -> tuple[str, str]:
    """Devuelve (codigo, nombre) del idioma base en el que están redactadas las explicaciones del curso."""
    if curso == "es":
        return "en", IDIOMAS_NOMBRE["en"]
    return "es", IDIOMAS_NOMBRE["es"]


def construir_prompt_unidad(curso: str, dest_lang: str, payload: dict, feedback: str = "") -> str:
    curso_nombre = IDIOMAS_NOMBRE.get(curso, curso)
    dest_nombre = IDIOMAS_NOMBRE.get(dest_lang, dest_lang)
    _, orig_nombre = idioma_soporte_origen(curso)
    bloque_feedback = f"\nCORRECCIÓN OBLIGATORIA DEL INTENTO ANTERIOR:\n{feedback}\n" if feedback else ""
    return f"""Eres un traductor pedagógico profesional para Luilingo (app de aprendizaje de idiomas).
El usuario está estudiando el curso de **{curso_nombre}** usando la interfaz en **{dest_nombre}**.

Traduce del **{orig_nombre}** al **{dest_nombre}** TODOS los valores de texto del siguiente JSON, siguiendo estas reglas estrictas:
1. Mantén EXACTAMENTE la misma estructura JSON, los mismos nombres de claves y EXACTAMENTE el mismo número de elementos y orden en cada lista.
2. Las claves `_ref` son contexto de solo lectura en {curso_nombre} para desambiguar significados: NO traduzcas `_ref` y puedes omitir `_ref` en la salida.
3. En `teoria.reglas_bloque[].ejemplos` (p. ej. `"Je suis espagnol. (Soy español.)"`), conserva INTACTA la parte en {curso_nombre} y traduce únicamente la explicación/traducción entre paréntesis al {dest_nombre}.
4. En `verbos[].formas[].persona` (p. ej. `"je (yo)"`), conserva el pronombre en {curso_nombre} y traduce la aclaración entre paréntesis al {dest_nombre}.
5. En `teoria.reglas_bloque[].formula`, conserva las palabras en {curso_nombre} y traduce solo las etiquetas gramaticales en {orig_nombre} (p. ej. `Sujeto`/`Subject`, `Verbo`/`Verb`, `Infinitivo`/`Infinitive`) al {dest_nombre}.
6. Usa un {dest_nombre} natural, claro, conciso y didáctico.
7. Devuelve ÚNICAMENTE JSON válido, sin comentarios ni markdown.
{bloque_feedback}
JSON DE ENTRADA:
{json.dumps(payload, ensure_ascii=False)}
"""


def traducir_index(
    curso: str,
    dest_lang: str,
    api_key: str,
    modelo: str,
    pausa: float,
    forzar: bool,
) -> None:
    src_path = IDIOMAS_DIR / curso / "index.json"
    if not src_path.exists():
        print(f"Error: no existe {src_path}")
        sys.exit(1)

    orig_index = json.loads(src_path.read_text(encoding="utf-8"))
    out_dir = IDIOMAS_DIR / curso / "i18n" / dest_lang
    out_dir.mkdir(parents=True, exist_ok=True)
    out_path = out_dir / "index.json"

    existente = {}
    if out_path.exists() and not forzar:
        try:
            existente = json.loads(out_path.read_text(encoding="utf-8"))
        except Exception:
            existente = {}

    curso_nombre = IDIOMAS_NOMBRE.get(curso, curso)
    dest_nombre = IDIOMAS_NOMBRE.get(dest_lang, dest_lang)
    _, orig_nombre = idioma_soporte_origen(curso)

    # 1) Secciones y metadatos de unidades
    orig_secciones = orig_index.get("secciones", [])
    secciones_payload = [
        {
            "id": sec.get("id", ""),
            "titulo": sec.get("titulo", ""),
            "unidades": [
                {
                    "id": u.get("id", ""),
                    "titulo": u.get("titulo", ""),
                    "descripcion": u.get("descripcion", ""),
                }
                for u in sec.get("unidades", [])
            ],
        }
        for sec in orig_secciones
    ]

    secciones_trad = existente.get("secciones")
    necesita_secciones = forzar or not (
        isinstance(secciones_trad, list)
        and len(secciones_trad) == len(orig_secciones)
        and all(
            isinstance(s.get("unidades"), list) and len(s["unidades"]) == len(os_sec.get("unidades", []))
            for s, os_sec in zip(secciones_trad, orig_secciones)
        )
    )

    if necesita_secciones:
        print(f"[{curso} -> {dest_lang}] Traduciendo secciones y títulos de index.json...", end=" ", flush=True)
        prompt_sec = f"""Traduce del {orig_nombre} al {dest_nombre} los títulos de fases (`secciones[].titulo`) y los títulos/descripciones de unidades (`unidades[].titulo`, `unidades[].descripcion`) del curso de {curso_nombre}.
Reglas:
- Conserva intactos todos los campos `id` y el número exacto de secciones y unidades.
- Conserva entre paréntesis las palabras del idioma estudiado ({curso_nombre}) cuando aparezcan como ejemplo en el título.
- Devuelve ÚNICAMENTE JSON válido con la clave raíz `"secciones"`.

ENTRADA:
{json.dumps({"secciones": secciones_payload}, ensure_ascii=False)}
"""
        resp_sec = llamar_gemini(api_key, modelo, prompt_sec, temperature=0.2)
        cand_sec = resp_sec.get("secciones")
        if not isinstance(cand_sec, list) or len(cand_sec) != len(orig_secciones):
            raise RuntimeError("La traducción de secciones no devolvió el número exacto de fases.")
        secciones_trad = cand_sec
        print("OK")
        time.sleep(pausa)
    else:
        print(f"[{curso} -> {dest_lang}] Secciones de index.json ya traducidas (salto; usa --forzar para rehacer).")

    # 2) Glosario base por lotes (incremental)
    orig_gloss = orig_index.get("glosario_base", {})
    gloss_trad = dict(existente.get("glosario_base", {})) if (not forzar and isinstance(existente.get("glosario_base"), dict)) else {}

    claves_pendientes = [k for k in orig_gloss.keys() if k not in gloss_trad]
    if not claves_pendientes:
        print(f"[{curso} -> {dest_lang}] Glosario de index.json completo ({len(gloss_trad)} entradas).")
    else:
        lote_tam = 100
        total_lotes = (len(claves_pendientes) + lote_tam - 1) // lote_tam
        for idx_lote in range(total_lotes):
            claves_lote = claves_pendientes[idx_lote * lote_tam : (idx_lote + 1) * lote_tam]
            lote_payload = {}
            for k in claves_lote:
                g = orig_gloss[k]
                entry = {"traduccion": g.get("traduccion", "")}
                if g.get("categoria"):
                    entry["categoria"] = g["categoria"]
                if g.get("ejemplo_es"):
                    entry["ejemplo_es"] = g["ejemplo_es"]
                lote_payload[k] = entry

            print(
                f"[{curso} -> {dest_lang}] Glosario lote {idx_lote + 1}/{total_lotes} ({len(claves_lote)} entradas)...",
                end=" ",
                flush=True,
            )
            prompt_gloss = f"""Traduce del {orig_nombre} al {dest_nombre} cada entrada del glosario del curso de {curso_nombre}.
Reglas:
- Cada clave del objeto JSON es la palabra original en {curso_nombre}: NO cambies, renombres ni elimines ninguna clave.
- Traduce los campos `traduccion`, `categoria` (si existe) y `ejemplo_es` (si existe) al {dest_nombre} de forma natural y concisa.
- Devuelve ÚNICAMENTE un objeto JSON con exactamente las mismas claves.

ENTRADA:
{json.dumps(lote_payload, ensure_ascii=False)}
"""
            resp_gloss = llamar_gemini(api_key, modelo, prompt_gloss, temperature=0.2)
            if not isinstance(resp_gloss, dict):
                raise RuntimeError("El lote de glosario no devolvió un objeto JSON válido.")
            for k in claves_lote:
                if k in resp_gloss and isinstance(resp_gloss[k], dict):
                    gloss_trad[k] = resp_gloss[k]
            # Guardado parcial tras cada lote para garantizar reanudación
            out_data = {
                "curso": curso,
                "lang": dest_lang,
                "version_curso": orig_index.get("version_curso", ""),
                "secciones": secciones_trad,
                "glosario_base": gloss_trad,
            }
            out_path.write_text(json.dumps(out_data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            print("OK")
            if idx_lote + 1 < total_lotes:
                time.sleep(pausa)

    out_data = {
        "curso": curso,
        "lang": dest_lang,
        "version_curso": orig_index.get("version_curso", ""),
        "secciones": secciones_trad,
        "glosario_base": gloss_trad,
    }
    out_path.write_text(json.dumps(out_data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Guardado: {out_path.relative_to(ROOT_DIR)} ({len(gloss_trad)}/{len(orig_gloss)} entradas de glosario)")


def traducir_unidades(
    curso: str,
    dest_lang: str,
    desde: int,
    hasta: int,
    api_key: str,
    modelo: str,
    pausa: float,
    forzar: bool,
) -> None:
    lang_dir = IDIOMAS_DIR / curso
    out_dir = lang_dir / "i18n" / dest_lang
    out_dir.mkdir(parents=True, exist_ok=True)

    hechas = 0
    saltadas = 0
    fallidas = []

    for n in range(desde, hasta + 1):
        src_path = lang_dir / f"u{n}.json"
        if not src_path.exists():
            continue

        orig_unit = json.loads(src_path.read_text(encoding="utf-8"))
        out_path = out_dir / f"u{n}.json"

        if out_path.exists() and not forzar:
            try:
                prev = json.loads(out_path.read_text(encoding="utf-8"))
                errs_prev = validar_overlay_unidad(orig_unit, prev)
                if not errs_prev:
                    saltadas += 1
                    print(f"[{curso} -> {dest_lang}] u{n}: ya traducida y válida (salto).")
                    continue
            except Exception:
                pass

        payload = extraer_campos_unidad(orig_unit)
        feedback = ""
        exito = False

        for intento in range(1, 4):
            print(f"[{curso} -> {dest_lang}] u{n} (intento {intento}/3)...", end=" ", flush=True)
            try:
                prompt = construir_prompt_unidad(curso, dest_lang, payload, feedback=feedback)
                temp = 0.2 if intento == 1 else (0.35 if intento == 2 else 0.5)
                resp = llamar_gemini(api_key, modelo, prompt, temperature=temp)
                limpio = limpiar_refs(resp)
                errores = validar_overlay_unidad(orig_unit, limpio)
                if errores:
                    feedback = "Errores de estructura detectados:\n- " + "\n- ".join(errores)
                    print(f"RECHAZADA ({'; '.join(errores[:2])})")
                    time.sleep(pausa)
                    continue
                out_path.write_text(json.dumps(limpio, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
                print("OK")
                hechas += 1
                exito = True
                time.sleep(pausa)
                break
            except Exception as exc:
                feedback = f"Error técnico en respuesta anterior: {exc}"
                print(f"ERROR ({exc})")
                time.sleep(pausa)

        if not exito:
            fallidas.append(n)

    print(
        f"\nResumen [{curso} -> {dest_lang}]: "
        f"traducidas={hechas}, saltadas={saltadas}, fallidas={len(fallidas)}"
        + (f" ({fallidas})" if fallidas else "")
    )


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Genera overlays de traducción (idiomas/{curso}/i18n/{lang}/) para Luilingo."
    )
    parser.add_argument("--curso", required=True, choices=["en", "cs", "fr", "es"], help="Curso origen a traducir.")
    parser.add_argument("--a", dest="dest_lang", required=True, choices=["es", "en", "fr", "cs"], help="Idioma destino del overlay.")
    parser.add_argument("--desde", type=int, default=1, help="Unidad inicial (por defecto: 1).")
    parser.add_argument("--hasta", type=int, default=65, help="Unidad final (por defecto: 65).")
    parser.add_argument("--solo-index", action="store_true", help="Traduce únicamente index.json y el glosario.")
    parser.add_argument("--forzar", action="store_true", help="Sobrescribe archivos de overlay ya existentes.")
    parser.add_argument("--modelo", default="gemini-3.5-flash-lite", help="Modelo Gemini principal.")
    parser.add_argument("--pausa", type=float, default=2.0, help="Pausa en segundos entre llamadas a la API.")
    args = parser.parse_args()

    if args.curso == args.dest_lang:
        print(
            f"Aviso: --curso ({args.curso}) y --a ({args.dest_lang}) coinciden. "
            "No se traduce un curso a sí mismo; en modo inmersión la app usa el idioma de apoyo."
        )
        sys.exit(0)

    orig_code, _ = idioma_soporte_origen(args.curso)
    if args.dest_lang == orig_code:
        print(
            f"Aviso: el curso '{args.curso}' ya tiene '{orig_code}' como idioma base de soporte. "
            "No hace falta generar overlay para ese idioma."
        )
        sys.exit(0)

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("Error: falta la variable de entorno GEMINI_API_KEY.")
        sys.exit(1)

    if args.solo_index:
        traducir_index(args.curso, args.dest_lang, api_key, args.modelo, args.pausa, args.forzar)
    else:
        traducir_unidades(
            args.curso,
            args.dest_lang,
            args.desde,
            args.hasta,
            api_key,
            args.modelo,
            args.pausa,
            args.forzar,
        )


if __name__ == "__main__":
    main()
