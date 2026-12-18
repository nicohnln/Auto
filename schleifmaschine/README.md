# Schleif-CAM für die Studer Favorit CNC

Planungs- und Simulationswerkzeug für Außenrundschleifen auf einer Studer Favorit CNC (Fanuc 0i-TF). Eine einzelne HTML-Datei, läuft offline: `index.html` im Browser öffnen.

## Ablauf wie bei StuderPictogramming
Die Bearbeitung wird als Pictogramm-Kette für eine Welle mit mehreren Durchmessern zusammengestellt:
- **Längsschleifen:** Pendeln in Z, Reversier-Zustellung, Schruppen, Schlichten, Ausfeuerhübe
- **Einstechen:** ein oder mehrere überlappende Einstiche, Schlichteinstich mit Verweilzeit
- **Abrichten**

## Ausgabe
- **Einrichteblatt:** die Werte je Pictogramm zum Eintragen an der Maschine. Die Steuerung erzeugt daraus ihren eigenen ISO-Code. Feldnamen am Bedienfeld können abweichen.
- **ISO-Programm (Fanuc, G-Code-System A):** nur G0/G1/G4, ohne Studer-Zyklen. Für ISO-Betrieb oder zum Gegenprüfen; Spindel- und Werkstückantrieb-Codes aus dem Handbuch eintragen.

## Simulation und Prüfungen
Wellenprofil mit Scheibe, Detailansicht der aktiven Schleifstelle, Wiedergabe mit Zeitleiste. Geprüft werden Schnittgeschwindigkeit gegen Scheibenetikett, Spitzenweite und Spitzenhöhe (175 mm), Kollision im Eilgang, angeschliffene Absätze, Untermaß, Restaufmaß sowie Richtwerte für q, Zustellung und Längsvorschub pro Umdrehung.

## Bezugspunkte
X im Durchmesser, Z = Scheibenmitte, Z0 = rechte Stirnseite, Werkstück liegt bei negativem Z.

Maschinendaten (Scheiben-Ø 500 x 63, 1900 1/min, 50 m/s) sind Vorgaben: mit dem Datenblatt der eigenen Maschine und dem Etikett der Scheibe abgleichen.
