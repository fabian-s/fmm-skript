# Inventar statische Abbildungen, Gruppe d (Kap. 9 Tensoren, Kap. 11 Konvexität)

Gelesen: alle `.mdx` in `src/chapters/09-tensoren` (S91–S95) und
`src/chapters/11-konvexitaet` (S111–S115, SUe). Zeilennummern gelten für den
Stand von `randbilder-pilot` am 2026-12-16 (Zählung wie `cat -n`).
Bilder in `:::vertiefung`-Kästen sind mit „(in Vertiefung)" markiert: Das
Randbild muss auf oberster Ebene stehen, es käme dann vor den Kasten oder die
Stelle entfällt (Dozentenentscheidung).

Nicht eigens vorgeschlagen, weil schon ein Bild oder Widget direkt daneben:
- 9.1 (Fläche eines Rechtecks): `BilinearitaetsDemo` folgt dem Beispiel sofort
  und zeigt dasselbe (Vervierfachung gegen Verdopplung). Kein Kandidat.
- 11.3 Epigraph und konvex/konkav: `EpigraphSkizze` und `KonvexKonkavPanels`
  sind bereits statische Skizzen im Text.
- 11.2 PSD-Kegel: `PsdKegel` zeigt den Kegel in 3D.
- 11.4 Jensen: `JensenExplorer` zeigt beide Seiten der Ungleichung.
- 11.5 drei Landschaften und Abstieg: `Landschaften`, `AbstiegsBeckenSchaetzung`.
- 9.4 Fläche $2+3x-y+5xy$: das Widget `TensorbasisExplorer` hat sie als Preset
  (3D-Fläche und Höhenlinien); startet aber in „Ebene", siehe 9.4-a unten.

---

## 9.2 Tensoren

