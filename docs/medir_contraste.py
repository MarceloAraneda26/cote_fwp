"""Mide el contraste WCAG de los pares de color de tokens.css y escribe docs/contraste.md."""
import os
import re

AQUI = os.path.dirname(os.path.abspath(__file__))
css = open(os.path.join(AQUI, "..", "src", "styles", "tokens.css"), encoding="utf-8").read()
T = dict(re.findall(r"--c-([\w-]+):\s*(#[0-9A-Fa-f]{6})", css))


def lum(h):
    canales = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4 for v in canales]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def razon(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + 0.05) / (y + 0.05)


PASTELES = ["durazno", "lila", "menta", "mantequilla", "celeste"]
pares = []
for fondo in ["fondo", "superficie"]:
    for texto in ["texto", "texto-2", "texto-3", "accion", "exito", "aviso", "error"]:
        pares.append((texto, fondo, 4.5, "texto"))
for p in PASTELES:
    pares.append(("sobre-pastel", p, 4.5, "texto en tarjeta"))
    pares.append(("texto-2", p, 4.5, "texto secundario en tarjeta"))
pares += [
    ("sobre-accion", "accion", 4.5, "botón principal"),
    ("sobre-accion", "accion-hover", 4.5, "botón principal hover"),
    ("accion", "accion-suave", 4.5, "botón secundario hover"),
    ("pendiente-texto", "pendiente-fondo", 4.5, "por completar"),
    ("pendiente-borde", "fondo", 3.0, "borde del recuadro"),
    ("accion", "fondo", 3.0, "borde del botón secundario"),
    ("foco", "fondo", 3.0, "anillo de foco"),
    ("foco", "superficie", 3.0, "anillo de foco"),
]
pares += [("foco", p, 3.0, "anillo de foco en tarjeta") for p in PASTELES]

for acento, suave in [("verde", "verde-suave"), ("rosa", "rosa-suave")]:
    pares += [(acento, suave, 4.5, "título de producto"), ("texto", suave, 4.5, "texto de producto"),
              ("texto-2", suave, 4.5, "texto secundario de producto"), ("foco", suave, 3.0, "anillo de foco en producto"),
              (acento, "fondo", 4.5, "acento sobre fondo")]

filas, fallos = [], 0
for a, b, minimo, uso in pares:
    r = razon(T[a], T[b])
    ok = r >= minimo
    fallos += not ok
    filas.append(f"| {uso} | {a} {T[a]} | {b} {T[b]} | {r:.2f}:1 | {minimo}:1 | {'Cumple' if ok else 'NO cumple'} |")

with open(os.path.join(AQUI, "contraste.md"), "w", encoding="utf-8") as f:
    f.write("# Tabla de contraste medido (WCAG 2.1)\n\n")
    f.write(f"Pares medidos: {len(pares)}. Pares que no cumplen: {fallos}.\n\n")
    f.write("| Uso | Color de adelante | Fondo | Medido | Mínimo | Resultado |\n|---|---|---|---|---|---|\n")
    f.write("\n".join(filas) + "\n")
print(f"{len(pares)} pares, {fallos} fallos")
for fila in filas:
    if "NO cumple" in fila:
        print(fila)
