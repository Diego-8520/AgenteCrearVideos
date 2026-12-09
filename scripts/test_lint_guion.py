"""Pruebas del lint de guion y del diagnóstico de métricas (python scripts/test_lint_guion.py)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ganchos import cargar, elegir  # noqa: E402
from lint_guion import revisar_guion  # noqa: E402
from registrar_metricas import diagnostico  # noqa: E402

BUENO = """# nota de puesta en escena
Tu página web te está *espantando* clientes de noche.
Alguien te busca a las once y no entiende qué vendes.
Pero eso no es lo más grave.
Se va callado y le compra al de la esquina.
¿Cuántos se te fueron esta semana? Escríbemelo.
"""

MALO = """Hola, hoy te voy a hablar de páginas web.
¿Sabías que casi nadie tiene una buena?
Comenta WEB, guárdalo y compártelo.
Gracias por ver, sígueme para más.
"""


def test_bueno():
    err, warn, ok = revisar_guion(BUENO)
    assert not err, err
    assert any("2.ª persona" in m for m in ok)
    assert any("un solo CTA" in m for m in ok)


def test_malo():
    err, warn, _ = revisar_guion(MALO)
    assert any("saludo" in m for m in err)
    assert any("despedida" in m for m in err)
    assert any("cliché" in m for m in warn)
    assert any("más de una acción" in m for m in err)


def test_sigueme_bloquea():
    err, _, _ = revisar_guion("Tu negocio pierde clientes de noche.\nSígueme para más consejos.")
    assert any("seguir" in m for m in err)


def test_usted():
    _, warn, _ = revisar_guion("Su negocio pierde clientes cada noche.\nEscríbanos hoy.", "usted")
    assert not any("primeros 2 s" in m for m in warn)


def test_ganchos_sin_prueba():
    sel = elegir(cargar(), None, 50, False, __import__("random").Random(1))
    assert sel and all(not h.get("requires_real_proof") for v in sel.values() for h in v)
    assert "historias_y_prueba" not in sel


def test_ganchos_familias_y_banco():
    import random
    todos = cargar()
    assert len(todos) == len({h["id"] for h in todos}) >= 1000  # ids únicos
    norm = __import__("importar_hooks").norm
    assert len({norm(h["template"]) for h in todos}) == len(todos)  # sin duplicados entre listas
    sel = elegir(cargar({"hooks_1000_virales"}), {"storytelling"}, 30, True, random.Random(4))
    fams = [h["familia"] for h in sel["storytelling"]]
    assert len(fams) == len(set(fams)) == 30  # una por familia
    b = elegir(todos, None, 99, False, random.Random(1), buscar="nadie")
    assert all("nadie" in h["template"].lower() for v in b.values() for h in v)


def test_diagnostico():
    assert diagnostico({"vistas": 1000, "retencion3s": 50}).startswith("acantilado")
    assert diagnostico({"vistas": 1000, "retencion3s": 80, "retencion": 20}).startswith("cae a mitad")
    assert diagnostico({"vistas": 1000, "retencion": 60, "compartidos": 1}).startswith("retiene pero")
    assert diagnostico({"vistas": 1000, "retencion": 60, "guardados": 30}) == "sano"


if __name__ == "__main__":
    for n, f in list(globals().items()):
        if n.startswith("test_"):
            f()
            print("ok  ", n)
