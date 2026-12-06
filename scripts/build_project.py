"""Construye y renderiza un proyecto de video.

Uso:
  python scripts/build_project.py <projects/carpeta> [--brand <slug>] [--draft] [--still SEG] [--only-props]
                                  [--frames A-B] [--out nombre.mp4]

Pasos:
  1. Lee <proyecto>/storyboard.json (contrato zod de engine/src/storyboard.ts).
  2. Sincroniza el brand pack (brands/<slug>/) en engine/public/brands/<slug>/.
  3. Sincroniza los archivos del proyecto (voz.mp3, assets/...) en engine/public/projects/<slug>/
     y reescribe rutas relativas del storyboard a "projects/<slug>/...".
  4. Si falta meta.durationSeconds lo toma de voz.json (+0,6 s de cola).
  5. Escribe <proyecto>/out/props.json = {storyboard, captions, brand}.
  6. Render: --draft = mitad de resolución (revisión rápida); sin --draft = final.
     --still SEG = miniatura PNG del segundo indicado.

La marca se elige con --brand o con storyboard.meta.brand o brief; por defecto "_plantilla".
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENGINE = ROOT / "engine"
PUBLIC = ENGINE / "public"
MEDIA_EXT = {".mp3", ".wav", ".m4a", ".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif", ".mp4", ".webm", ".ttf", ".otf", ".woff", ".woff2"}


def sync_dir(src: Path, dst: Path) -> None:
    if dst.exists():
        shutil.rmtree(dst)
    dst.mkdir(parents=True, exist_ok=True)
    for p in src.rglob("*"):
        if p.is_file() and p.suffix.lower() in MEDIA_EXT and "out" not in p.relative_to(src).parts:
            t = dst / p.relative_to(src)
            t.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(p, t)


def localize(path: str | None, slug: str) -> str | None:
    if not path or path.startswith(("projects/", "brands/", "audio/", "http")):
        return path
    return f"projects/{slug}/{path}"


def npx(args: list[str]) -> None:
    cmd = ["npx", "remotion", *args]
    print("$", " ".join(cmd), flush=True)
    r = subprocess.run(cmd, cwd=ENGINE, shell=sys.platform == "win32")
    if r.returncode:
        sys.exit(r.returncode)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("project")
    ap.add_argument("--brand")
    ap.add_argument("--draft", action="store_true")
    ap.add_argument("--still", type=float)
    ap.add_argument("--only-props", action="store_true")
    ap.add_argument("--frames")
    ap.add_argument("--out")
    ap.add_argument("--composition", default="Video")
    ap.add_argument("--style", help="sobrescribe meta.style (muestras de estilo del director de arte)")
    a = ap.parse_args()

    proj = Path(a.project).resolve()
    sb_path = proj / "storyboard.json"
    if not sb_path.exists():
        sys.exit(f"Falta {sb_path}")
    sb = json.loads(sb_path.read_text(encoding="utf-8"))
    meta = sb.setdefault("meta", {})
    if a.style:
        meta["style"] = a.style
    slug = meta.get("slug") or proj.name
    meta["slug"] = slug
    brand_slug = a.brand or meta.get("brand") or "_plantilla"

    brand_dir = ROOT / "brands" / brand_slug
    if not (brand_dir / "brand.json").exists():
        sys.exit(f"No existe el brand pack {brand_dir}")
    brand = json.loads((brand_dir / "brand.json").read_text(encoding="utf-8"))
    brand["slug"] = brand_slug
    sync_dir(brand_dir, PUBLIC / "brands" / brand_slug)

    # archivos del proyecto
    sync_dir(proj, PUBLIC / "projects" / slug)
    audio = sb.setdefault("audio", {})
    if not audio.get("voice") and (proj / "voz.mp3").exists():
        audio["voice"] = "voz.mp3"
    if audio.get("voice"):
        audio["voice"] = localize(audio["voice"], slug)
    else:
        audio.pop("voice", None)
    # música de fondo: si el storyboard no la trae, usa projects/X/musica.(mp3|wav|m4a) (p. ej. generada en Flow Music)
    if not audio.get("music"):
        for ext in ("mp3", "wav", "m4a"):
            if (proj / f"musica.{ext}").exists():
                audio["music"] = {"src": f"musica.{ext}"}
                break
    if audio.get("music"):
        audio["music"]["src"] = localize(audio["music"]["src"], slug)
    for sc in sb.get("scenes", []):
        for s in sc.get("sfx", []) or []:
            s["src"] = localize(s["src"], slug)
        if sc.get("template") == "image" and sc.get("props", {}).get("src"):
            sc["props"]["src"] = localize(sc["props"]["src"], slug)

    if not meta.get("durationSeconds"):
        vj = proj / "voz.json"
        if not vj.exists():
            sys.exit("Falta meta.durationSeconds y no hay voz.json")
        meta["durationSeconds"] = round(json.loads(vj.read_text(encoding="utf-8"))["durationSeconds"] + 0.6, 2)

    caps_path = proj / "captions.json"
    captions = json.loads(caps_path.read_text(encoding="utf-8")) if caps_path.exists() else []

    out = proj / "out"
    out.mkdir(exist_ok=True)
    props = out / (f"props-{a.style}.json" if a.style else "props.json")  # las muestras no pisan props.json
    props.write_text(json.dumps({"storyboard": sb, "captions": captions, "brand": brand}, ensure_ascii=False), encoding="utf-8")
    print(f"props -> {props}  (marca {brand_slug}, {meta['durationSeconds']} s, {len(sb.get('scenes', []))} escenas, {len(captions)} palabras)")
    if a.only_props:
        return

    if a.still is not None:
        fps = meta.get("fps", 30)
        png = (proj / a.out) if a.out else out / "miniatura.png"
        png.parent.mkdir(parents=True, exist_ok=True)
        npx(["still", "src/index.ts", a.composition, str(png), f"--props={props}", f"--frame={int(a.still * fps)}"])
        print(f"miniatura -> {png}")
        return

    name = a.out or ("borrador.mp4" if a.draft else "video.mp4")
    args = ["render", "src/index.ts", a.composition, str(out / name), f"--props={props}"]
    if a.draft:
        args += ["--scale=0.5", "--crf=28"]
    if a.frames:
        args.append(f"--frames={a.frames}")
    npx(args)
    limit_peaks(out / name)
    print(f"video -> {out / name}")


def limit_peaks(video: Path) -> None:
    """Limitador de picos (−1,5 dBFS) sobre la mezcla final: voz + música + efectos sumados
    pueden pasar de −1 dBFS aunque cada pista esté bien. Solo recodifica el audio."""
    tmp = video.with_name(video.stem + ".lim" + video.suffix)
    r = subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-c:v", "copy",
                        "-af", "alimiter=limit=0.84:attack=2:release=60:level=disabled",
                        "-c:a", "aac", "-b:a", "192k", str(tmp)])
    if r.returncode == 0:
        tmp.replace(video)
    else:
        print("aviso: no se pudo limitar los picos; se deja el audio sin limitar", file=sys.stderr)


if __name__ == "__main__":
    main()
