"""Ficha creativa de una referencia: gancho, formato, estructura y recursos, vista por Gemini.

Complementa a analyze_video.py (que mide estilo con números). Aquí interesa la creatividad:
qué gancho usa, qué formato o estructura sigue, desde qué punto de vista se cuenta, qué recursos
lo hacen distinto y qué molde nos llevamos (nunca su contenido).
Ahorra tokens: Gemini (`agy`) mira las hojas de contacto y Claude solo lee el texto que devuelve.

Uso:
  python scripts/ficha_creativa.py <url | video.mp4 | carpeta_de_analisis> [--grupo bandeja] [--model ...]
  python scripts/ficha_creativa.py --bandeja        # procesa research/bandeja/links.txt (y lo marca)

Salida:
  research/analisis/<grupo>/<slug>/ficha_creativa.json
  knowledge/referencias/creativa-<grupo>-<slug>.md
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from gemini import MODELO, preguntar  # noqa: E402
sys.path.insert(0, str(ROOT / "scripts"))
from analyze_video import slugify  # noqa: E402

BANDEJA = ROOT / "research" / "bandeja" / "links.txt"

SCHEMA = {
    "type": "object",
    "properties": {
        "gancho_literal": {"type": "string"},
        "patron_gancho": {"type": "string"},
        "segundo_gancho": {"type": "string"},
        "formato": {"type": "string"},
        "formato_catalogo": {"type": "string"},
        "es_formato_nuevo": {"type": "boolean"},
        "estructura": {"type": "array", "items": {"type": "object", "properties": {
            "bloque": {"type": "string"}, "pct": {"type": "string"}, "que_pasa": {"type": "string"}},
            "required": ["bloque", "pct", "que_pasa"]}},
        "punto_de_vista": {"type": "string"},
        "tono": {"type": "string"},
        "recursos_creativos": {"type": "array", "items": {"type": "string"}},
        "cierre_cta": {"type": "string"},
        "molde_reutilizable": {"type": "string"},
        "aplicacion_marca": {"type": "string"},
        "que_robar": {"type": "array", "items": {"type": "string"}},
        "que_evitar": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["gancho_literal", "patron_gancho", "formato", "formato_catalogo", "es_formato_nuevo",
                 "estructura", "punto_de_vista", "tono", "recursos_creativos", "cierre_cta",
                 "molde_reutilizable", "aplicacion_marca", "que_robar"],
}

PROMPT = """Eres investigador creativo de videos cortos verticales (TikTok/Reels/Shorts).
No modifiques archivos. Analiza esta referencia para extraer su MOLDE creativo, no su contenido.

Imágenes (hojas de contacto con marcas de tiempo; la primera es un cuadro por toma):
{imagenes}

Transcripción con tiempos:
---
{transcripcion}
---

Catálogo de formatos que ya conocemos: {catalogo}

Responde:
- gancho_literal: la primera frase tal cual. patron_gancho: su molde con huecos, p. ej. "Es [objeto común]. Y [consecuencia grave]."
- segundo_gancho: la frase de 3-8 s que retiene, si existe.
- formato: nómbralo. formato_catalogo: el código Fxx más cercano del catálogo, o "nuevo". es_formato_nuevo: true si no encaja bien en ninguno.
- estructura: bloques en orden, con % aproximado de la duración y qué pasa en cada uno.
- punto_de_vista (1.ª/2.ª/3.ª persona, narrador, diálogo) y tono.
- recursos_creativos: técnicas concretas que lo hacen distinto (ironía, callback, cifra, ruleta, elección A/B, objeto narrador...).
- cierre_cta: cómo termina.
- molde_reutilizable: plantilla de guion en 3-6 líneas con huecos.
- aplicacion_marca: cómo usar este molde para {marca} sin copiar el tema ni parecer anuncio.
- que_robar: 2-4 ideas transferibles. que_evitar: lo que no conviene copiar (por política de contenido no auténtico o por el motor 2D)."""


def ff_ok() -> None:
    if not shutil.which("agy"):
        sys.exit("No encuentro `agy` (Antigravity CLI). Instálalo e inicia sesión con tu cuenta Google.")


def descargar(url: str) -> Path:
    dest = ROOT / "research" / "descargas"
    dest.mkdir(parents=True, exist_ok=True)
    r = subprocess.run(["yt-dlp", "-o", str(dest / "%(id)s.%(ext)s"), "-f", "mp4/best",
                        "--print", "after_move:filepath", url], capture_output=True, text=True, encoding="utf-8")
    if r.returncode != 0 or not r.stdout.strip():
        sys.exit(f"yt-dlp falló con {url}:\n{r.stderr[-800:]}")
    return Path(r.stdout.strip().splitlines()[-1])


def analizar(video: Path, grupo: str) -> Path:
    out = ROOT / "research" / "analisis" / grupo
    od = out / slugify(video.stem)
    if not (od / "transcript.txt").exists():
        subprocess.run([sys.executable, str(ROOT / "scripts" / "analyze_video.py"), str(video), str(out),
                        "--sheet-fps", "1"], check=True)
    return od


def catalogo() -> str:
    txt = (ROOT / "knowledge" / "formatos.md").read_text(encoding="utf-8")
    return "; ".join(f"{c} {n.strip()}" for c, n in re.findall(r"^## (F\d+) · ([^—\n]+)", txt, re.M)) or "(vacío)"


MARCA = "_plantilla"


def marca() -> str:
    try:
        b = json.loads((ROOT / "brands" / MARCA / "brand.json").read_text(encoding="utf-8"))
        neg = b.get("business", {})
        return neg.get("offer") or neg.get("description") or "una marca de servicios para pequeños negocios"
    except Exception:
        return "una marca de servicios para pequeños negocios"


def ficha(od: Path, grupo: str, model: str, fuente: str) -> Path:
    imgs = [p for p in [od / "shots.jpg", od / "sheet_00.jpg", od / "sheet_01.jpg"] if p.exists()]
    tr = (od / "transcript.txt").read_text(encoding="utf-8")[:5000] if (od / "transcript.txt").exists() else "(sin voz)"
    prompt = PROMPT.format(imagenes="\n".join(f"- {p.relative_to(ROOT).as_posix()}" for p in imgs),
                           transcripcion=tr, catalogo=catalogo(), marca=marca())
    f, uso = preguntar(prompt, SCHEMA, model)
    f["fuente"], f["modelo"], f["uso_gemini"] = fuente, model, uso
    (od / "ficha_creativa.json").write_text(json.dumps(f, ensure_ascii=False, indent=1), encoding="utf-8")

    est = "\n".join(f"| {b['bloque']} | {b['pct']} | {b['que_pasa']} |" for b in f.get("estructura", []))
    lista = lambda k: "\n".join(f"- {x}" for x in f.get(k, [])) or "-"  # noqa: E731
    md = f"""# Ficha creativa — {od.name}

