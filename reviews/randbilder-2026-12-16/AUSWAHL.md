# Auswahl und Zeichenauftrag (Phase E, erste Welle)

Aus den sieben Inventaren (`inventar-a.md` … `inventar-g.md`, ~160 Kandidaten)
ist hier die erste Welle ausgewählt. Kriterien: hoher Nutzen, Inhalt aus dem
Text zeichenbar, kein Widget direkt daneben, das dasselbe zeigt, keine
Dubletten über Kapitel hinweg. Alles nicht Gewählte bleibt im Inventar als
Vorrat für später.

## Gewählt (je Zeichengruppe)

Die Überschrift im jeweiligen Inventar ist der Schlüssel; dort stehen Stelle,
Lage, Inhalt, Unterschrift und Verweis.

**A (inventar-a, Kap. 3–4)**
- 3.3 Einheitskreis wird zur Ellipse: diag(3, 1)
- 3.3 Spalten- und Zeilensummennorm: Parallelogramm
- 3.5 Normenäquivalenz: Einheitskugeln ineinander
- 3.5 Konditionszahl als „lang durch breit": zwei Ellipsen
- 4.2 Plausible Inputs E und ihr Bild R = f(E)
- 4.2 Beispiel „Kleine Störung, große Wirkung": fast parallele Geraden
- 4.3 Komposition f = h ∘ g

**B (inventar-b, Kap. 5–6)**
- 5.3 A = LU als Formenschema
- 5.3 Schrumpfender aktiver Block der Elimination
- 5.4 Beispiel SPD: quadratische Form als Schüssel (3D)
- 6.2 Rang-1-Beispiel: alle vier fundamentalen Unterräume
- 6.2 SVD-Hauptsatz: Formate von U, Σ, Vᵀ
- 6.3 A A⁺ als Projektion (3D, `k.view3d`)
- 6.4 Summenform: Spalte-mal-Zeile-Bausteine

**C (inventar-c, Kap. 7–8)**
- 7.2 θ-Dreieck: Projektion, Residuum, Winkel
- 7.3 Ausgleichsgerade durch (1,2), (2,3), (3,5)
- 7.4 QR-Zerlegung: Formen von A, Q, R
- 7.4 Gram-Schmidt im konkreten Beispiel
- 7.5 Householder: Spiegelung von a auf αe₁ (NICHT a = (3,4), Quizzahl)
- 7.6 Rangdefizites KQ-Problem: Lösungsgerade und Minimum-Norm-Punkt
- 8.1 Potenzmethode an der 2×2-Matrix
- 8.1 Zielgestalten ähnlicher Matrizen
- 8.4 Fast orthogonale Zufallsvektoren: Winkelverteilung — als exakte Dichte
  ∝ sin^{n−2} θ (keine Simulation), Formel im Prüfskript nachrechnen

**D (inventar-d, Kap. 9 + 11)**
- 9.3-a Äußeres Produkt v ⊗ w
- 9.3-d Kroneckerprodukt als Blockmatrix
- 9.3-e S ⊗_K I gegen I ⊗_K S als Muster
- 9.4-a Die vier Basisflächen von P₁ ⊗ P₁ (4 kleine 3D-Flächen, breit)
- 11.2-a Konvex und nicht konvex nebeneinander
- 11.2-b Extrempunkte: Scheibe, Quadrat, Dreieck
- 11.2-e Dreieck als Schnitt dreier Halbebenen
- 11.3-c Quadrik mit Sehne (3D)
- 11.4-a Tangente liegt unter dem Graphen
- 11.4-d Stützgeraden im Knick des Betrags
- 11.5-b Kleinste Quadrate mit zwei gleichen Spalten: die Rinne (3D)

**E (inventar-e, Kap. 10)**
- 10.2 Übersicht der Ableitungsformate (Kästchen-Tabelle)
- 10.2 Partielle Ableitungen als Schnittkurven der Fläche (3D)
- 10.3 Gradientenkette eines Netzes (Kästen und Pfeile)
- 10.6 Produktregel am Rechteck
- 10.6 Gradient der euklidischen Norm: der Kegel (3D)
- 10.7 Minimum, Maximum, Sattel als Flächen (einziges Sattel-Bild des Skripts;
  11.4-c, 11.5-a, 12.2-Sattel sind deshalb NICHT gewählt)
- 10.7 Semidefinit: x⁴, −x⁴, x³
- 10.8 Höher ist nicht automatisch besser: 1/(1+x²)
- 10.8 Newton-Schritt in einer Variablen: Parabel T₂

