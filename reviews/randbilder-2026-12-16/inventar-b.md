# Inventar statische Abbildungen, Gruppe b: Kapitel 5 (05-lgs) und 6 (06-svd)

Gelesen: alle `.mdx` beider Kapitel vollständig. Zeilennummern beziehen sich auf die jeweilige Datei
(`src/chapters/05-lgs/…` bzw. `src/chapters/06-svd/…`). Abschnittsnummern laut `index.ts`.
Zahlen und Funktionen stammen aus dem Text; was frei gewählt ist, steht dabei.

Kein Kandidat (bewusst), wegen Widget direkt daneben mit demselben Zustand:
- 6.1 Beispiel „Der Einheitskreis wird zur Ellipse" (S61:114ff.): `EinheitskreisEllipse` steht unmittelbar davor und startet mit Preset „beispiel", also genau $\bA=(2\ 1;\ 0\ 1)$.
- 6.2 „Drehen, Strecken, Drehen" (S62:757): `SvdGeometrieExplorer` zeigt die vier Stufen für dieselbe Matrix, unmittelbar nach der Bemerkung.
- 6.2 Beispiel Singulärvektoren der 3×2-Matrix: `SingulaerwertRechner` (S62:426) zeigt Kreis im $\R^2$ und Bild im $\R^3$ für die Beispielmatrix, unmittelbar folgend.
- 5.2 Hilbert-Beispiel, Rückwärtseinsetzen, 5.3 LU-Stepper, 5.4 Cholesky-Stepper und -Sampler: Widget zeigt dasselbe.
- 5.5 und 6.5 (Zusammenfassungen, Tabellen) sowie beide `SUe.mdx`: keine Stelle.

---

## Kapitel 5

### 5.1 – Skalarprodukt Zeile × Spalte beim Matrixprodukt   [Nutzen: mittel]
- Stelle: `src/chapters/05-lgs/S51.mdx:62` – vor „Jeder Eintrag des Produkts ist also ein Skalarprodukt …"
- Lage: rand        Typ: Matrixschema
- Zeigt: $\bA\in\R^{n\times m}$, $\bB\in\R^{m\times k}$, Produkt $n\times k$ als drei Rechtecke in Produktanordnung (Strang-Stil: $\bA$ links unten, $\bB$ oben rechts, Produkt unten rechts). Eine Zeile von $\bA$ und eine Spalte von $\bB$ farbig (Zeile blau, Spalte grün), der Kreuzungseintrag im Produkt orange. Maße $n$, $m$, $k$ an den Kanten (Buchstaben wie im Text).
- Warum: Das Format-Argument hinter $O(nmk)$ (Länge $m$ der Skalarprodukte, $nk$ Einträge) wird sichtbar; beugt der Verwechslung „$nk$ Einträge, also $O(nk)$" aus dem Quiz direkt dahinter vor.
- Bildunterschrift (Vorschlag): Jeder Eintrag von $\bA\bB$ ist das Skalarprodukt einer Zeile von $\bA$ mit einer Spalte von $\bB$, beide haben die Länge $m$.
- Verweis im Text (Vorschlag): „Jeder Eintrag des Produkts ist also ein Skalarprodukt … (@abb:matrixprodukt)."
- Widget in der Nähe: nein

