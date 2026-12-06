"""Pruebas del lint de color (python scripts/test_lint_color.py)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import lint_color  # noqa: E402
from lint_color import contraste, revisar_color  # noqa: E402

DIEGO = {"paper": "#0B0B0A", "ink": "#EDEBE6", "signal": "#D4FF3A"}
NARANJA = {"paper": "#14161F", "ink": "#F4F1EA", "signal": "#FF6B4A"}


def esc(i, preset, amb=None, color="cold"):
    st = {"preset": preset}
    if amb:
        st["ambiente"] = amb
    return {"id": f"s{i}", "template": "character", "set": st, "characters": [{"id": "ana", "color": color}]}


def run(scenes, brand=DIEGO, grade=None):
    err, warn, ok = [], [], []
    revisar_color({"scenes": scenes, "grade": grade or []}, brand, err, warn, ok)
    return err, warn, ok


def test_contraste_wcag():
    assert round(contraste("#FFFFFF", "#000000")) == 21


def test_sin_ambiente_y_desconocido():
    err, warn, _ = run([esc(0, "barberia", "marca"), esc(1, "barberia", "xyz")])
    assert any("sin ambiente" in w for w in warn) and any("desconocido" in e for e in err)


def test_personaje_se_funde():
    _, warn, _ = run([esc(0, "consultorio", color="cold")])  # azul sobre pared azul
    assert any("se funde" in w and "'warm'" in w for w in warn)
    _, warn, ok = run([esc(0, "hamburgueseria", color="cold")])  # azul sobre terracota
    assert not any("se funde" in w for w in warn)


def test_acento_vs_pared():
    # paredes de color local neutro (directiva 2026-12-06): el acento naranja ya no se funde con la pared
    _, warn, _ = run([esc(0, "panaderia")], brand=NARANJA)
    assert not any("acento de marca se funde" in w for w in warn)
    # la regla sigue viva para un ambiente de marca con pared saturada
    lint_color.AMB["prueba-terracota"] = {**lint_color.AMB["calido"], "pared": "#E8673A"}
    _, warn, _ = run([esc(0, "panaderia", "prueba-terracota")], brand=NARANJA)
    assert any("acento de marca se funde" in w for w in warn)
    del lint_color.AMB["prueba-terracota"]


def test_video_monotono():
    s = [esc(i, "hamburgueseria") for i in range(4)]
    err, warn, _ = run(s, grade=[{"at": 0, "color": "warm"}, {"at": 3, "color": "warm", "strength": 0.6}])
    assert any("3 escenas seguidas" in w for w in warn)
    assert any("tope 60 %" in w for w in warn)
    assert any("cálidos" in w or "calidos" in w for w in warn)
    assert any("mismo color 'warm'" in w for w in warn) and any("> 0,4" in e for e in err)


def test_video_con_contraste():
    s = [esc(0, "fachada-hamburgueseria"), esc(1, "hamburgueseria"), esc(2, "consultorio", color="warm"), esc(3, "barberia", color="cold")]
    _, warn, ok = run(s)
    assert not warn, warn
    assert any("temperatura" in o for o in ok)


if __name__ == "__main__":
    n = 0
    for k, f in list(globals().items()):
        if k.startswith("test_"):
            f(); n += 1; print("ok", k)
    print(n, "ok")
