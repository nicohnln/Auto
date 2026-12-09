"""Baut den Sockel mit Gravur, Steckschlitz für die Lithophanie und zwei Mulden für LED-Teelichter.

Aufruf:  python3 build_base.py <ausgabe.stl> [Name] [Spruch] [Zungenbreite_mm]
Koordinaten: X = Breite, Y = Tiefe (Vorderseite bei -Y), Z = Höhe.
"""
import sys
import numpy as np
import manifold3d as mf
from matplotlib.textpath import TextPath
from matplotlib.font_manager import FontProperties
from matplotlib.path import Path
import trimesh

FONT_NAME = '/usr/share/fonts/truetype/freefont/FreeSerifBold.ttf'
FONT_LINE = '/usr/share/fonts/truetype/freefont/FreeSerifItalic.ttf'

# ---------------- Maße (mm) ----------------
W, D, H = 116.0, 70.0, 26.0       # oberer Sockelteil
R = 16.0                          # Eckenradius oben
PLATE_W, PLATE_D, PLATE_H, PLATE_R = 124.0, 78.0, 3.0, 20.0
TOP = PLATE_H + H                 # Sockeloberkante (29)

TAB_T = 3.0                       # Dicke der Zunge an der Platte
SLOT_CLEAR = 0.25                 # Spiel pro Seite
SLOT_DEPTH = 8.6
SLOT_Y = -D / 2 + 13.0            # Mitte des Schlitzes

TEA_D, TEA_DEPTH = 40.0, 6.0      # Mulde für Standard-Teelicht (38 mm)
TEA_X, TEA_Y = 23.0, 12.0

ENGRAVE = 0.8                     # Gravurtiefe
NAME_CAP = 10.0                   # Großbuchstabenhöhe Name
LINE_CAP = 4.2                    # Großbuchstabenhöhe Spruch
NAME_BASE_Z, LINE_BASE_Z, DECO_Z = 16.5, 9.5, 5.8
MAX_TEXT_W = W - 2 * R - 6        # nutzbare flache Front


def rounded_rect(w, d, r):
    return mf.CrossSection.square((w - 2 * r, d - 2 * r), center=True).offset(r, mf.JoinType.Round, quality=96)


def area(p):
    x, y = p[:, 0], p[:, 1]
    return 0.5 * np.sum(x * np.roll(y, -1) - np.roll(x, -1) * y)


def oriented(contours):
    """Gerade Verschachtelungstiefe gegen den Uhrzeigersinn, ungerade im Uhrzeigersinn (Positive-Regel)."""
    out = []
    paths = [Path(c) for c in contours]
    for i, c in enumerate(contours):
        probe = c[0] + 1e-6
        depth = sum(1 for j, p in enumerate(paths) if j != i and p.contains_point(probe))
        ccw = area(c) > 0
        if (depth % 2 == 0) != ccw:
            c = c[::-1]
        out.append(c)
    return out


def text_contours(s, font, cap):
    fp = FontProperties(fname=font)
    h = TextPath((0, 0), 'H', size=1, prop=fp).get_extents().height
    tp = TextPath((0, 0), s, size=cap / h, prop=fp)
    polys = [np.asarray(p)[:-1] for p in tp.to_polygons(closed_only=True) if len(p) > 3]
    ext = tp.get_extents()
    return polys, ext.x0, ext.x1


def place_text(s, font, cap, base_z):
    polys, x0, x1 = text_contours(s, font, cap)
    width = x1 - x0
    if width > MAX_TEXT_W:                      # zu lang: proportional verkleinern
        k = MAX_TEXT_W / width
        polys = [p * k for p in polys]
        x0, x1 = x0 * k, x1 * k
        print(f'"{s}" auf {k:.0%} verkleinert, damit er auf die Front passt')
    cx = (x0 + x1) / 2
    polys = [np.column_stack([p[:, 0] - cx, p[:, 1] + base_z]) for p in polys]
    return polys


def heart(cx, cy, height, n=160):
    t = np.linspace(0, 2 * np.pi, n, endpoint=False)
    x = 16 * np.sin(t) ** 3
    y = 13 * np.cos(t) - 5 * np.cos(2 * t) - 2 * np.cos(3 * t) - np.cos(4 * t)
    k = height / (y.max() - y.min())
    return np.column_stack([x * k + cx, (y - (y.max() + y.min()) / 2) * k + cy])


def engraving_section(name, line):
    cs = mf.CrossSection(oriented(place_text(name, FONT_NAME, NAME_CAP, NAME_BASE_Z)))
    cs = cs + mf.CrossSection(oriented(place_text(line, FONT_LINE, LINE_CAP, LINE_BASE_Z)))
    # Zierlinie mit Herz
    outer = mf.CrossSection(oriented([heart(0, DECO_Z, 3.4)]))
    deco = outer - outer.offset(-0.75, mf.JoinType.Round)
    for sgn in (-1, 1):
        x_in, x_out = 3.6, 24.0
        deco = deco + mf.CrossSection.square((x_out - x_in, 0.7), center=True).translate((sgn * (x_in + x_out) / 2, DECO_Z))
    return cs + deco


def main(dst, name='Manu', line='Für immer in unseren Herzen.', tab_w=73.5):
    plate = rounded_rect(PLATE_W, PLATE_D, PLATE_R).extrude(PLATE_H)
    body = rounded_rect(W, D, R).extrude(H).translate((0, 0, PLATE_H))
    base = plate + body

    slot = mf.Manifold.cube((tab_w + 2 * SLOT_CLEAR, TAB_T + 2 * SLOT_CLEAR, SLOT_DEPTH + 1), center=True)
    slot = slot.translate((0, SLOT_Y, TOP - SLOT_DEPTH / 2 + 0.5))
    base = base - slot

    for sx in (-1, 1):
        cup = mf.Manifold.cylinder(TEA_DEPTH + 1, TEA_D / 2, TEA_D / 2, quality=128)
        base = base - cup.translate((sx * TEA_X, TEA_Y, TOP - TEA_DEPTH))

    # Gravur: Querschnitt in X/Z, durch die flache Front gestanzt
    eng = engraving_section(name, line).extrude(2 * ENGRAVE)      # entlang +Z
    eng = eng.rotate((90, 0, 0))                                  # Z -> -Y, Y -> Z
    eng = eng.translate((0, -D / 2 + ENGRAVE, 0))
    base = base - eng

    m = base.to_mesh()
    mesh = trimesh.Trimesh(np.asarray(m.vert_properties)[:, :3], np.asarray(m.tri_verts), process=True)
    print('wasserdicht:', mesh.is_watertight, '| Dreiecke:', len(mesh.faces),
          '| Maße (mm):', np.round(mesh.extents, 1), '| Volumen cm³:', round(mesh.volume / 1000, 1))
    mesh.export(dst)


if __name__ == '__main__':
    a = sys.argv[1:]
    main(a[0], *(a[1:3]), *( [float(a[3])] if len(a) > 3 else []))