**F (inventar-f, Kap. 12)**
- 12.1 Ein Newton-Schritt an der Tangente
- 12.1 Ridge und Lasso: Ellipse berührt Kugel
- 12.2 Lokales und globales Minimum, Randminimum
- 12.3 Die vier Züge des Simplex
- 12.3 Zickzack im schmalen Tal
- 12.4 Newton spürt die Kondition nicht (gleiche Achsen/Farben wie Zickzack)
- 12.5 Box-Beschränkung: Rand blockiert den Abstieg
- 12.6 Golden Section Search

**G (inventar-g, Kap. 13)**
- 13.1 Vier Interpolanten durch drei Punkte
- 13.3 Fernwirkung einer Datenänderung
- 13.4 Die Grade 0, 1 und 3
- 13.4 B-Splines: Hutfunktionen
- 13.4 Bandstruktur der Basismatrix
- 13.5 Spline gegen Parabel
- 13.6 Fehler der stückweise linearen Interpolation
- 13.7 Fünfzig verrauschte Punkte: drei Regime
- 13.8 Bias und Varianz bei wiederholten Ziehungen
- 13.9 Tensor-Produkt-Basis, zwei mal zwei
- 13.9 Das Gitter wächst mit jeder Variablen

## Zeichenauftrag (für jede Zeichengruppe)

Repo `/home/fabians/lehre/FMM/fmm-skript-randbilder`, Branch `randbilder-pilot`.
Mehrere Agenten arbeiten gleichzeitig im selben Arbeitsbaum, jeder nur in
seinen Kapiteln.

**Vorher lesen:** `KONVENTIONEN.md` Abschnitt „Statische Abbildungen";
`scripts/figures/lib.mjs` (ganz); die Pilotbilder
`src/chapters/11-konvexitaet/figures/{konvexkombination,sehne}.fig.mjs`,
`src/chapters/10-differentialrechnung/figures/kubisch-flaeche.fig.mjs` und wie
sie in `S111.mdx`/`S107.mdx` eingebunden sind; das Prüfskript
`scripts/verify/FIG/pilot-randbilder.mjs`; dein Inventar.

**Je Bild:**
1. Die Stelle im MDX lesen (Absatz/Beispiel und Umgebung). Gibt es dort
   inzwischen doch ein Widget mit demselben Inhalt oder trägt das Bild nicht:
   auslassen und im Bericht begründen.
2. `src/chapters/<kap>/figures/<name>.fig.mjs` schreiben (Name kurz, deutsch,
   `[a-z0-9-]`, skriptweit eindeutig; Präfix mit dem Thema, nicht mit der Nummer).
   Randbild 240 px breit; `{breit}` bis ~640 px. Beschriftungen 13–16 px,
   Bezeichner wie im Text, Farbrollen wie im Text. Nur `C.*`-Farben.
   Gemeinsame Hilfsfunktionen eines Kapitels in `figures/_<name>.mjs`
   (kein `.fig.mjs`). `scripts/figures/lib.mjs` NICHT ändern; fehlt etwas,
   im Bericht melden.
3. Vorschau: `/tmp/claude-1000/s/845302952482/scratchpad/fig-preview.sh <name> /tmp/claude-1000/s/845302952482/scratchpad/pv-<gruppe>`
   und das PNG mit dem Read-Werkzeug ANSEHEN. Iterieren, bis nichts
   überlappt, nichts abgeschnitten ist und der Inhalt auf einen Blick klar ist.
   SVG möglichst < 60 KB (3D bis ~110 KB; Gitter grob halten).
4. Im MDX einbinden: `:::abbildung{bild="<name>"}` + ein Satz Unterschrift +
   `:::`, auf OBERSTER Ebene direkt vor dem Block, zu dem es gehört (in
   `:::vertiefung` u. ä. nur mit `{breit}`, sonst davor). Im Text einen
   kurzen Verweis `(@abb:<name>)` an die passende Stelle setzen; sonst den
   Text NICHT umschreiben.
5. Jede Zahl im Bild, die nicht wörtlich im Text steht, im Prüfskript
   `scripts/verify/FIG/<gruppe>.mjs` nachrechnen (Muster: pilot-randbilder.mjs;
   assert, `node` ausführbar, endet mit „FIG/<gruppe>: ok"). Dort auch: SVG
   existiert, keine ids, aria-label ≥ 20 Zeichen.

**Verboten:** git (kein stash/checkout/reset/commit), `npm run build`,
`npm run typecheck:mdx`, `npm run test:mdx`, `node scripts/gen-numbers.mjs`
(das macht der Orchestrator am Ende für alle), Dateien anderer Kapitel,
`lib.mjs`, `remark-fmm.mjs`, CSS.

**Bericht (letzte Nachricht):** je Bild Name, Stelle (Datei:Zeile), Lage,
Unterschrift, Verweis gesetzt ja/nein, SVG-Größe; ausgelassene Kandidaten
mit Grund; Wünsche an `lib.mjs`; alles, was du nicht prüfen konntest.
