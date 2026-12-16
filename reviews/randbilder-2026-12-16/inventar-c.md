# Inventar statische Abbildungen, Gruppe c (Kap. 7 Kleinste Quadrate, Kap. 8 Weitere Numerische LA)

Gelesen: alle `.mdx` in `src/chapters/07-kq` und `08-la-misc` (Zeilennummern = Originalzeilen). Widgets in `widgets/` nur dort geprüft, wo ein Bild mit ihnen konkurrieren könnte. Bisher kein `:::abbildung` in diesen Kapiteln.

Allgemeine Hinweise:
- Die Projektionsgeometrie (b, col(A), b̂, r) in 7.1 hat schon das Widget `FigKQGeometrie` (Lehrbuchskizze + 3D) direkt hinter dem Begriffsabsatz; deshalb dort kein Kandidat. Das gleiche Bild als θ-Dreieck in 7.2 ist dagegen einer (siehe unten).
- Kandidaten 7.1-Rechenbeispiel und 7.3-Beispiel sind nahe Verwandte (Punkte + Gerade + Residuen). Empfehlung: 7.3 zuerst zeichnen (hoch), 7.1 nur, wenn die Optik gleich bleiben soll.
- Das Quiz-Beispiel $a=(3,4)^\top$ in 7.5 (`zahlfrage`, $v_1=8$) nicht im Householder-Bild verwenden, sonst ist die Aufgabe verraten.

---

## Kapitel 7