### 5.2 – Die drei „einfachen" Matrixfamilien   [Nutzen: mittel]
- Stelle: `src/chapters/05-lgs/S52.mdx:218` – vor „entsprechend Faktoren, mit denen sich leicht rechnen lässt. Drei Familien haben sich als „einfach" bewährt:" (Absatz davor beginnt „Multiplizieren wird zum Addieren von Exponenten")
- Lage: breit        Typ: Matrixschema
- Zeigt: Drei kleine $5\times5$-Rasterschemata nebeneinander: untere Dreiecksmatrix, obere Dreiecksmatrix, Diagonalmatrix (besetzte Bereiche gefüllt, Nullbereiche leer), dazu orthogonale Matrix als Quadrat mit Beschriftung $\bQ^{-1}=\bQ^\top$. Kein Zahleninhalt.
- Warum: Gibt der späteren Bildsprache (Dreiecksformen in 5.3/5.4, Blockformen in Kapitel 6) das Vokabular vor: weiß = Null, farbig = besetzt. Beugt vor, dass „Dreiecksmatrix" nur als Wort bleibt.
- Bildunterschrift (Vorschlag): Besetzungsmuster der Faktoren, mit denen wir rechnen: untere und obere Dreiecksmatrix, Diagonalmatrix. Weiße Bereiche sind null.
- Verweis im Text (Vorschlag): „Drei Familien haben sich als „einfach" bewährt (@abb:einfache-faktoren):"
- Widget in der Nähe: nein

### 5.3 – A = LU als Formenschema   [Nutzen: hoch]
- Stelle: `src/chapters/05-lgs/S53.mdx:14` – vor `:::definition[#lu-zerlegung]` (Absatz davor: „Alles, was wir dabei tun, halten zwei Faktoren fest:")
- Lage: rand        Typ: Matrixschema
- Zeigt: $\bA=\bL\bU$ als drei Quadrate. $\bL$: untere Dreiecksform, Diagonale mit „1" markiert, Bereich unter der Diagonalen grün (die $\cgreen{l_{ik}}$, wie im Text), $\bU$: obere Dreiecksform mit Diagonalpivots rot ($\cred{u_{ii}}$). Beschriftung nur $\bA$, $=$, $\bL$, $\bU$, „Einsen" und „Multiplikatoren".
- Warum: Die Definition nennt „untere Dreiecksmatrix mit Einsen auf der Diagonalen" nur in Worten; das Bild macht die Rollenverteilung (L speichert, U ist Ergebnis) auf einen Blick klar und ist die Grundlage, auf die sich Cholesky ($\bU=\bL^\top$) später bezieht.
- Bildunterschrift (Vorschlag): Die LU-Zerlegung: $\bL$ ist unten links besetzt, mit Einsen auf der Diagonalen, $\bU$ oben rechts.
- Verweis im Text (Vorschlag): in der Definition oder direkt danach „… (@abb:lu-schema)"; später in 5.4 „anders als in @abb:lu-schema".
- Widget in der Nähe: nein (`LUZerlegungStepper` steht erst bei S53:317 und zeigt konkrete Zahlen, nicht das Formenschema)

### 5.3 – Schrumpfender aktiver Block der Elimination   [Nutzen: hoch]
- Stelle: `src/chapters/05-lgs/S53.mdx:367` – vor „Was kostet die Zerlegung? Zuerst ein einzelner Schritt: …" (Abschnitt „Komplexität")
- Lage: breit        Typ: Matrixschema
- Zeigt: Drei Stadien der Arbeitsmatrix $\bM$ ($n\times n$, schematisch) nebeneinander: vor Schritt 1, vor Schritt $k$, vor Schritt $n-1$. Links/oben bereits abgeräumte Nullen (weiß, gestrichelte Treppe), Pivotzeile $k$ und Pivot $\cred{m_{kk}}$ rot, Multiplikatoren in Spalte $k$ unter dem Pivot blau, rechter unterer $(n-k)\times(n-k)$-Block (plus rechte Seite) schattiert als „wird neu berechnet". Beschriftung $k$, $n-k$.
- Warum: Das Quiz argumentiert mit „aktiver Block schrumpft", „links von Spalte $k$ stehen schon Nullen" und $(n-k)^2$ nur in Worten; die Summe $\sum j^2\approx n^3/3$ gewinnt anschaulich. Beugt der Fehlvorstellung „jeder Schritt kostet $n^3$ oder wird teurer" vor. (Hinweis aus `didaktik-2026-12-15/05.md:81`.)
- Bildunterschrift (Vorschlag): Der Eliminationsschritt $k$ ändert nur den rechten unteren Block der Größe $(n-k)\times(n-k)$; der Block schrumpft von Schritt zu Schritt.
- Verweis im Text (Vorschlag): im Einleitungsabsatz „… im $k$-ten Schritt (@abb:aktiver-block)" und in der Quiz-Auflösung „Der aktive Block schrumpft".
- Widget in der Nähe: ja, `LUZerlegungStepper` (S53:317) – zeigt konkrete $3\times3$-Zahlen, nicht das $n$-allgemeine Muster, und steht im Abschnitt davor; deshalb trotzdem Bild.

### 5.3 – Lösen mit LU als Ablaufdiagramm   [Nutzen: mittel]
- Stelle: `src/chapters/05-lgs/S53.mdx:264` – vor `:::algorithmus[#loesen-von-ax-b-mit-der-lu-zerlegung]` (Absatz davor: „… die wir per Vorwärts- und Rückwärtssubstitution lösen:")
- Lage: rand        Typ: Diagramm
- Zeigt: Kästen-Kette: $\bb$ → [Vorwärtssubstitution $\bL\by=\bb$, $O(n^2)$] → $\by$ → [Rückwärtssubstitution $\bU\bx=\by$, $O(n^2)$] → $\bx$; darüber ein Kasten „einmal zerlegen, $O(n^3)$" mit Pfeil auf $\bL,\bU$, die in beide Substitutionskästen eingehen. $\by$ grün wie im Text.
- Warum: Macht den Kernpunkt von Satz „Komplexität" (Teil 3: teure Zerlegung einmal, Substitutionen je rechte Seite) schon vor dem Algorithmus sichtbar.
- Bildunterschrift (Vorschlag): Ablauf beim Lösen mit gespeicherter Zerlegung: Die Zerlegung entsteht einmal, jede rechte Seite $\bb$ durchläuft nur die beiden Substitutionen.
- Verweis im Text (Vorschlag): am Satzende vor dem Algorithmus „(@abb:lu-ablauf)"
- Widget in der Nähe: nein (`LUKostenPlot` rechnet die Kosten, zeigt den Ablauf nicht)

### 5.3 – Besetzungsmuster: symmetrisch, Band, dünn besetzt   [Nutzen: mittel]
- Stelle: `src/chapters/05-lgs/S53.mdx:467` – vor `:::bemerkung[#struktur-ausnutzen]`
- Lage: breit        Typ: Matrixschema
- Zeigt: Drei $8\times8$-Raster (Größe frei gewählt): symmetrisch (Spiegelung an der Diagonalen angedeutet), Bandmatrix (farbiges Band der Breite $\beta$ um die Diagonale, mit $\beta$ beschriftet; Bedingung $|i-j|>\beta\Rightarrow a_{ij}=0$), dünn besetzt (einzelne verstreute Punkte).
- Warum: Die Bemerkung beschreibt „außerhalb eines Bandes der Breite $\beta$ nur Nullen" und „allermeiste Einträge null" nur in Worten; Bild fixiert, was $\beta$ misst.
- Bildunterschrift (Vorschlag): Besetzungsmuster, die schnellere Verfahren erlauben: symmetrisch, Band der Breite $\beta$ um die Diagonale, dünn besetzt. Weiß heißt null.
- Verweis im Text (Vorschlag): „zum Beispiel (@abb:besetzungsmuster):" vor der Aufzählung
- Widget in der Nähe: nein

---

## 5.4 Cholesky

### 5.4 – Beispiel SPD: die quadratische Form als Schüssel   [Nutzen: hoch]
- Stelle: `src/chapters/05-lgs/S54.mdx:23` – vor `:::beispiel[#spd-nachweis-quadratisch-ergaenzen]`
- Lage: rand        Typ: 3D-Fläche
- Zeigt: Graph von $f(\bx)=\bx^\top\bA\bx=4x_1^2+4x_1x_2+3x_2^2=(2x_1+x_2)^2+2x_2^2$ für $\bA=\begin{pmatrix}4&2\\2&3\end{pmatrix}$ über $[-1,1]^2$ (Ausschnitt frei gewählt) als 3D-Fläche, Minimum im Ursprung markiert, $f(\bnull)=0$ als einziger Berührpunkt der Ebene $f=0$. Achsen $x_1,x_2$.
- Warum: „Strikt positiv für alle $\bx\neq\bnull$" wird zur Schüssel mit genau einem Tiefpunkt; die Zerlegung in zwei Quadrate erklärt, warum die Schüssel in eine Richtung (Gerade $2x_1+x_2=0$) flacher ist, ohne die Null zu berühren. Verhindert Verwechslung mit PSD (Tal mit flacher Rinne) und Sattel.
- Bildunterschrift (Vorschlag): Die quadratische Form $\bx^\top\bA\bx$ zu $\bA=\bigl(\begin{smallmatrix}4&2\\2&3\end{smallmatrix}\bigr)$ ist eine Schüssel, die nur im Ursprung null erreicht.
- Verweis im Text (Vorschlag): im Beispiel nach der Gleichung „… (@abb:spd-schuessel)"
- Widget in der Nähe: ja, `SpdRichtung` (S54:40) – zeigt $\operatorname{diag}(1,-1)$ und $\operatorname{diag}(2,1)$ über Richtungen, nicht diese Matrix und nicht als Fläche; deshalb trotzdem Bild.

### 5.4 – A = LLᵀ als Formenschema   [Nutzen: mittel]
- Stelle: `src/chapters/05-lgs/S54.mdx:99` – vor „Bei einer symmetrischen Matrix steckt die gesamte Information schon in einer Dreieckshälfte." (Abschnitt „Der Zerlegungssatz")
- Lage: rand        Typ: Matrixschema
- Zeigt: $\bA=\bL\bL^\top$ in der Bildsprache des LU-Schemas: $\bA$ symmetrisches Quadrat (Diagonale als Spiegelachse), $\bL$ untere Dreiecksform mit positiven Diagonaleinträgen (kein „1"), $\bL^\top$ obere Dreiecksform, Spiegelpfeil zwischen beiden.
- Warum: Die Aussage „der obere Faktor ist die Transponierte des unteren" und der halbierte Aufwand $n^3/6$ gegenüber $n^3/3$ sind im Vergleich zum LU-Schema (nur ein Faktor gespeichert) sofort lesbar.
- Bildunterschrift (Vorschlag): Cholesky: Der obere Faktor ist die Spiegelung des unteren, $\bL^\top$; gespeichert wird nur $\bL$.
- Verweis im Text (Vorschlag): „… halbiert sich (@abb:cholesky-schema)" im Absatz nach dem Satz
- Widget in der Nähe: nein

---

## Kapitel 6

### 6.2 – Beispiel 3×2: ‖Ax‖² über dem Einheitskreis, Extremstellen   [Nutzen: hoch]
- Stelle: `src/chapters/06-svd/S62.mdx:323` – vor `:::beispiel[#singulaervektoren-der-beispielmatrix]` (alternativ schon bei S62:99 „ein gewichtetes Mittel der Eigenwerte", dann mit Vorgriff auf die Zahlen)
- Lage: rand        Typ: 3D-Fläche
- Zeigt: Die quadratische Form $q(\bx)=\bx^\top\bA^\top\bA\,\bx=6x_1^2+8x_1x_2+5x_2^2$ (aus $\bA^\top\bA=\bigl(\begin{smallmatrix}6&4\\4&5\end{smallmatrix}\bigr)$) als 3D-Fläche, darauf die über dem Einheitskreis liegende Kurve; Maxima ($\corange{9{,}531}$) über $\pm\cblue{\bv_1}=\pm(-0{,}750,\,-0{,}662)$ und Minima ($\corange{1{,}469}$) über $\pm\cblue{\bv_2}=\pm(0{,}662,\,-0{,}750)$ als Punkte markiert, $\bv_1$, $\bv_2$ als Pfeile in der Grundebene. Fläche über $[-1{,}2;\,1{,}2]^2$ (frei gewählt).
- Warum: Das Argument „gewichtetes Mittel der Eigenwerte, am größten für $\bv_1$, am kleinsten für $\bv_n$" und die Rolle der Eigenvektoren als Extremstellen auf der Sphäre ist bisher rein algebraisch; die Fläche zeigt, dass die Eigenvektoren die Hauptachsen der Schüssel sind und die Eigenwerte die Höhen darüber. (Hinweis aus `didaktik-2026-12-15/06a.md:76`.)
- Bildunterschrift (Vorschlag): Die Form $\bx^\top\bA^\top\bA\bx$ über dem Einheitskreis (Kurve): Die Maxima $\corange{\lambda_1}$ liegen über $\pm\cblue{\bv_1}$, die Minima $\corange{\lambda_2}$ über $\pm\cblue{\bv_2}$.
- Verweis im Text (Vorschlag): S62:99 „… ein gewichtetes Mittel der Eigenwerte (@abb:form-ueber-kreis)" und im Beispiel bei der Berechnung von $\bv_1$.
- Widget in der Nähe: ja, `EinheitskreisEllipse` (6.1) zeigt die Länge $\|\bA\bx\|$ über dem Winkel, aber für $2\times2$ und in einem anderen Abschnitt; `SingulaerwertRechner` (S62:426) zeigt den Bildkreis, nicht die Fläche. Deshalb trotzdem Bild.

### 6.2 – Rang-1-Beispiel: alle vier fundamentalen Unterräume   [Nutzen: hoch]
- Stelle: `src/chapters/06-svd/S62.mdx:530` – vor `:::beispiel[#alle-unterraeume-einer-rang-1-matrix]` (Absatz davor endet „Damit liefert die SVD Orthonormalbasen für alle vier fundamentalen Unterräume.")
- Lage: breit        Typ: 2D-Skizze
- Zeigt: Zwei Panels. Links $\R^n=\R^2$: Zeilenraum $\spann\{\cblue{\bv_1}\}$ mit $\cblue{\bv_1}=\tfrac1{\sqrt2}(1,1)^\top$ als Gerade, Kern $\spann\{\cblue{\bv_2}\}$, $\cblue{\bv_2}=\tfrac1{\sqrt2}(1,-1)^\top$, senkrecht dazu. Rechts $\R^m=\R^3$ (perspektivisch): Spaltenraum $\spann\{\cgreen{\bu_1}\}$, $\cgreen{\bu_1}=\tfrac1{\sqrt2}(1,1,0)^\top$, als Gerade; linker Kern $\spann\{\cgreen{\bu_2},\cgreen{\bu_3}\}$, $\cgreen{\bu_2}=\tfrac1{\sqrt2}(-1,1,0)^\top$, $\cgreen{\bu_3}=(0,0,1)^\top$, als Ebene senkrecht zu $\cgreen{\bu_1}$. Pfeil $\bA$ von links nach rechts: $\cblue{\bv_1}\mapsto\corange{2}\,\cgreen{\bu_1}$, $\cblue{\bv_2}\mapsto\bnull$.
- Warum: Die vier Räume, ihre Dimensionen ($1+1$ im $\R^2$, $1+2$ im $\R^3$) und die Orthogonalität jeweils zum Partner sind der Kern des Satzes zu den fundamentalen Unterräumen, im Text aber nur aufgezählt. Auch für 6.3 (Projektionen auf $\col(\bA)$ bzw. $\col(\bA^\top)$) wird das Bild wieder gebraucht.
- Bildunterschrift (Vorschlag): Die vier fundamentalen Unterräume zu $\bA=\bigl(\begin{smallmatrix}1&1\\1&1\\0&0\end{smallmatrix}\bigr)$: im $\R^2$ Zeilenraum und Kern, im $\R^3$ Spaltenraum und linker Kern; jeweils senkrecht aufeinander.
- Verweis im Text (Vorschlag): im Absatz „Das nächste Beispiel führt das vor (@abb:vier-unterraeume)" und in 6.3 bei der Projektionsaussage.
- Widget in der Nähe: nein

### 6.2 – SVD-Hauptsatz: Formate von U, Σ, Vᵀ   [Nutzen: hoch]
- Stelle: `src/chapters/06-svd/S62.mdx:610` – vor `:::satz[#singulaerwertzerlegung]` (Absatz davor „Stehen die $\cblue{\bv_i}$ als Spalten in einer Matrix …")
- Lage: breit        Typ: Matrixschema
- Zeigt: $\bA=\cgreen{\bU}\,\corange{\bSigma}\,\cblue{\bV^\top}$ als Rechteckschema in zwei Zeilen: (a) $m>n$ (hoch, schmal): $\bA$ hohes Rechteck $m\times n$, $\cgreen{\bU}$ Quadrat $m\times m$, $\corange{\bSigma}$ hohes Rechteck $m\times n$ mit Diagonalblock $r\times r$ oben links und Nullbereich, $\cblue{\bV^\top}$ Quadrat $n\times n$; (b) $m<n$ (breit). Maße an den Kanten, Blockaufteilung $r$ / $m-r$ / $n-r$ gestrichelt wie in @eq:singulaerwertzerlegung-2.
- Warum: Die Anführungszeichen um „diagonal" und die Aussage „$\bU$ $m\times m$, $\bV$ $n\times n$, $\bSigma$ wie $\bA$" bleiben ohne Bild abstrakt; es ist die häufigste Fehlerquelle (quadratische Σ). Das Bild ist die Referenz für 6.3 (reduzierte Form) und 6.4 (abgeschnittene Form).
- Bildunterschrift (Vorschlag): Formate der SVD für eine hohe und eine breite Matrix: $\bU$ und $\bV$ sind quadratisch, $\bSigma$ hat das Format von $\bA$; besetzt ist nur die Diagonale des $r\times r$-Blocks.
- Verweis im Text (Vorschlag): „… lauten die Gleichungen … zusammen $\bA\bV=\bU\bSigma$ (@abb:svd-formate)" und im Satz bei der Blockform; in 6.3/6.4 zurückverweisen.
- Widget in der Nähe: ja, `ReduzierteSvdBloecke` (S63:206) zeigt dasselbe Blockschema mit einstellbaren Formaten, steht aber erst eine Seite später in 6.3; im Druck fehlt es. Das Bild geht dem Satz voraus und liefert die Bezeichnungen; Widget bleibt als Vertiefung.

### 6.3 – Nullblöcke in Σ und was beim Reduzieren wegfällt   [Nutzen: mittel]
- Stelle: `src/chapters/06-svd/S63.mdx:12` – nach „### Nullblöcke in Sigma", vor „Für $\bA\in\R^{m\times n}$ mit $\rang(\bA)=r$ hat $\bSigma$ die Blockgestalt"
- Lage: breit        Typ: Matrixschema
- Zeigt: Das Schema aus 6.2 für ein $m>n$, $r<n$ (Maße frei gewählt), die Spalten von $\cgreen{\bU}$ ab $r+1$, die Zeilen von $\cblue{\bV^\top}$ ab $r+1$ und die Nullzeilen/-spalten von $\corange{\bSigma}$ ausgegraut und durch einen Pfeil „fällt weg" markiert; Rest = $\cgreen{\bU_r}\corange{\bSigma_r}\cblue{\bV_r^\top}$ als schmaleres Dreierprodukt darunter. Beschriftung $\cgreen{\bU_r}$ ($m\times r$), $\corange{\bSigma_r}$ ($r\times r$), $\cblue{\bV_r^\top}$ ($r\times n$).
- Warum: Der Text sagt „diese Nullen löschen ganze Spalten aus"; erst das Bild zeigt, welche Blöcke gemeint sind (nicht nur Σ, sondern auch Teile von U und V). Verhindert „$\bU_r$ ist orthogonal"-Fehler (Quiz S63).
- Bildunterschrift (Vorschlag): Von der vollen zur reduzierten SVD: Die Nullblöcke von $\bSigma$ löschen die Spalten $\bU_{m-r}$ und die Zeilen $\bV_{n-r}^\top$; übrig bleiben $\bU_r\bSigma_r\bV_r^\top$.
- Verweis im Text (Vorschlag): „… bleibt die reduzierte SVD (@abb:reduzierte-svd)" im Einleitungsabsatz oder bei der Aufteilung $\bU=(\bU_r\mid\bU_{m-r})$.
- Widget in der Nähe: ja, `ReduzierteSvdBloecke` (S63:206) – zeigt dasselbe interaktiv, aber erst nach Satz, Definition und Beispiel; deshalb ein statisches Bild am Abschnittsanfang. Falls das 6.2-Bild (Formate) um die Reduktion ergänzt wird, kann dieses Bild entfallen.

### 6.3 – Fortsetzung Pseudoinverse der Rang-1-Matrix: A A⁺ als Projektion   [Nutzen: hoch]
- Stelle: `src/chapters/06-svd/S63.mdx:286` – im oder vor `:::beispiel[#fortsetzung-die-pseudoinverse-der-rang-1]`; sinnvoll vor „Was $\bA\bA\pinv$ stattdessen tut, zeigt ein Testvektor"
- Lage: rand        Typ: 2D-Skizze (perspektivisch im $\R^3$)
- Zeigt: $\R^3$-Achsen, die Gerade $\col(\bA)=\spann\{(1,1,0)^\top\}$ (grün, mit $\cgreen{\bu_1}$), der Vektor $\bb=(1,3,5)^\top$, sein Fußpunkt $\bA\bA\pinv\bb=(2,2,0)^\top$ auf der Geraden, das Residuum $\bb-\bA\bA\pinv\bb=(-1,1,5)^\top$ rot, rechter Winkel am Fußpunkt (stimmt: Skalarprodukt mit $(1,1,0)$ ist null).
- Warum: „Projektion auf die Gerade im $\R^3$; die ersten beiden Einträge werden gemittelt, der dritte fällt weg" ist eine geometrische Aussage in Worten. Das Bild trägt auch die Idee, warum $\bA\bA\pinv\ne\bI_3$ (Rest senkrecht zum Spaltenraum geht verloren) und bereitet die Kleinste-Quadrate-Bemerkung dahinter vor.
- Bildunterschrift (Vorschlag): $\bA\bA\pinv$ projiziert $\bb=(1,3,5)^\top$ auf die Gerade $\col(\bA)$ (grün); das Residuum (rot) steht senkrecht darauf.
- Verweis im Text (Vorschlag): „… der Punkt von $\col(\bA)$, der $\bb$ am nächsten liegt (@abb:projektion-rang1)."
- Widget in der Nähe: ja, `PseudoinverseExplorer` (S63:~640) – steht voreingestellt auf $\bA=(1\ 1;\ 1\ 1)$ mit $\bb=(1,5)^\top$ im $\R^2$, also nicht dieses Beispiel; deshalb trotzdem Bild.

### 6.3 – Pseudoinverse als drei Etappen rückwärts   [Nutzen: mittel]
- Stelle: `src/chapters/06-svd/S63.mdx:220` – vor „Die reduzierte SVD zerlegt die Abbildung $\bx\mapsto\bA\bx$ in drei Etappen"
- Lage: breit        Typ: Diagramm
- Zeigt: Zwei Zeilen Kästen-und-Pfeile: oben $\R^n\xrightarrow{\cblue{\bV_r^\top}}\R^r\xrightarrow{\corange{\bSigma_r}}\R^r\xrightarrow{\cgreen{\bU_r}}\R^m$ (Abbildung $\bA$); darunter, gegenläufig, $\R^m\xrightarrow{\cgreen{\bU_r^\top}}\R^r\xrightarrow{\corange{\bSigma_r^{-1}}}\R^r\xrightarrow{\cblue{\bV_r}}\R^n$ ($\bA\pinv$). Dimensionen an den Kästen; unter $\R^n$ ein Hinweis „Kernanteil geht verloren" an der ersten Etappe.
- Warum: „Die drei Etappen rückwärts, Reihenfolge dreht sich um, Formate passen" (Bemerkung zum Bau) wird als Diagramm sofort prüfbar; zeigt, warum nur der Anteil im Zeilenraum zurückgewonnen wird.
- Bildunterschrift (Vorschlag): $\bA$ und $\bA\pinv$ als Ketten aus je drei Etappen: $\bA\pinv$ macht jede Etappe von $\bA$ in umgekehrter Reihenfolge rückgängig, soweit sie umkehrbar ist.
- Verweis im Text (Vorschlag): am Ende des Absatzes „Die drei Etappen rückwärts ergeben die folgende Matrix (@abb:pseudoinverse-etappen)."
- Widget in der Nähe: nein

### 6.4 – Summenform: A als Summe gewichteter Spalte-mal-Zeile-Bausteine   [Nutzen: hoch]
- Stelle: `src/chapters/06-svd/S64.mdx:37` – vor `:::satz[#summenform-der-svd]` (Absatz davor „… übrig bleibt für jeden von null verschiedenen Singulärwert genau ein Term.")
- Lage: breit        Typ: Matrixschema
- Zeigt: $\bA = \corange{\sigma_1}\,\cgreen{\bu_1}\cblue{\bv_1}^\top+\corange{\sigma_2}\,\cgreen{\bu_2}\cblue{\bv_2}^\top+\cdots+\corange{\sigma_r}\,\cgreen{\bu_r}\cblue{\bv_r}^\top$ als Rechteckschema: links $\bA$ ($m\times n$), jeder Summand ein schmaler grüner Spaltenstreifen mal schmaler blauer Zeilenstreifen ergibt ein volles Rechteck derselben Größe (Rang 1, schraffiert/farbig), davor der orange Skalar; Helligkeit der Summanden nimmt mit $i$ ab (Gewichte $\sigma_i$). Beschriftung „Rang 1" und „$\|\cdot\|_F=1$".
- Warum: Ein äußeres Produkt „Spalte mal Zeile = volle Matrix" ist für viele Lesende nicht anschaulich; die Idee „gleich große Bausteine, unterschiedlich gewichtet" trägt alles Folgende (Rang-$k$-Abschneiden, Eckart–Young, Kompression). (Hinweis aus `didaktik-2026-12-15/06b.md:74`.)
- Bildunterschrift (Vorschlag): Die Summenform: $\bA$ ist eine gewichtete Summe von $r$ Rang-1-Bausteinen $\bu_i\bv_i^\top$; die Gewichte $\sigma_i$ fallen ab.
- Verweis im Text (Vorschlag): „… genau ein Term (@abb:summenform)" und in der Definition der Rang-$k$-Approximation „die ersten $k$ Bausteine".
- Widget in der Nähe: nein (`RangKExplorer` S64:362 zeigt Bilder und Fehlerkurven, nicht die Baustein-Struktur)

### 6.4 – Beispiel „Eine Matrix aus zwei Bausteinen": Bildellipse und Rang-1-Näherung   [Nutzen: mittel]
- Stelle: `src/chapters/06-svd/S64.mdx:110` – vor `:::beispiel[#summenform-einer-2-2-matrix]` (alternativ am Absatz S64:198 „In @beispiel:summenform-einer-2-2-matrix ist der Rest …")
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Bild des Einheitskreises unter $\bA=\bigl(\begin{smallmatrix}4&0\\3&5\end{smallmatrix}\bigr)$ als Ellipse, Halbachsen $\corange{\sigma_1}\cgreen{\bu_1}=\sqrt{40}\cdot\tfrac1{\sqrt5}(1,2)^\top\approx(2{,}83;\,5{,}66)$ und $\corange{\sigma_2}\cgreen{\bu_2}=\sqrt{10}\cdot\tfrac1{\sqrt5}(2,-1)^\top\approx(2{,}83;\,-1{,}41)$ (grün, orange beschriftet). Dazu als Strecke das Bild unter $\bA_1$ (entlang $\bu_1$, Länge $2\sigma_1$), der Abstandspfeil zu $\sigma_2\bu_2$ als Fehler $\cred{\sqrt{10}\approx3{,}16}$.
- Warum: Verbindet Summenform, Eckart–Young („Rest = zweiter Baustein, Spektralnorm $\sigma_2$") und Geometrie aus 6.1/6.2: Rang 1 heißt, die Ellipse flach zu drücken. Die Zahl 5 für „nur erste Spalte behalten" (Gegenbeispiel im Text) lässt sich als längerer Fehler zeigen.
- Bildunterschrift (Vorschlag): Der Einheitskreis wird von $\bA$ zur Ellipse mit den Halbachsen $\sigma_1\bu_1$ und $\sigma_2\bu_2$; die Rang-1-Näherung $\bA_1$ drückt sie auf die Strecke entlang $\bu_1$.
- Verweis im Text (Vorschlag): am Ende des Beispiels „Der erste Baustein … die halbe (@abb:zwei-bausteine)" und bei „der Rest ist der zweite Baustein".
- Widget in der Nähe: nein (`EinheitskreisEllipse` in 6.1 deckt andere Matrix und keinen Rang-1-Fall ab)

### 6.4 – Typische Singulärwert-Verläufe und Ellenbogen   [Nutzen: mittel]
- Stelle: `src/chapters/06-svd/S64.mdx:274` – in `:::::vertiefung[Typische Singulärwert-Verläufe]`, vor „Wie gut sich eine Matrix überhaupt komprimieren lässt …" (oder bei S64:270 „In der Praxis wählt man $k$ oft am *Ellenbogen*")
- Lage: breit        Typ: Funktionsgraph
- Zeigt: $\sigma_i$ gegen $i=1,\dots,100$ als zwei Panels (links linear, rechts $\log\sigma_i$): exponentiell $\sigma_i=ce^{-\alpha i}$ (in der Log-Skala eine Gerade), polynomial $\sigma_i=c\,i^{-\alpha}$ mit $\alpha=1$ und $\alpha=1/4$, linear $\sigma_i=101-i$. Konstanten $c$ und das $\alpha$ der Exponentialkurve frei gewählt, normiert auf $\sigma_1=1$; Ellenbogen bei der Exponentialkurve nicht eingezeichnet, weil nur dort ein Knick sichtbar wäre (alternativ gestrichelte Markierung $k=10$ mit den im Text genannten Energieanteilen 95 % bzw. 27 %).
- Warum: Der Text beschreibt „Kurve wird flach", „Gerade in der Log-Auftragung" und Energieanteile in Worten; das Bild zeigt, warum das Rangargument vom Spektrum abhängt.
- Bildunterschrift (Vorschlag): Drei typische Spektren: schneller (exponentieller), polynomialer und linearer Abfall; in der logarithmischen Auftragung wird der exponentielle Abfall zur Geraden.
- Verweis im Text (Vorschlag): „Drei Muster begegnen uns immer wieder (@abb:spektren):"
- Widget in der Nähe: ja, `RangKExplorer` (S64:362) – zeigt Fehlerkurven nur für das eine Testbild, nicht die Spektrenformen; deshalb trotzdem Bild.

### 6.4 – Bildkompression: Formate von U_k, Σ_k, V_kᵀ   [Nutzen: mittel]
- Stelle: `src/chapters/06-svd/S64.mdx:320` – vor `:::beispiel[#ein-bild-mit-659-512-pixeln]`
- Lage: rand        Typ: Matrixschema
- Zeigt: $\bA$ ($659\times512$) als großes Rechteck, daneben $\cgreen{\bU_{50}}$ ($659\times50$, hoch und schmal), $\corange{\bSigma_{50}}$ ($50\times50$, klein), $\cblue{\bV_{50}^\top}$ ($50\times512$, flach und breit) im gleichen Maßstab; beschriftete Zahlen $32\,950$, $50$, $25\,600$ aus der Rechnung.
- Warum: „17,4 % des Originals" ist ein Flächenvergleich, der sich am Bild sofort erschließt; die Warnung „ab $k=288$ kein Gewinn mehr" folgt aus dem Wachsen der Streifen.
- Bildunterschrift (Vorschlag): Speicher der Rang-50-Approximation eines $659\times512$-Bildes: die drei Faktoren zusammen füllen nur gut ein Sechstel der Fläche von $\bA$.
- Verweis im Text (Vorschlag): „Für die Rang-50-Approximation brauchen wir dagegen … (@abb:kompression-formate)"
- Widget in der Nähe: ja, `RangKExplorer` (S64:362) – zeigt Bildfolgen und Fehlerkurven, nicht die Faktorformate; deshalb trotzdem Bild. Dieselbe Bildsprache wie 6.2/6.3.

### 6.4 – Empfehlungssystem: Nutzer × Genre × Film   [Nutzen: mittel]
- Stelle: `src/chapters/06-svd/S64.mdx:416` – vor `:::bemerkung[#was-die-faktoren-bedeuten]`
- Lage: rand        Typ: Diagramm
- Zeigt: $\bR_k\approx\cgreen{\bU_k}\corange{\bSigma_k}\cblue{\bV_k^\top}$ als Rechteckschema mit Beschriftung der Ränder: Zeilen = Nutzer ($m=4$), Spalten = Filme ($n=5$), die gemeinsame innere Dimension $k$ = „Genre-Achsen"; $\cgreen{\bU_k}$ „Nutzerprofile", $\cblue{\bV_k^\top}$ „Filmprofile", $\corange{\bSigma_k}$ „Gewichte". Ein Eintrag der Vorhersage hervorgehoben als Zeile von $\bU_k$ mal Spalte von $\bV_k^\top$.
- Warum: Die Bemerkung beschreibt „leben im Filmraum / im Nutzerraum" abstrakt; das Schema macht „Vorhersage = gewichtetes Skalarprodukt aus Nutzer- und Filmprofil" greifbar.
- Bildunterschrift (Vorschlag): Rang-$k$-Modell der Bewertungsmatrix: Jede Vorhersage ist das gewichtete Produkt einer Zeile von $\bU_k$ (Nutzerprofil) mit einer Spalte von $\bV_k^\top$ (Filmprofil).
- Verweis im Text (Vorschlag): „Was die Faktoren bedeuten (@abb:empfehlung-faktoren)" in der Bemerkung
- Widget in der Nähe: ja, `EmpfehlungsExplorer` (S64:439) – zeigt Auffüllregeln und Vorhersagen, keine Faktorstruktur.

### 6.1, 6.5 und Übungen – keine Stelle
- 6.1: Das einzige geometrische Beispiel hat ein Widget mit identischem Anfangszustand; der Rest ist algebraisch. Die Motivation „Eigenwertzerlegung ist limitiert" (rechteckige Matrix, Jordan-Block) hat nichts Anschauliches zu zeigen, das nicht eine Zeile Text sagt.
- 6.5: Zusammenfassung und Tabelle der drei Varianten (volle/reduzierte/abgeschnittene SVD). Falls die Bilder aus 6.2 bis 6.4 existieren, genügt der Rückverweis in der Tabelle `(@abb:svd-formate)`.

---

## Übersicht

| Abschnitt | Wörter (grob) | Kandidaten hoch / mittel |
| --- | --- | --- |
| 5.1 Grundlagen | 840 | 0 / 1 |
| 5.2 Lineare Gleichungssysteme | 1400 | 0 / 1 |
| 5.3 LU-Zerlegung | 2500 | 2 / 2 |
| 5.4 Cholesky | 2400 | 1 / 1 |
| 5.5 Zusammenfassung (Kap. 5) | 660 | 0 / 0 |
| 6.1 Motivation | 1700 | 0 / 0 |
| 6.2 Singulärwerte und Singulärvektoren | 3870 | 3 / 0 |
| 6.3 Reduzierte SVD und Pseudoinverse | 3590 | 1 / 2 |
| 6.4 Anwendungen | 3430 | 1 / 4 |
| 6.5 Zusammenfassung (Kap. 6) | 1170 | 0 / 0 |
| Übungsempfehlungen (beide) | 550 | 0 / 0 |
| **Summe** | **22190** | **8 / 11** |
