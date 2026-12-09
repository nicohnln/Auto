# Engelsflügel Gedenklampe (3D-Druck)

Zwei Teile:

| Datei | Was | Maße (B × T × H) |
|---|---|---|
| `engelsfluegel_platte.stl` | Lithophanie: Flügel + Portrait. Zeigt das Foto, wenn Licht von hinten kommt | 137,8 × 3,0 × 115,5 mm |
| `engelsfluegel_sockel.stl` | Sockel mit Gravur „Manu / Für immer in unseren Herzen.“, Steckschlitz und 2 Teelicht-Mulden | 124 × 78 × 29 mm |

Passt auf jedes Druckbett ab 180 × 180 mm.

![Zusammengebaut](vorschau/zusammengebaut.png)
![So leuchtet es (Simulation)](vorschau/durchlicht_simulation.png)

## Druckeinstellungen

### Platte (Lithophanie)
- **Filament:** reinweißes PLA (kein transparentes, kein „natur“)
- **Infill: 100 %** (Pflicht, sonst sieht man das Infillmuster im Licht)
- **Schichthöhe:** 0,12 mm (0,16 mm geht auch)
- **Ausrichtung:** stehend, so wie die Datei kommt (Steckzunge unten). Gibt das schärfste Bild.
- **Brim:** 8 mm, damit die hohe dünne Platte nicht umkippt
- **Geschwindigkeit:** langsam, ca. 30 bis 40 mm/s
- **Stützen:** keine
- Alternative, wenn stehend Probleme macht: flach auf die glatte Rückseite legen. Druckt sicherer, Bild wird etwas gröber.

### Sockel
- **Filament:** beliebig, cremeweiß sieht wie im Vorbild aus
- **Schichthöhe:** 0,2 mm, **Infill** 15 %
- **Stützen:** keine
- Tipp: Gravur nach dem Druck mit dunkelbrauner Acrylfarbe ausmalen und die Oberfläche sofort abwischen. Dann bleibt die Farbe nur in den Buchstaben.

## Zusammenbau
1. Steckzunge der Platte (73,5 × 3,0 × 8 mm) in den Schlitz stecken. Spiel: 0,25 mm pro Seite. Wackelt es, ein Tropfen Sekundenkleber.
2. Zwei **LED-Teelichter warmweiß** (Standard Ø 38 mm) in die Mulden hinter der Platte stellen. Keine echten Kerzen, PLA wird ab ca. 60 °C weich.
3. Licht im Raum dimmen. Erst mit Licht von hinten sieht man Gesicht und Federn richtig.

Hinweis: Die Teelichter stehen unten, deshalb wird die Platte unten heller als oben. Für ganz gleichmäßiges Licht einen warmweißen USB-LED-Streifen (2700 K) hinter die Platte kleben.

## Neu bauen (anderer Name oder anderes Foto)

```bash
pip install numpy scipy pillow trimesh manifold3d matplotlib mapbox_earcut
python3 build_panel.py <foto.png> engelsfluegel_platte.stl
python3 build_base.py engelsfluegel_sockel.stl "Name" "Für immer in unseren Herzen." 73.5
```

Die letzte Zahl ist die Zungenbreite, die `build_panel.py` ausgibt. Zu lange Texte werden automatisch verkleinert.
`build_panel.py` ist auf das Referenzbild abgestimmt (Bildausschnitt in `CROP_*`, Herz-Delle in `NOTCH_*`). Für ein anderes Bild diese Werte anpassen.
