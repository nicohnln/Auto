# Stil: Engelsflügel Gedenklampe

Fotorealistisches Produktfoto einer leuchtenden Gedenk-Nachtlampe. Zwei Engelsflügel formen ein Herz, in der Mitte sitzt die Büste einer Person, unten ein Sockel mit eingraviertem Namen und Spruch. Warmes, ruhiges, emotionales Licht.

Format: **1:1 (quadratisch)**, Referenz 1254 × 1254 px.

---

## 1. Platzhalter

| Platzhalter | Bedeutung | Beispiel |
|---|---|---|
| `{NAME}` | Name auf dem Sockel, groß | Manu |
| `{SPRUCH}` | Zeile unter dem Namen, kursiv | Für immer in unseren Herzen. |
| `{PERSON}` | Kurze Beschreibung der Person | young man, short tousled brown hair, light goatee |
| `{KLEIDUNG}` | Oberteil der Büste | plain white crew-neck t-shirt |
| `{BLICK}` | Blickrichtung | looking upward to the side, calm hopeful expression |

Das Foto der Person immer als **Bildreferenz** mit hochladen, damit das Gesicht stimmt.

---

## 2. Master-Prompt (Englisch, zum Kopieren)

```
Photorealistic product photograph of a glowing memorial LED night lamp standing on a dark walnut wooden table.
The lamp is made of matte, translucent ivory-white material like 3D-printed resin or lithophane, lit from inside with a warm 2700K amber glow.
Two large, highly detailed angel wings with layered sculpted feathers form a heart shape: the wing tips curl inward at the top, the lower ends meet in a V at the bottom center. The feathers glow brightest along the edges and in the inner layers, deeper amber in the folds.
In the center, framed by the wings, a photorealistic head-and-shoulders bust of {PERSON}, wearing {KLEIDUNG}, {BLICK}. The bust is softly lit by the wings' glow, warm skin tones, natural fine detail, and blends seamlessly into the sculpture at the bottom.
Below, an oval two-tier pedestal base in matte cream white with a fine stone-like texture: a thicker upper tier and a slightly wider thin bottom plate.
Engraved, recessed lettering on the front of the base, filled in warm dark brown:
large bold classic serif name "{NAME}",
below it in italic serif "{SPRUCH}",
below that a thin horizontal line with a small outlined heart in the middle.
Dim cozy room, the lamp is the main light source, warm light reflection pooling on the table, softly blurred warm grey wall in the background, an out-of-focus green potted plant at the left edge.
Front view, camera at the height of the base top, centered symmetric composition, lamp fills about 85 percent of the frame, shallow depth of field, 85mm lens, soft glow, high detail, emotional, peaceful, square 1:1.
```

## 3. Negativ-Prompt

```
cartoon, illustration, anime, painting, flat lighting, cold blue light, harsh shadows, plastic shine, glossy surface, black wings, grey wings, extra wings, asymmetric wings, distorted face, extra limbs, full body, hands, text errors, misspelled text, wrong letters, sans-serif font, watermark, logo, frame, border, cluttered background, people in background, overexposed, blown highlights, low resolution, blurry face
```

---

## 4. Stilregeln im Detail

### Objekt
- **Material:** matt, leicht durchscheinend, elfenbeinweiß, wie Resin oder Lithophanie. Kein Glanz, keine Spiegelungen.
- **Flügel:** groß, symmetrisch, mehrere Federlagen, Federn plastisch modelliert. Oben nach innen eingerollt, unten V-förmig zusammenlaufend. Zusammen ergeben sie ein Herz.
- **Büste:** Kopf und Schultern, fotorealistisch, nicht als Statue. Mittig, etwa 40 Prozent der Bildbreite. Geht unten weich in die Flügel über.
- **Sockel:** oval, zweistufig, cremeweiß, feine Steintextur. Breiter als die Flügel unten.

### Gravur (Typografie)
| Element | Stil | Größe (relativ) |
|---|---|---|
| Name | Serif, fett, aufrecht (Richtung Playfair Display Bold / Libre Baskerville Bold) | 100 % |
| Spruch | Serif, kursiv, normal fett (Richtung Libre Baskerville Italic) | ca. 45 % |
| Zierlinie | dünne Linie links und rechts, kleines Herz als Umriss in der Mitte | ca. 30 % |

Gravur ist vertieft, Füllung dunkles warmes Braun, alles zentriert.

### Licht
- Einzige Hauptlichtquelle ist die Lampe selbst.
- Farbtemperatur ca. 2700 K, warm bernsteinfarben.
- Hellste Stellen: Flügelkanten und innere Federlagen. Dunkler: Falten zwischen den Federn.
- Warmer Lichtschein auf der Tischplatte vor dem Sockel.
- Leichter Glow (Bloom), aber keine ausgebrannten Flächen.

### Umgebung
- Dunkler Walnuss-Holztisch mit sichtbarer Maserung.
- Hintergrund: warmgraue bis braune Wand, stark unscharf.
- Links unscharfe grüne Topfpflanze als einziges Deko-Element.
- Gemütlicher, abgedunkelter Wohnraum.

### Kamera und Komposition
- Frontal, Kamera auf Höhe der Sockeloberkante, minimal von unten.
- Streng symmetrisch und zentriert.
- Lampe füllt ca. 85 Prozent des Bildes, Flügelspitzen knapp unter dem oberen Rand.
- Geringe Schärfentiefe, Lampe scharf, Hintergrund weich.

---

## 5. Farbpalette (aus dem Referenzbild gemessen)

| Rolle | Hex |
|---|---|
| Flügel Glut (hellste Stelle) | `#FADD89` |
| Flügel Kante | `#EAB38A` |
| Flügel warmer Schatten | `#E69B5A` |
| Sockel Oberseite (beleuchtet) | `#DBA580` |
| Sockel Fläche | `#C39073` |
| Gravur Füllung | `#6F452C` |
| Shirt im Lampenlicht | `#CD8F62` |
| Hintergrund Wand (dunkel) | `#583C2B` |
| Tisch Holz | `#7A3F19` |
| Haare / tiefste Töne | `#2F1508` |

Die Werte sind im warmen Lampenlicht gemessen. Das Objekt selbst ist weiß, es wirkt nur durch das Licht so warm.

---

## 6. Varianten (nur diese Zeilen im Master-Prompt tauschen)

| Variante | Änderung |
|---|---|
| Kühler, ruhiger | `warm 2700K amber glow` → `soft neutral 3500K white glow` |
| Für Tiere | `{PERSON}` → z. B. `a golden retriever dog`, `{KLEIDUNG}` weglassen |
| Mit Datum | Nach dem Spruch ergänzen: `and in small serif "{GEBURTSJAHR} - {STERBEJAHR}"` |
| Ohne Raum | Umgebung ersetzen durch `plain dark warm gradient background` |
| Hochformat (Story) | `square 1:1` → `vertical 9:16`, Lampe zentriert, mehr Tisch unten |

---

## 7. Checkliste vor dem Verwenden
- [ ] Name und Spruch korrekt geschrieben (Umlaute prüfen, KI macht hier oft Fehler)
- [ ] Gesicht passt zur Referenz
- [ ] Flügel symmetrisch, Herzform erkennbar
- [ ] Licht warm, nichts ausgebrannt
- [ ] Keine Wasserzeichen oder Extra-Text
