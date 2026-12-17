# Inventar statische Abbildungen – Gruppe a (Kap. 1 bis 4)

Gelesen: alle `.mdx` von `01-intro`, `02-algos`, `03-matrix-spur-norm`, `04-fehler`.
Zeilenangaben beziehen sich auf die jeweilige Datei. Wo eine Zahl nicht im Text
steht, sondern von mir nachgerechnet wurde, ist das vermerkt. Gesamt: 11 hoch,
9 mittel.

Querverbindungen zwischen Kandidaten (jeweils ein Bild, an anderer Stelle per
`@abb:` wieder aufgerufen):

- 3.3 „Operatornorm als Ellipse" trägt auch 3.4 (Singulärwerte als Halbachsen).
- 4.2 „fast parallele Geraden" ist das Bild, auf das 1.1 vorwärts verweisen kann.
- 4.1 „Fehlerzerlegung als Schema" wird von 4.2 und 4.3 (Intro-Absätze) und 2.1
  (Algorithmus-Kette) wieder aufgegriffen.

---

## Kapitel 2

### 2.1 – Algorithmus als Kette elementarer Schritte   [Nutzen: mittel]
- Stelle: `src/chapters/02-algos/S21.mdx:208` – vor „Der Algorithmus ist also eine Verkettung endlich vieler elementarer Rechenschritte …" (direkt nach `:::definition[#algorithmus]`, Zeile 202)
- Lage: breit        Typ: Diagramm
- Zeigt: Kästen-und-Pfeile-Zeile: Input $\bx$ → $\wt{f}_1$ → $\wt{f}_2$ → … → $\wt{f}_s$ → Ergebnis $\wt{f}(\bx)$, mit Klammer darüber „$\wt{f} = \wt{f}_s \circ \cdots \circ \wt{f}_1$". Darunter ein einzelner gestrichelter Pfeil von $\bx$ zu $f(\bx)$ (das Problem), mit einer kleinen Lücke zwischen $f(\bx)$ und $\wt{f}(\bx)$ („nur ein Versuch"). Farben: keine im Text für diese Stelle; $\wt{f}$-Kette blau, $f$ grün (frei gewählt, passend zu den Rollen „fehlerhafter Wert = blau / tatsächlicher Wert = grün" in 4.1).
- Warum: Die Definition ist abstrakt ($\wt{f}_s \circ \cdots \circ \wt{f}_1$); das Bild trennt Problem $f$ (eine Abbildung) von Algorithmus $\wt{f}$ (viele Teilschritte) und macht die Tilde als „Versuch" sichtbar. Beugt der Verwechslung „Problem = Algorithmus" vor.
- Bildunterschrift (Vorschlag): Das Problem $f$ ist eine Abbildung, der Algorithmus $\wt{f}$ ein Weg aus endlich vielen Teilschritten, der $f(\bx)$ nur zu erreichen versucht.
- Verweis im Text (Vorschlag): „Der Algorithmus ist also eine Verkettung endlich vieler elementarer Rechenschritte (@abb:algorithmus-kette)".
- Widget in der Nähe: nein

### 2.3 – Matrix-Vektor-Produkt: Zeile mal Vektor   [Nutzen: mittel]
- Stelle: `src/chapters/02-algos/S23.mdx:37` – vor `:::beispiel[#matrix-vektor-multiplikation]`
- Lage: rand        Typ: Matrixschema
- Zeigt: Die drei Objekte des Beispiels als Rechteckschema: $\bA \in \R^{3 \times 2}$ rot mit Einträgen 1 2 / 3 4 / 5 6, $\bx = (7; 8)$ blau, $\by$ grün mit 23, 53, 83 (letzter Wert $5\cdot7+6\cdot8$ nachgerechnet, im Text vor Zeile 49 abgeschnitten gelesen; vor dem Zeichnen am Quelltext prüfen). Erste Zeile von $\bA$ und $\bx$ hervorgehoben, Pfeil zu $y_1$. Randbeschriftung der Formate $3 \times 2$, $2 \times 1$, $3 \times 1$. Farben wie im Text: `\cbred{A}`, `\cblue{x}`, `\cbgreen{y}`.
- Warum: Der Aufwand $n(2d-1)$ ist die Zahl der Zeile-mal-Spalte-Schritte; das Bild zeigt, woher $n$ Skalarprodukte der Länge $d$ kommen, und dass das Format ($n$, $d$) die Aufwandsformel liest.
- Bildunterschrift (Vorschlag): Jede Komponente von $\by$ ist das Skalarprodukt einer Zeile von $\bA$ mit $\bx$: hier drei Skalarprodukte der Länge 2.
- Verweis im Text (Vorschlag): „Jede Komponente von $\by$ ist das Skalarprodukt einer Zeile von $\bA$ mit $\bx$ (@abb:matvec-schema):"
- Widget in der Nähe: ja, `S23FlopWidget` (Zeile 96) – zählt FLOPs für wählbare $n, d, m$, zeigt aber nicht das Zeile-mal-Vektor-Muster des $3 \times 2$-Beispiels; deshalb Bild, nachrangig.

### 2.3 – Konstanten: wo sich $1000n + 10\,000$ und $n^2$ kreuzen   [Nutzen: mittel]
- Stelle: `src/chapters/02-algos/S23.mdx:268` – vor `:::bemerkung[#vorsicht-konstanten]`
- Lage: rand        Typ: Funktionsgraph
- Zeigt: Zwei Kurven über $n \in [0,\ 1200]$ (frei gewählt): Gerade $1000n + 10\,000$ (blau) und Parabel $n^2$ (rot). Kreuzung bei $n \approx 1010$ markiert (Text: $500 + \sqrt{260\,000} \approx 1009{,}9$; Selbsttest sagt 1010). Schraffiert der Bereich links davon: „$O(n^2)$ ist hier billiger". Bei $n = 100$ die beiden Werte 110 000 und 10 000 als zwei Punkte (Zahlen aus dem Text).
- Warum: „$O(n)$ ist besser als $O(n^2)$ nur für große $n$" ist als Satz leicht gelernt und schwer geglaubt; das Bild zeigt eine Kreuzung weit rechts (erst bei ~1000), also dass „hinreichend groß" tausend heißen kann.
- Bildunterschrift (Vorschlag): Der $O(n)$-Algorithmus $1000n + 10\,000$ ist erst ab $n \approx 1010$ billiger als $n^2$; links davon gewinnt der quadratische.
- Verweis im Text (Vorschlag): am Ende der Bemerkung „… nicht, wer bei *unserem konkreten* Problem gewinnt (@abb:konstanten-kreuzung)."
- Widget in der Nähe: ja, `S23WachstumsBild` (Zeile 266) – zeigt $n$, $n^2$, $2^n$ ohne Vorfaktoren, nicht die Kreuzung mit Vorfaktor; deshalb Bild.

### 2.4 – Quotient $a_n / b_n$: klein-o, groß-O, „nicht O"   [Nutzen: hoch]
- Stelle: `src/chapters/02-algos/S24.mdx:38` – vor „Anschaulich heißt das:" (nach `:::definition[#landau-symbole]`, Zeile 18 bis 36)
- Lage: breit        Typ: Funktionsgraph (4 kleine Tafeln nebeneinander, `bild="a b c d"` oder ein Bild mit vier Panels)
- Zeigt: Der Quotient über $n = 1, \dots, 40$ (frei gewählt) in vier Tafeln, jeweils mit gestricheltem Grenzwert bzw. Schranke:
  1. $(3n^2 + 5n)/n^2 \to 3$ (Beispiel (a), Zeile 68; „Limes 3, also $O$"),
  2. $5n / n^2 = 5/n \to 0$ (Beispiel (b); „klein-o"),
  3. $(2 + (-1)^n)\,n / n$ springt zwischen 1 und 3, kein Grenzwert, aber beschränkt durch $C = 3$ (Zeile 49 bis 53; „groß-O ohne Grenzwert", daher limsup),
  4. $n^2 / n = n$ wächst über jede Schranke (Beispiel (c); „nicht $O$").
  Rot für $a_n$-Quotient wie im Text (`\cred` verfolgt $a_n$, `\cblue` $b_n$): die Kurve rot, eine eventuelle Schranke grau gestrichelt.
- Warum: Alle drei Begriffe haben dieselbe Form (Quotient), unterscheiden sich aber im Verhalten für $n \to \infty$. Erst das Bild zeigt, warum Groß-O den lim sup braucht (Tafel 3) und was „höchstens so schnell" von „langsamer" und von „schneller" trennt. Das ist der Hinweis aus dem Didaktik-Durchgang (Befund 5).
- Bildunterschrift (Vorschlag): Der Quotient $a_n / b_n$ in vier Fällen: Grenzwert $3$ ($O$), Grenzwert $0$ ($o$), beschränkt ohne Grenzwert ($O$, aber nicht $o$) und unbeschränkt (nicht $O$).
- Verweis im Text (Vorschlag): am Anfang von „Anschaulich heißt das:" – „Vier Beispielfolgen zeigt @abb:landau-quotient." und bei der Oszillation „… und hat keinen Grenzwert (Tafel 3 in @abb:landau-quotient)".
- Widget in der Nähe: ja, `S24WachstumWidget` (Zeile 289) – zeigt Wachstumsraten und Vorfaktor-Schwellen, nicht den Quotienten; kein Ersatz.

Sonst in Kap. 2 ohne Befund: 2.2 (Fibonacci: Rechenschritt-Tafel ist durchgerechnet, Aufrufbaum und Stepper sind Widgets), 2.5 (`S25Aufrufbaum` und `S25FibVergleichWidget` decken die Bilder ab), 2.6 (Übungsempfehlungen).

---

## Kapitel 3

### 3.2 – Vektorisierung: Spalten stapeln   [Nutzen: mittel]
- Stelle: `src/chapters/03-matrix-spur-norm/S32.mdx:77` (Datei-Zeile; im zusammengesetzten Lesedurchlauf Zeile 388) – nach `:::definition[#matrixnormen-vektorisierung]`, vor „Weil $\vec$ die Einträge nur umsortiert"
- Lage: rand        Typ: Matrixschema
- Zeigt: $\bA = \bigl(\begin{smallmatrix} 1 & -2 \\ 3 & 4 \end{smallmatrix}\bigr)$ (die Matrix, die der Text in Bemerkung 3.1.9 und im Beispiel Vektorisierungsnormen benutzt) links, rechts der Spaltenvektor $\vec(\bA) = (1, 3, -2, 4)^\top$. Die erste Spalte (1, 3) blau, die zweite (-2, 4) orange, mit Pfeil „Spalte für Spalte". Unter dem Vektor die drei Normwerte als Rückgriff: $\sqrt{30}$, $10$, $4$ (Text, Beispiel Vektorisierungsnormen).
- Warum: Spaltenweise statt zeilenweise ist die übliche Fehlerquelle (R/Fortran gegen Python); das Bild legt die Reihenfolge fest. Für die Normen selbst ist sie egal, für `vec` als Operator nicht.
- Bildunterschrift (Vorschlag): $\vec(\bA)$ stapelt die Spalten von $\bA$ untereinander, hier $\vec(\bA) = (1, 3, -2, 4)^\top$.
- Verweis im Text (Vorschlag): in der Definition „stapelt ihre Spalten zu einem Vektor der Länge $mn$ (@abb:vektorisierung)".
- Widget in der Nähe: nein (das Widget `S32VecNormWidget` folgt erst nach dem Beispiel und tauscht Einträge).

### 3.2 – Gleiche Frobenius-Norm, drei verschiedene Abbildungen   [Nutzen: hoch]
- Stelle: `src/chapters/03-matrix-spur-norm/S32.mdx:201` (Datei-Zeile; zusammengesetzter Durchlauf Zeile 512) – vor `:::beispiel[#gleiche-frobenius-norm-voellig]`
- Lage: breit        Typ: 2D-Skizze (drei Tafeln nebeneinander)
- Zeigt: Je eine Tafel $\R^2$ mit Einheitsquadrat (Ecken $e_1$, $e_2$ eingezeichnet) und seinem Bild:
  - $\cred{\bA_1} = \bI$: Quadrat unverändert, $\bx = (1,0)^\top$ bleibt $(1,0)^\top$ (rot),
  - $\cblue{\bA_2}$ = Vertauschung: Quadrat auf sich selbst gespiegelt an der Winkelhalbierenden $x_2 = x_1$ (gestrichelt eingezeichnet), $e_1 \mapsto e_2$ (blau),
  - $\cgreen{\bA_3} = \operatorname{diag}(\sqrt{2}, 0)$: Quadrat kollabiert zur Strecke von $(0,0)$ bis $(\sqrt{2}, 0)$ auf der $x_1$-Achse, $e_1 \mapsto (\sqrt{2}, 0)^\top$ (grün).
  Unter jeder Tafel: $\|\bA_i\|_F = \sqrt{2}$. Farben wie im Beispiel (rot, blau, grün).
- Warum: Der Satz „Frobenius-Norm kann die Abbildungen nicht auseinanderhalten" ist hier nur durch die drei Bilder wirklich einsichtig: zwei längentreue Abbildungen (davon eine Spiegelung) gegen eine, die eine Dimension auslöscht. Der Text beschreibt Spiegelung und Auslöschung in Worten („Spiegelung an der Winkelhalbierenden", „bildet die ganze Ebene auf die $x_1$-Achse ab").
- Bildunterschrift (Vorschlag): Alle drei Matrizen haben $\|\cdot\|_F = \sqrt{2}$: $\bA_1$ lässt das Quadrat unverändert, $\bA_2$ spiegelt es an der Winkelhalbierenden, $\bA_3$ drückt es auf eine Strecke zusammen.
- Verweis im Text (Vorschlag): „Als Abbildungen sind sie sehr verschieden (@abb:gleiche-frobenius-norm). Verfolgen wir den Vektor …"
- Widget in der Nähe: ja, `S32VecNormWidget` (Zeile 490) – tauscht Einträge einer Matrix durch (andere Matrizen, aus der Identität wird eine singuläre Matrix), zeigt aber nicht diese drei Matrizen als Abbildungen des Quadrats; deshalb Bild.

### 3.3 – Einheitskreis wird zur Ellipse: $\bD = \operatorname{diag}(3, 1)$   [Nutzen: hoch]
- Stelle: `src/chapters/03-matrix-spur-norm/S33.mdx:57` – vor „Geometrisch: In der euklidischen Norm ($p = 2$) bilden die Einheitsvektoren …"
- Lage: rand        Typ: 2D-Skizze (zwei kleine Tafeln: Urbild- und Bildraum, oder eine Tafel mit beiden Figuren)
- Zeigt: Einheitskreis (Radius 1) und seine Bildellipse mit Halbachsen 3 (entlang $x_1$) und 1 (entlang $x_2$), zum Beispiel mit dem Punkt $\bx = \be_1$ und seinem Bild $3\be_1$ als längstem Pfeil, beschriftet $\|\bD\|_2 = 3$. Die kurze Halbachse (Länge 1) beschriftet „schwächste Streckung".
- Warum: Diese Stelle behauptet in drei Zeilen „Einheitskreis wird zur Ellipse, die Operatornorm ist die längste Halbachse"; das Bild macht den einfachsten Fall (achsenparallel, $\bx^* = \be_1$) sichtbar, bevor das Widget die schiefen Fälle zeigt. Der Didaktik-Durchgang schlug genau diese Brücke als Widget-Voreinstellung vor; ein statisches Bild leistet sie auch im PDF.
- Bildunterschrift (Vorschlag): Die Matrix $\bD = \operatorname{diag}(3, 1)$ bildet den Einheitskreis auf eine Ellipse mit Halbachsen $3$ und $1$ ab; die Operatornorm $\|\bD\|_2 = 3$ ist die längste Halbachse.
- Verweis im Text (Vorschlag): „Sein Bild unter einer $2 \times 2$-Matrix ist eine Ellipse (bei $\bD$: Halbachsen $3$ und $1$, @abb:einheitskreis-ellipse)".
- Widget in der Nähe: ja, `S33OperatornormWidget` (Zeile 104) – kein Preset für $\operatorname{diag}(3,1)$ (nur schiefe Fälle), startet also in einem anderen Zustand; das Bild legt die einfache Grundlage vorher.

### 3.3 – Bildellipse, Singulärwerte und $\bx^*$ für $\bA = \bigl(\begin{smallmatrix} 2 & 1 \\ 0 & 1 \end{smallmatrix}\bigr)$   [Nutzen: mittel]
- Stelle: `src/chapters/03-matrix-spur-norm/S33.mdx:62` – am Ende von `:::beispiel[#visualisierung]` (nach Zeile 96), oder vor dem Kasten; dasselbe Bild wird in 3.4 (`S34.mdx:143`, `:::beispiel[#beispiel-3-4-6]`) und 3.5 (`S35.mdx:365`) per `@abb:` wieder verwendet.
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Einheitskreis und Bildellipse von $\bA$ mit den Halbachsen $\sigma_1 \approx 2{,}288$ (orange, wie `\corange{\lambda_{\max}}` im Text) und $\sigma_2 \approx 0{,}874$. Die Richtung $\bx^*$ des Maximums im Urbild (Eigenvektor von $\bA^\top\bA$, $\approx (0{,}85;\ 0{,}53)$, nachgerechnet, nicht im Text) mit ihrem Bild $\bA\bx^*$ als längster Pfeil. Beschriftet: $\|\bA\|_2 = \sigma_1 \approx 2{,}29$.
- Warum: Verbindet drei Stellen des Kapitels (Beispiel Visualisierung, Schatten-Beispiel, Kondition) mit einem einzigen Bild: Operatornorm = $\sigma_1$ = lange Halbachse; $\sigma_2$ = kurze Halbachse; $\kappa_2 = \sigma_1/\sigma_2$ (Verhältnis lang zu kurz).
- Bildunterschrift (Vorschlag): Der Einheitskreis wird von $\bA$ zur Ellipse mit Halbachsen $\sigma_1 \approx 2{,}29$ und $\sigma_2 \approx 0{,}87$; die Spektralnorm ist die lange Halbachse.
- Verweis im Text (Vorschlag): im Beispiel „… kürzeste Halbachse der Bildellipse (@abb:ellipse-a)"; in 3.4 bei der Berechnung der drei Schattennormen; in 3.5 bei „Die Bildellipse ist gut zweieinhalbmal so lang wie breit".
- Widget in der Nähe: ja, `S33OperatornormWidget` direkt folgend – zeigt dieselbe Matrix (Voreinstellung „schiefe Streckung", dazu der Selbsttest mit „zehnfach"), deshalb nur mittel; Bild bleibt nützlich für das PDF und als Wiederverwendung in 3.4/3.5.

### 3.3 – Spalten- und Zeilensummennorm: Bild der Einheitskugel ist ein Parallelogramm   [Nutzen: hoch]
- Stelle: `src/chapters/03-matrix-spur-norm/S33.mdx:333` – nach `:::beispiel[#beispiel-3-3-8]` (Zeile 366 bis 369), oder breit vor dem Beweis der Spaltensummenformel (Zeile 155)
- Lage: breit        Typ: 2D-Skizze (zwei Tafeln, `bild="a b"`)
- Zeigt: Matrix des Beispiels $\bA = \bigl(\begin{smallmatrix} 2 & 1 \\ 0 & 3 \end{smallmatrix}\bigr)$.
  - Tafel 1 (1-Norm): Einheitsraute mit Ecken $\pm\be_1, \pm\be_2$ und ihr Bild, ein Parallelogramm mit Ecken $\pm(2,0)^\top$ (Spalte 1, grün) und $\pm(1,3)^\top$ (Spalte 2, blau). Die 1-Normen der Ecken $2$ und $4$; der Maximalwert $\|\bA\|_1 = 4$ an der blauen Ecke.
  - Tafel 2 ($\infty$-Norm): Einheitsquadrat mit Ecken $(\pm1, \pm1)$ und Bild: Parallelogramm mit Ecken $\pm(3,3)^\top$ und $\pm(1,-3)^\top$ (nachgerechnet). $\infty$-Normen beider Ecken $3$, deshalb $\|\bA\|_\infty = 3$, beide Zeilen (rot, violett) erreichen die 3.
  Farben aus dem Beispiel: Spalte 1 grün, Spalte 2 blau, Zeile 1 rot, Zeile 2 violett.
- Warum: Der Text sagt „Warum Spalten? $\bA\bx$ mischt die Spalten …" und „$1$ steht senkrecht wie eine Spalte". Das Bild zeigt es: Bei der 1-Norm liegt das Maximum an einer Ecke der Raute, und eine Ecke $\be_j$ wird auf die $j$-te Spalte abgebildet. Bei $\infty$ sind es die Quadratecken. Es beugt dem Auswendiglernen „Spalten = 1, Zeilen = $\infty$" vor.
- Bildunterschrift (Vorschlag): Das Bild der $1$-Einheitskugel ist ein Parallelogramm, dessen Ecken die Spalten von $\bA$ sind: Die Norm ist die größte Spaltensumme. Für die $\infty$-Kugel (Quadrat) liefern die Ecken die Zeilensummen.
- Verweis im Text (Vorschlag): bei „Warum Spalten?" (Zeile 146): „… wenn alles Gewicht auf der Spalte mit der größten Betragssumme liegt (@abb:operatornormen-parallelogramm)."
- Widget in der Nähe: nein (das Operatornorm-Widget betrachtet nur die 2-Norm).

Kein Kandidat in 3.1 (Spur: Diagonale grün markiert und Hutmatrix-Beispiel sind algebraisch; Spuren-Widget `S31SpurWidget` zeigt die Eigenwerte), 3.4 (nur Verweis auf das Ellipsenbild aus 3.3; `S34SchattenWidget` zeigt die Drehinvarianz), 3.6 (Tabelle, Übersicht).

### 3.5 – Normenäquivalenz: Einheitskugeln liegen ineinander   [Nutzen: hoch]
- Stelle: `src/chapters/03-matrix-spur-norm/S35.mdx:13` – vor „Auf $\R^n$ sind alle Vektornormen äquivalent …" (Zeilen 13 bis 15)
- Lage: rand        Typ: 2D-Skizze
- Zeigt: In der Ebene drei verschachtelte Figuren: Einheitskreis $\{\|\bx\|_2 \le 1\}$ (blau); er liegt im Quadrat $\{\|\bx\|_\infty \le 1\}$ (Kantenlänge 2), und der Kreis mit Radius $\sqrt{2}$ umschließt dieses Quadrat. Beschriftet: $\|\bx\|_\infty \le \|\bx\|_2 \le \sqrt{2}\,\|\bx\|_\infty$. Die Ecke $(1,1)$ markiert: dort $\|\cdot\|_2 = \sqrt{2}$ (die Gleichheitsstelle der rechten Ungleichung).
- Warum: „Äquivalent" heißt geometrisch: man kann eine Kugel zwischen zwei skalierte Kugeln der anderen Norm einsperren. Daraus folgt direkt, dass Konvergenz in einer Norm Konvergenz in jeder bedeutet. Der Text gibt nur die Ungleichung.
- Bildunterschrift (Vorschlag): Normenäquivalenz geometrisch: Der $2$-Einheitskreis liegt im $\infty$-Einheitsquadrat, und dieses liegt im Kreis mit Radius $\sqrt{2}$.
- Verweis im Text (Vorschlag): „… zum Beispiel $\|\bx\|_\infty \le \|\bx\|_2 \le \sqrt{n}\,\|\bx\|_\infty$ (@abb:norm-aequivalenz)."
- Widget in der Nähe: ja, `S35AequivalenzWidget` (Zeile 114) – zeigt die $\sigma$-Ebene für Spektral- gegen Frobenius-Norm; `S32NormBallWidget` zeigt die Kugeln einzeln und ohne Verschachtelung. Keines zeigt die Verschachtelung; deshalb Bild.

### 3.5 – Äquivalenz ist nicht Gleichheit: $\bI_2$ gegen $\operatorname{diag}(1{,}2;\ 0)$   [Nutzen: mittel]
- Stelle: `src/chapters/03-matrix-spur-norm/S35.mdx:92` – in `:::bemerkung[#aequivalenz-ist-nicht-gleichheit]`, nach der Matrixdefinition (Zeile 98)
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Zwei Bilder des Einheitskreises: unter $\bA = \bI_2$ der Kreis mit Radius 1, unter $\bB = \operatorname{diag}(1{,}2;\ 0)$ die Strecke $[-1{,}2;\ 1{,}2]$ auf der $x_1$-Achse. Daneben die beiden Normpaare: Spektral $1 < 1{,}2$, Frobenius $\sqrt{2} > 1{,}2$ (Zahlen aus dem Text).
- Warum: Dass zwei Normen dieselben Matrizen verschieden ordnen, ist die Aussage der Bemerkung; im Bild sieht man, warum: $\bB$ streckt in einer Richtung stärker, $\bA$ in allen Richtungen ein wenig („Gesamtmasse" gegen maximale Streckung).
- Bildunterschrift (Vorschlag): $\bI_2$ lässt den Einheitskreis stehen, $\bB$ drückt ihn auf eine Strecke der Länge $2{,}4$: Spektralnorm und Frobenius-Norm ordnen die beiden Matrizen verschieden.
- Verweis im Text (Vorschlag): „Betrachten wir $\bA = \bI_2$ und $\bB$ … (@abb:aequivalenz-ordnung)."
- Widget in der Nähe: nein

### 3.5 – Konditionszahl als „lang durch breit": zwei Ellipsen   [Nutzen: hoch]
- Stelle: `src/chapters/03-matrix-spur-norm/S35.mdx:365` – vor „Für die Matrix aus @beispiel:beispiel-3-4-6 ist $\kappa_2(\bA) = 2{,}288 / 0{,}874 \approx 2{,}62$ …"
- Lage: breit        Typ: 2D-Skizze (zwei Tafeln, `bild="a b"`)
- Zeigt: Bildellipse des Einheitskreises unter (a) $\bA = \bigl(\begin{smallmatrix} 2 & 1 \\ 0 & 1 \end{smallmatrix}\bigr)$ mit Halbachsen $2{,}288$ und $0{,}874$ ($\kappa_2 \approx 2{,}62$) und unter (b) $\bigl(\begin{smallmatrix} 1 & 1 \\ 1 & 1{,}01 \end{smallmatrix}\bigr)$ mit Halbachsen $\approx 2{,}005$ und $\approx 0{,}005$ (nachgerechnet; Verhältnis $\approx 402$ wie im Text), also fast ein Strich entlang der Diagonale. Beide im gleichen Maßstab, Einheitskreis gestrichelt zum Vergleich, lange und kurze Halbachse mit $\sigma_1, \sigma_2$ beschriftet.
- Warum: Der Text sagt „Die Bildellipse ist gut zweieinhalbmal so lang wie breit" und „Ihre Ellipse ist fast ein Strich": zwei Lageangaben in Worten, die ein Bild sofort trägt. Der Didaktik-Durchgang nannte genau diese Lücke („Konditionszahl als Länge durch Breite der Bildellipse hat kein eigenes Bild"). Das Bild trägt zugleich die Brücke zu Kap. 4 (kleine Störung, große Wirkung) und zur Warnung „fast kollineare Kovariablen".
- Bildunterschrift (Vorschlag): Die Bildellipse des Einheitskreises: für $\bA$ mit $\kappa_2 \approx 2{,}6$ kompakt, für die Matrix mit fast parallelen Spalten ($\kappa_2 \approx 402$) fast ein Strich.
- Verweis im Text (Vorschlag): „… ist $\kappa_2(\bA) = 2{,}288 / 0{,}874 \approx 2{,}62$ (@abb:kondition-ellipsen)" und in 4.2 bei der Rückkopplung.
- Widget in der Nähe: nein in 3.5; das Widget in 3.3 (`S33OperatornormWidget`) zeigt $\kappa_2$ nur im Verdikt für singuläre Fälle.

---

## Kapitel 4

### 4.1 – Fehlerzerlegung als Schema   [Nutzen: hoch]
- Stelle: `src/chapters/04-fehler/S41.mdx:219` – vor „*Woher* kommt der Fehler in einem berechneten Ergebnis?" oder nach der Zerlegungsgleichung (Zeile 244 bis 246)
- Lage: breit        Typ: Diagramm
- Zeigt: Viereck-Schema: oben links $\bx$, oben rechts $f(\bx)$ (grün, „tatsächlicher Wert"); unten links $\wt{\bx}$, unten rechts zwei Punkte: $f(\wt{\bx})$ (Zwischenwert) und $\wt{f}(\wt{\bx})$ (blau, „fehlerhafter Wert"). Pfeile: $f$ horizontal oben und von $\wt{\bx}$ nach $f(\wt{\bx})$; $\wt{f}$ von $\wt{\bx}$ nach $\wt{f}(\wt{\bx})$; senkrechte Klammern an den Ausgängen: $f(\wt{\bx}) - f(\bx)$ orange (Folgefehler, Inputfehler, „Kondition"), $\wt{f}(\wt{\bx}) - f(\wt{\bx})$ rot (Fehler im Algorithmus, „Stabilität"), die große Klammer $\wt{f}(\wt{\bx}) - f(\bx)$ violett (Gesamtfehler). Farben genau wie in Gleichung @eq:eq-4-1-1 (purple, red, orange).
- Warum: Die Zerlegung ist das tragende Schema der zwei folgenden Abschnitte; als Gleichung mit drei Unterklammern ist es schwer zu lesen. Das Bild zeigt, dass beide Anteile verschiedene Paare vergleichen (selber Input, verschiedene Funktion / selbe Funktion, verschiedene Inputs). Es ist das einzige Bild, das sowohl Kondition als auch Stabilität einordnet.
- Bildunterschrift (Vorschlag): Der Gesamtfehler zerfällt in den Fehler des Algorithmus am selben Input (rot) und den Folgefehler des Inputs im idealen Problem (orange).
- Verweis im Text (Vorschlag): „… zerfällt der Gesamtfehler exakt in diese zwei Anteile (@abb:fehlerzerlegung):" und aus dem Intro von 4.2 und 4.3 zurück.
- Widget in der Nähe: ja, `FehlerzerlegungExplorer` (Zeile 313) – zeigt die Zahlenwerte für das $e^\pi$-Beispiel, nicht das allgemeine Schema.

### 4.1 – Das $e^\pi$-Beispiel als Graph: Algorithmus- gegen Folgefehler   [Nutzen: hoch]
- Stelle: `src/chapters/04-fehler/S41.mdx:261` – vor `:::beispiel[#fehlerzerlegung-berechnung-von-e]`
- Lage: rand (oder breit, wenn die Beschriftungen dichter werden)        Typ: Funktionsgraph
- Zeigt: Graph von $f(x) = e^x$ (grün) und der abgebrochenen Reihe $\wt{f}(x) = 1 + x + x^2/2$ (blau) für $x \in [0, 3{,}5]$ (frei gewählt). An $x = 3$ ($=\wt{\pi}$) und $x = \pi$ senkrechte Hilfslinien. Punkte: $\wt{f}(3) = 8{,}5$ (blau), $f(3) \approx 20{,}086$ (grün), $f(\pi) \approx 23{,}141$ (grün). Senkrechte Klammer bei $x = 3$ zwischen $\wt{f}(3)$ und $f(3)$ in Rot ($-11{,}586$, Algorithmusfehler), waagrechter Sprung von $f(3)$ zu $f(\pi)$ in Orange ($-3{,}055$, Folgefehler); Gesamtfehler $-14{,}641$ violett.
- Warum: Zeigt, *welcher* Anteil dominiert und warum der Algorithmusfehler größer ist als der Folgefehler: die Kurven laufen bei $x = 3$ weit auseinander, während $e^3$ und $e^\pi$ vergleichsweise nahe liegen. Der Text beschreibt das als Zahlen; im Bild liest man es ab.
- Bildunterschrift (Vorschlag): Bei $\wt{\pi} = 3$ liegt die abgebrochene Reihe (blau) weit unter $e^x$ (grün): Der Algorithmusfehler (rot) ist größer als der Folgefehler durch den Input (orange).
- Verweis im Text (Vorschlag): „Beide Anteile sind hier negativ (@abb:exp-pi-fehler): …"
- Widget in der Nähe: ja, `FehlerzerlegungExplorer` (Zeile 313) – zeigt dieselbe Rechnung für wählbares $N$ und Inputgenauigkeit, aber nicht den Graphen mit den Klammern an den Punkten $x=3$ und $x=\pi$ (laut Text zeigt es Zahlen/Fehleranteile; Widget-Inhalt nicht geprüft); trotzdem Bild, weil es im PDF und für den Startzustand $N = 2$, $\wt{\pi} = 3$ trägt.

### 4.2 – Plausible Inputs $E$ und ihr Bild $R = f(E)$   [Nutzen: hoch]
- Stelle: `src/chapters/04-fehler/S42.mdx:21` – vor „Wie stark sich solche Inputfehler im Ergebnis niederschlagen, ist eine Eigenschaft des *Problems* …"
- Lage: breit        Typ: Diagramm (zwei Paare Mengen)
- Zeigt: Links eine kleine Kreisscheibe $E$ um $\bx$ (Radius $\delta\|\bx\|$), Pfeil mit „$f$", rechts das Bild $R = f(E)$. Zwei Zeilen: obere Zeile gut konditioniert, $R$ eine ähnlich kleine Scheibe um $f(\bx)$; untere Zeile schlecht konditioniert, $R$ eine lange schmale Ellipse. In der unteren Zeile ein Punkt $\wt{\bx} \in E$ und sein Bild mit „Der Algorithmus sieht nur $\wt{\bx}$".
- Warum: Der Absatz führt die Kondition über zwei Mengen ein, die man sich nur vorstellen kann; die Aussage „kein Algorithmus kann das reparieren, er sieht nur $\wt{\bx}$" lässt sich nur am Bild der Menge ablesen. Zugleich die Vorstufe zum Ellipsen-Bild der Matrix-Kondition (3.5).
- Bildunterschrift (Vorschlag): Alle Inputs in $E$ sind plausibel; ist ihr Bild $R = f(E)$ groß gegen $E$ (unten), ist das Problem schlecht konditioniert.
- Verweis im Text (Vorschlag): „Ist $R$ *groß* im Vergleich zu $E$ (@abb:kondition-mengen), macht $f$ aus kleinen Eingabestörungen große Ergebnisänderungen."
- Widget in der Nähe: ja, `LgsKonditionWidget` (Zeile 392, fast 400 Zeilen später) – zeigt Kreis und Ellipse nur für lineare Systeme; das Bild trägt die allgemeine Idee vorher.

### 4.2 – Kehrwert nahe Null: Graph von $1/x$ mit Inputintervall   [Nutzen: mittel]
- Stelle: `src/chapters/04-fehler/S42.mdx:40` – vor `:::beispiel[#kehrwert-nahe-null]` (oder im Beispiel nach der Intervallangabe)
- Lage: rand        Typ: Funktionsgraph
- Zeigt: Hyperbel $f(x) = 1/x$ für $x > 0$, mit $x = 10^{-17}$ als Einheit (Achsenbeschriftung $1\cdot x$, $2 \cdot x$, …, schematisch). Auf der $x$-Achse das Intervall $(0,\ 2x)$ als Balken (rot, die Störung $\eps \in (-x, x)$), nach oben projiziert auf die $y$-Achse: Bild $(\tfrac{1}{2}f(x), \infty)$. Punkt $(x, f(x) = 10^{17})$ markiert, Pfeil „ins Unendliche" bei $\wt{x} \to 0$.
- Warum: „Der Output kann um Größenordnungen abweichen" ist im Bild ein Intervall, das an die Polstelle stößt. Zeigt, warum die Störung relativ zu $x$ (100 %) nicht klein ist.
- Bildunterschrift (Vorschlag): Eine Störung $\eps \in (-10^{-17}, 10^{-17})$ lässt $\wt{x}$ das Intervall $(0, 2 \cdot 10^{-17})$ durchlaufen; das Bild unter $1/x$ reicht bis ins Unendliche.
- Verweis im Text (Vorschlag): „Dann durchläuft $\wt{x}$ das Intervall $(0, 2\cdot 10^{-17})$ (@abb:kehrwert-hyperbel) und damit …"
- Widget in der Nähe: ja, `KehrwertWidget` (Zeile 77) – zeigt Input- und Outputbalken für $x \in [0{,}1;\ 2{,}8]$ (laut Didaktik-Bericht), also eine andere Skala als das Beispiel; das Bild zeigt den Fall des Textes, dazu mittel.

### 4.2 – Kondition und Ableitung: $\kappa_{abs} = |f'(x)|$ als Verstärkung   [Nutzen: mittel]
- Stelle: `src/chapters/04-fehler/S42.mdx:152` – vor „Wie berechnen wir Konditionszahlen konkret?" / vor `:::satz[#kondition-differenzierbarer-funktionen]`
- Lage: rand        Typ: Funktionsgraph
- Zeigt: Graph einer glatten Funktion $f$ (frei gewählt, z. B. eine Kurve mit steilem und flachem Abschnitt) mit zwei Stellen: $x_1$ (flach, kleine Steigung) und $x_2$ (steil). Je eine kleine Störung $h$ auf der $x$-Achse (gleich breit, rot) und das zugehörige Stück $f(x+h) - f(x)$ auf der $y$-Achse (grün): schmal bei $x_1$, breit bei $x_2$. Tangenten eingezeichnet, Steigungen $|f'(x_1)|$ und $|f'(x_2)|$.
- Warum: Die Konditionszahl als „Betrag der Ableitung" ist der einzige Punkt dieses Absatzes; das Bild zeigt den lokalen Verstärkungsfaktor als Verhältnis der beiden Balken und dass er von der Stelle abhängt (Bemerkung „Konditionszahlen sind lokale Größen").
- Bildunterschrift (Vorschlag): Dieselbe kleine Störung $h$ (rot) wirkt dort stark, wo $f$ steil ist (rechts), und kaum, wo $f$ flach ist (links): $\kappa_{abs} = |f'(x)|$.
- Verweis im Text (Vorschlag): „Er *ist* der lokale Verstärkungsfaktor für kleine Inputfehler (@abb:kondition-ableitung)."
- Widget in der Nähe: nein

### 4.2 – Beispiel „Kleine Störung, große Wirkung": die fast parallelen Geraden   [Nutzen: hoch]
- Stelle: `src/chapters/04-fehler/S42.mdx:287` – vor `:::beispiel[#lgs-kleine-stoerung-grosse-wirkung]`
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Die $y_1$-$y_2$-Ebene (Koordinaten $\by = (y_1, y_2)$ wie im Text). Gerade $y_1 + y_2 = 2$ (erste Gleichung, grün oder schwarz), Gerade $y_1 + 1{,}05\,y_2 = 2{,}05$ (zweite Gleichung; schneidet die erste in $(1, 1)$, blau) und die gestörte Gerade $y_1 + 1{,}05\,y_2 = 2{,}10$ (rot gestrichelt; schneidet die erste in $(0, 2)$). Schnittpunkte $\by = (1;\ 1)$ und $\wt{\by} = (0;\ 2)$ markiert; Pfeil dazwischen mit dem Abstand $\sqrt{2}$ (nachgerechnet; $\|(-1;\ 1)^\top\|_2$ aus dem Text); die Verschiebung der zweiten Gerade als kleiner Pfeil (Abstand der beiden parallelen Geraden $0{,}05/\sqrt{1 + 1{,}05^2} \approx 0{,}035$, nachgerechnet) zur Veranschaulichung „winzige Verschiebung".
- Warum: Der Text sagt in zwei Sätzen „Geometrisch beschreiben die beiden Gleichungen zwei fast parallele Geraden. Verschieben wir eine davon ein wenig, wandert der Schnittpunkt weit." Das ist die Geometrie hinter „schlecht konditioniert": fast parallele Geraden schneiden sich unter flachem Winkel. Das Bild bringt das ohne Rechnung, und es ist die geometrische Begründung für die lange Ellipse in 3.5.
- Bildunterschrift (Vorschlag): Zwei fast parallele Geraden: Verschieben wir die zweite von $2{,}05$ auf $2{,}10$ (rot), springt der Schnittpunkt von $(1;\ 1)$ nach $(0;\ 2)$.
- Verweis im Text (Vorschlag): „Geometrisch beschreiben die beiden Gleichungen zwei fast parallele Geraden (@abb:fast-parallele-geraden)."
- Widget in der Nähe: ja, `LgsKonditionWidget` (Zeile 392) – zeigt Störkreis und Ellipse im Input- und Outputraum, aber nicht die Schnittbild-Sicht der Gleichungen; laut Didaktik-Bericht ausdrücklich als „fehlendes Bild" benannt.
- Hinweis zu 1.1: Das Einführungsbeispiel `S11.mdx:39` (`:::beispiel[#ein-schlecht-konditioniertes-problem]`) hat dieselbe Geometrie mit den Steigungen 1 und $1/1{,}0001$ und der Verschiebung $2{,}0001 \to 2{,}0002$. Diese Geraden sind in einem Bild nicht unterscheidbar (die Verschiebung ist unter einem Pixel). Für 1.1 deshalb kein eigenes Bild, sondern ein Satz mit Vorwärtsverweis auf diese Abbildung („Das Bild dazu steht in @abb:fast-parallele-geraden").

### 4.3 – Komposition $f = h \circ g$: Wo Fehler wie wirken   [Nutzen: hoch]
- Stelle: `src/chapters/04-fehler/S43.mdx:122` – vor `:::satz[#fehlerfortpflanzung-in-einer-komposition]`
- Lage: breit        Typ: Diagramm
- Zeigt: Zwei Zeilen Kästen-und-Pfeile. Oben die exakte Kette $\bx \xrightarrow{g} \by \xrightarrow{h} h(\by) = f(\bx)$. Darunter die berechnete Kette $\bx \xrightarrow{\wt{g}} \wt{\by} \xrightarrow{\wt{h}} \wt{h}(\wt{\by}) = \wt{f}(\bx)$. Senkrecht zwischen $\by$ und $\wt{\by}$ der Fehler $\eta_g$ (Beschriftung); zwischen $h(\wt{\by})$ (Zwischenwert) und $\wt{h}(\wt{\by})$ der Fehler $\eta_h$; der Pfeil von $\eta_g$ durch $h$ mit der Beschriftung „verstärkt um $\kappa_{rel}(h, \by)$". Abschluss: „Gesamtfehler $\lesssim \eta_h + \kappa_{rel}(h, \by)\,\eta_g$".
- Warum: Der Satz hat zwei Fehlerquellen an zwei Stellen der Kette; das Bild lässt sehen, dass der frühe Fehler $\eta_g$ den Weg durch $h$ nehmen muss (und dort verstärkt wird), der späte $\eta_h$ nicht. Das trägt auch die Faustregel „schlecht konditionierte Schritte früh ausführen".
- Bildunterschrift (Vorschlag): Der Fehler $\eta_g$ des ersten Schritts wird von $h$ um $\kappa_{rel}(h, \by)$ verstärkt, der Fehler $\eta_h$ des zweiten Schritts nicht.
- Verweis im Text (Vorschlag): „… verknüpft das folgende Resultat die Stabilität des zusammengesetzten Algorithmus mit der *Kondition seiner Teilschritte* (@abb:komposition-fehler)."
- Widget in der Nähe: nein (`KappaRechner` folgt erst 200 Zeilen später und rechnet nur den Spezialfall $a-b$).

### 4.3 – Rückwärtsstabilität: Ergebnis ist exakte Lösung eines gestörten Problems   [Nutzen: mittel]
- Stelle: `src/chapters/04-fehler/S43.mdx:51` – nach `:::definition[#vorwaerts-und-rueckwaertsstabilitaet]` innerhalb der Vertiefung (Zeilen 26 bis 56), vor „Anschaulich bedeutet Rückwärtsstabilität …"
- Lage: rand        Typ: Diagramm
- Zeigt: Das klassische Vorwärts-Rückwärts-Bild: links Inputraum mit $\bx$ und $\bx + \bDelta\bx$, rechts Outputraum mit $f(\bx)$ und dem berechneten $\wh{\by} = \wt{f}(\bx)$. Pfeil $f$ von $\bx$ zu $f(\bx)$ (grün); Pfeil $\wt{f}$ von $\bx$ zu $\wh{\by}$ (blau); Pfeil $f$ von $\bx + \bDelta\bx$ ebenfalls zu $\wh{\by}$ (gestrichelt). Zwei Klammern: Rückwärtsfehler $\eta_{\text{rück}}$ (im Inputraum, zwischen $\bx$ und $\bx + \bDelta\bx$), Vorwärtsfehler $\eta_{\text{vor}}$ (im Outputraum, zwischen $f(\bx)$ und $\wh{\by}$).
- Warum: Der Text sagt „das berechnete Ergebnis ist die exakte Lösung eines nur geringfügig gestörten Problems" und sagt den Zusammenhang Vorwärts, Rückwärts, Kondition nur mit Formeln. Das Bild zeigt: Rückwärtsfehler ist Fehler im Input, den wir als Störung wiederfinden; Vorwärtsfehler ist Fehler im Output. Nur Vertiefung, deshalb mittel.
- Bildunterschrift (Vorschlag): Rückwärtsstabil heißt: $\wh{\by}$ ist die exakte Lösung $f(\bx + \bDelta\bx)$ zu einem nur wenig gestörten Input.
- Verweis im Text (Vorschlag): „Anschaulich bedeutet Rückwärtsstabilität (@abb:rueckwaerts-vorwaerts): …"
- Widget in der Nähe: nein

Kein Kandidat in 4.4 (Zusammenfassung) und 4.5 (Übungen). In 4.1 „Fehlermaße für Vektoren" ($\bv = (3,4)$, $\wt{\bv} = (3{,}2;\ 4{,}3)$) deckt das Widget `FehlermassRechner` (Zeile 204) den konkreten Fall bereits ab (Pfeil des absoluten Fehlers, Kreis der Fehlerschranke); kein Bild nötig. Auch 4.3 (SGD, κ-Rechner) hat Widgets.

---

## Kapitel 1

Kein Kandidat. 1.1 (`S11.mdx`): Das Beispiel „schlecht konditioniertes Problem" ist in einem Bild nicht darstellbar (Steigungen 1 und $1/1{,}0001$ und eine Verschiebung von $10^{-4}$ sind nicht unterscheidbar); stattdessen Vorwärtsverweis auf die Abbildung aus 4.2 (siehe dort). Die Taylor-Näherung $e^x \approx 1 + x + x^2/2$ bei $x = 0{,}5$ (Zeile 111) trägt kein eigenes Bild, ihr Graph ist in 4.1 vorgesehen. Die Matrixmultiplikations-Tabelle ist Tabelle, kein Bild. 1.2 (`S12.mdx`): Landkarte ist ein Widget.

---

## Übersicht

| Abschnitt | Wörter (grob) | Kandidaten hoch/mittel |
| --- | ---: | --- |
| 1.1 Worum geht es? | 1400 | 0/0 |
| 1.2 Landkarte | 800 | 0/0 |
| 2.1 Probleme, Algorithmen | 1460 | 0/1 |
| 2.2 Fibonacci | 1100 | 0/0 |
| 2.3 Aufwand | 1660 | 0/2 |
| 2.4 Landau | 1920 | 1/0 |
| 2.5 Fibonacci-Komplexität | 1990 | 0/0 |
| 2.6 Übungen | 300 | 0/0 |
| 3.1 Spur | 1550 | 0/0 |
| 3.2 Matrixnormen | 1450 | 1/1 |
| 3.3 Operatornormen | 2120 | 2/1 |
| 3.4 Schattennormen | 1440 | 0/0 (Wiederverwendung Bild 3.3) |
| 3.5 Eigenschaften | 2460 | 2/1 |
| 3.6 Zusammenfassung | 890 | 0/0 |
| 3.7 Übungen | 190 | 0/0 |
| 4.1 Fehlermaße | 1930 | 2/0 |
| 4.2 Kondition | 2940 | 2/2 |
| 4.3 Stabilität | 2160 | 1/1 |
| 4.4 Zusammenfassung | 500 | 0/0 |
| 4.5 Übungen | 430 | 0/0 |
| **Summe** | ca. 28 700 | **11 / 9** |