Fuente: {fuente} · Análisis: `{od.relative_to(ROOT).as_posix()}` · Gemini `{model}`

- **Gancho:** "{f['gancho_literal']}"
- **Patrón:** {f['patron_gancho']}
- **Segundo gancho:** {f.get('segundo_gancho') or '-'}
- **Formato:** {f['formato']} → catálogo `{f['formato_catalogo']}`{' · **NUEVO: proponer en formatos.md**' if f.get('es_formato_nuevo') else ''}
- **Punto de vista / tono:** {f['punto_de_vista']} · {f['tono']}
- **Cierre:** {f['cierre_cta']}

## Estructura
| Bloque | % | Qué pasa |
|---|---|---|
{est}

## Recursos creativos
{lista('recursos_creativos')}

## Molde reutilizable
{f['molde_reutilizable']}

## Aplicación a la marca
{f['aplicacion_marca']}

## Qué robar (como molde)
{lista('que_robar')}

## Qué evitar
{lista('que_evitar')}
"""
    dst = ROOT / "knowledge" / "referencias" / f"creativa-{grupo}-{od.name[:40]}.md"
    dst.write_text(md, encoding="utf-8")
    nuevo = " · FORMATO NUEVO" if f.get("es_formato_nuevo") else ""
    print(f"{od.name[:40]}: {f['formato_catalogo']}{nuevo} · {f['patron_gancho']} → {dst.relative_to(ROOT).as_posix()}")
    return dst


def procesar(src: str, grupo: str, model: str) -> None:
    p = Path(src)
    if re.match(r"https?://", src):
        od = analizar(descargar(src), grupo)
    elif p.is_dir():
        od, grupo = p.resolve(), p.resolve().parent.name
    elif p.is_file():
        od = analizar(p.resolve(), grupo)
    else:
        sys.exit(f"No entiendo la fuente: {src}")
    ficha(od, grupo, model, src)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("fuente", nargs="?")
    ap.add_argument("--grupo", default="bandeja")
    ap.add_argument("--bandeja", action="store_true", help="procesa los links pendientes de research/bandeja/links.txt")
    ap.add_argument("--model", default=MODELO)
    ap.add_argument("--brand", default="_plantilla", help="marca para la sección 'aplicación a la marca'")
    a = ap.parse_args()
    global MARCA
    MARCA = a.brand
    ff_ok()
    if a.bandeja:
        lines = BANDEJA.read_text(encoding="utf-8").splitlines() if BANDEJA.exists() else []
        out = []
        for ln in lines:
            s = ln.strip()
            if s and not s.startswith("#") and not s.startswith("✓"):
                try:
                    procesar(s.split()[0], a.grupo, a.model)
                    ln = f"✓ {ln}"
                except SystemExit as e:
                    print(f"ERROR {s[:60]}: {e}")
            out.append(ln)
        BANDEJA.write_text("\n".join(out) + "\n", encoding="utf-8")
    elif a.fuente:
        procesar(a.fuente, a.grupo, a.model)
    else:
        ap.error("indica una fuente o --bandeja")


if __name__ == "__main__":
    main()
