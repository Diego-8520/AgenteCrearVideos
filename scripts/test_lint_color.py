"""Pruebas del lint de color (python scripts/test_lint_color.py)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import lint_color  # noqa: E402
from lint_color import contraste, revisar_color  # noqa: E402

DIEGO = {"paper": "#0B0B0A", "ink": "#EDEBE6", "signal": "#D4FF3A", "muted": "#A3A09A"}
GRIS = {"paper": "#0B0B0A", "ink": "#EDEBE6", "signal": "#8A8F92"}  # acento apagado: se pierde en pared neutra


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
    # pared neutra (color local): un personaje gris se funde; uno saturado no
    _, warn, _ = run([esc(0, "consultorio", color="muted")])
    assert any("se funde" in w and "'warm'" in w for w in warn)
    _, warn, _ = run([esc(0, "consultorio", color="cold")])
    assert not any("se funde" in w for w in warn)


def test_acento_vs_pared():
    _, warn, _ = run([esc(0, "consultorio")], brand=GRIS)
    assert any("acento de marca se funde" in w for w in warn)
    _, warn, _ = run([esc(0, "consultorio")])
    assert not any("acento de marca" in w for w in warn)


def test_video_monotono():
    s = [esc(i, "hamburgueseria") for i in range(4)]
    err, warn, _ = run(s, grade=[{"at": 0, "color": "warm"}, {"at": 3, "color": "warm", "strength": 0.6}])
    assert any("3 escenas seguidas" in w for w in warn)
    assert any("tope 60 %" in w for w in warn)
    assert any("cálidos" in w or "calidos" in w for w in warn)
    assert any("mismo color 'warm'" in w for w in warn) and any("> 0,4" in e for e in err)


def test_grade_refuerza_lugar():
    s = [dict(esc(0, "panaderia"), start=0, end=3)]
    _, warn, _ = run(s, grade=[{"at": 0, "color": "warm", "strength": 0.2}])
    assert any("mismo lado que la luz" in w for w in warn)
    _, warn, _ = run(s, grade=[{"at": 0, "color": "cold", "strength": 0.2}])
    assert not any("mismo lado" in w for w in warn)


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
