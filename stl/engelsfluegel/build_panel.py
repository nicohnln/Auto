"""Baut die Lithophanie-Platte (Engelsflügel + Portrait) als STL.

Aufruf:  python3 build_panel.py <bild.png> <ausgabe.stl>

Helle Bildstellen werden dünn (leuchten), dunkle dick (bleiben dunkel).
Koordinaten: X = Breite, Z = Höhe, Y = Dicke (Relief zeigt nach -Y, Rückseite flach bei Y = 0).
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
import mapbox_earcut as earcut
import trimesh

# ---------------- Parameter (mm) ----------------
PANEL_WIDTH = 140.0   # Breite der Flügel
PITCH = 0.25          # Rasterweite
T_MIN = 0.8           # dünnste Stelle (hellstes Licht)
T_MAX = 3.0           # dickste Stelle (dunkel)
RIM_W = 1.2           # Randverstärkung Breite
RIM_T = 2.2           # Randverstärkung Dicke
TAB_H = 8.0           # Steckzunge Höhe
TAB_T = 3.0           # Steckzunge Dicke
TAB_INSET = 4.0       # Zunge pro Seite schmaler als Plattenunterkante

# Bildbereich im Referenzbild (Pixel), Unterkante = Sockeloberkante
CROP_X0, CROP_X1 = 55, 1210
CROP_Y0, CROP_Y1 = 45, 945
NOTCH_EDGE_Y = 96     # Höhe, an der die Delle an den Flügeln ansetzt
NOTCH_TOP_Y = 117     # tiefster Punkt der Delle (knapp über den Haaren)


def load(path):
    im = np.asarray(Image.open(path).convert('RGB')).astype(np.float64) / 255.0
    L = 0.299 * im[..., 0] + 0.587 * im[..., 1] + 0.114 * im[..., 2]
    return L


def silhouette(L):
    h, w = L.shape
    m = L > 0.5
    m[:CROP_Y0] = False
    m[CROP_Y1:] = False
    m = ndi.binary_opening(m, iterations=2)
    # nur die größte Fläche (Flügel + Körper)
    lab, n = ndi.label(m)
    sizes = ndi.sum(m, lab, range(1, n + 1))
    m = lab == (np.argmax(sizes) + 1)
    # Herz-Delle zwischen den Flügelspitzen: weiche Kurve, tiefster Punkt über dem Kopf
    row = m[NOTCH_EDGE_Y]
    xc = w // 2
    xl = xc - np.argmax(row[xc::-1])
    xr = xc + np.argmax(row[xc:])
    for x in range(xl, xr + 1):
        y_top = NOTCH_EDGE_Y + (NOTCH_TOP_Y - NOTCH_EDGE_Y) * np.sin(np.pi * (x - xl) / (xr - xl))
        m[int(round(y_top)):NOTCH_TOP_Y + 1, x] = True
    # Zeilen ab NOTCH_TOP_Y zwischen linkem und rechtem Rand füllen
    for y in range(NOTCH_TOP_Y, CROP_Y1):
        xs = np.where(m[y])[0]
        if len(xs):
            m[y, xs.min():xs.max() + 1] = True
    m = ndi.binary_fill_holes(m)
    # Kontur glätten
    m = ndi.gaussian_filter(m.astype(float), 3.0) > 0.5
    m[CROP_Y1:] = False
    return m


def remove_diagonals(c):
    """Verhindert Zellen, die sich nur an einer Ecke berühren (nicht-mannigfaltig)."""
    while True:
        a, b = c[:-1, :-1], c[1:, 1:]
        d, e = c[:-1, 1:], c[1:, :-1]
        p1 = a & b & ~d & ~e
        p2 = d & e & ~a & ~b
        if not (p1.any() or p2.any()):
            return c
        ys, xs = np.where(p1 | p2)
        c[ys, xs + 1] = True
        c[ys + 1, xs + 1] = True


def main(src, dst):
    L = load(src)
    mask_px = silhouette(L)

    Lc = L[CROP_Y0:CROP_Y1, CROP_X0:CROP_X1]
    Mc = mask_px[CROP_Y0:CROP_Y1, CROP_X0:CROP_X1]
    scale = PANEL_WIDTH / Lc.shape[1]          # mm pro Bildpixel
    ncx = int(round(PANEL_WIDTH / PITCH))
    ncz_img = int(round(Lc.shape[0] * scale / PITCH))
    ncz_tab = int(round(TAB_H / PITCH))

    # Knotengitter, Zeile 0 = oben
    def sample(arr, nx, nz, order=1):
        yy = np.linspace(0, arr.shape[0] - 1, nz)
        xx = np.linspace(0, arr.shape[1] - 1, nx)
        Y, X = np.meshgrid(yy, xx, indexing='ij')
        return ndi.map_coordinates(arr, [Y, X], order=order, mode='nearest')

    Ls = ndi.gaussian_filter(Lc, 0.6)
    lum = sample(Ls, ncx + 1, ncz_img + 1)
    lum = np.clip((lum - 0.04) / 0.94, 0, 1)
    thick = T_MIN + (1.0 - lum) * (T_MAX - T_MIN)

    cell_img = sample(Mc.astype(float), ncx, ncz_img) > 0.5

    # Steckzunge unter der Unterkante
    bottom = np.where(cell_img[-1])[0]
    inset = int(round(TAB_INSET / PITCH))
    tab_x0, tab_x1 = bottom.min() + inset, bottom.max() - inset
    cell_tab = np.zeros((ncz_tab, ncx), bool)
    cell_tab[:, tab_x0:tab_x1 + 1] = True
    cells = remove_diagonals(np.vstack([cell_img, cell_tab]))

    nz = cells.shape[0]
    T = np.full((nz + 1, ncx + 1), TAB_T)
    T[:ncz_img + 1] = thick

    # Randverstärkung (nur im Bildteil)
    dist = ndi.distance_transform_edt(np.pad(cells, 1)) [1:-1, 1:-1] * PITCH
    node_dist = np.full((nz + 1, ncx + 1), 99.0)
    node_dist[:-1, :-1] = np.minimum(node_dist[:-1, :-1], dist)
    node_dist[1:, 1:] = np.minimum(node_dist[1:, 1:], dist)
    node_dist[:-1, 1:] = np.minimum(node_dist[:-1, 1:], dist)
    node_dist[1:, :-1] = np.minimum(node_dist[1:, :-1], dist)
    rim = np.clip(1.0 - (node_dist - PITCH) / RIM_W, 0, 1)
    T = np.maximum(T, T * (1 - rim) + RIM_T * rim)
    T[ncz_img + 1:] = TAB_T

    # Weltkoordinaten der Knoten
    total_h = nz * PITCH
    xs = np.arange(ncx + 1) * PITCH - PANEL_WIDTH / 2
    zs = total_h - np.arange(nz + 1) * PITCH
    X, Z = np.meshgrid(xs, zs)

    used = np.zeros((nz + 1, ncx + 1), bool)
    used[:-1, :-1] |= cells; used[1:, 1:] |= cells
    used[:-1, 1:] |= cells; used[1:, :-1] |= cells
    idx = -np.ones((nz + 1, ncx + 1), np.int64)
    idx[used] = np.arange(used.sum())
    n = used.sum()
    front = np.stack([X[used], -T[used], Z[used]], 1)
    back = np.stack([X[used], np.zeros(n), Z[used]], 1)
    verts = np.vstack([front, back])

    # Vorderseite: Zellen-Quads
    r, c = np.where(cells)
    a = idx[r, c]; b = idx[r, c + 1]; d = idx[r + 1, c]; e = idx[r + 1, c + 1]
    faces = [np.stack([a, d, b], 1), np.stack([b, d, e], 1)]

    # Randkanten (gerichtet, Zelle links der Kante) und Seitenwände
    pc = np.pad(cells, 1)
    edges = []
    # oben
    rr, cc = np.where(cells & ~pc[:-2, 1:-1]); edges.append((idx[rr, cc + 1], idx[rr, cc]))
    # unten
    rr, cc = np.where(cells & ~pc[2:, 1:-1]); edges.append((idx[rr + 1, cc], idx[rr + 1, cc + 1]))
    # links
    rr, cc = np.where(cells & ~pc[1:-1, :-2]); edges.append((idx[rr, cc], idx[rr + 1, cc]))
    # rechts
    rr, cc = np.where(cells & ~pc[1:-1, 2:]); edges.append((idx[rr + 1, cc + 1], idx[rr, cc + 1]))
    e0 = np.concatenate([p[0] for p in edges]); e1 = np.concatenate([p[1] for p in edges])
    faces.append(np.stack([e0, e1, e1 + n], 1))
    faces.append(np.stack([e0, e1 + n, e0 + n], 1))

    # Rückseite: Umriss verketten und mit Earcut triangulieren
    nxt = dict(zip(e0.tolist(), e1.tolist()))
    loops, seen = [], set()
    for s in nxt:
        if s in seen:
            continue
        loop, v = [], s
        while v not in seen:
            seen.add(v); loop.append(v); v = nxt[v]
        loops.append(loop)
    loops.sort(key=len, reverse=True)
    assert len(loops) == 1, f'Umriss hat {len(loops)} Schleifen'
    ring = np.array(loops[0])
    pts2 = verts[ring][:, [0, 2]]
    tri = earcut.triangulate_float64(pts2, np.array([len(ring)], np.uint32)).reshape(-1, 3)
    faces.append(ring[tri] + n)

    F = np.vstack(faces)
    mesh = trimesh.Trimesh(verts, F, process=False)
    mesh.remove_unreferenced_vertices()
    if mesh.volume < 0:
        mesh.invert()
    trimesh.repair.fix_normals(mesh)
    print('wasserdicht:', mesh.is_watertight, '| Dreiecke:', len(mesh.faces),
          '| Maße (mm):', np.round(mesh.extents, 1), '| Volumen cm³:', round(mesh.volume / 1000, 1))
    print('Zunge Breite mm:', round((tab_x1 - tab_x0 + 1) * PITCH, 2), 'Höhe:', TAB_H, 'Dicke:', TAB_T)
    mesh.export(dst)
    return T, cells


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
