"""Saca aperturas del banco knowledge/hooks-library.json para que el guionista salga de sus moldes.

Por defecto excluye los ganchos con requires_real_proof (solo se usan si hay casos o datos reales
en projects/X/fuentes.md). Las plantillas se adaptan y reescriben para voz: nunca se copian literal.

Uso:
  python scripts/ganchos.py --lista
  python scripts/ganchos.py [--categoria curiosidad,contraste] [--n 2] [--con-prueba] [--seed 7]
"""
from __future__ import annotations

import argparse
import json
import random
from collections import defaultdict
from pathlib import Path

LIB = Path(__file__).resolve().parent.parent / "knowledge" / "hooks-library.json"


def cargar() -> list[dict]:
    d = json.loads(LIB.read_text(encoding="utf-8"))
    return [h for k, v in d.items() if k != "meta" and isinstance(v, list) for h in v]


def elegir(hooks: list[dict], categorias: set[str] | None, n: int, con_prueba: bool, rng: random.Random) -> dict[str, list[dict]]:
    por = defaultdict(list)
    for h in hooks:
        if (con_prueba or not h.get("requires_real_proof")) and (not categorias or h["category"] in categorias):
            por[h["category"]].append(h)
    return {c: rng.sample(v, min(n, len(v))) for c, v in sorted(por.items())}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--lista", action="store_true", help="categorías con cuántos ganchos tienen (con/sin prueba)")
    ap.add_argument("--categoria", help="una o varias, separadas por coma")
    ap.add_argument("--n", type=int, default=1, help="ganchos por categoría")
    ap.add_argument("--con-prueba", action="store_true", help="incluye los que exigen casos o datos reales")
    ap.add_argument("--seed", type=int)
    a = ap.parse_args()
    hooks = cargar()
    if a.lista:
        cnt = defaultdict(lambda: [0, 0])
        for h in hooks:
            cnt[h["category"]][bool(h.get("requires_real_proof"))] += 1
        print("categoría | sin prueba | exige prueba real")
        for c, (libre, prueba) in sorted(cnt.items()):
            print(f"{c} | {libre} | {prueba}")
        return
    cats = {c.strip() for c in a.categoria.split(",")} if a.categoria else None
    sel = elegir(hooks, cats, a.n, a.con_prueba, random.Random(a.seed))
    if not sel:
        print("Sin ganchos para ese filtro (¿categoría mal escrita? usa --lista)")
        return
    for c, hs in sel.items():
        for h in hs:
            uso = f"  · cuándo: {h['when_to_use']}" if h.get("when_to_use") else ""
            marca = " [exige prueba real]" if h.get("requires_real_proof") else ""
            print(f"{h['id']} ({c}){marca}: {h['template']}{uso}")
    print("\nAdapta a una situación hiperconcreta, reescribe para voz y pasa el gate de 3 preguntas (knowledge/hooks.md).")


if __name__ == "__main__":
    main()
