"""Analiza en paralelo todos los videos de una carpeta con analyze_video.py.

Uso: python scripts/batch_analyze.py <carpeta_videos> <carpeta_salida> [--workers 3] [args extra para analyze_video]
Salta los videos que ya tienen metrics.json.
"""
import glob
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, os.path.dirname(__file__))
from analyze_video import slugify  # noqa: E402


def main():
    src, out = sys.argv[1], sys.argv[2]
    rest = sys.argv[3:]
    workers = 3
    if "--workers" in rest:
        i = rest.index("--workers")
        workers = int(rest[i + 1])
        rest = rest[:i] + rest[i + 2:]
    files = sorted(glob.glob(os.path.join(src, "*.mp4")))
    todo = [f for f in files if not os.path.exists(
        os.path.join(out, slugify(os.path.splitext(os.path.basename(f))[0]), "metrics.json"))]
    print(f"{len(todo)}/{len(files)} pendientes", flush=True)
    script = os.path.join(os.path.dirname(__file__), "analyze_video.py")
    env = dict(os.environ, PYTHONIOENCODING="utf-8")

    def run(f):
        r = subprocess.run([sys.executable, script, f, out, *rest], capture_output=True, text=True,
                           encoding="utf-8", env=env)
        tail = (r.stdout.strip().splitlines() or [""])[-1] if r.returncode == 0 else "ERROR " + r.stderr[-400:]
        print(os.path.basename(f)[:50], "->", tail, flush=True)

    with ThreadPoolExecutor(workers) as ex:
        list(ex.map(run, todo))


if __name__ == "__main__":
    main()
