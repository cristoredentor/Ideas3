#!/usr/bin/env python3
"""Genera index.html: un solo archivo con estilos, librería 3D, datos y app adentro.

Uso: python3 construir.py   (después de cambiar plantilla.html, style.css, app.js o data/datos.js)
"""
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent


def leer(ruta):
    return (RAIZ / ruta).read_text(encoding="utf-8")


def script(m):
    ruta = m.group(1)
    js = leer(ruta)
    # Estas secuencias dentro del código romperían la etiqueta HTML
    if re.search(r"</script|<script", js, re.I):
        raise SystemExit(f"{ruta} contiene «<script» o «</script»: no se puede incrustar tal cual")
    salida = f"<script>\n{js}\n</script>"
    if ruta == "data/datos.js":
        # Si el archivo está al lado, gana sobre la copia incrustada; si no está, no pasa nada.
        salida += f'\n<script src="{ruta}"></script>'
    return salida


html = leer("plantilla.html")
html = html.replace("<!doctype html>", "<!doctype html>\n<!-- Generado por construir.py. Edita plantilla.html, no este archivo. -->", 1)
html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>\n{leer('style.css')}\n</style>")
html = re.sub(r'<script src="([^"]+)"></script>', script, html)
(RAIZ / "index.html").write_text(html, encoding="utf-8")
print(f"index.html listo ({len(html.encode()) / 1e6:.1f} MB)")