### 7.1 – Der Mittelwert als KQ-Lösung: die Parabel g(x)   [Nutzen: hoch]
- Stelle: `src/chapters/07-kq/S71.mdx:61` – vor :::beispiel[#mittelwert-als-kq-loesung]
- Lage: rand        Typ: Funktionsgraph
- Zeigt: $g(x)=(x-1)^2+(x-2)^2+(x-6)^2 = 3x^2-18x+41$ auf $x\in[0,7]$. Auf der x-Achse die drei Messwerte $1,2,6$ als Striche. Minimum bei $\wh{x}=3$ mit $g(3)=14$ markiert (Mittelwert); der Median $x=2$ mit $g(2)=17$ als zweiter, höher liegender Punkt auf der Kurve. Weitere Kurvenwerte nur bei Bedarf ($g(1)=26$, $g(6)=41$, nachgerechnet). Farben: frei gewählt (keine Farbrollen im Text); Minimum in Akzentfarbe, Median neutral.
- Warum: „Minimiere die Summe der Quadrate" wird als Tal einer Parabel sichtbar, und warum der Mittelwert und nicht der Median gewinnt, sieht man an den zwei Punkten. Erstes Beispiel des Kapitels, noch ohne Matrixsprache.
- Bildunterschrift (Vorschlag): Die Quadratsumme $g(x)$ der drei Messungen $1,2,6$ ist am kleinsten im Mittelwert $x=3$ ($g=14$); der Median $x=2$ liegt höher ($g=17$).
- Verweis im Text (Vorschlag): „Aus $g'(x)=6x-18=0$ folgt … (@abb:mittelwert-parabel)."
- Widget in der Nähe: nein (`RegressionWidget` kommt erst später und zeigt Geraden, nicht die 1-Parameter-Zielfunktion).

### 7.1 – Rechenbeispiel Regressionsgerade durch drei Wohnungen   [Nutzen: mittel]
- Stelle: `src/chapters/07-kq/S71.mdx:362` – vor :::beispiel[#rechenbeispiel-regressionsgerade-durch] (liegt in einer `vertiefung`; Randbild muss laut Konventionen auf oberster Ebene stehen, also direkt vor dem `::::vertiefung` in Zeile 361 oder breit darin prüfen)
- Lage: rand        Typ: Funktionsgraph (Streudiagramm)
- Zeigt: Punkte $(50,250),(75,350),(100,500)$ (m², Tsd. €); Gerade $\wh{b}=-25/3+5x$ (blau, $\cblue{\wh{\bbeta}}$); angepasste Werte $(50,241{,}7),(75,366{,}7),(100,491{,}7)$ (grün, $\cgreen{\wh{\bb}}$) auf der Geraden; Residuen als senkrechte Strecken (violett, $\cpurp{\br}=\tfrac13(25,-50,25)$, also $+8{,}3$; $-16{,}7$; $+8{,}3$).
- Warum: Macht das Vorzeichenmuster $(+,-,+)$ und „Summe der Residuen $=0$" sichtbar; verknüpft Zahlen mit dem Bild der Regression, das die Studierenden aus der Statistik kennen.
- Bildunterschrift (Vorschlag): Die KQ-Gerade $\wh{b}=-\tfrac{25}{3}+5x$ durch die drei Wohnungen; die Residuen $\cpurp{\br}$ (violett) heben sich zu $0$ auf.
- Verweis im Text (Vorschlag): „Jeder Quadratmeter kostet also geschätzt $5\,000$ € mehr (@abb:wohnungen-gerade)."
- Widget in der Nähe: ja, `RegressionWidget` (S71:130) – fiktive Verkäufe, andere Daten und interaktiv; trotzdem Bild, weil hier die durchgerechneten Zahlen stehen. Nur zeichnen, wenn die Variante in 7.3 nicht reicht (Dopplung).

### 7.2 – Das θ-Dreieck: Projektion, Residuum, Winkel zwischen b und col(A)   [Nutzen: hoch]
- Stelle: `src/chapters/07-kq/S72.mdx:160` – vor Absatz „Nach dem Satz des Pythagoras zerlegt sich $\bb$ …" (Überschrift „Geometrische Interpretation")
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Ebene durch $\bb$ und $\col(\bA)$; $\col(\bA)$ als waagerechte Gerade durch den Ursprung; $\bb$ als Pfeil unter Winkel $\theta$; Projektion $\cgreen{\proj_{\col(\bA)}\bb}$ (grün) mit Länge $\cos\theta\,\|\bb\|$ auf der Geraden; Residuum $\cpurp{\br}$ (violett) senkrecht dazu mit Länge $\sin\theta\,\|\bb\|$, rechter Winkel markiert. Gestrichelt zwei Grenzlagen von $\bb$: auf der Geraden ($\theta=0$, „best case") und senkrecht darauf ($\theta=90^\circ$, „worst case"). Winkel $\theta$ als Bogen. Lage von $\bb$ frei gewählt (etwa $\theta\approx 40^\circ$).
- Warum: Alle drei Größen des Abschnitts ($\cos\theta$ in der $\bb$-Kondition, $\sin\theta$ und $\tan\theta$ in der $\bA$-Kondition) werden am selben rechtwinkligen Dreieck abgelesen; der Text verweist sogar auf „die Abbildung in @sec:problem", die es als statisches Bild nicht gibt. Verwechslung, der vorgebeugt wird: $\theta$ ist der Winkel zu $\col(\bA)$, nicht zu einer Spalte.
- Bildunterschrift (Vorschlag): Der Winkel $\theta$ zwischen $\bb$ und $\col(\bA)$: die Projektion hat die Länge $\cos\theta\,\|\bb\|$, das Residuum $\sin\theta\,\|\bb\|$; gestrichelt die Grenzfälle $\theta=0$ und $\theta=90^\circ$.
- Verweis im Text (Vorschlag): in „Bezeichnet $\theta$ den Winkel zwischen $\bb$ und $\col(\bA)$ (@abb:theta-dreieck)" statt „siehe die Abbildung in @sec:problem".
- Widget in der Nähe: ja, `WinkelWidget` (S72:199) – gleicher Aufbau, aber erst nach dem ganzen Unterabschnitt und mit Fokus auf die Störungsrichtung $\varphi$; das Bild liefert das Dreieck vorab und im PDF.

### 7.3 – Beispiel: Ausgleichsgerade durch (1,2), (2,3), (3,5)   [Nutzen: hoch]
- Stelle: `src/chapters/07-kq/S73.mdx:88` – vor :::beispiel[#beispiel-7-3-6]
- Lage: rand        Typ: Funktionsgraph (Streudiagramm)
- Zeigt: Punkte $(t_i,b_i)=(1,2),(2,3),(3,5)$; Gerade $\wh{b}=\tfrac13+\tfrac32 t$ (blau, $\cblue{\wh{\bx}}$); angepasste Werte $\tfrac{11}{6},\tfrac{10}{3},\tfrac{29}{6}$ auf der Geraden; Residuen als senkrechte Strecken (violett) mit Längen $\tfrac16,-\tfrac13,\tfrac16$ (nachgerechnet: $\wh{\br}=(\tfrac16,-\tfrac13,\tfrac16)^\top$ wie im Text). Achsen $t$ und $b$.
- Warum: Dieses Beispiel zieht sich durch 7.3 und 7.4 (Cholesky, dann QR); ein Bild der Daten und der Lösung verankert die Zahlenkette. Zeigt, dass „Residuum senkrecht auf beiden Spalten" konkret $\sum r_i=0$ und $\sum t_ir_i=0$ heißt.
- Bildunterschrift (Vorschlag): Die Punkte $(1,2),(2,3),(3,5)$ und ihre KQ-Gerade $\wh{b}=\tfrac13+\tfrac32 t$; die Residuen (violett) summieren sich zu $0$.
- Verweis im Text (Vorschlag): am Ende des Beispiels bei „Die KQ-Lösung ist also … (@abb:ausgleichsgerade-drei-punkte)"; in 7.4 beim QR-Beispiel („das Problem aus @beispiel:beispiel-7-3-6") erneut.
- Widget in der Nähe: nein.

### 7.3 – Cholesky-Verfahren als Matrixschema   [Nutzen: mittel]
- Stelle: `src/chapters/07-kq/S73.mdx:74` – vor :::algorithmus[#cholesky-verfahren-fuer-das-kq-problem]
- Lage: breit       Typ: Matrixschema
- Zeigt: Formen der Objekte als beschriftete Rechtecke in vier Schritten: (1) hohe $\bA$ ($m\times n$) → kleine quadratische $\cbred{\bM}=\bA^\top\bA$ ($n\times n$) und kurzer Vektor $\cbgreen{\bc}$; (2) $\cbred{\bM}=\cborange{\bL}\cborange{\bL}^\top$ mit unterem und oberem Dreieck (Dreiecksflächen schraffiert); (3) $\cborange{\bL}\cbpurp{\by}=\cbgreen{\bc}$; (4) $\cborange{\bL}^\top\cblue{\wh{\bx}}=\cbpurp{\by}$. Farben wie im Algorithmus. Größen frei gewählt ($m=6$, $n=3$).
- Warum: Der Text sagt „ersetzt das $m\times n$-Problem durch ein $n\times n$-System"; das Schrumpfen von $m$ auf $n$ und die zwei Dreieckslösungen sind in Worten schwer zu sehen. Dieselbe Bildsprache dient später bei QR (7.4) zum Vergleich.
- Bildunterschrift (Vorschlag): Cholesky-Verfahren: aus der hohen Matrix $\bA$ wird die kleine $\bM=\bA^\top\bA$, die in $\bL\bL^\top$ zerfällt; danach zwei Dreieckssysteme.
- Verweis im Text (Vorschlag): hinter dem Algorithmus: „Schritt 1 ersetzt … (@abb:cholesky-schema)."
- Widget in der Nähe: nein.

### 7.4 – QR-Zerlegung: Formen von A, Q und R   [Nutzen: hoch]
- Stelle: `src/chapters/07-kq/S74.mdx:109` – vor :::definition[#qr-zerlegung]
- Lage: breit       Typ: Matrixschema
- Zeigt: $\bA$ als hohes Rechteck $m\times n$ = $\bQ$ als Quadrat $m\times m$ (linke $n$ Spalten abgesetzt) mal Blockmatrix aus oberer Dreiecksmatrix $\bR$ ($n\times n$, Dreieck schraffiert) über Nullblock $\bnull_{(m-n)\times n}$. Gestrichelt die Kurzform $\bA=\bQ_1\bR$. Größen frei gewählt ($m=5$, $n=3$).
- Warum: Die Definition ist reine Blocknotation; welcher Teil von $\bQ$ tatsächlich in das Produkt eingeht und warum der Nullblock die restlichen Spalten von $\bQ$ „abschaltet" (Text zu $\bq_3$ später), ist erst im Bild klar.
- Bildunterschrift (Vorschlag): Formen der QR-Zerlegung $\bA=\bQ\binom{\bR}{\bnull}$ für $m>n$: Die letzten $m-n$ Spalten von $\bQ$ treffen nur auf den Nullblock.
- Verweis im Text (Vorschlag): hinter der Definition: „Die Blockform zeigt @abb:qr-formen."
- Widget in der Nähe: nein.

### 7.4 – Gram-Schmidt im konkreten Beispiel (a₁, a₂, q₁, q̃₂, q₂)   [Nutzen: hoch]
- Stelle: `src/chapters/07-kq/S74.mdx:151` – vor :::beispiel[#qr-zerlegung-via-gram-schmidt]
- Lage: rand        Typ: 2D-Skizze
- Zeigt: $\ba_1=(1,0,0)^\top$, $\cblue{\ba_2}=(2,0,2)^\top$ liegen beide in der $x_1x_3$-Ebene; diese Ebene (= $\col(\bA)$) als Bildebene mit Achsen $x_1$ (waagerecht) und $x_3$ (senkrecht). Eingezeichnet: $\cbred{\bq_1}=(1,0)$ (rot), $\cblue{\ba_2}=(2,2)$ (blau), Projektionsanteil $\cgreen{R_{12}}\,\cbred{\bq_1}=(2,0)$ (grün, mit Lot von der Spitze von $\ba_2$), Rest $\cborange{\wt{\bq}_2}=(0,2)$ (orange), normiert $\cbpurp{\bq_2}=(0,1)$ (violett). Kleiner Hinweis, dass $\bq_3=(0,1,0)^\top$ senkrecht aus der Bildebene zeigt.
- Warum: Der Text beschreibt „Projektion abziehen, Rest normieren" mit fünf Farben; im Bild sieht man sofort, dass der Rest senkrecht zu $\bq_1$ steht und dass $\bR$ genau die Koordinaten von $\ba_2$ in der neuen Basis sind ($R_{12}=2$, $R_{22}=2$). Zahlen sind hier so gewählt, dass alles auf Gitterpunkten liegt.
- Bildunterschrift (Vorschlag): Gram-Schmidt in der $x_1x_3$-Ebene: Von $\cblue{\ba_2}$ bleibt nach Abzug des Anteils $\cgreen{R_{12}}\,\cbred{\bq_1}$ der senkrechte Rest $\cborange{\wt{\bq}_2}$, normiert $\cbpurp{\bq_2}$.
- Verweis im Text (Vorschlag): in „**Schritt 2:** … orthogonalisieren (@abb:gram-schmidt-beispiel)" und beim Satz „$\bQ$ sammelt die orthonormalen Richtungen".
- Widget in der Nähe: ja, `GramSchmidtWidget` (S74:211) – allgemeiner Fall mit verstellbaren Winkeln, nicht der konkrete Fall des Beispiels und nach dem Beispiel; das Bild stützt die Zahlen vor dem Widget.

### 7.4 – Beweis KQ über QR: gestapelter Vektor Q^T(Ax−b)   [Nutzen: mittel]
- Stelle: `src/chapters/07-kq/S74.mdx:245` – vor Absatz „Haben wir eine QR-Zerlegung, zerfällt das Kleinste-Quadrate-Problem …"
- Lage: rand        Typ: Matrixschema
- Zeigt: Der Vektor $\bQ^\top\bA\bx-\bQ^\top\bb$ als hoher Streifen, oben $\cbred{\bR\bx-\bc_1}$ (rot, Länge $n$, mit Klammer „durch Wahl von $\bx$ auf $\bnull$ zu bringen"), unten $-\cblue{\bc_2}$ (blau, Länge $m-n$, Klammer „von $\bx$ unabhängig"); rechts dazu die Norm-Zerlegung $\|\cdot\|^2=\|\cbred{\bR\bx-\bc_1}\|^2+\|\cblue{\bc_2}\|^2$. Größen frei gewählt ($m=5$, $n=3$).
- Warum: Der Text kündigt „steuerbaren" und „unvermeidbaren" Anteil an; die Zweiteilung ist ein Längen-/Blockbild, in dem die Aussage „Minimum $=\|\bc_2\|$" (Zahlfrage mit $\bc_2=(3,4)^\top$) direkt ablesbar wird.
- Bildunterschrift (Vorschlag): Das transformierte Residuum zerfällt in einen Teil $\cbred{\bR\bx-\bc_1}$, den $\bx$ auf null bringt, und den festen Rest $\cblue{\bc_2}$.
- Verweis im Text (Vorschlag): „Zur Orientierung im Beweis (@abb:qr-residuum-bloecke): …".
- Widget in der Nähe: nein.

### 7.5 – Householder: Spiegelung von a auf αe₁   [Nutzen: hoch]
- Stelle: `src/chapters/07-kq/S75.mdx:245` – vor Absatz „$\bH$ ist damit symmetrisch, orthogonal und selbstinvers: … *Welchen* Spiegelvektor $\bv$ brauchen wir"
- Lage: rand (oder breit, wenn beide Spiegelungen eingezeichnet werden)        Typ: 2D-Skizze
- Zeigt: $\R^2$ mit Kreis vom Radius $\|\ba\|_2$; $\ba$ im ersten Quadranten (frei gewählt, nicht $(3,4)$, siehe Hinweis oben); die zwei möglichen Ziele $\alpha\be_1$ mit $\alpha=+\|\ba\|$ (nah) und $\alpha=-\|\ba\|$ (fern); $\bv=\ba-\alpha\be_1$ als Pfeil für die numerisch gute Wahl $\alpha=-\sign(a_1)\|\ba\|$ (rot, $\cbred{\bv}$); der Spiegel $\spann(\bv)^\perp$ als Gerade durch den Ursprung, senkrecht zu $\bv$, die den Winkel zwischen $\ba$ und $\alpha\be_1$ halbiert; Pfeil von $\ba$ nach $\alpha\be_1$ quer über den Spiegel. Die zweite Spiegelung (zum nahen Ziel) blass gestrichelt.
- Warum: Das Argument „der Spiegel halbiert den Winkel, also zeigt $\bv$ in Richtung $\ba-\alpha\be_1$" steht in Worten direkt vor dem Satz und wird erst im Bild einsichtig; das Bild erklärt auch die spätere Vorzeichenwahl („spiegeln stets auf das Ziel, das weiter von $\ba$ entfernt liegt"). Die Didaktik-Runde (07b) hat genau diese Skizze als fehlend benannt.
- Bildunterschrift (Vorschlag): Der Spiegel (Gerade senkrecht zu $\bv=\ba-\alpha\be_1$) bildet $\ba$ auf $\alpha\be_1$ ab; für $\alpha=-\sign(a_1)\|\ba\|$ ist das das fernere der beiden Ziele.
- Verweis im Text (Vorschlag): „Das geometrische Bild (@abb:householder-spiegel) zeigt es: …" und in der Bemerkung zur Vorzeichenwahl.
- Widget in der Nähe: ja, `HouseholderWidget` (S75:340) – zeigt den Wanderpunkt $\bw(t)$ (halber vs. doppelter Schritt), kommt erst nach Satz und Beispiel und zeigt nicht die Winkelhalbierung der Spiegelgeraden; deshalb vorab ein Bild.

### 7.5 – Givens-Beispiel: a = (4,3) wird auf (5,0) zurückgedreht   [Nutzen: mittel]
- Stelle: `src/chapters/07-kq/S75.mdx:117` – vor :::beispiel[#givens-rotation-beispiel]
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Koordinatenkreuz, Kreis vom Radius $5$; $\ba=(\cblue{4},\cred{3})^\top$ (Komponenten blau und rot als Projektionen auf die Achsen); Winkel $\theta$ von der $x_1$-Achse zu $\ba$ ($\cos\theta=0{,}8$, $\sin\theta=0{,}6$, also $\theta\approx36{,}9^\circ$); gebogener Pfeil von $\ba$ zurück auf die Achse mit Bezeichnung „$-\theta$"; Bild $\bG\ba=(\corange{5},0)^\top$ (orange).
- Warum: Das Widget zeigt $\theta$ nur als Zahl, ohne Drehpfeil (Didaktik 07b); der Text erklärt das Minus unten links in $\bG$ mit „dreht um $-\theta$ zurück" nur in Worten. Das Bild macht dies und die Längentreue ($5=5$) sichtbar.
- Bildunterschrift (Vorschlag): Die Givens-Rotation dreht $\ba=(4,3)^\top$ um $-\theta$ mit $\cos\theta=0{,}8$ auf die $x_1$-Achse, auf $(5,0)^\top$; die Länge $5$ bleibt.
- Verweis im Text (Vorschlag): im Absatz „Einen Drehwinkel brauchen wir dafür nicht …" (S75:112) und im Beispiel.
- Widget in der Nähe: ja, `GivensWidget` (S75:141) – interaktiv, startet nicht notwendig in $(4,3)$; mittel, weil das Widget die Drehung schon zeigt, das Bild aber den konkreten Fall des Beispiels und den Rückdrehpfeil fest hält.

### 7.5 – Eliminationsmuster: Givens vs. Householder spaltenweise   [Nutzen: mittel]
- Stelle: `src/chapters/07-kq/S75.mdx:388` – vor Absatz „Im $k$-ten Eliminationsschritt betrachten wir …" (Überschrift „Von den Bausteinen zur QR-Zerlegung")
- Lage: breit       Typ: Matrixschema
- Zeigt: Zwei Reihen von $5\times 3$-Schemata (× = beliebiger Eintrag, 0 = erzeugte Null, blass = schon fertig). Oben Givens: je Schritt ein markiertes Zeilenpaar, das genau eine Null in Spalte 1 erzeugt (insgesamt vier Rotationen bis Spalte 1 leer), dann Spalte 2, Spalte 3. Unten Householder: je Spalte ein einziger Schritt $\bQ_1,\bQ_2,\bQ_3$, der alle Einträge unter der Diagonalen auf einmal löscht; bereits fertige Spalten und Zeilen oberhalb der Diagonalen blass (zeigt, warum sie unberührt bleiben). Größen frei gewählt.
- Warum: Der Text hat nur das $3\times2$-Beispiel in einer Formel; der Unterschied „eine Null pro Rotation, eine Spalte pro Spiegelung" und warum frühere Nullen erhalten bleiben (Block $\bI_{k-1}$) steht in Worten. Ersetzt die Formel nicht, ergänzt sie.
- Bildunterschrift (Vorschlag): Eliminationsmuster einer $5\times3$-Matrix: Givens erzeugt jeweils eine Null (zwei Zeilen betroffen), Householder räumt je Spalte alles unterhalb der Diagonalen auf einmal leer.
- Verweis im Text (Vorschlag): hinter der $3\times2$-Formel und in `wann-givens`: „(@abb:eliminationsmuster)".
- Widget in der Nähe: nein.

### 7.6 – Rangdefizites KQ-Problem: Lösungsgerade und Minimum-Norm-Punkt   [Nutzen: hoch]
- Stelle: `src/chapters/07-kq/S76.mdx:125` – vor :::beispiel[#rangdefizientes-kq-problem]
- Lage: rand        Typ: 2D-Skizze
- Zeigt: $(x_1,x_2)$-Ebene. Die Gerade $x_1+x_2=2$ (alle KQ-Lösungen, $=\wh{\bx}+\ker\bA$). Der Punkt $\wh{\bx}=(1,1)^\top$ (Minimum-Norm-Lösung, Norm $\sqrt2\approx1{,}41$) als Fußpunkt des Lots vom Ursprung; der Punkt $(2,0)^\top$ (Norm $2$) als Gegenbeispiel auf der Geraden; Kreise um den Ursprung mit Radius $\sqrt2$ (berührt die Gerade) und $2$. Richtung $\cblue{\bv_1}=\tfrac1{\sqrt2}(1,1)^\top$ (Zeilenraum, blau) vom Ursprung zu $\wh{\bx}$; Kernrichtung $\spann\{(1,-1)^\top\}$ als Richtung der Geraden (violett, $\cpurp{\bz}$), senkrecht zu $\bv_1$.
- Warum: Der Beweis argumentiert „$\wh{\bx}\perp\bz$, Pythagoras ⇒ minimale Norm"; im Beispiel ist das ein Lot vom Ursprung auf eine Gerade, und „bei zwei identischen Kovariablen legen die Daten nur die Summe fest" wird als Gerade statt eines Punktes sichtbar.
- Bildunterschrift (Vorschlag): Alle KQ-Lösungen liegen auf $x_1+x_2=2$; die Pseudoinverse wählt den Punkt $(1,1)^\top$ mit kleinster Norm, das Lot vom Ursprung.
- Verweis im Text (Vorschlag): in „Alle KQ-Lösungen erfüllen $x_1+x_2=2$ … (@abb:rangdefizit-loesungsgerade)" sowie im Beweisschritt zu $\bx=\wh{\bx}+\bz$.
- Widget in der Nähe: nein.

---

## Kapitel 8

### 8.1 – Potenzmethode an der 2×2-Matrix: Einheitskreis, Ellipse, Iterierte   [Nutzen: hoch]
- Stelle: `src/chapters/08-la-misc/S81.mdx:225` – vor ::::beispiel[#potenzmethode-an-einer-2-2-matrix]
- Lage: rand (240 px quadratisch; breit, falls die Ellipse mit eingezeichnet wird)        Typ: 2D-Skizze
- Zeigt: $\R^2$ mit Einheitskreis. $\bA=\begin{psmallmatrix}5&-2\\-2&8\end{psmallmatrix}$: Eigenvektoren $\cgreen{\bv_1}=\tfrac1{\sqrt5}(-1,2)^\top\approx(-0{,}447;0{,}894)$ (grün, Eigenwert $9$) und $\bv_2=\tfrac1{\sqrt5}(2,1)^\top$ (Eigenwert $4$) als senkrechte Achsen. Bild des Einheitskreises unter $\bA$ als Ellipse mit Halbachsen $9$ (längs $\bv_1$) und $4$ (längs $\bv_2$), blass gestrichelt. Iterierte $\cblue{\bx^{(0)}}=(0{,}838;0{,}545)$, $\bx^{(1)}=(0{,}756;0{,}654)$, $\bx^{(2)}=(0{,}554;0{,}833)$, $\bx^{(3)}=(0{,}195;0{,}981)$, $\bx^{(4)}=(-0{,}131;0{,}991)$, $\bx^{(5)}=(-0{,}307;0{,}952)$ als blaue Punkte auf dem Kreis, durch Pfeile verbunden, auf $\bv_1$ zulaufend (Werte aus der Tabelle im Text).
- Warum: Die Didaktik-Runde (08a) nennt genau dieses Bild („Einheitskreis → Ellipse unter A, wiederholt"). Man sieht, dass der Start fast in Richtung $\bv_2$ liegt, erst „wegläuft" und dann auf $\bv_1$ einrastet (Tabelle Spalte $\sin\angle$ von $0{,}994$ auf $0{,}003$). Das Strecken der Ellipse (Faktor $9$ vs. $4$) ist die Anschauung zur Rate $4/9$.
- Bildunterschrift (Vorschlag): Potenzmethode für $\bA=\begin{psmallmatrix}5&-2\\-2&8\end{psmallmatrix}$: Die normierten Iterierten $\bx^{(0)},\dots,\bx^{(5)}$ wandern auf dem Einheitskreis gegen $\cgreen{\bv_1}$; die Ellipse ist das Bild des Kreises unter $\bA$.
- Verweis im Text (Vorschlag): am Anfang des Beispiels („Die ersten Schritte zeigt @abb:potenzmethode-2x2 und die Tabelle.") und bei „Bis $k=2$ überwiegt der $\bv_2$-Anteil".
- Widget in der Nähe: ja, `PotenzmethodenStepper` (S81:340, vier Absätze/Blöcke später, auf diese Matrix, Start $33^\circ$) – zeigt im Wesentlichen dasselbe interaktiv; trotzdem Bild, weil das Widget erst nach Vertiefung und Bemerkung kommt und im PDF fehlt. Bei knapper Bilderzahl das mittel-wichtigste Doppel.

### 8.1 – Zielgestalten ähnlicher Matrizen: voll, Hessenberg, Dreieck, tridiagonal, diagonal   [Nutzen: hoch]
- Stelle: `src/chapters/08-la-misc/S81.mdx:482` – vor :::bemerkung[#welche-zielgestalt-welches-verfahren]
- Lage: breit       Typ: Matrixschema
- Zeigt: Fünf $6\times6$-Raster mit gefüllten (×) und leeren Zellen, nebeneinander: volle Matrix $\bA$; Hessenbergform (obere Dreiecksform plus eine Nebendiagonale); obere Dreiecksmatrix (Schur, Ziel der QR-Iteration); Tridiagonalmatrix (Ziel von Lanczos); Diagonalmatrix (symmetrischer Fall). Eigenwerte auf der Diagonalen grün hervorgehoben, Pfeile mit den Verfahrensnamen (QR-Iteration, Lanczos) zwischen den Rastern. Größen frei gewählt.
- Warum: Die Bemerkung beschreibt „Zielgestalt" nur sprachlich; was Hessenberg, Tridiagonal und Dreieck unterscheidet, versteht man erst am Nullmuster, und es braucht es auch der Aufwandsabsatz später („Hessenbergform, danach $O(n^2)$ je Sweep, Tridiagonal $O(n)$").
- Bildunterschrift (Vorschlag): Zielgestalten ähnlicher Matrizen: Die QR-Iteration strebt eine obere Dreiecksmatrix an, Lanczos eine Tridiagonalmatrix; bei symmetrischem $\bA$ wird daraus eine Diagonalmatrix. Die Eigenwerte stehen jeweils auf der Diagonalen.
- Verweis im Text (Vorschlag): „Die Verfahren unterscheiden sich in der Zielgestalt (@abb:zielgestalten)" und im Aufwandsabsatz bei „Hessenbergform".
- Widget in der Nähe: nein (`QrIterationsDemo` zeigt Zahlen und Konvergenzverlauf, kein Nullmuster).

### 8.1 – Eigenvektoren bei dicht beieinanderliegenden Eigenwerten   [Nutzen: mittel]
- Stelle: `src/chapters/08-la-misc/S81.mdx:780` – vor :::bemerkung[#kondition-von-eigenwertproblemen]
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Zwei Bilder des Einheitskreises unter einer symmetrischen $2\times2$-Matrix nebeneinander: links Ellipse mit deutlich verschiedenen Halbachsen ($\lambda_1\gg\lambda_2$, klare Hauptachse), rechts fast ein Kreis ($\lambda_1\approx\lambda_2$); die Hauptachse rechts als Fächer möglicher Richtungen (leichte Störung kippt sie weit). Eigenwerte frei gewählt (z. B. $9{,}4$ und $1{,}0$ gegen $5{,}2$ und $5{,}0$).
- Warum: Der Text begründet „Eigenvektoren sind schlecht konditioniert, wenn Eigenwerte nahe beieinanderliegen" nur über den Grenzfall „eine ganze Ebene"; die fast kreisrunde Ellipse trägt das Argument unmittelbar, und es ist dieselbe Ursache wie bei der langsamen Potenzmethode (Rate $\to1$).
- Bildunterschrift (Vorschlag): Bei $\lambda_1\gg\lambda_2$ hat die Ellipse eine klare Hauptachse, bei $\lambda_1\approx\lambda_2$ ist sie fast ein Kreis: die Eigenrichtung ist kaum festgelegt.
- Verweis im Text (Vorschlag): „… spannen die zugehörigen Eigenvektoren eine ganze Ebene auf (@abb:ellipse-eigenwerte-nah)".
- Widget in der Nähe: nein. Mögliche Dopplung mit dem Bild zur Potenzmethode (Ellipse); nur zeichnen, wenn dort die Ellipse im Stil identisch bleibt.

### 8.2 PageRank, PCA, approximative SVD – keine Stelle
Beide Anwendungsblöcke haben ein Widget direkt dahinter (`PagerankDemo` mit dem Vier-Seiten-Netz, `PcaDirectionDemo` mit Punktwolke); die approximative SVD ist ein Laufzeitvergleich in R-Code. Kein zusätzliches statisches Bild nötig.

### 8.3 – Richardson-Iteration im Beispiel: Pfad der Iterierten und Residuen   [Nutzen: mittel]
- Stelle: `src/chapters/08-la-misc/S83.mdx:81` – vor :::beispiel[#richardson-iteration]
- Lage: rand        Typ: 2D-Skizze
- Zeigt: $(x_1,x_2)$-Ebene; Lösung $\cgreen{\bx}\approx(0{,}091;0{,}636)$ (grün); Iterierte $\cblue{\bx^{(0)}}=(0,0)$, $\bx^{(1)}=(0{,}25;0{,}5)$, $\bx^{(2)}=(0{,}125;0{,}563)$, $\bx^{(3)}=(0{,}109;0{,}609)$, $\bx^{(4)}=(0{,}098;0{,}625)$ (blau), verbunden durch die Korrekturschritte $\gamma\,\cred{\br^{(k)}}$ (rote Pfeile, z. B. $0{,}25\cdot(1,2)^\top$ im ersten Schritt, $0{,}25\cdot(-0{,}5;0{,}25)^\top$ im zweiten). Wegen $0{,}4$ pro Schritt drängen sich $\bx^{(3)},\bx^{(4)},\cgreen{\bx}$ zusammen: entweder Ausschnittsvergrößerung als Einsatz oder nur bis $\bx^{(3)}$ zeichnen.
- Warum: Die vier Rechenschritte mit Residuen und Fehlerfolge $0{,}643\to0{,}210\to\dots$ werden als Zickzack-Annäherung sichtbar; das Alternieren der zweiten Komponente (Eigenwert $-0{,}155$) ist im Zahlenwust nicht zu sehen.
- Bildunterschrift (Vorschlag): Richardson-Iteration mit $\gamma=0{,}25$: Jeder Schritt (rot) folgt dem Residuum $\cred{\br^{(k)}}$ und kommt der Lösung $\cgreen{\bx}$ näher.
- Verweis im Text (Vorschlag): vor „Wir iterieren mit $\bC=\gamma\bI_2$": „(@abb:richardson-pfad)" und bei der Fehlerfolge.
- Widget in der Nähe: ja, `RichardsonSchaetzfrage` (S83:293, nach der Rate-Herleitung) – enthält einen Pfeil-Plot und Fehlerplot, ist aber interaktiv, startet im Schätzmodus und steht erst zwei Abschnitte später; mittel, weil das Bild den Anfangsfall des Beispiels sofort und im PDF zeigt. Optional als 3D-Variante: die Funktion $f(\bx)=\tfrac12\bx^\top\bA\bx-\bb^\top\bx$ aus der Vertiefung S83:56 als Fläche mit dem Pfad darauf (Präferenz 3D für $f:\R^2\to\R$); die Ebenenfassung ist aber für das Beispiel lesbarer.

### 8.3 – Die drei Wahlen von C als Zerlegung A = L + D + U   [Nutzen: hoch]
- Stelle: `src/chapters/08-la-misc/S83.mdx:488` – vor :::algorithmus[#drei-klassische-wahlen-von-c]
- Lage: breit       Typ: Matrixschema
- Zeigt: $4\times4$-Matrix $\bA$ in drei Zonen gefärbt: Diagonale $\bD$, strikt unteres Dreieck $\bL$, strikt oberes Dreieck $\bU$. Darunter drei kleine Raster für $\bC^{-1}$: Richardson $\bC^{-1}=\gamma^{-1}\bI$ (nur Diagonale, lauter gleiche Einträge), Jacobi $\bC^{-1}=\bD$ (Diagonale von $\bA$), Gauss-Seidel $\bC^{-1}=\bD+\bL$ (Diagonale samt unterem Dreieck). Beschriftung: „je nach Wahl wird $\bA$ durch das Markierte ersetzt; $\bC$ ist die Inverse davon".
- Warum: Der Text sagt „ersetzen $\bA$ durch eine Matrix, mit der sich Gleichungssysteme leicht lösen lassen (Vielfaches der Einheitsmatrix, Diagonale, unteres Dreieck)", aber die Verwandtschaft („jedes Verfahren behält mehr von $\bA$") ist ein Nullmuster-Bild. Erklärt auch, warum Gauss-Seidel nur eine Vorwärtssubstitution braucht.
- Bildunterschrift (Vorschlag): $\bC^{-1}$ ist bei Richardson ein Vielfaches der Einheitsmatrix, bei Jacobi die Diagonale $\bD$ von $\bA$, bei Gauss-Seidel das untere Dreieck $\bD+\bL$.
- Verweis im Text (Vorschlag): „Alle drei ersetzen $\bA$ durch eine Matrix, … (@abb:c-wahlen)" und im Beispiel `die-drei-wahlen-an-einem-2-2-system`.
- Widget in der Nähe: nein.

### 8.4 – Fast orthogonale Zufallsvektoren: Verteilung des Winkels für n = 2, 10, 100, 10 000   [Nutzen: hoch]
- Stelle: `src/chapters/08-la-misc/S84.mdx:31` – vor Absatz „In der Ebene sind zwei zufällige Richtungen selten senkrecht …"
- Lage: rand (bei vier Kurven eher schmal gehalten) oder breit        Typ: Funktionsgraph
- Zeigt: Dichte des Winkels $\theta\in[0^\circ,180^\circ]$ zwischen zwei unabhängigen Gauß-Vektoren im $\R^n$ (Dichte $\propto\sin^{n-2}\theta$, normiert; das ist die exakte Verteilung, im Text selbst nicht ausgeschrieben, also eigene Rechnung) für $n=2$ (flach, wie im Text „gleichverteilt"), $n=10$, $n=100$, $n=10\,000$. Senkrechte Linie bei $90^\circ$; für $n=10\,000$ das Band $87{,}1^\circ$ bis $92{,}9^\circ$ (Wahrscheinlichkeit mindestens $96\,\%$, aus dem Beispiel im Text) markiert. Konsistent dazu $\operatorname{sd}(\cos\theta)=1/\sqrt n$: $0{,}01$ bei $n=10\,000$.
- Warum: Der Absatz „quält" (08b) die Konzentration des Winkels in Worten; im Bild sieht man von flacher Verteilung zu Spitze bei $90^\circ$. Fundament für das gesamte Sketching-Kapitel.
- Bildunterschrift (Vorschlag): Verteilung des Winkels zwischen zwei Zufallsrichtungen im $\R^n$: In der Ebene ist sie flach, für $n=10\,000$ liegt sie fast ganz bei $90^\circ$ (Streuung des Kosinus $0{,}01$).
- Verweis im Text (Vorschlag): „… drängt sich der Winkel um $90^\circ$ zusammen (@abb:winkel-zufallsvektoren)".
- Widget in der Nähe: nein (`SketchingDemo` kommt später und zeigt die Streuung der Skizzenlänge, nicht den Winkel).

### 8.4 – Sketching-Matrix und Skizze: Formen von S, x, Sx   [Nutzen: hoch]
- Stelle: `src/chapters/08-la-misc/S84.mdx:148` – vor :::definition[#sketching-matrix-und-skizze]
- Lage: rand (Matrixschema schmal, bei breitem Fenster neben dem Kasten)        Typ: Matrixschema
- Zeigt: Flaches Rechteck $\bS$ ($m\times n$, Zeilen $\bs_1^\top,\dots,\bs_m^\top$ angedeutet) mal langer Spaltenvektor $\cgreen{\bx}$ (Länge $n$) = kurzer Vektor $\cblue{\bS\bx}$ (Länge $m$). Größen frei gewählt ($m=3$, $n=9$; Verhältnis erkennbar $m\ll n$). Optional rechts davon zwei Punkte $\bx,\by\in\R^n$ und ihre Skizzen $\bS\bx,\bS\by\in\R^m$ mit Pfeilen für „Abstand und Winkel bleiben ungefähr".
- Warum: Formal ist $m<n$ und „Skizze" abstrakt; das Bild zeigt, dass $\bS$ eine flache Abbildung ist (und damit einen Kern hat, vgl. Bemerkung „Ein fester Vektor ist nicht jeder Vektor") und dass jede Skizzenkomponente ein Skalarprodukt $\bs_i^\top\bx$ ist.
- Bildunterschrift (Vorschlag): Die Skizze $\cblue{\bS\bx}\in\R^m$ entsteht aus $\cgreen{\bx}\in\R^n$ durch eine flache Zufallsmatrix; jede Komponente ist ein Skalarprodukt $\bs_i^\top\bx$.
- Verweis im Text (Vorschlag): in der Definition („$\cblue{\bS\bx}$ heißt die Skizze (@abb:sketch-schema)") und in der Bemerkung zum Kern.
- Widget in der Nähe: nein.

### 8.4 – Drei Bauarten von Sketching-Matrizen: Besetzungsmuster   [Nutzen: mittel]
- Stelle: `src/chapters/08-la-misc/S84.mdx:459` – vor :::beispiel[#gauss-rademacher-subsampling]
- Lage: breit       Typ: Matrixschema
- Zeigt: Drei $4\times10$-Raster nebeneinander: Gauss (alle Zellen mit unterschiedlichen Grautönen/Vorzeichen), Rademacher (alle Zellen gefüllt, nur zwei Farben $\pm1/\sqrt m$), Subsampling (pro Zeile genau ein Eintrag $\sqrt{n/m}$, übrige leer, $J_i$ markiert). Größen frei gewählt.
- Warum: Der Unterschied „dichte Zufallszahlen / ein Bit pro Eintrag / eine einzige Koordinate je Zeile" erklärt Speicher, Rechenzeit ($O(mn)$ vs. $O(m)$) und das datenabhängige $K=n\sum v_j^4$ („erwischt $\be_1$ nur mit Wahrscheinlichkeit …") auf einen Blick.
- Bildunterschrift (Vorschlag): Besetzung von $\bS$ bei Gauss, Rademacher und Subsampling: dicht mit Zufallszahlen, dicht mit Vorzeichen, ein Eintrag je Zeile.
- Verweis im Text (Vorschlag): „In der Praxis sind drei Bauarten üblich (@abb:sketch-bauarten)."
- Widget in der Nähe: nein.

### 8.4 – Gesketchtes KQ-Problem: A und b schrumpfen auf SA und Sb   [Nutzen: mittel]
- Stelle: `src/chapters/08-la-misc/S84.mdx:572` – vor :::algorithmus[#sketching-fuer-ein-kq-problem] (in einer `vertiefung`; auf oberster Ebene vor `::::vertiefung` in Zeile 571 oder `{breit}` im Kasten prüfen)
- Lage: breit       Typ: Matrixschema
- Zeigt: Hohe Matrix $\bA$ ($n\times p$) und langer Vektor $\bb$ links, Multiplikation mit flachem $\bS$ ($m\times n$), rechts die kleinere Matrix $\bS\bA$ ($m\times p$) und der kurze Vektor $\bS\bb$ ($m$); darunter „Löse $\min\|(\bS\bA)\bx-\bS\bb\|_2$". Größen frei gewählt ($n=12$, $p=3$, $m=6$).
- Warum: Zeigt, dass nur die Zeilenzahl schrumpft, nicht $p$ (daher $m>p$ nötig) und dass die Kosten von Schritt 2 ($O(mnp)$) von den großen Matrizen kommen, nicht vom kleinen Problem. Anschlussbild an die Formen aus 7.4.
- Bildunterschrift (Vorschlag): Beim gesketchten KQ-Problem schrumpft die Zeilenzahl von $n$ auf $m$; die Spaltenzahl $p$ bleibt.
- Verweis im Text (Vorschlag): „Berechne $\bS\bA$ und $\bS\bb$ (@abb:sketch-kq)".
- Widget in der Nähe: nein.

### 8.5 Zusammenfassung – keine Stelle
Enthält Zusammenfassungen und eine Vergleichstabelle der Regler; ein Fehler-gegen-Aufwand-Diagramm wäre möglich, würde aber den im Text ausdrücklich als „nicht fair" bezeichneten Vergleich suggerieren. Nicht empfohlen.

### Übungsempfehlungen (SUe, beide Kapitel) – keine Stelle
Nur Aufgabenlisten.

---

## Übersicht

| Abschnitt | Wörter (grob, Rohtext) | Kandidaten hoch / mittel |
| --- | --- | --- |
| 7.1 Problem und Motivation | 2300 | 1 / 1 |
| 7.2 Kondition | 1700 | 1 / 0 |
| 7.3 Normalengleichungen, Cholesky | 1600 | 1 / 1 |
| 7.4 QR und Gram-Schmidt | 2200 | 2 / 1 |
| 7.5 Givens, Householder | 2600 | 1 / 2 |
| 7.6 Pseudoinverse, Methodenvergleich | 2000 | 1 / 0 |
| 7.7 Übungen | 300 | 0 / 0 |
| 8.1 Eigenwertprobleme | 4500 | 2 / 1 |
| 8.2 Anwendungen | 1600 | 0 / 0 |
| 8.3 Iterative Löser | 2900 | 1 / 1 |
| 8.4 Sketching | 3700 | 2 / 2 |
| 8.5 Zusammenfassung | 800 | 0 / 0 |
| 8.6 Übungen | 300 | 0 / 0 |
| **Summe** | **26 500** | **12 / 9** |
