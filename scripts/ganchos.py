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


def cargar(fuentes: set[str] | None = None) -> list[dict]:
    """Todos los ganchos del banco; con `fuentes`, solo esas listas (hooks_100_virales, ganchos_50_victor_medina, hooks_1000_virales)."""
    d = json.loads(LIB.read_text(encoding="utf-8"))
    return [{**h, "fuente": k} for k, v in d.items() if k != "meta" and isinstance(v, list) and (not fuentes or k in fuentes) for h in v]


def elegir(hooks: list[dict], categorias: set[str] | None, n: int, con_prueba: bool, rng: random.Random, buscar: str | None = None) -> dict[str, list[dict]]:
    """n ganchos por categoría, de familias distintas (variantes de un mismo molde no se repiten en una tanda)."""
    por = defaultdict(list)
    for h in hooks:
        if (con_prueba or not h.get("requires_real_proof")) and (not categorias or h["category"] in categorias) \
                and (not buscar or buscar.lower() in h["template"].lower()):
            por[h["category"]].append(h)
    out = {}
    for c, v in sorted(por.items()):
        rng.shuffle(v)
        vistas, sel = set(), []
        for h in v:
            fam = h.get("familia") or h["id"]
            if fam not in vistas:
                vistas.add(fam)
                sel.append(h)
            if len(sel) == n:
                break
        out[c] = sel
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--lista", action="store_true", help="categorías con cuántos ganchos tienen (con/sin prueba)")
    ap.add_argument("--categoria", help="una o varias, separadas por coma")
    ap.add_argument("--n", type=int, default=1, help="ganchos por categoría")
    ap.add_argument("--con-prueba", action="store_true", help="incluye los que exigen casos o datos reales")
    ap.add_argument("--fuente", help="limita a una o varias listas del banco, separadas por coma (ver --lista)")
    ap.add_argument("--buscar", help="solo plantillas que contengan este texto")
    ap.add_argument("--seed", type=int)
    a = ap.parse_args()
    hooks = cargar({f.strip() for f in a.fuente.split(",")} if a.fuente else None)
    if a.lista:
        cnt = defaultdict(lambda: [0, 0])
        for h in hooks:
            cnt[h["category"]][bool(h.get("requires_real_proof"))] += 1
        print("categoría | sin prueba | exige prueba real")
        for c, (libre, prueba) in sorted(cnt.items()):
            print(f"{c} | {libre} | {prueba}")
        fu = defaultdict(int)
        for h in hooks:
            fu[h["fuente"]] += 1
        print("fuentes: " + " · ".join(f"{k} {v}" for k, v in fu.items()))
        return
    cats = {c.strip() for c in a.categoria.split(",")} if a.categoria else None
    sel = elegir(hooks, cats, a.n, a.con_prueba, random.Random(a.seed), a.buscar)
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