### 9.2-a – Stufe 0 bis 3 als Formen   [Nutzen: mittel]
- Stelle: `src/chapters/09-tensoren/S92.mdx:146` – vor `:::bemerkung[#stufe-und-warum-eine-menge-es-nicht-tut]` („Die Stufe zählt Indexpositionen, nicht Einträge …")
- Lage: rand        Typ: Matrixschema
- Zeigt: vier kleine Formen nebeneinander: Skalar (ein Kästchen), Vektor (Spalte aus $n$ Kästchen), Matrix (Gitter $n_1\times n_2$), Stufe 3 ($n_1\times n_2\times n_3$) als perspektivischer Quader bzw. Stapel von Matrixscheiben. Achsen mit den Indizes $i_1, i_2, i_3$ beschriftet. Kästchenzahlen frei gewählt (z. B. 1, 3, $3\times4$, $3\times4\times2$).
- Warum: Die Tabelle sagt „Stapel von Matrizen" nur in Worten; das Bild macht „Stufe = Zahl der Indexpositionen/Achsen" sichtbar und trennt sie von der Zahl der Einträge (Verwechslung Stufe/Dimension in der folgenden Bemerkung).
- Bildunterschrift: Stufe 0 bis 3: jede weitere Indexposition fügt eine Achse hinzu.
- Verweis im Text: im Satz „Die Stufe zählt Indexpositionen, nicht Einträge. Die ersten Fälle kennen wir (@abb:tensor-stufen):"
- Widget in der Nähe: ja, `TensorScheibenViewer` (Z. 234) – zeigt nur den Stufe-3-Stapel aus Scheiben und kommt erst nach der Dimensions-Bemerkung; das Bild ordnet Stufe 0–3 vorher ein und steht auch im PDF.

### 9.2-b – $k=1$: Matrix als nebeneinandergestellte Bildvektoren   [Nutzen: mittel]
- Stelle: `src/chapters/09-tensoren/S92.mdx:29` – vor „Stellen wir die $\corange{\ba_i}$ als Spalten nebeneinander, …"
- Lage: rand        Typ: Matrixschema
- Zeigt: $\bA = (\ba_1 \mid \dots \mid \ba_n)\in\R^{m\times n}$ als Spaltenstreifen (orange), darunter/daneben $\bx$ als blaue Spalte mit $x_1,\dots,x_n$, Pfeile von $x_i$ zur Spalte $\ba_i$ („$x_i\,\ba_i$ addiert sich auf"); ein markierter Eintrag mit beiden Indizes: $a_{i,j}$ liegt in Spalte $i$, Zeile $j$ (Eingangsindex = Spalte, Ausgangsindex = Zeile).
- Warum: Die Indexumkehr $(\bA)_{j,i}=a_{i,j}$ (Bemerkung gleich darunter) ist die Stolperstelle („wer unbesehen liest, erhält $\bA^\top$"); im Schema sieht man, welcher Index wohin gehört.
- Bildunterschrift: Der Eingangsindex $i$ wählt die Spalte, der Ausgangsindex $j$ die Zeile.
- Verweis im Text: „… ist diese gewichtete Summe das Matrix-Vektor-Produkt (@abb:matrix-aus-spalten)" und in der Bemerkung zur Indexreihenfolge.
- Widget in der Nähe: nein

### 9.2-c – Formen eines Faltungsschicht-Stapels   [Nutzen: mittel]
- Stelle: `src/chapters/09-tensoren/S92.mdx:321` – vor `:::beispiel[#feature-maps-eine-abbildung-von-tensoren]` (in Vertiefung, Kasten Z. 275–398)
- Lage: breit        Typ: Diagramm
- Zeigt: zwei Quader (Eingang $32\times224\times224\times3$, Ausgang $32\times56\times56\times64$) als Boxen im Maßstab der Kantenlängen (Höhe/Breite schrumpft um Faktor 4 je Richtung, Kanaltiefe wächst von 3 auf 64), Pfeil $c$ dazwischen, darunter die Eintragszahlen $4\,816\,896$ und $6\,422\,528$ und der Faktor $4/3$. Zahlen aus dem Text.
- Warum: „Auflösung fällt, Kanäle wachsen, Tensor wird trotzdem größer" ist die überraschende Aussage des Beispiels (und eine Quizfrage); Boxen zeigen sie auf einen Blick.
- Bildunterschrift: Die Faltungsschicht $c$ verkleinert Höhe und Breite, vergrößert die Kanalzahl, und der Ausgang hat mehr Einträge als der Eingang.
- Verweis im Text: im Beispiel nach „Kleiner wird der Tensor dabei nicht:" `(@abb:faltung-formen)`.
- Widget in der Nähe: nein (nur das Foto der VGG16-Feature-Maps)

---

## 9.3 Produkte von Tensoren

### 9.3-a – Äußeres Produkt $\bv\otimes\bw$: Multiplikationstafel und Spalten auf einer Geraden   [Nutzen: hoch]
- Stelle: `src/chapters/09-tensoren/S93.mdx:52` – vor `:::beispiel[#aeusseres-produkt-zweier-vektoren]`
- Lage: breit        Typ: Matrixschema + 2D-Skizze (zwei Teilbilder)
- Zeigt: links das Schema: $\bv=(1,2)^\top$ (blau) als Spalte links, $\bw^\top=(-2,3,-11)$ (grün) als Zeile oben, im Innern die orangen Einträge $\begin{smallmatrix}-2&3&-11\\-4&6&-22\end{smallmatrix}$ („Zeile $i$ = $v_i\,\bw^\top$, Spalte $j$ = $w_j\,\bv$"). Rechts die drei Spalten $(-2,-4)$, $(3,6)$, $(-11,-22)$ als orange Pfeile in der Ebene, alle auf der Geraden durch $\bv=(1,2)^\top$ (blau, gestrichelt verlängert).
- Warum: „Jede Spalte ist ein Vielfaches von $\bv$" und damit Rang 1 ist der Merksatz des Abschnitts; beide Teilbilder belegen ihn an den Zahlen des Beispiels.
- Bildunterschrift: Im äußeren Produkt aus $\bv$ und $\bw$ ist jede Spalte ein Vielfaches von $\bv$; alle Spalten liegen auf einer Geraden.
- Verweis im Text: nach „Die zweite Zeile ist das Doppelte der ersten …" `(@abb:aeusseres-produkt)`.
- Widget in der Nähe: ja, `RangEinsExplorer` (Z. 83) – nur $\R^2\times\R^2$ mit Standard $\bv=(1,1)$, $\bw=(1,0)$, zeigt weder die Tafel noch die Zahlen des Beispiels ($\R^2\otimes\R^3$); deshalb trotzdem Bild.

### 9.3-b – SVD als Summe von Rang-1-Bausteinen   [Nutzen: mittel]
- Stelle: `src/chapters/09-tensoren/S93.mdx:170` – vor `:::bemerkung[#die-svd-als-summe-aeusserer-produkte]`
- Lage: breit        Typ: Matrixschema
- Zeigt: $\bA = \sigma_1\,\bu_1\bv_1^\top + \sigma_2\,\bu_2\bv_2^\top + \dots$ als Gleichung aus Rechtecken: links großes Rechteck $\bA\in\R^{m\times n}$ (grau), rechts $r$ Summanden, jeder eine orangefarbene dünne Spalte $\bu_i$ (blau) mal dünne Zeile $\bv_i^\top$ (grün) mit $\sigma_i$ davor, Größen nach Abnehmen der $\sigma_i$ abgestuft. Format $m,n,r$ frei gewählt.
- Warum: Die Summenform ist die Bauanleitung der SVD; als Blockschema ist sofort klar, dass jeder Summand einen Streifen-mal-Streifen-Block bildet und nach $k$ Termen die beste Rang-$k$-Näherung entsteht. Hinweis: Kapitel SVD (Gruppe anderer Agent) hat womöglich dasselbe Schema; vor dem Zeichnen abgleichen.
- Bildunterschrift: Die SVD zerlegt $\bA$ in $r$ Rang-1-Bausteine $\sigma_i\,\bu_i\otimes\bv_i$.
- Verweis im Text: im ersten Satz der Bemerkung `(@abb:svd-bausteine)`.
- Widget in der Nähe: nein

### 9.3-c – Tensorprodukt dreier Vektoren: der $2\times2\times2$-Quader   [Nutzen: hoch]
- Stelle: `src/chapters/09-tensoren/S93.mdx:339` – vor `:::beispiel[#tensorprodukt-dreier-vektoren]`
- Lage: rand (alternativ breit, wenn die Einträge groß gesetzt werden)        Typ: Matrixschema (perspektivischer Würfel)
- Zeigt: Würfel mit acht Zellen, Achsen $i$ (nach unten), $j$ (nach rechts), $k$ (in die Tiefe); die Zellen tragen $T_{i,j,k}$ aus dem Text: Scheibe $k=1$: $21, 35 / 42, 70$ (vordere Fläche), Scheibe $k=2$: $33, 55 / 66, 110$ (hintere Fläche). Daneben schmal die Faktoren $\bu=(1,2)$ blau, $\bv=(3,5)$ grün, $\bw=(7,11)$ violett an den drei Achsen.
- Warum: „drei Vektoren spannen einen Quader auf" und „jede Scheibe ist ein Vielfaches derselben Rang-1-Matrix" (Faktor $w_k$) sieht man, wenn die Scheiben als Vorder- und Rückseite desselben Würfels erscheinen; der Text rechnet nur Einträge in Zeilen.
- Bildunterschrift: Der Tensor $\bu\otimes\bv\otimes\bw$ als Würfel: Die hintere Scheibe ist das $11/7$-fache der vorderen.
- Verweis im Text: nach „Alle acht Einträge, geordnet nach der dritten Indexposition:" `(@abb:tensorprodukt-wuerfel)`; auch in der Bemerkung „drei Vektoren einen Quader" (Z. 303).
- Widget in der Nähe: ja, `TensorScheibenViewer` in 9.2 (mehrere Seiten davor) – zeigt einen beliebigen Stapel, nicht diesen Tensor.

### 9.3-d – Kroneckerprodukt $\bA\kron\bB$ als Blockmatrix   [Nutzen: hoch]
- Stelle: `src/chapters/09-tensoren/S93.mdx:423` – vor `:::beispiel[#kroneckerprodukt-zweier-kleiner-matrizen]` (Verweis auch bei `:::bemerkung` Z. 460)
- Lage: breit        Typ: Matrixschema (Heatmap mit Blockgitter)
- Zeigt: die $6\times6$-Matrix aus dem Text als Raster, Einträge als Zahlen in den Zellen (Nullen blass), dicke Blockgrenzen in $2\times2$ Blöcken à $3\times3$. Block $(1,1)$ blau beschriftet „$1\cdot\bB$", $(1,2)$ „$0\cdot\bB$" (leer), $(2,1)$ „$2\cdot\bB$", $(2,2)$ „$5\cdot\bB$". Der Eintrag $-5$ (Zeile 6, Spalte 4) hervorgehoben mit Klammern: $a_{2,2}b_{3,1}$, Block $(2,2)$, Position $(3,1)$ im Block. Alle Zahlen aus dem Beispiel.
- Warum: Die Indexformel $(i_1-1)p+j_1$ ist abstrakt; das Bild macht „Index des ersten Faktors läuft langsam (Block), des zweiten schnell (innerhalb)" greifbar und zeigt den leeren Block bei $a_{12}=0$.
- Bildunterschrift: $\bA\kron\bB$ besteht aus Kopien von $\bB$, skaliert mit den Einträgen von $\bA$; der Eintrag $-5$ liegt im Block $(2,2)$ an der Stelle $(3,1)$.
- Verweis im Text: im Beispiel „Blockweise notiert und dann ausgeschrieben (@abb:kronecker-bloecke)" und in der Bemerkung bei „landet … in Zeile 6 und Spalte 4".
- Widget in der Nähe: ja, `KroneckerRechner` (Z. 539) – zeigt $\bB^\top\kron\bA$ mit einstellbaren Matrizen, nicht diesen Fall und nicht die Indexmarkierung.

### 9.3-e – $\bS\kron\bI_n$ gegen $\bI_n\kron\bS$ als Muster   [Nutzen: hoch]
- Stelle: `src/chapters/09-tensoren/S93.mdx:553` – vor `:::beispiel[#s-k-i-n-verteilt-die-eintraege]` (oder nach Z. 603, vor „Anwendung: separierbare Kovarianz")
- Lage: breit        Typ: Matrixschema (zwei Heatmaps nebeneinander)
- Zeigt: links $\bS\kron\bI_n$, rechts $\bI_n\kron\bS$, jeweils als Raster mit gefüllten (orange) und leeren Zellen. Textfall $p=n=2$, $\bS=\begin{smallmatrix}1&2\\3&4\end{smallmatrix}$ mit den Zahlen $1,0,2,0/\dots$; besser zusätzlich $p=3$, $n=3$ (frei gewählt) für das Muster: links $3\times3$ Blöcke aus Diagonalen, rechts drei $\bS$-Kästen auf der Diagonalen. Darunter die Beschriftung der Sortierung: „nach Messung" bzw. „nach Person".
- Warum: Die Reihenfolge der Faktoren entscheidet über die Struktur; nebeneinander sieht man den Unterschied sofort (Hinweis im Didaktikbericht 09a). Beugt der Verwechslung „$\bA\kron\bB=\bB\kron\bA$" vor.
- Bildunterschrift: Derselbe Zahlenvorrat, andere Anordnung: $\bS\kron\bI_n$ verteilt jeden Eintrag $s_{ij}$ in eine Diagonale, $\bI_n\kron\bS$ ist blockdiagonal mit $n$ Kopien von $\bS$.
- Verweis im Text: am Ende des zweiten Beispiels „Die Reihenfolge der Faktoren legt also fest, wie die Daten sortiert sind (@abb:kronecker-muster)."
- Widget in der Nähe: ja, `KroneckerRechner` (Z. 539, davor) – zeigt Block-Darstellung mit frei wählbaren Matrizen; ohne Voreinstellung $\bI$, deshalb trotzdem Bild.

### 9.3-f – Separierbare Kovarianz $4\times4$: Beobachtungsordnung und Blöcke   [Nutzen: mittel]
- Stelle: `src/chapters/09-tensoren/S93.mdx:632` – vor `:::beispiel[#zwei-orte-zwei-zeitpunkte]`
- Lage: rand        Typ: Matrixschema
- Zeigt: die $4\times4$-Matrix $\bSigma$ aus dem Text als Raster mit Blockgrenzen (2×2 Blöcke); Zeilen und Spalten mit (Ort 1, Zeit 1), (Ort 2, Zeit 1), (Ort 1, Zeit 2), (Ort 2, Zeit 2) beschriftet; die erste Zeile mit den vier Fällen der Tabelle farbig markiert ($2{,}0$, $0{,}5$, $1{,}6$, $0{,}4$) und Blockfaktoren $1{,}0\,\bSigma_S$, $0{,}8\,\bSigma_S$ angeschrieben. Zahlen aus dem Beispiel.
- Warum: Die Ordnung „Zeit langsam, Ort schnell" und die Herkunft der vier Werte (Zeitfaktor × Ortsfaktor) liest man im Schema ab; die Tabelle im Text bleibt abstrakt.
- Bildunterschrift: In $\bSigma=\bSigma_T\kron\bSigma_S$ geben die Blöcke die Zeitkorrelation, die Einträge in den Blöcken die Ortskorrelation.
- Verweis im Text: nach „Damit lesen wir die erste Zeile ab:" `(@abb:separierbar-bloecke)`.
- Widget in der Nähe: nein (`SeparierbareKovarianzDemo` zählt nur Parameter)

---

## 9.4 Tensorprodukt von Vektorräumen

### 9.4-a – Die vier Basisflächen von $\Pcal_1\otimes\Pcal_1$   [Nutzen: hoch]
- Stelle: `src/chapters/09-tensoren/S94.mdx:368` – vor `:::beispiel[#die-tensorproduktbasis-von-p-p]`
- Lage: breit        Typ: 3D-Fläche (vier kleine Flächen nebeneinander)
- Zeigt: $\phi_1=1$, $\phi_2=x$, $\phi_3=y$, $\phi_4=xy$ auf $[0,1]^2$ als vier 3D-Flächen mit gleicher Blickrichtung und gleicher $z$-Skala; Achsen $x$ (blau), $y$ (grün); unter jeder Fläche die Beschriftung $1\otimes1$, $x\otimes1$, $1\otimes y$, $x\otimes y$. Ecken-Geraden der verdrehten Fläche $xy$ (achsenparallele Schnitte sind Geraden) hervorgehoben.
- Warum: Die Tensorproduktbasis wird erst greifbar, wenn man die vier Bausteine einzeln sieht: Ebene, Ebene, Ebene, und die Sattelfläche $xy$, die als Einzige koppelt. Das Widget kombiniert nur schon Koeffizienten, zeigt aber nie die einzelnen Basisfunktionen.
- Bildunterschrift: Die Tensorproduktbasis $\{1,x,y,xy\}$ auf dem Quadrat; nur $xy$ ist keine Ebene.
- Verweis im Text: nach „… die vier Produkte, ausgewertet nach (Gl.)" `(@abb:tensorbasis-p1)`.
- Widget in der Nähe: ja, `TensorbasisExplorer` (Z. 444) – startet im Preset „Ebene" und mischt Koeffizienten; die Einzelbasis zeigt er nicht, deshalb trotzdem Bild.

### 9.4-b – $\bI_2$ als Summe zweier elementarer Tensoren   [Nutzen: mittel]
- Stelle: `src/chapters/09-tensoren/S94.mdx:162` – vor `:::beispiel[#die-einheitsmatrix-ist-kein-elementarer]`
- Lage: rand        Typ: Matrixschema
- Zeigt: $\bI_2 = \be_1\otimes\be_1 + \be_2\otimes\be_2$ als Gleichung aus $2\times2$-Rastern: links $\bI_2$ (Einsen orange, Rang 2), rechts zwei Summanden, in denen je eine Zeile/Spalte-Kreuzung die Eins trägt; über jedem Summanden Spalte (blau) und Zeile (grün) des Faktors. Zahlen aus dem Beispiel.
- Warum: „Kein einzelnes Produkt, aber Summe von zwei" ist der zentrale Gedanke der Unterscheidung Element/Raum; die Raster zeigen, dass ein elementarer Tensor ein „Kreuz" aus nur einer Zeile und Spalte hat.
- Bildunterschrift: Die Einheitsmatrix hat Rang 2, ist also kein elementarer Tensor, aber die Summe von zwei.
- Verweis im Text: bei „Aber ein Element des Raums." `(@abb:einheitsmatrix-summe)`.
- Widget in der Nähe: nein

### 9.4-c – Kronecker-Designmatrix: Formate der Faktoren und des Produkts   [Nutzen: mittel]
- Stelle: `src/chapters/09-tensoren/S94.mdx:478` – vor `:::bemerkung[#kronecker-designmatrix-tensorprodukt-splines]`
- Lage: breit        Typ: Matrixschema (Größenverhältnisse)
- Zeigt: zwei schlanke Rechtecke $\bB_y\in\R^{50\times6}$ und $\bB_x\in\R^{50\times6}$ und daneben das $\bB_y\kron\bB_x$ als großes Rechteck $2500\times36$ im maßstäblichen Verhältnis (Höhe sehr groß, Breite 6-fach), Blockgitter $50\times6$-Blöcke angedeutet; Beschriftung der Eintragszahlen $n_xn_yK_xK_y$ gegen $n_xK_x+n_yK_y$ (hier $90\,000$ gegen $600$). Zahlen aus dem R-Code des Textes.
- Warum: Dass man die große Designmatrix nie aufbauen sollte, ist ein Größenargument; das Bild macht den Unterschied sichtbar.
- Bildunterschrift: Zwei kleine Faktoren erzeugen eine Designmatrix mit $2500\times36$ Einträgen, die wir nie aufbauen müssen.
- Verweis im Text: nach „Dicht ausgeschrieben hat die Designmatrix das Format …" `(@abb:kronecker-design)`.
- Widget in der Nähe: nein

---

## 9.5 Zusammenfassung

### 9.5-a – $\vec$: Spalten untereinanderhängen   [Nutzen: mittel]
- Stelle: `src/chapters/09-tensoren/S95.mdx:62` – vor `:::definition[#zusammenfassung-vektorisierung]` (oder vor Z. 74)
- Lage: rand        Typ: Matrixschema
- Zeigt: $\bX=\begin{smallmatrix}1&3&5\\2&4&6\end{smallmatrix}$ als Raster mit drei farbigen Spalten (Spalte 1 blau, 2 grün, 3 orange) und rechts daneben der Vektor $\vec(\bX)=(1,2,3,4,5,6)^\top$ als Spalte, in den drei Farben gestapelt; Pfeile von den Spalten in den Stapel. Zahlen aus dem Text.
- Warum: Spaltenweise stapeln (nicht zeilenweise) ist die Konvention, an der der vec-Trick und die Reihenfolge $\bB^\top\kron\bA$ hängt.
- Bildunterschrift: $\vec(\bX)$ hängt die Spalten von $\bX$ untereinander.
- Verweis im Text: nach der Definition „… Für $\bX=\dots$ ist $\vec(\bX)=\dots$ (@abb:vec)".
- Widget in der Nähe: ja, `VektorisierungMatrixgleichung` (Z. 185) – zeigt den Operator $\bB^\top\kron\bA$, aber nicht das Stapeln selbst.

---

## 11.1 Konvexkombinationen und konvexe Hülle

### 11.1-a – Drei Gewichtstripel im und neben dem Dreieck   [Nutzen: mittel]
- Stelle: `src/chapters/11-konvexitaet/S111.mdx:77` – vor „Ein Fall mit $k=3$: Aus $\bx_1=(0,0)^\top$, …"
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Dreieck mit den Ecken $(0,0)$, $(2,0)$, $(1,2)$ (orange), der grüne Punkt $(0{,}75;\,0{,}5)$ (Gewichte $\tfrac12,\tfrac14,\tfrac14$) im Innern, die roten Punkte $(1,-2)$ (Gewichte $1,1,-1$) unter dem Dreieck und $(3,2)$ (Gewichte $0,1,1$) rechts daneben, jeweils mit den Gewichten beschriftet.
- Warum: Der Absatz sagt in Worten „im Dreieck", „unter", „rechts daneben"; das Bild zeigt, was jede der beiden Bedingungen (nichtnegativ, Summe 1) einzeln verletzt. Ergänzt die Pilotbilder (Ebene/Gerade/Strecke) um den Fall mit drei Punkten.
- Bildunterschrift: Konvexkombination der drei Ecken (grün) und zwei Punkte, bei denen je eine der beiden Bedingungen an die Gewichte verletzt ist (rot).
- Verweis im Text: im Absatz „… im Dreieck mit diesen Ecken (@abb:dreieck-gewichte)".
- Widget in der Nähe: ja, `KonvexkombinationsExplorer` (Z. 185, direkt danach) – dasselbe Dreieck, aber mit beweglichem Punkt; die drei konkreten Gewichtstripel zeigt es nicht, und im PDF fehlt es. Deshalb nur mittel.

---

## 11.2 Konvexe Mengen

### 11.2-a – Konvex und nicht konvex nebeneinander   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S112.mdx:14` – vor `:::definition[#konvexe-menge]`
- Lage: rand        Typ: 2D-Skizze (zwei Teilbilder)
- Zeigt: links eine konvexe Menge (abgerundetes Gebilde) mit zwei Punkten $\bx,\by$ und der ganz drinliegenden Strecke (grün); rechts eine bohnenförmige nichtkonvexe Menge mit $\bx,\by$, deren Strecke den Rand verlässt (Teilstück rot). Formen und Lage frei gewählt.
- Warum: Die Definition spricht über „alle Paare"; das Bild fasst „ein einziges herausragendes Paar widerlegt" zusammen, bevor die Formalität kommt. Es ist der zum Pilotbild `sehne` passende Begriffsabsatz für Mengen.
- Bildunterschrift: Bei einer konvexen Menge liegt die Strecke zwischen je zwei Punkten in der Menge (links); ein herausragendes Paar genügt, um Konvexität zu widerlegen (rechts).
- Verweis im Text: in der Bemerkung „Konvex heißt also: … (@abb:konvexe-menge)".
- Widget in der Nähe: ja, `KonvexTest` (Z. 43) – vier feste Mengen (Scheibe, Ring, Dreieck, Parabelunterseite) mit ziehbaren Punkten; keine frei gewählte Nicht-Konvexität und nicht im PDF. Das Bild gehört vor die Definition, das Widget zum Ausprobieren danach.

### 11.2-b – Extrempunkte: Scheibe, Quadrat, Dreieck   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S112.mdx:228` – vor `:::definition[#konvexe-mengen-extrempunkt]`
- Lage: breit        Typ: 2D-Skizze (drei Teilbilder)
- Zeigt: drei konvexe Mengen mit markierten Extrempunkten (orange): die Kreisscheibe (der ganze Rand ist extrem), das Quadrat $[-1,1]^2$ (nur die vier Ecken; zusätzlich der Randpunkt $(1,0)$ als Mittelpunkt der Strecke von $(1,-\tfrac12)$ nach $(1,\tfrac12)$, grün), das Dreieck (drei Ecken). Zahlen für das Quadrat aus dem Text.
- Warum: Die Definition ($\bz=\lambda\bu+(1-\lambda)\bw\Rightarrow\bu=\bw=\bz$) ist ein Satz über alle Zerlegungen; das Bild zeigt „liegt in keiner ganz in der Menge verlaufenden Strecke im Inneren" und dass die Norm die Extrempunkte bestimmt (Ball der 2-Norm gegen Ball der $\infty$-Norm).
- Bildunterschrift: Extrempunkte (orange): bei der Scheibe jeder Randpunkt, beim Quadrat und beim Dreieck nur die Ecken.
- Verweis im Text: nach der Definition „Ein Extrempunkt liegt also auf keiner Strecke … (@abb:extrempunkte)"; zitierbar auch im Vertiefungskasten (Z. 263–266).
- Widget in der Nähe: nein (`HuellenSchaetzung` in 11.1 zeigt Extrempunkte einer Punktwolke, nicht Mengen)

### 11.2-c – Der Simplex $\Delta^3$ im $\R^3$   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S112.mdx:269` – vor `:::beispiel[#der-simplex]`
- Lage: rand        Typ: 3D-Fläche (Dreieck im Raum)
- Zeigt: perspektivisches Koordinatensystem $x_1,x_2,x_3$, das Dreieck mit den Ecken $\be_1,\be_2,\be_3$ (orange, Extrempunkte), ein innerer Punkt $\bp=(0{,}2;\,0{,}5;\,0{,}3)^\top$ (grün); die Kante $\Delta^2$ von $\be_1$ nach $\be_2$ angedeutet. Zahlen aus dem Beispiel.
- Warum: Im Text steht „$\Delta^3$ ist das Dreieck mit den Ecken $\be_1,\be_2,\be_3$ im $\R^3$" nur in Worten; das Bild zeigt, dass eine Wahrscheinlichkeitsverteilung über drei Kategorien ein Punkt in diesem Dreieck ist und die Extrempunkte die entarteten Verteilungen sind.
- Bildunterschrift: Der Simplex $\Delta^3$ ist ein Dreieck im $\R^3$: Seine Ecken sind die entarteten Verteilungen, $\bp$ eine kategoriale Verteilung.
- Verweis im Text: bei „Geometrie. $\Delta^3$ das Dreieck mit den Ecken … (@abb:simplex)" und bei „Bedeutung in der Statistik".
- Widget in der Nähe: nein

### 11.2-d – Vier Operationen, die Konvexität erhalten, und ein Gegenbeispiel   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S112.mdx:496` – vor `:::satz[#konvexitaetserhaltung]` (Verweis bei Z. 511 „Die Vereinigung fehlt")
- Lage: breit        Typ: 2D-Skizze (fünf Teilbilder)
- Zeigt: je ein kleines Beispiel: (1) Schnitt zweier überlappender Scheiben (Linse), (2) Produkt $[0,1]\times[0,1]$ zweier Intervalle als Rechteck, (3) affines Bild: Kreisscheibe wird zu Ellipse (Pfeil $f$), (4) Summe zweier Mengen (Dreieck $\oplus$ Scheibe, abgerundetes Dreieck), (5) rot: die Vereinigung $[0,1]\cup[2,3]$ auf der Zahlengeraden mit Mittelpunkt $1{,}5$ außerhalb. Formen und Maße frei gewählt außer (5).
- Warum: Vier abstrakte Regeln und eine Warnung; das Bild gibt jeder Regel eine Gestalt und merkt sich den Irrtum „Vereinigung" (Didaktikbericht 11a, Punkt 19 und „fehlende Bilder (b)").
- Bildunterschrift: Schnitt, Produkt, affines Bild und Summe konvexer Mengen sind konvex; die Vereinigung zweier konvexer Mengen im Allgemeinen nicht.
- Verweis im Text: im Satz „… sind auch die folgenden Mengen konvex (@abb:konvex-erhaltend)" und bei der Vereinigung.
- Widget in der Nähe: nein

### 11.2-e – Das Dreieck als Schnitt dreier Halbebenen   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S112.mdx:578` – vor `:::beispiel[#ein-dreieck-als-schnitt-dreier]`
- Lage: rand        Typ: 2D-Skizze
- Zeigt: die drei Halbebenen $x+y\le1$, $x\ge0$, $y\ge0$ als getönte Streifen mit Randgeraden und Normalenpfeilen (der Normalenvektor $\ba$ zeigt aus der Menge hinaus, z. B. $\ba=(-1,0)^\top$ für $\Xcal_2$), ihr Schnitt als dunkles Dreieck mit den Ecken $(0,0)$, $(1,0)$, $(0,1)$ (orange). Zahlen aus dem Beispiel.
- Warum: Dass drei Ungleichungen ein Dreieck ergeben und dass jede Halbebene eine Seite einer Hyperebene ist, ist rein geometrisch; das Bild verknüpft Gleichungen und Dreieck und bereitet Polyeder (zulässige Mengen) vor.
- Bildunterschrift: Das Dreieck ist der Schnitt der drei Halbebenen $\Xcal_1$, $\Xcal_2$, $\Xcal_3$.
- Verweis im Text: nach „… und der ist … also das Dreieck mit den Ecken (@abb:dreieck-schnitt)".
- Widget in der Nähe: nein

### 11.2-f – Budgetbeispiel: 19 Gitterpunkte, Hülle und Zielgerade   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S112.mdx:773` – vor `:::beispiel[#auswahl-unter-einer-budgetschranke]` (zugleich vor dem Satz „Im Bild: Punkte mit gleichem Zielwert" Z. 691 möglich)
- Lage: rand (Raster $7\times5$ passt in 240 px)        Typ: 2D-Skizze
- Zeigt: die 19 Gitterpunkte $\bx\in\N_0^2$ mit $2x_1+3x_2\le12$ als Punkte, die konvexe Hülle als Dreieck mit den Ecken $(0,0)$, $(6,0)$, $(0,4)$ (orange, Extrempunkte), Pfeil $\bv=(5,8)^\top$; Niveaugerade $5x_1+8x_2=32$ durch $(0,4)$ (grün, berührt nur die Ecke), der zweitbeste Punkt $(3,2)$ (rot, Wert 31) als Mittelpunkt von $(6,0)$ und $(0,4)$, Zielwerte 0, 30, 32 an den Ecken. Zahlen aus dem Beispiel.
- Warum: Der Satz „lineare Ziele werden in Ecken angenommen" braucht das Bild der parallelen Geraden gleichen Zielwerts, die bis zur letzten Berührung verschoben werden (Didaktikbericht 11a: „fehlendes Bild (a)"); das Beispiel liefert alle Zahlen.
- Bildunterschrift: Von den 19 zulässigen Punkten genügt es, die drei Ecken der Hülle zu prüfen; die Zielgerade $5x_1+8x_2=32$ berührt die Hülle nur in $(0,4)$.
- Verweis im Text: im Absatz „Im Bild: Punkte mit gleichem Zielwert …" und im Beispiel „drei Punkte geprüft statt neunzehn" `(@abb:budget)`.
- Widget in der Nähe: nein (der Didaktikbericht nennt das Widget als „fehlt")

### 11.2-g – Konvex gegen Kegel   [Nutzen: mittel]
- Stelle: `src/chapters/11-konvexitaet/S112.mdx:399` – vor „$\Pcal_n$ ist außerdem ein *Kegel* (cone): …"
- Lage: rand        Typ: 2D-Skizze (zwei Teilbilder)
- Zeigt: links eine Kreisscheibe (konvex, kein Kegel; Strahl vom Ursprung aus, der die Scheibe verlässt, gestrichelt), rechts die beiden Koordinatenachsen des $\R^2$ (Kegel, nicht konvex; Strecke zwischen $(1,0)$ und $(0,1)$ rot außerhalb). Zahlen frei gewählt, aber aus dem Text die Beispielbeschriftung.
- Warum: Zwei Eigenschaften, die sich leicht verwechseln lassen; die beiden Beispiele aus dem Text sind genau die Gegenbeispiele.
- Bildunterschrift: Links konvex, aber kein Kegel; rechts ein Kegel, aber nicht konvex.
- Verweis im Text: im Satz „Eine Kreisscheibe ist konvex, aber kein Kegel … (@abb:kegel-konvex)".
- Widget in der Nähe: ja, `PsdKegel` (Z. 457, danach) – zeigt den Kegel der PSD-Matrizen, nicht diese beiden Gegenbeispiele; deshalb nur mittel.

---

## 11.3 Projektion und konvexe Funktionen

### 11.3-a – Kriterium des stumpfen Winkels   [Nutzen: mittel]
- Stelle: `src/chapters/11-konvexitaet/S113.mdx:145` – vor `:::satz[#kriterium-des-stumpfen-winkels]` (Absatz „Geometrisch heißt …" Z. 156)
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Einheitskreisscheibe (blau) mit $\bx=(1{,}6;\,1{,}2)^\top$ außerhalb, $\corange{\wh{\bx}}=(0{,}8;\,0{,}6)^\top$ am Rand; die Strecke $\bx-\wh{\bx}$ (orange), die Tangente in $\wh{\bx}$ als Trennlinie, zwei weitere Punkte $\by_1,\by_2$ der Scheibe (frei gewählt) mit den Pfeilen $\by-\wh{\bx}$ und dem Winkel $\ge90^\circ$ markiert. Zahlen aus dem Text.
- Warum: „Die Menge liegt auf einer Seite der Hyperebene durch $\wh{\bx}$, senkrecht auf $\bx-\wh{\bx}$" und „Winkel mindestens $90^\circ$" sind rein geometrisch gesagt; das Bild zeigt beides gleichzeitig.
- Bildunterschrift: Für jeden Punkt $\by$ der Menge bilden $\bx-\wh{\bx}$ und $\by-\wh{\bx}$ einen Winkel von mindestens $90^\circ$; die Tangente in $\wh{\bx}$ trennt $\bx$ von der Menge.
- Verweis im Text: im Absatz nach dem Satz „Geometrisch heißt … (@abb:stumpfer-winkel)".
- Widget in der Nähe: ja, `ProjektionsWidget` (Z. 266, etwa 120 Zeilen weiter) – dieselbe Scheibe mit Voreinstellung $\bx=(1{,}6;1{,}2)$, zeigt die Trennlinie, aber nicht den Winkel zu weiteren Punkten $\by$. Deshalb nur mittel.

### 11.3-b – Die drei Voraussetzungen des Projektionstheorems   [Nutzen: mittel]
- Stelle: `src/chapters/11-konvexitaet/S113.mdx:119` – vor `:::bemerkung[#jede-voraussetzung-wird-gebraucht]` (in Vertiefung, Kasten Z. 35–140)
- Lage: breit        Typ: 2D-Skizze (zwei Teilbilder)
- Zeigt: links der offene Einheitsball, $\bx=(2,0)^\top$, Abstandsfolge zum Rand $(1,0)$ (nicht angenommen, offener Kreisrand gestrichelt); rechts die Einheitssphäre mit $\bx=\bnull$ im Mittelpunkt und mehreren gleich weit entfernten „nächsten Punkten". Zahlen aus dem Text.
- Warum: Ohne Abgeschlossenheit kein Minimum, ohne Konvexität keine Eindeutigkeit; beide Gegenbeispiele sind Bilder.
- Bildunterschrift: Ohne Abgeschlossenheit wird der Abstand nie angenommen (links), ohne Konvexität gibt es viele nächste Punkte (rechts).
- Verweis im Text: in der Bemerkung bei „Abgeschlossen." und „Konvex." (@abb:projektion-gegenbeispiele).
- Widget in der Nähe: nein (Widget kennt nur Scheibe und Dreieck)

### 11.3-c – Eine Quadrik mit Sehne: $f(\bx)=2x_1^2+x_2^2+x_1-2x_2+3$   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S113.mdx:575` – vor `:::beispiel[#eine-quadrik-ausgerechnet]` (in Vertiefung, Kasten Z. 542–608; sonst vor `:::satz[#quadratische-funktionen]` Z. 530)
- Lage: breit (3D-Fläche braucht Platz)        Typ: 3D-Fläche
- Zeigt: die Schüssel $f(x_1,x_2)=2x_1^2+x_2^2+x_1-2x_2+3$ auf einem Quadrat um den Ursprung; die Punkte $\bx=(1,2)^\top$ mit $f=6$ und $\by=\bnull$ mit $f=3$ auf der Fläche (orange), die Sehne zwischen $(\bx,6)$ und $(\by,3)$ (grün) mit dem Mittelwert $4{,}5$ bei $(0{,}5;1)$, darunter der Funktionswert $f(0{,}5;1)=3$ (verdeckter Punkt, gestrichelte Lotlinie), die Lücke $1{,}5$ markiert. Alle Zahlen aus dem Beispiel.
- Warum: Das Beispiel rechnet eine Sehnenlücke aus, das Bild zeigt, dass sie die senkrechte Lücke zwischen Fläche und Sehne ist; zugleich das erste 3D-Bild für „strikt konvex = Schüssel".
- Bildunterschrift: Die Sehne zwischen $(\bx,f(\bx))$ und $(\by,f(\by))$ liegt in der Mitte um $1{,}5$ über der Fläche.
- Verweis im Text: im Absatz „Damit lässt sich die Lücke zwischen Sehne und Graph vorhersagen (@abb:quadrik-sehne)".
- Widget in der Nähe: nein (die `SehnenTest`-Widgets sind eindimensional)

---

## 11.4 Eigenschaften konvexer Funktionen

### 11.4-a – Tangente liegt unter dem Graphen   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S114.mdx:343` – vor „Die Bausteine selbst mussten wir bisher aus der Definition prüfen. …" (Absatz mit „Die Tangente an $f(x)=x^2$ in $\corange{x}$ liegt nirgends über dem Graphen"), also vor `:::satz[#konvexe-funktionen-von-vektoren-zu]`
- Lage: rand        Typ: Funktionsgraph (mit Variante 3D)
- Zeigt: Parabel $f(x)=x^2$, Tangente im Punkt $x$ (orange), ein zweiter Punkt $y$ (grün) mit der senkrechten Lücke $f(y)-[f(x)+f'(x)(y-x)]=(y-x)^2$ markiert; Beschriftung $f(x)+f'(x)(y-x)$. $x$ und $y$ frei gewählt (z. B. $x=1$, $y=2{,}5$). Variante in 3D (R²→R, Nutzerpräferenz): die Quadrik aus 11.3-c mit Tangentialebene im Punkt $\bx=(1,2)^\top$ (Gradient $(5,2)$, Ebene unterhalb der Schüssel, z. B. Wert $-3$ im Ursprung gegen $f(\bnull)=3$).
- Warum: Der Didaktikbericht 11b nennt es fehlend: Die Tangentenbedingung (2) hat sonst kein Bild; das Kapitel zeigt nur Sehnen. Das Bild stellt Sehne (Pilot) und Tangente nebeneinander.
- Bildunterschrift: Die Tangente an eine konvexe Funktion liegt nirgends über dem Graphen; die Lücke ist hier $(y-x)^2$.
- Verweis im Text: „… heißt, dass die Steigung wächst (@abb:tangente-unter-graph)" und in Aussage (2) des Satzes („Tangentenbedingung").
- Widget in der Nähe: nein (`JensenExplorer` zeigt Sehnen, keine Tangenten)

### 11.4-b – Hinge-Verlust als Maximum zweier Geraden   [Nutzen: mittel]
- Stelle: `src/chapters/11-konvexitaet/S114.mdx:187` – vor `:::beispiel[#zielfunktionen-aus-bausteinen]` (Absatz „Hinge-Verlust" Z. 202)
- Lage: rand        Typ: Funktionsgraph
- Zeigt: die beiden Geraden $0$ und $1-u$ (dünn, grau) und ihr Maximum $\max\{0,1-u\}$ (dick, orange) mit dem Knick in $u=1$; Achse $u$ mit der Beschriftung $u=y_i\bx_i^\top\bbeta$.
- Warum: „Maximum affiner Funktionen ist konvex" (Regel 3) sieht man, wenn man das Maximum als oberste Kontur über zwei Geraden zeichnet; erklärt auch, wie ein Knick entsteht (Quizfrage verweist darauf).
- Bildunterschrift: Der Hinge-Verlust $\max\{0,1-u\}$ ist das Maximum zweier affiner Funktionen und hat einen Knick in $u=1$.
- Verweis im Text: im Beispiel bei „Hinge-Verlust und Support Vector Machines … (@abb:hinge)".
- Widget in der Nähe: nein

### 11.4-c – Eigenwerte der Hesse-Matrix als Krümmungen: Tal, Kuppe, Sattel   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S114.mdx:627` – vor `:::bemerkung[#eigenwerte-als-kruemmungen]`
- Lage: breit        Typ: 3D-Fläche (drei Teilbilder)
- Zeigt: drei Flächen über einem Quadrat um den Kritischen Punkt: Tal ($\lambda_1,\lambda_2>0$, z. B. die Quadrik $2x_1^2+x_2^2$ mit $\bH=\mathrm{diag}(4,2)$ aus 11.3-c), Kuppe ($\lambda_1,\lambda_2<0$, frei gewählt) und Sattel ($\lambda_1>0>\lambda_2$, frei gewählt); an jedem kritischen Punkt zwei Pfeile in Richtung der Eigenvektoren $\bv_1,\bv_2$ mit der Beschriftung $\lambda_i>0$ oder $<0$.
- Warum: Die Bemerkung sagt „in Richtung $\bv_i$ krümmt sich $f$ nach oben/unten, wir stehen im Tal/auf der Kuppe" nur in Worten; das Bild zeigt, dass die Richtung der Krümmung an den Eigenvektoren hängt und dass eine konvexe Funktion keinen Sattel haben kann.
- Bildunterschrift: Das Vorzeichen der Eigenwerte von $\bH_f$ gibt die Krümmung in Eigenrichtung an: Tal (beide positiv), Kuppe (beide negativ), Sattel (gemischt).
- Verweis im Text: im Satz „… sie zerlegt die Krümmung nach Richtungen (@abb:hesse-kruemmung)" und im Folgesatz zu „keine Sattelpunkte".
- Widget in der Nähe: nein

### 11.4-d – Stützgeraden im Knick des Betrags   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S114.mdx:679` – vor „Ungleichung (Gl.) ist (Gl.) mit $\bv^\top$ anstelle des Gradienten. Sie sagt, dass …" (das Beispiel selbst, Z. 746, liegt im Vertiefungskasten Z. 695–804)
- Lage: rand        Typ: Funktionsgraph
- Zeigt: $f(x)=|x|$ (dick, blau), im Knick $x=0$ ein Fächer von Stützgeraden $y=v\,x$ mit $v\in[-1,1]$ (grün; mindestens $v=-1$, $v=0$, $v=1$ gezeichnet), zwei „verbotene" Geraden mit $v=1{,}5$ und $v=-1{,}5$ (rot), die den Graphen schneiden.
- Warum: Das Subdifferential $\partial f(0)=[-1,1]$ ist ohne Bild eine Intervallangabe; das Bild zeigt, dass „viele Stützgeraden im Knick" genau die Geraden zwischen den Ästen sind (Didaktikbericht 11b: „Fehlt").
- Bildunterschrift: Im Knick von $|x|$ gibt es eine ganze Schar von Stützgeraden mit Steigungen $v\in[-1,1]$.
- Verweis im Text: in der Definition „Am Knick können dagegen viele auftreten: Für $f(x)=|x|$ ist $\partial f(0)=[-1,1]$ (@abb:stuetzgeraden)".
- Widget in der Nähe: nein

### 11.4-e – LASSO-Schwellenwertfunktion   [Nutzen: mittel]
- Stelle: `src/chapters/11-konvexitaet/S114.mdx:761` – vor „Diese Mehrdeutigkeit erklärt eine Eigenschaft des LASSO. …" (in Vertiefung, Kasten Z. 695–804; Bild müsste an den Kasten gehängt werden)
- Lage: rand        Typ: Funktionsgraph
- Zeigt: $w^\star(z)=\sign(z)\max\{|z|-\lambda,0\}$ mit $\lambda=0{,}5$: waagerechtes Stück auf $[-0{,}5;0{,}5]$, darüber/darunter Geraden der Steigung 1; markiert $z=2\mapsto1{,}5$ (orange) und $z=0{,}3\mapsto0$ (rot); die Diagonale $w=z$ gestrichelt.
- Warum: „Das LASSO setzt Koeffizienten exakt auf null" ist die statistisch wichtigste Folge des Subdifferentials; die Graphik zeigt den Totbereich.
- Bildunterschrift: Die Schwellenwertregel setzt alle $z$ mit $|z|\le\lambda$ exakt auf null und schiebt die übrigen um $\lambda$ zum Ursprung.
- Verweis im Text: bei „… führt auf die Schwellenwertregel (@abb:schwellenwert)".
- Widget in der Nähe: nein

---

## 11.5 Konvexe Optimierung und Zusammenfassung

### 11.5-a – Waagrechte Tangentialebene: Schüssel gegen Sattel   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S115.mdx:22` – vor „Warum (2) genügt, zeigt ein Bild: Die Tangentialebene einer konvexen Funktion …"
- Lage: rand (zwei Randbilder nebeneinander) oder breit        Typ: 3D-Fläche (zwei Teilbilder)
- Zeigt: links eine konvexe Schüssel (z. B. $x_1^2+x_2^2$, frei gewählt) mit dem Minimum $\bx^\star$ (orange) und der waagrechten Tangentialebene, der Graph liegt überall darüber; rechts ein Sattel (z. B. $x_1^2-x_2^2$, frei gewählt) mit ebenfalls waagrechter Tangentialebene, die die Fläche durchdringt (rot), der Gradient ist null und der Punkt trotzdem kein Minimum.
- Warum: Der Hauptsatz (kritischer Punkt = globales Minimum) braucht genau dieses Bild (Didaktikbericht 11c, Befund 1 und „Fehlendes Bild"): Die Beweisidee „waagrechte Tangentialebene, Graph darüber" steht bisher nur in Worten, und der Sattel zeigt, warum für nichtkonvexe $f$ der Schluss scheitert.
- Bildunterschrift: Bei konvexem $f$ liegt der Graph über der waagrechten Tangentialebene (links); ein Sattel hat auch einen Gradienten null, aber die Ebene durchdringt die Fläche (rechts).
- Verweis im Text: im Satz „Warum (2) genügt, zeigt ein Bild … (@abb:tangentialebene-minimum)".
- Widget in der Nähe: nein (die eindimensionalen `Landschaften` kommen später)

### 11.5-b – Kleinste Quadrate mit zwei gleichen Spalten: die Rinne   [Nutzen: hoch]
- Stelle: `src/chapters/11-konvexitaet/S115.mdx:127` – vor „Eindeutig muss die *Minimalstelle* … nicht sein. Hat $\bA$ wie in … zwei gleiche Spalten …"
- Lage: rand        Typ: 3D-Fläche (Variante Höhenlinien)
- Zeigt: $f(\bw)=\|\bA\bw-\by\|^2=14\,(w_1+w_2-1)^2$ mit $\bA=\begin{smallmatrix}1&1\\2&2\\3&3\end{smallmatrix}$ und $\by=(1,2,3)^\top$ als Rinne über der $(w_1,w_2)$-Ebene; die Minimalgerade $w_1+w_2=1$ (orange) am Boden der Rinne mit Wert 0; die Punkte $(0,0)$ und $(1,1)$ mit Wert 14 (rot, gleich hoch). Zahlen aus Beispiel und Didaktikbericht (Verlust 14), im Prüfskript nachrechnen. Zusätzlich möglich: dünn die Ridge-Variante ($\lambda=1$, eindeutiges Minimum), falls Platz.
- Warum: „Lösungsmenge ist eine Gerade, immer konvex" und „nicht strikt konvex = flacher Talboden" sind geometrisch; das Bild zeigt die Gerade als Boden einer Rinne (Didaktikbericht 11c, „Fehlendes Bild 6", dort als Höhenlinienvariante).
- Bildunterschrift: Bei zwei gleichen Spalten ist der Verlust entlang der Geraden $w_1+w_2=1$ konstant null: Die Lösung ist nicht eindeutig.
- Verweis im Text: im Absatz „Hat $\bA$ … zwei gleiche Spalten … ist der Verlust null auf der Geraden (@abb:kq-rinne)"; im Beispiel in 11.3 per Rückverweis.
- Widget in der Nähe: nein

### 11.5-c – Subniveaumengen: konvex, Niveaumengen nicht   [Nutzen: mittel]
- Stelle: `src/chapters/11-konvexitaet/S115.mdx:174` – vor „Dieselbe Rechnung zeigt mehr, als der Satz behauptet. Für jedes $c\in\R$ ist die *Subniveaumenge* …"
- Lage: rand        Typ: Höhenlinien
- Zeigt: Höhenlinien (Ellipsen) der Quadrik $2x_1^2+x_2^2+x_1-2x_2+3$ aus 11.3; eine Subniveaumenge $\{f\le c\}$ als gefüllte Ellipse (blau), die zugehörige Niveaumenge $\{f=c\}$ als Rand; Minimalstelle als Punkt (orange). Optional rechts: Niveau 1 von $x^2$ auf der Zahlengeraden $=\{-1,1\}$ (rot, nicht konvex). Höhenlinienwerte frei gewählt.
- Warum: Der Unterschied „Subniveau konvex, Niveau nicht" ist eine Aussage über Flächen in der Ebene; hier sind Höhenlinien der richtige Typ (Niveaumengen in der Ebene sind der Inhalt).
- Bildunterschrift: Die Menge $\{f\le c\}$ ist konvex (gefüllt), die Niveaumenge $\{f=c\}$ nur der Rand davon.
- Verweis im Text: im Satz „… die *Subniveaumenge* … ist konvex (@abb:subniveau)".
- Widget in der Nähe: nein

### 11.5-d – Perfekt trennbare Daten: $\ell(\beta)$ ohne Minimum   [Nutzen: mittel]
- Stelle: `src/chapters/11-konvexitaet/S115.mdx:271` – vor `:::vertiefung[Perfekt trennbare Daten …]` (Bild müsste vor den Kasten oder wird gestrichen; Kasten ist selbst die Stelle)
- Lage: rand        Typ: Funktionsgraph
- Zeigt: $\ell(\beta)=\log(1+e^\beta)-\beta+\log(1+e^{-\beta})$ für $\beta\in[-2,12]$ (blau, fallend, nähert sich 0 ohne es zu erreichen), $\ell(0)=1{,}386$ markiert, $\ell(10)\approx9{,}1\cdot10^{-5}$; dazu gestrichelt der Ridge-Fall $\ell(\beta)+0{,}2\beta^2$ mit dem Minimum bei $\beta=1{,}18$ (orange). Zahlen aus dem Text (ggf. mit Prüfskript bestätigen).
- Warum: „strikt konvex, aber kein Minimum" ist die Gegenprobe zu „strikt konvex ⇒ genau ein Minimum"; der Ridge-Term erzeugt das Minimum durch Koerzivität.
- Bildunterschrift: Bei trennbaren Daten fällt die negative Log-Likelihood gegen 0, ohne es je zu erreichen; der Ridge-Term $\lambda\beta^2$ schafft ein Minimum.
- Verweis im Text: im Kasten bei „Die Koeffizienten laufen ins Unendliche, … (@abb:trennbar)".
- Widget in der Nähe: nein

---

## Übersicht

| Abschnitt | Wörter (grob) | Kandidaten hoch/mittel |
| --- | --- | --- |
| 9.1 Multilineare Abbildungen | 1630 | 0/0 (Widget direkt am Beispiel) |
| 9.2 Tensoren | 2580 | 0/3 (9.2-a, b, c) |
| 9.3 Produkte von Tensoren | 4620 | 4/2 (a, c, d, e hoch; b, f mittel) |
| 9.4 Tensorprodukt von Vektorräumen | 3050 | 1/2 (a hoch; b, c mittel) |
| 9.5 Zusammenfassung | 1630 | 0/1 (a) |
| 11.1 Konvexkombinationen | 2560 | 0/1 (a) |
| 11.2 Konvexe Mengen | 4880 | 6/1 (a–f hoch; g mittel) |
| 11.3 Projektion und konvexe Funktionen | 4150 | 1/2 (c hoch; a, b mittel) |
| 11.4 Eigenschaften konvexer Funktionen | 5470 | 3/2 (a, c, d hoch; b, e mittel) |
| 11.5 Konvexe Optimierung | 3490 | 2/2 (a, b hoch; c, d mittel) |
| 11.6 Übungsempfehlungen | 210 | 0/0 |
| **Summe** | **34270** | **17/16** |

Notizen zur Umsetzung:
- 3D-Flächen: 9.4-a, 11.3-c, 11.4-c, 11.5-a, 11.5-b, Variante 11.4-a, ggf. 11.2-c (Dreieck im Raum). Höhenlinien nur 11.5-c.
- Bilder in `:::vertiefung`-Kästen (9.2-c, 11.3-b, 11.3-c, 11.4-e, 11.5-d): Randbild muss auf oberster Ebene stehen; bei diesen entweder Bild vor den Kasten setzen oder auf das Bild verzichten. 11.4-d und 11.3-c haben eine Stelle auf oberster Ebene angegeben.
- Gleiche Funktion mehrfach nutzbar: Die Quadrik aus 11.3-c dient auch 11.4-a (Variante), 11.4-c (Tal) und 11.5-c (Höhenlinien); ein `.fig.mjs`-Hilfsmodul für Funktion und Gradient vermeidet Abweichungen.
- Nur die Zahlen des Textes verwenden; „frei gewählt" ist an den Stellen vermerkt (Formen in 11.2-a, d, g; $x,y$ in 11.4-a; Eigenwerte Kuppe/Sattel in 11.4-c; Skalen in 9.2-a, 9.3-b, 9.3-e).
