"""Pruebas del lint de planos y locaciones (python scripts/test_lint_planos.py)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lint_storyboard import revisar  # noqa: E402


def sb(scenes):
    return {"meta": {"durationSeconds": scenes[-1]["end"], "style": "marca"}, "scenes": scenes, "grade": [{"at": 0, "color": "signal"}]}


def esc(i, a, b, **kw):
    base = {"id": f"s{i}", "start": a, "end": b, "template": "character", "characters": [{"id": "ana", "x": 0.5, "outfit": "apron", "poses": [{"at": 0}, {"at": 1}]}]}
    base.update(kw)
    return base


def niveles(res, texto):
    return [lvl for lvl, m in res if texto in m]


def test_repetido():
    s = [esc(0, 0, 3, set={"preset": "barberia"}, shots=[{"at": 0, "type": "general"}, {"at": 1, "type": "medio", "subject": "ana"}, {"at": 2, "type": "medio", "subject": "ana"}]),
         esc(1, 3, 6, set={"preset": "barberia"}, shots=[{"at": 0, "type": "medio", "subject": "ana"}])]
    assert "AVISO" in niveles(revisar(sb(s)), "plano repetido")


def test_pieza_desconocida():
    s = [esc(0, 0, 3, set={"preset": "barberia", "items": [{"item": "xyz", "x": 1}]})]
    assert "ERROR" in niveles(revisar(sb(s)), "pieza desconocida")


def test_sujeto_inexistente():
    s = [esc(0, 0, 3, set={"preset": "barberia"}, shots=[{"at": 0, "type": "medio", "subject": "nadie"}])]
    assert "ERROR" in niveles(revisar(sb(s)), "sujeto inexistente")


def test_preset_desconocido():
    s = [esc(0, 0, 3, set={"preset": "marte"})]
    assert "ERROR" in niveles(revisar(sb(s)), "preset desconocido")


def test_sin_general_al_cambiar_locacion():
    s = [esc(0, 0, 3, set={"preset": "barberia"}, shots=[{"at": 0, "type": "medio", "subject": "ana"}])]
    assert "AVISO" in niveles(revisar(sb(s)), "sin plano general")


def test_pocos_tipos():
    s = [esc(0, 0, 3, set={"preset": "barberia"}, shots=[{"at": 0, "type": "general"}, {"at": 1, "type": "medio", "subject": "ana"}])]
    assert "AVISO" in niveles(revisar(sb(s)), "tipos de plano")


def test_preset_igual_al_anterior():
    s = [esc(0, 0, 3, set={"preset": "barberia"})]
    assert "AVISO" in niveles(revisar(sb(s), prev=sb(s)), "misma receta")
    s2 = [esc(0, 0, 3, set={"preset": "barberia", "wall": "madera"})]
    assert not niveles(revisar(sb(s2), prev=sb(s)), "misma receta")


def test_sujeto_pieza_valido():
    s = [esc(0, 0, 3, set={"preset": "barberia"}, shots=[{"at": 0, "type": "general"}, {"at": 1, "type": "detalle", "subject": "espejo"}])]
    assert not niveles(revisar(sb(s)), "sujeto inexistente")



def test_sujeto_pieza_ajena_a_la_receta():
    s = [esc(0, 0, 3, set={"preset": "barberia"}, shots=[{"at": 0, "type": "general"}, {"at": 1, "type": "detalle", "subject": "router"}])]
    assert "ERROR" in niveles(revisar(sb(s)), "sujeto inexistente")


def test_sujeto_quitado_con_remove():
    s = [esc(0, 0, 3, set={"preset": "barberia", "remove": ["espejo"]}, shots=[{"at": 0, "type": "general"}, {"at": 1, "type": "detalle", "subject": "espejo"}])]
    assert "ERROR" in niveles(revisar(sb(s)), "sujeto inexistente")


def test_placas_identicas_y_acento():
    pops = [{"at": 0.2 * k, "text": f"t{k}", "kind": "stamp", "y": 0.3} for k in range(5)]
    s = [esc(0, 0, 3, popups=pops)]
    r = revisar(sb(s))
    assert "AVISO" in niveles(r, "molde de placa")
    assert "AVISO" in niveles(r, "sin role")
    assert "AVISO" in niveles(r, "acento de marca")
    assert "AVISO" in niveles(r, "sellos con la misma inclinación")


def test_placas_con_jerarquia():
    roles = ["dato", "contexto", "enfasis", "transicion", "llamada"]
    pops = [{"at": 0.2 * k, "text": f"t{k}", "role": r, "y": 0.2 + 0.15 * k} for k, r in enumerate(roles)]
    r = revisar(sb([esc(0, 0, 3, popups=pops)]))
    assert not niveles(r, "sin role") and not niveles(r, "acento de marca") and "ok" in niveles(r, "molde de placa")


def test_poses_frontales_y_angulos():
    s = [esc(i, 3 * i, 3 * i + 3, shots=[{"at": 0, "type": t}]) for i, t in enumerate(["general", "medio", "primer-plano", "detalle"])]
    r = revisar(sb(s))
    assert "AVISO" in niveles(r, "poses de frente")
    assert "AVISO" in niveles(r, "misma pose y orientación")
    assert "AVISO" in niveles(r, "picado/contrapicado")


def test_color_script_monocromo_y_exterior():
    s = [esc(0, 0, 3, set={"preset": "fachada-barberia", "dim": 0.5}, shots=[{"at": 0, "type": "medio", "subject": "ana"}])]
    b = sb(s)
    b["grade"] = [{"at": 0, "color": "signal"}, {"at": 1, "color": "signal"}]
    r = revisar(b)
    assert "AVISO" in niveles(r, "color script es el acento")
    assert "AVISO" in niveles(r, "exterior solo en planos cerrados")
    assert "AVISO" in niveles(r, "se lee como interior")


if __name__ == "__main__":
    fallas = 0
    for nombre, fn in list(globals().items()):
        if nombre.startswith("test_"):
            try:
                fn()
                print(f"ok   {nombre}")
            except Exception as e:  # noqa: BLE001
                fallas += 1
                print(f"FAIL {nombre}: {e!r}")
    sys.exit(1 if fallas else 0)
