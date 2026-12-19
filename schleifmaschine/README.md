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

## Abrichten (`abrichten.html`)
Simulation und Unterprogramm `O5000` zum Abrichten mit stehendem Diamanten (Einkorn oder Fliese).
- **Standardprofil:** gerade Scheibe mit Radius oder Fase an den Kanten.
- **Freie Kontur mit Pictogrammen:** Kontur aus Elementen zusammentippen: Startpunkt, Gerade Z, Gerade X, Schräge (Endpunkt oder Winkel), Bogen (Endpunkt, R, konvex/konkav), Rundung und Fase (tangential an die Nachbarelemente). Maßstäbliche Vorschau, Rückgängig, Übernahme aus vorhandenem G-Code.
- **Freie Kontur in G-Code:** Scheibenprofil in G-Code (G0/G1/G2/G3, R oder I/K, G90/G91). Z nach rechts, X nach oben im Durchmesser, X0 = Scheibenumfang, G2 = im Uhrzeigersinn. Diamantradius wird kompensiert, Schrupphübe aus der Konturtiefe berechnet. Ausgabe: `O5000` ruft pro Hub die Kontur `O5001` (inkremental U/W) auf. Satznummern, `;`, G41/G42/G40 und M-Codes werden akzeptiert.
- Simulation mit echter Diamantform (Spitzenradius und Kegel): meldet Innenecken und Flanken, die der Diamant nicht erreicht, sowie Restverschleiß, Überdeckungsgrad und Wirkrautiefe.
