"""Costo aproximado de producir un video con Claude Code.

Lee las transcripciones de Claude Code de este proyecto (~/.claude/projects/<proyecto>/*.jsonl,
incluidos subagentes), suma los tokens que se gastaron entre dos instantes y los convierte a
"costo equivalente en API" (USD) con los precios de scripts/precios_claude.json.

Con plan Pro no pagas por token: el número sirve para comparar videos entre sí y para saber
qué parte del límite se fue. Para el % real del plan, anota el indicador de uso de la app
antes y después (--plan).

Uso:
  python scripts/costo_video.py inicio projects/X            # marca el comienzo (guarda costo.json)
  python scripts/costo_video.py fin projects/X [--plan 5:18]  # suma desde la marca hasta ahora
  python scripts/costo_video.py rango --desde 2026-12-06T13:50 --hasta 2026-12-06T14:30
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRECIOS = json.loads((Path(__file__).parent / "precios_claude.json").read_text(encoding="utf-8"))


def transcripts_dir() -> Path:
    return Path.home() / ".claude" / "projects" / re.sub(r"[^A-Za-z0-9]", "-", str(ROOT))


def parse_ts(s: str) -> datetime:
    s = s.strip().replace("Z", "+00:00")
    d = datetime.fromisoformat(s)
    return d if d.tzinfo else d.astimezone()  # hora local si no trae zona


def now() -> datetime:
    return datetime.now(timezone.utc)


def collect(desde: datetime, hasta: datetime) -> dict:
    seen: set[str] = set()
    por_modelo: dict[str, dict[str, float]] = defaultdict(lambda: defaultdict(float))
    for f in transcripts_dir().rglob("*.jsonl"):
        if datetime.fromtimestamp(f.stat().st_mtime, timezone.utc) < desde:
            continue
        with f.open(encoding="utf-8", errors="replace") as fh:
            for line in fh:
                if '"usage"' not in line:
                    continue
                try:
                    d = json.loads(line)
                except json.JSONDecodeError:
                    continue
                m = d.get("message")
                if not isinstance(m, dict) or not m.get("usage") or not d.get("timestamp"):
                    continue
                t = parse_ts(d["timestamp"])
                if not (desde <= t <= hasta):
                    continue
                key = f'{m.get("id")}|{d.get("requestId")}'
                if key in seen:  # un mismo mensaje se registra una vez por bloque de contenido
                    continue
                seen.add(key)
                u = m["usage"]
                cc = u.get("cache_creation") or {}
                w1h = cc.get("ephemeral_1h_input_tokens", 0) or 0
                w5m = cc.get("ephemeral_5m_input_tokens", 0) or 0
                if not cc:
                    w5m = u.get("cache_creation_input_tokens", 0) or 0
                r = por_modelo[m.get("model") or "?"]
                r["mensajes"] += 1
                r["input"] += u.get("input_tokens", 0) or 0
                r["output"] += u.get("output_tokens", 0) or 0
                r["cache_read"] += u.get("cache_read_input_tokens", 0) or 0
                r["cache_write_5m"] += w5m
                r["cache_write_1h"] += w1h
    return por_modelo


def cost(model: str, r: dict) -> float:
    p = PRECIOS["modelos"].get(model)
    if not p:
        p = PRECIOS["modelos"][PRECIOS["por_defecto"]]
    base = p["input"]
    return (r["input"] * base + r["output"] * p["output"] + r["cache_read"] * p["cache_read"]
            + r["cache_write_5m"] * base * PRECIOS["mult_cache_write_5m"]
            + r["cache_write_1h"] * base * PRECIOS["mult_cache_write_1h"]) / 1e6


def report(desde: datetime, hasta: datetime, plan: str | None = None) -> dict:
    por = collect(desde, hasta)
    out = {"desde": desde.isoformat(), "hasta": hasta.isoformat(), "minutos": round((hasta - desde).total_seconds() / 60, 1),
           "modelos": {}, "total_usd": 0.0, "tokens_total": 0}
    for model, r in por.items():
        c = cost(model, r)
        tot = int(r["input"] + r["output"] + r["cache_read"] + r["cache_write_5m"] + r["cache_write_1h"])
        out["modelos"][model] = {k: int(v) for k, v in r.items()} | {"usd": round(c, 2), "tokens": tot}
        out["total_usd"] += c
        out["tokens_total"] += tot
    out["total_usd"] = round(out["total_usd"], 2)
    if plan:
        a, b = (float(x) for x in plan.split(":"))
        out["plan_5h_pct"] = {"antes": a, "despues": b, "consumido": round(b - a, 1)}
    return out


def show(rep: dict) -> None:
    print(f'Periodo: {rep["minutos"]} min')
    for model, r in rep["modelos"].items():
        print(f'  {model}: {r["mensajes"]} llamadas · entrada {r["input"]:,} · salida {r["output"]:,} · '
              f'caché leída {r["cache_read"]:,} · caché escrita {r["cache_write_5m"] + r["cache_write_1h"]:,} → US$ {r["usd"]:.2f}')
    print(f'TOTAL equivalente API: US$ {rep["total_usd"]:.2f}  ({rep["tokens_total"]:,} tokens procesados)')
    if "plan_5h_pct" in rep:
        p = rep["plan_5h_pct"]
        print(f'Plan (límite 5 h): {p["antes"]} % → {p["despues"]} % = {p["consumido"]} puntos')


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("accion", choices=["inicio", "fin", "rango"])
    ap.add_argument("proyecto", nargs="?")
    ap.add_argument("--desde")
    ap.add_argument("--hasta")
    ap.add_argument("--plan", help="%% del límite de 5 h antes:después, p. ej. 5:18")
    a = ap.parse_args()

    if a.accion == "rango":
        rep = report(parse_ts(a.desde), parse_ts(a.hasta) if a.hasta else now(), a.plan)
        show(rep)
        return
    if not a.proyecto:
        sys.exit("Falta la carpeta del proyecto")
    f = Path(a.proyecto) / "costo.json"
    if a.accion == "inicio":
        data = {"inicio": now().isoformat()}
        if a.plan:
            data["plan_antes"] = a.plan
        f.write_text(json.dumps(data, indent=1), encoding="utf-8")
        print(f"Inicio marcado: {data['inicio']}")
        return
    data = json.loads(f.read_text(encoding="utf-8"))
    rep = report(parse_ts(data["inicio"]), now(), a.plan)
    data["reporte"] = rep
    f.write_text(json.dumps(data, indent=1, ensure_ascii=False), encoding="utf-8")
    show(rep)


if __name__ == "__main__":
    main()
