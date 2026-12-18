# Schleif-CAM

G-Code-Generator mit Simulation für Schleifmaschinen. Eine einzelne HTML-Datei, läuft offline in jedem Browser: `index.html` doppelklicken.

## Bearbeitungen
- **Flachschleifen (Pendelschleifen):** Tisch pendelt in X, Querzustellung in Y pro Hub, Tiefenzustellung in Z pro Querdurchgang. Schruppen, Schlichten, Ausfeuern.
- **Außenrundschleifen längs:** Pendeln in Z, Zustellung in X (Durchmesser) an beiden oder einem Umkehrpunkt.
- **Außenrundschleifen Einstechen:** ein oder mehrere überlappende Einstiche, Schlichteinstich mit Verweilzeit.

## Steuerungen
Fanuc / ISO (`.nc`), Siemens Sinumerik (`.mpf`), LinuxCNC (`.ngc`). Optional Satznummern und Abricht-Unterprogrammaufruf.

## Simulation und Prüfungen
- Materialabtrag als Draufsicht bzw. Längsschnitt, Querschnitt, Wiedergabe mit Zeitleiste
- Schnittgeschwindigkeit gegen zulässige vc der Scheibe
- Kollision im Eilgang, Untermaß, Restaufmaß, größte Schnitttiefe
- Richtwerte für Zustellung, Querzustellung, Längsvorschub pro Umdrehung, Geschwindigkeitsverhältnis q
- Eigene NC-Programme laden und simulieren (G0/G1/G4, G90/G91)

## Bezugspunkte
- Flach: Z0 = Fertigmaß, Rohteil-Oberkante = Aufmaß, Werkstück liegt von X0 bis Länge und Y0 bis Breite. Y = Scheibenmitte.
- Rund: X im Durchmesser, Z = Scheibenmitte.

Das erzeugte Programm ist ein Vorschlag: M-Codes (besonders Werkstückantrieb), Nullpunkte und Vorschübe mit dem Maschinenhandbuch abgleichen und im Einzelsatz mit reduziertem Eilgang einfahren.
