# Inventar statische Abbildungen, Gruppe e: Kapitel 10 Differentialrechnung

Gelesen wurde der gesamte Text von S101 bis S109 und SUe (SUe ist eine reine
Aufgabenliste, ohne Kandidaten). Nicht erneut vorgeschlagen: das Pilotbild
`kubisch-flaeche` (S107, Beispiel „Gradient und Hesse-Matrix einer kubischen
Funktion"; in `figures/` liegt zusätzlich `kubisch-hoehenlinien`, das im Text
noch nicht eingebunden ist). Zeilennummern beziehen sich auf den Stand der
Dateien beim Lesen. Namen in `(@abb:…)` sind Vorschläge und skriptweit eindeutig
zu halten.

Wo f: R² → R vorkommt, ist die 3D-Fläche als Typ gewählt, außer wo die
Aussage in der Parameterebene liegt (Richtungen, Lagen von Lösungen); dort
steht der Grund dabei.

---

## 10.1 Ableitung als lineare Approximation

### 10.1 – Funktion, lineare Näherung und Restterm in drei Farben   [Nutzen: mittel]
- Stelle: `src/chapters/10-differentialrechnung/S101.mdx:199` – vor „Aussage (3) ist die Fassung, die wir im ganzen Kapitel benutzen: …"
- Lage: rand        Typ: Funktionsgraph
- Zeigt: $f(x)=x^2$ an der Stelle $x=1$ mit Tangente (grün, Steigung $f'(1)=2$), Kurve (blau), den Punkt $x+h$ auf der $x$-Achse und darüber drei senkrechte Stücke: $\cblue{f(x)}$ bis zur Tangente, der grüne Zuwachs $\cgreen{f'(x)h}$ und der rote Rest $\cred{r(h)}$ zwischen Tangente und Kurve. Mit $h=0{,}1$ (Zahlen des Textes) ist der Rest ($0{,}01$) im 240-px-Bild kaum sichtbar; deshalb für das Bild $h=0{,}5$ **frei gewählt**, die Unterschrift sagt das.
- Warum: Die Zerlegung $f(x+h)=f(x)+f'(x)h+r(h)$ steht im ganzen Kapitel in drei Farben, aber nirgends als Bild. Das Bild ist der Schlüssel zu „Farben behalten wir bei" und verhindert, dass der Rest mit dem ganzen Fehler der Tangente verwechselt wird (der Rest ist der Abstand *über* $x+h$).
- Bildunterschrift (Vorschlag): Bei $f(x)=x^2$ in $x=1$ trägt die Tangente den linearen Zuwachs $f'(x)h$ (grün); was bis zur Kurve fehlt, ist der Restterm $r(h)=h^2$ (rot, hier mit $h=0{,}5$ gezeichnet).
- Verweis im Text (Vorschlag): „… Für $f(x)=x^2$ an der Stelle $x=1$ heißt das (@abb:lineare-naeherung) …" (S101:201)
- Widget in der Nähe: ja, `SekanteTangenteWidget` (S101:237) – zeigt dasselbe mit Regler und Restterm-Balken, steht aber erst nach Vertiefung und Bemerkung; das Bild gilt für den Moment der Definition und für das PDF, deshalb nur mittel.

---

## 10.2 Der Gradient

### 10.2 – Übersicht der Ableitungsformate als Kästchen-Tabelle   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S102.mdx:21` – nach der Tabelle „Eingabe ↓ / Ausgabe →", vor „Die Einträge lesen sich so:"
- Lage: breit        Typ: Matrixschema
- Zeigt: Das Raster der Tabelle (Zeilen: Skalar $x$, Vektor $\bx$, Matrix $\bX$; Spalten: Skalar $y$, Vektor $\by$, Matrix $\bY$), in jeder ausgefüllten Zelle die *Gestalt* des Ableitungsobjekts als maßstäbliches Rechteck: Zahl (Quadrat), Zeile $1\times n$ (Gradient), Spalte $m\times 1$, Matrix $m\times n$ (Jacobi, $\partial\bF/\partial x$ mit gleicher Gestalt wie $\bF$, $\partial f/\partial\bX$ mit gleicher Gestalt wie $\bX$). Die drei leeren Zellen als gestrichelte Felder mit „Tensor, ausgelassen". Orange für die Ableitungsobjekte wie im Text, Eingabe und Ausgabe grau.
- Warum: Der Text zählt Formate in Worten auf; wer „Zeile oder Spalte?" nie sieht, verwechselt Gradient (Zeile) und Spaltenvektor, und welche Zelle in welchem Abschnitt behandelt wird. Das Schema trägt das ganze Kapitel (10.2 bis 10.4, später Schwarz und Tensoren).
- Bildunterschrift (Vorschlag): Gestalt des Ableitungsobjekts je nach Format von Eingabe und Ausgabe; die drei leeren Zellen brauchten einen Tensor.
- Verweis im Text (Vorschlag): „Wir ordnen sie in einer Tabelle an (@abb:ableitungsformate), die zugleich die nächsten drei Abschnitte gliedert." (S102:12) und in 10.9 bei „Was wir ausgelassen haben".
- Widget in der Nähe: nein (das Widget `JacobiFormWidget` in 10.3 zeigt nur die $n,m$-Fälle zu Vektoren).

### 10.2 – Partielle Ableitungen als Schnittkurven der Fläche   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S102.mdx:41` – vor „Nehmen wir $f(\bx) = x_1^2 + 3x_1x_2 + 2x_2^2$ an der Stelle $\bx = (1, 1)^\top$."
- Lage: rand (oder breit, falls Schnitte und Tangenten im 240-px-Bild zu eng wirken)        Typ: 3D-Fläche
- Zeigt: Graph von $f(\bx)=x_1^2+3x_1x_2+2x_2^2$ über der $(x_1,x_2)$-Ebene (Fenster symmetrisch um $(1,1)$, Bereich frei gewählt, etwa $[-0{,}5;\,2{,}5]^2$), der Punkt $(1,1,6)$ markiert, durch ihn zwei Schnittkurven: $x_2=1$ in $x_1$-Richtung (rot) und $x_1=1$ in $x_2$-Richtung (grün), jeweils mit ihrer Tangente und den Beschriftungen „Steigung $5$" und „Steigung $7$". Gleiche Rollenfarben wie in der Pilotfläche (`kubisch-flaeche`: rot und grün für die zwei Schnitte).
- Warum: Der Absatz beschreibt „eingefrorene" Variablen und „Steigungen über dem Punkt in $x_1$- und $x_2$-Richtung" in Worten; die Zahlen $5$ und $7$ werden erst als Steigungen zweier Schnittkurven anschaulich. Das ist die Grundlage von „Gradient = Liste der Achsensteigungen". Das Didaktik-Review (10a) hat genau dieses fehlende Bild festgestellt.
- Bildunterschrift (Vorschlag): Über dem Punkt $(1,1)$ hat $f$ in $x_1$-Richtung die Steigung $5$ (roter Schnitt) und in $x_2$-Richtung die Steigung $7$ (grüner Schnitt); beide zusammen bilden $\nabla f(1,1)=(5,7)$.
- Verweis im Text (Vorschlag): „Der Graph von $f$ ist eine Fläche über der $(x_1,x_2)$-Ebene (@abb:partielle-ableitungen); $5$ und $7$ sind ihre Steigungen …" (S102:45)
- Widget in der Nähe: ja, `Gradientenfeld` (S102:257, Höhenlinien plus Fläche mit Tangentialebene) – steht 200 Zeilen später, zeigt die Schnittkurven nicht und startet nicht notwendig bei $(1,1)$; deshalb trotzdem Bild.

### 10.2 – Gradient, Achsenrichtungen und steilste Richtung in einer Skizze   [Nutzen: mittel]
- Stelle: `src/chapters/10-differentialrechnung/S102.mdx:196` – vor „In @beispiel:gradient-einer-quadratischen-funktion ist $\nabla f(1,1) = (5,7)$: Längs $\be_1$ steigt $f$ dort mit $5$ …"
- Lage: rand        Typ: Höhenlinien
- Zeigt: Höhenlinien derselben Funktion $f=x_1^2+3x_1x_2+2x_2^2$ (Hyperbeläste, Sattel in $0$; Niveau durch $(1,1)$, also $f=6$, hervorgehoben), im Punkt $(1,1)$ die orangen Pfeile $\be_1$ mit Zuwachsrate $5$, $\be_2$ mit $7$, und $\bd^\ast=(5,7)^\top/\sqrt{74}$ mit Rate $\sqrt{74}\approx 8{,}60$, senkrecht auf dem Niveau durch $(1,1)$. Hier als Höhenlinienbild, weil die Aussage Richtungen in der Parameterebene vergleicht; die Fläche steht schon im Bild zu 10.2 oben.
- Warum: Der Satz vom stärksten Anstieg und „der Gradient steht senkrecht auf der Höhenlinie" werden im Text verbal an drei Richtungen mit drei Zahlen illustriert; die Lage der drei Pfeile zueinander (steilste Richtung liegt *zwischen* $\be_1$ und $\be_2$, nicht auf einer Achse) sieht man erst im Bild.
- Bildunterschrift (Vorschlag): Im Punkt $(1,1)$ steigt $f$ längs $\be_1$ mit $5$, längs $\be_2$ mit $7$ und am steilsten längs $\bd^\ast=(5,7)^\top/\sqrt{74}$ mit $\sqrt{74}\approx 8{,}60$, senkrecht zur Höhenlinie.
- Verweis im Text (Vorschlag): „… längs $\bd^\ast = (5,7)^\top/\sqrt{74}$ mit $\sqrt{74}\approx 8{,}60$ (@abb:steilste-richtung)." (S102:198)
- Widget in der Nähe: ja, `Gradientenfeld` (S102:257) und `RichtungsWidget` (S102:275) – interaktiv, nicht für den konkreten Fall des Beispiels voreingestellt und im PDF unsichtbar; deshalb nur mittel.

---

## 10.3 Die Jacobimatrix

### 10.3 – Quadrieren in der Ebene: Gitter, Bildgitter, Parallelogramm   [Nutzen: mittel]
- Stelle: `src/chapters/10-differentialrechnung/S103.mdx:258` – vor `:::beispiel[#quadrieren-in-der-ebene]`
- Lage: breit        Typ: 2D-Skizze
- Zeigt: Zwei Felder nebeneinander. Links ein kleines Gitter um $\bx_0=(1;\,0{,}5)^\top$ mit einem Fenster; rechts das Bild unter $f(\bx)=(x_1^2-x_2^2,\;2x_1x_2)^\top$ um $f(\bx_0)=(0{,}75;\,1)^\top$: das krumme Bildgitter (blau), darüber das Parallelogramm der Linearisierung (grün), aufgespannt von den Spalten $\bJ_f(\bx_0)\be_1=(2,1)^\top$ und $\bJ_f(\bx_0)\be_2=(-1,2)^\top$ (orange Pfeile). Das Fenster klein genug wählen, dass sich Gitter und Parallelogramm fast decken.
- Warum: Der Absatz davor („verbiegt die Ebene", „krummes Netz", „Parallelogrammgitter, dessen Maschen die Spalten aufspannen") beschreibt eine Lage in Worten. Dass die Jacobi-Spalten die *Bilder der Koordinatenrichtungen* sind und $\det=5$ der Flächenfaktor, ist als Bild sofort klar.
- Bildunterschrift (Vorschlag): Das Quadrieren $f$ verbiegt ein Gitter um $\bx_0=(1;0{,}5)$ (blau); die Linearisierung ersetzt es durch das Parallelogramm der Spalten von $\bJ_f(\bx_0)$ (grün), dessen Fläche $5$-mal so groß ist wie die des Quadrats.
- Verweis im Text (Vorschlag): „… die Spalten $\bJ_f(\bx_0)\be_1$ und $\bJ_f(\bx_0)\be_2$ aufspannen (@abb:quadrieren-gitter) …" (S103:252)
- Widget in der Nähe: ja, `LinearisierungsWidget` (S103:331) – zeigt genau diesen Fall als Voreinstellung „Quadrieren" mit Regler und steht nur eine Vertiefung weiter unten. Deshalb nur mittel (Gewinn: Bild direkt am Beispiel und im PDF).

### 10.3 – Formate der Kettenregel als Matrixkästchen   [Nutzen: mittel]
- Stelle: `src/chapters/10-differentialrechnung/S103.mdx:367` – vor „Die Formate passen: Rechts steht eine $p \times m$-Matrix mal eine $m \times n$-Matrix, …"
- Lage: rand (Breite 240 reicht: drei Kästchen in einer Zeile)        Typ: Matrixschema
- Zeigt: $\bJ_{f\circ g}\;=\;\bJ_f(g(\bx))\;\cdot\;\bJ_g(\bx)$ als drei Rechtecke mit Seitenlängen im Verhältnis $p\times n$ = $(p\times m)\cdot(m\times n)$; die innere Dimension $m$ markiert (orange Klammer), „$g$ zuerst, steht rechts" als Pfeil. Ausgewählte Zahlen frei gewählt (z. B. $n=2$, $m=3$, $p=1$ bleibt zu flach; besser $n=2$, $m=3$, $p=2$).
- Warum: Die Reihenfolge der Faktoren ist die Hürde im Mehrdimensionalen (Didaktik-Review 10c, Selbsttest 10.3 und 10.6); die Rechteckgestalt zeigt, warum die andere Reihenfolge nicht definiert ist.
- Bildunterschrift (Vorschlag): Die Formate der Kettenregel: Die innere Dimension $m$ fällt heraus, übrig bleiben $p$ Zeilen und $n$ Spalten.
- Verweis im Text (Vorschlag): „Die Formate passen (@abb:kettenregel-formate): …" (S103:367)
- Widget in der Nähe: nein.

### 10.3 – Die Gradientenkette eines Netzes als Kästen-und-Pfeile-Diagramm   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S103.mdx:400` – vor `:::bemerkung[#die-gradientenkette-eines-netzes]`
- Lage: breit        Typ: Diagramm
- Zeigt: Die Kette aus dem Text: $\bx\to\bz_1\to\bz_2\to\cdots\to\bz_{K-1}\to\wh{\by}\to L$ als Kästen mit Pfeilen $f_1,f_2,\dots,f_K$; an jedem Kasten $f_k$ von unten ein Pfeil $\btheta_k$. Darüber eine zweite Zeile, welche Faktoren von $\partial L/\partial\btheta_k$ gebraucht werden: $\partial L/\partial\wh{\by}$, $\bJ_{f_K}$, …, $\bJ_{f_{k+1}}$ (orange) und zuletzt $\partial f_k/\partial\btheta_k$; der Kasten $f_k$ selbst bekommt *keinen* $\bJ_{f_k}$-Faktor (rot durchgestrichen, „endet hier"). Rückwärtspfeil „Backpropagation läuft von rechts nach links". Mit $k=2$ und $K=4$ frei gewählt.
- Warum: Die Gleichung und die Folgebemerkung „Wo die Kette aufhört" beschreiben in Worten, welche Schichten Faktoren liefern. Der häufigste Fehler (Doppelzählung von $\bW_k$) ist Selbsttest-Stoff; das Diagramm zeigt die Antwort in einem Blick.
- Bildunterschrift (Vorschlag): Für $\partial L/\partial\btheta_k$ liefert jede Schicht über $f_k$ einen Faktor $\bJ_{f_j}$; die Schicht $f_k$ selbst trägt nur die Ableitung nach $\btheta_k$ bei.
- Verweis im Text (Vorschlag): „… ergibt (@abb:gradientenkette) …" (S103:404) und bei „Wo die Kette aufhört" (S103:427).
- Widget in der Nähe: ja, `BackpropWidget` (S103:524, steht in einer Vertiefung, zweischichtiges Netz mit Zahlen) – zeigt die Kette numerisch für $K=2$ und nicht die Gliederung der Faktoren für allgemeines $k$; deshalb trotzdem Bild.

### 10.3 – ReLU und seine Ableitung   [Nutzen: mittel]
- Stelle: `src/chapters/10-differentialrechnung/S103.mdx:436` – vor `:::beispiel[#jacobimatrix-eines-relu-layers]`
- Lage: rand        Typ: Funktionsgraph
- Zeigt: Graph von $\sigma(u)=\max(0,u)$ (blau) auf $[-2,2]$ mit dem Knick in $u=0$; darunter dieselbe $u$-Achse mit der Ableitung $\sigma'(u)$ als Stufe ($0$ für $u<0$, $1$ für $u>0$, offener Kreis in $0$). Zahlenwerte des Textes: $(\bW\bz)_1=-1$ (inaktiv) und $(\bW\bz)_2=4$ (aktiv) als zwei Marken auf der Achse.
- Warum: „reicht positive Komponenten durch, setzt negative auf null, mischt nicht, Ableitung 0 oder 1, Knick" sind fünf Aussagen über eine Form; das Bild zeigt sie zugleich und trägt die Diagonalmatrix $\diag(\ind_{\{\bW\bz>0\}})$.
- Bildunterschrift (Vorschlag): Die Aktivierung $\sigma(u)=\max(0,u)$ und ihre Ableitung ($0$ oder $1$, in $u=0$ nicht definiert); die Marken zeigen die Einheiten des Zahlenbeispiels.
- Verweis im Text (Vorschlag): „Nehmen wir als Aktivierung die *ReLU-Funktion* (@abb:relu) …" (S103:437)
- Widget in der Nähe: nein.

---

## 10.4 Ableitungen mit Matrizen

### 10.4 – Matrix Completion: $\bY\approx\bU\bV^\top$ mit Lücken   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S104.mdx:530` – bei „Wir suchen deshalb eine Rang-$k$-Approximation …" (Block ab Z. 525 bis 535), innerhalb der Vertiefung `:::::vertiefung[Anwendung: Matrixzerlegung und Matrix Completion]` (Z. 517)
- Lage: breit        Typ: Matrixschema
- Zeigt: Links $\cblue{\bY}$ als Rechteck $m\times n$ mit einigen ausgegrauten Feldern („?" an den unbeobachteten Positionen); daneben „$\approx$", ein hohes schmales Rechteck $\bU$ ($m\times k$) und ein flaches breites $\bV^\top$ ($k\times n$). Konkret passend zum Text: die $2\times3$-Matrix $\bY=\bigl(\begin{smallmatrix}5&3&?\\4&?&2\end{smallmatrix}\bigr)$ aus Zahlfrage und Widget mit $k=1$ ($\bU\in\R^{2\times1}$, $\bV^\top\in\R^{1\times3}$). Zweite Zeile (optional, klein): Format der Gradienten $\partial L/\partial\bU=-\bR\bV\in\R^{m\times k}$ als $(m\times n)\cdot(n\times k)$.
- Warum: „Statt $m\cdot n$ Zahlen nur noch $k(m+n)$" und die Formate der Gradienten sind reine Gestaltfragen. Ohne Bild bleibt unklar, warum die Zerlegung weniger Parameter hat und wie $\bR\bV$ zusammenpasst.
- Bildunterschrift (Vorschlag): Matrix Completion: Die Tabelle $\bY$ mit Lücken wird durch das Produkt zweier schmaler Faktoren $\bU$ und $\bV^\top$ ersetzt, das auch die Lücken füllt.
- Verweis im Text (Vorschlag): „… eine Rang-$k$-Approximation (@abb:matrix-completion) …" (S104:527)
- Widget in der Nähe: ja, `MatrixCompletionDemo` (S104:674) – zeigt die Zahlen des Iterationslaufs, nicht die Formen; steht am Ende der Vertiefung. Hinweis zur Platzierung: Die Abbildung liegt in einer Vertiefung; wenn `:::abbildung` dort nicht auf oberster Ebene zulässig ist, direkt vor die Vertiefung (Z. 517) mit angepasster Unterschrift stellen.

---

## 10.5 Stetigkeit und Linearität

### 10.5 – Sprung, Knick, glatt: drei Graphen an der Stelle 0   [Nutzen: mittel]
- Stelle: `src/chapters/10-differentialrechnung/S105.mdx:105` – vor `### Stetig, aber nicht differenzierbar` bzw. vor dem Absatz „@satz:stetigkeit-aus-differenzierbarkeit hat eine Richtung …" (Z. 107)
- Lage: breit        Typ: Funktionsgraph
- Zeigt: Drei kleine Graphen nebeneinander: Sprungfunktion $H(x)=1$ für $x\ge0$, sonst $0$ (unstetig, nicht differenzierbar); $f(x)=|x|$ (stetig, nicht differenzierbar, Knick in $0$, Sekantensteigungen $\pm1$ grün); $f(x)=x^2$ (differenzierbar, Tangente grün). Beschriftung unter jedem: „unstetig", „stetig, Knick", „differenzierbar".
- Warum: Die Zeile „differenzierbar ⇒ stetig, aber nicht umgekehrt" wird bisher durch das abstrakte Mengendiagramm `MerkregelDiagramm` und eine Bildunterschrift mit einer *nicht eingeführten* Funktion $H$ gestützt (Didaktik-Review 10b, Befund 13). Die drei Graphen sind die konkreten Vertreter der drei Ringe.
- Bildunterschrift (Vorschlag): Die drei Fälle an der Stelle $0$: Die Sprungfunktion $H$ ist unstetig, der Betrag stetig mit Knick (die einseitigen Steigungen $\pm1$ unterscheiden sich), $x^2$ differenzierbar.
- Verweis im Text (Vorschlag): „… und das Gegenbeispiel ist der Betrag (@abb:stetig-differenzierbar)." (S105:107) und in der Bildunterschrift des Mengendiagramms.
- Widget in der Nähe: ja, `MerkregelDiagramm` (S105:142, Mengenbild) und `ZoomSchaetzung` (S105:160, Lupe) – zeigen weder die Sprungfunktion noch die Graphen nebeneinander; deshalb mittel.

---

## 10.6 Produkt- und Kettenregel

### 10.6 – Produktregel am Rechteck   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S106.mdx:74` – vor `:::satz[#produktregel]`
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Rechteck mit Seiten $f(x)$ (waagerecht) und $g(x)$ (senkrecht), Fläche $b=f\cdot g$. Daran angelegt zwei schmale Streifen $f'(x)h\times g(x)$ (rechts, grün) und $f(x)\times g'(x)h$ (oben, grün) und die kleine Ecke $f'(x)h\cdot g'(x)h$ (rot, Kreuzterm, deutlich kleiner gezeichnet). Skalarer Fall; die Streifen tragen die Terme $\cgreen{f'}\cblue{g}\,h$ und $\cblue{f}\,\cgreen{g'}h$.
- Warum: Die Regel selbst ist allgemein (bilinear, normierte Räume) und wirkt dort abstrakt. Das Rechteck erklärt in einem Blick, *warum* die zwei Terme erscheinen und der Kreuzterm $O(\|\bh\|^2)$, also $o(\|\bh\|)$ ist (Beweisschritt 3). Wer es einmal gesehen hat, kann den Beweis mitlesen.
- Bildunterschrift (Vorschlag): Wächst $x$ um $h$, so wächst die Fläche $f\cdot g$ um die beiden grünen Streifen; die rote Ecke ist ein Term der Ordnung $h^2$.
- Verweis im Text (Vorschlag): Beim Satz „… (@abb:produktregel-rechteck für den skalaren Fall)" und im Beweis bei „Der Kreuzterm ist von der Ordnung $\|\bh\|^2$" (S106:135).
- Widget in der Nähe: nein.

### 10.6 – Formate und Reihenfolge: $t\mapsto(t,t^2)\mapsto y_1y_2$   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S106.mdx:481` – vor `:::beispiel[#kettenregel-kurve-dann-feld (Formate und Reihenfolge)]`
- Lage: breit        Typ: Diagramm
- Zeigt: Kästchen-Kette $t\;\xrightarrow{f}\;\by=(t,t^2)^\top\;\xrightarrow{g}\;y_1y_2=t^3$, darunter die Jacobimatrizen als Rechtecke $\bJ_f=\binom{1}{2t}$ ($2\times1$) und $\bJ_g=(t^2,\,t)$ ($1\times2$), das Produkt $\bJ_g\bJ_f$ ($1\times2$ mal $2\times1$ $=1\times1$) mit den beiden Pfaden von $t$ zum Ergebnis (über $y_1$ und über $y_2$) und ihren Beiträgen $t^2$ und $2t^2$, zusammen $3t^2$. Ergänzend die falsche Reihenfolge $\bJ_f\bJ_g$ ($2\times1$ mal $1\times2$ $=2\times2$) kleiner und grau.
- Warum: Das Didaktik-Review (10c) nennt genau dieses Bild: Die Kettenregel im Mehrdimensionalen ist ein Summieren über Pfade; die Zeilen/Spalten-Gestalt der Faktoren sieht man im Bild, während das Kettenregel-Widget nur $\R\to\R\to\R$ zeigt.
- Bildunterschrift (Vorschlag): Zwei Pfade führen von $t$ zu $g\circ f$: über $y_1$ trägt $t^2$ bei, über $y_2$ trägt $2t^2$ bei; die Formate $1\times2$ und $2\times1$ erzwingen die Reihenfolge.
- Verweis im Text (Vorschlag): „… und die dritte Bauform gibt dasselbe (@abb:kettenregel-pfade):" (S106:484)
- Widget in der Nähe: ja, `KettenregelWidget` (S106:508) – nur eindimensional, deshalb Bild.

### 10.6 – Ridge-Regression: Schrumpfung der Lösung   [Nutzen: mittel]
- Stelle: `src/chapters/10-differentialrechnung/S106.mdx:273` – vor `:::beispiel[#ridge-regression]`, mit Verweis aus dem Absatz „Ein Zahlenbeispiel zur Kontrolle" (Z. 313)
- Lage: rand        Typ: Höhenlinien
- Zeigt: Der $(\beta_1,\beta_2)$-Raum mit den Höhenlinien (Ellipsen) der Quadratsumme $\|\by-\bX\bbeta\|^2$ für $\bX=\bigl(\begin{smallmatrix}1&1\\1&2\\1&3\end{smallmatrix}\bigr)$, $\by=(1,2,2)^\top$, Mittelpunkt in der Lösung ohne Strafterm $(0{,}667;\,0{,}500)$; der Kreis $\|\bbeta\|=0{,}671$ durch die Ridge-Lösung $(0{,}341;\,0{,}578)$ ($\lambda=1{,}5$), beide Punkte markiert, ein Pfeil von $(0{,}667;0{,}5)$ nach $(0{,}341;0{,}578)$, dazu der Teststelle-Gradient bei $\bbeta=(0{,}5;\,0{,}4)^\top$ mit Richtung $(-0{,}7;\,-3{,}6)$. Hier Höhenlinien, weil es um Lage zweier Lösungen und eine Kreisbedingung geht, nicht um die Form der Fläche. Die Zahlenwerte stammen aus dem Text; der Ellipsenmaßstab ergibt sich daraus ($\bX^\top\bX$ im Text).
- Warum: Der Text sagt „Der Strafterm verkürzt den Vektor, nicht jede einzelne Komponente"; im Bild liegt die Ridge-Lösung näher am Ursprung (kürzer), aber $\beta_2$ ist *größer* geworden. Dieses Gegenintuitive sieht man, aber liest man schlecht.
- Bildunterschrift (Vorschlag): Die Ridge-Lösung $(0{,}341;\,0{,}578)$ liegt näher am Ursprung als die Lösung ohne Strafterm $(0{,}667;\,0{,}500)$, doch ihre zweite Komponente ist größer.
- Verweis im Text (Vorschlag): „… gegenüber $(0{,}667,\ 0{,}500)^\top$ ohne Strafterm (@abb:ridge-schrumpfung)." (S106:324)
- Widget in der Nähe: nein.

### 10.6 – Gradient der euklidischen Norm: der Kegel   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S106.mdx:685` – vor `:::beispiel[#gradient-der-euklidischen-norm]`
- Lage: rand        Typ: 3D-Fläche
- Zeigt: Graph von $h(\bx)=\|\bx\|_2$ über der $(x_1,x_2)$-Ebene: ein Kegel mit Spitze im Nullpunkt. Im Punkt $\bx=(3,4)^\top$ ($h=5$) der Gradient $(0{,}6;\,0{,}8)$ als orangener Pfeil in der Grundebene, radial nach außen, dazu die Mantellinie durch den Punkt (Steigung $1$). Die Spitze in $(0,0,0)$ markiert („hier kein Gradient").
- Warum: „zeigt radial nach außen", „Länge 1 in jeder Richtung" und „im Nullpunkt gibt es keine Fréchet-Ableitung" sind drei Aussagen über eine einzige Form; der Kegel zeigt alle drei: gleiche Steigung auf jeder Mantellinie, Knick in der Spitze (zweidimensionales Gegenstück zum Betrag in 10.1).
- Bildunterschrift (Vorschlag): Graph von $\|\bx\|_2$: ein Kegel. Im Punkt $(3,4)$ ist der Gradient $(0{,}6;\,0{,}8)$ der radiale Einheitsvektor, in der Spitze gibt es keinen Gradienten.
- Verweis im Text (Vorschlag): „Er zeigt radial vom Ursprung weg (@abb:norm-kegel) …" (S106:704)
- Widget in der Nähe: nein.

---

## 10.7 Ableitungen höheren Grades

### 10.7 – Satz von Schwarz: die doppelte Differenz am Rechteck   [Nutzen: mittel]
- Stelle: `src/chapters/10-differentialrechnung/S107.mdx:155` – unmittelbar vor `:::::vertiefung[Beweis des Satzes von Schwarz]`
- Lage: rand        Typ: 2D-Skizze
- Zeigt: In der $(x_i,x_j)$-Ebene ein kleines Rechteck mit den Ecken $\bx$, $\bx+s\be_i$, $\bx+t\be_j$, $\bx+s\be_i+t\be_j$ und den Vorzeichen $+$, $-$, $-$, $+$ (die Summanden von $\Delta(s,t)$); zwei Pfeile, die zwei Wege „erst $x_i$, dann $x_j$" und „erst $x_j$, dann $x_i$" andeuten und in dieselbe Differenz führen.
- Warum: „Die Größe ändert sich nicht, wenn wir die Rollen vertauschen" ist im Text nur ein Satz; am Rechteck sieht man, dass beide Reihenfolgen dieselben vier Ecken benutzen. Die Beweisidee wird zum Bild.
- Bildunterschrift (Vorschlag): Die doppelte Differenz $\Delta(s,t)$ bildet die Werte in den vier Ecken mit Vorzeichen $+,-,-,+$; sie hängt nicht davon ab, in welcher Reihenfolge wir die Seiten ablaufen.
- Verweis im Text (Vorschlag): Im Beweis, Schritt 1 („doppelte Differenz", S107:163): „(@abb:schwarz-rechteck)".
- Widget in der Nähe: nein.
- Hinweis: Das Bild steht vor der Vertiefung (oberste Ebene); die Referenz im Beweis zeigt dann nach oben.

### 10.7 – Tensorstufen: Zeile, Matrix, Würfel   [Nutzen: mittel]
- Stelle: `src/chapters/10-differentialrechnung/S107.mdx:382` – vor `:::bemerkung[#die-dritte-ableitung-ist-ein-tensor]`
- Lage: rand        Typ: Matrixschema
- Zeigt: Drei Gestalten nebeneinander für $f\colon\R^n\to\R$ mit $n=3$ (frei gewählt): Zeile $1\times n$ ($D^1f$, $n$ Zahlen), Quadrat $n\times n$ ($D^2f$ = Hesse-Matrix, symmetrisch angedeutet), Würfel $n\times n\times n$ ($D^3f$, $n^3$ Zahlen). Darunter die Zahlen $n$, $n^2$, $n^3$. Optional zweite Zeile für $f\colon\R^n\to\R^m$: jede Gestalt bekommt eine zusätzliche „$m$-Schicht".
- Warum: „Die Objekte werden größer" und „ab $j=3$ verlassen wir die Matrixsprache" sind Aussagen über Gestalt. Das Bild erspart das Rechnen mit Indexformeln (Didaktik-Review 10c schlägt es als „Spalte, Matrix, Würfel" vor).
- Bildunterschrift (Vorschlag): Die ersten Ableitungen einer skalaren Funktion als Zahlenschemata: Zeile, Matrix und Würfel mit $n$, $n^2$ und $n^3$ Einträgen.
- Verweis im Text (Vorschlag): „Das ist ein Tensor dritter Stufe (@abb:ableitungsstufen)" (S107:394) und beim Absatz „Die Objekte werden größer" (S107:88).
- Widget in der Nähe: nein.

### 10.7 – Minimum, Maximum, Sattel als Flächen   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S107.mdx:400` – vor `:::satz[#hesse-kriterium-fuer-kritische-punkte]`
- Lage: breit, `bild="hesse-minimum hesse-maximum hesse-sattel"` (drei nebeneinander)        Typ: 3D-Fläche
- Zeigt: Drei Flächen $f=\tfrac12\bh^\top\bH\bh$ über $[-1,1]^2$ im selben Maßstab: $\bH=\diag(2,2)$ (Schale, Minimum), $\bH=\diag(-2,-2)$ (Kuppel, Maximum), $\bH=\diag(-2,2)$ (Sattel). Der kritische Punkt im Nullpunkt markiert; in jeder Fläche die beiden Eigenrichtungs-Schnitte, positiv gekrümmt grün, negativ gekrümmt rot (wie im Pilotbild). Eigenwerte als Beschriftung unter jedem Bild.
- Warum: Die drei Fälle des Satzes werden bisher nur als Vorzeichenbedingungen und im Höhenlinien-Widget gezeigt; die Flächen machen „in jeder Umgebung größere und kleinere Werte" (Fall 3) zum Bild und setzen das Pilotbild `kubisch-flaeche` für den Sattel mit seinem Gegenstück (Minimum, Maximum) in Beziehung.
- Bildunterschrift (Vorschlag): Die drei Fälle des Hesse-Kriteriums: positiv definit (Minimum), negativ definit (Maximum), indefinit (Sattel); grün sind die Eigenrichtungen mit positiver, rot mit negativer Krümmung.
- Verweis im Text (Vorschlag): „Dann gilt (@abb:hesse-faelle):" (S107:402)
- Widget in der Nähe: ja, `HesseSchaetzung` (S107:481) – zeigt Höhenlinien statt Flächen und steht 80 Zeilen später; Fläche und Höhenlinien ergänzen sich. Nicht doppelt zum Pilotbild: dieses zeigt nur den Sattel einer anderen Funktion.

### 10.7 – Semidefinit: $x^4$, $-x^4$, $x^3$   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S107.mdx:448` – vor `:::bemerkung[#wenn-die-hesse-matrix-nichts-entscheidet]`
- Lage: breit, `bild="x4 minus-x4 x3"`        Typ: Funktionsgraph
- Zeigt: Drei Graphen nebeneinander auf $[-1{,}2;\,1{,}2]$: $f(x)=x^4$ (Minimum), $f(x)=-x^4$ (Maximum), $f(x)=x^3$ (Wendepunkt, weder noch). In jedem der Nullpunkt markiert mit der Beschriftung „$f'(0)=f''(0)=0$".
- Warum: Drei Funktionen mit *gleichen* Daten $f'=f''=0$ in $0$ und drei verschiedenen Ausgängen: Das Bild zeigt die Pointe des Abschnitts („zweite Ableitung entscheidet nichts") sofort.
- Bildunterschrift (Vorschlag): Drei Funktionen mit $f'(0)=f''(0)=0$, aber verschiedenem Verhalten in $0$: Minimum, Maximum und kein Extremum.
- Verweis im Text (Vorschlag): „Schon in einer Variablen sehen wir das an drei Funktionen (@abb:semidefinit-faelle) mit $f'(0)=f''(0)=0$:" (S107:452)
- Widget in der Nähe: nein.

### 10.7 – Fisher-Information als Krümmung der Log-Likelihood   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S107.mdx:612` – vor „Die Interpretation folgt aus der Krümmung. Eine stark gekrümmte Log-Likelihood fällt neben ihrem Maximum steil ab: …"
- Lage: breit (zwei Kurven in einem Koordinatensystem)        Typ: Funktionsgraph
- Zeigt: Bernoulli-Log-Likelihood (aus der Vertiefung, $n=100$) $\ell(p)-\ell(\wh p)$ für zwei Datensätze **frei gewählt**: $\bar y=0{,}05$ und $\bar y=0{,}5$, jeweils mit Maximum in $\wh p=\bar y$ (Punkt) und Krümmung $\bI_n(p)=n/(p(1-p))$: $2105$ bei $p=0{,}05$, $400$ bei $p=0{,}5$. Das flache Maximum ist die „flache Likelihood", das steile die „informative". Angedeutet: Breite des Bereichs, in dem $\ell$ weniger als etwa $2$ unter dem Maximum liegt (grau).
- Warum: Die Interpretation „stark gekrümmt = informativ, flach = viele Parameter fast gleich gut" ist im Text rein verbal, und die Zahlen $4$ und $21{,}05$ (gleicher Wert wie in Vertiefung) sind abstrakt. Beide Kurven übereinander zeigen den Zusammenhang zwischen Krümmung und Streuung von $\wh p$.
- Bildunterschrift (Vorschlag): Log-Likelihood einer Bernoulli-Stichprobe ($n=100$): Bei $\bar y=0{,}05$ ist die Kurve am Maximum viel stärker gekrümmt als bei $\bar y=0{,}5$, die Daten sind also informativer.
- Verweis im Text (Vorschlag): „Die Interpretation folgt aus der Krümmung (@abb:loglik-kruemmung)." (S107:612)
- Widget in der Nähe: nein.

---

## 10.8 Taylorapproximation

### 10.8 – Höher ist nicht automatisch besser: $1/(1+x^2)$   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S108.mdx:251` – vor `:::bemerkung[#hoeher-ist-nicht-automatisch-besser]`
- Lage: breit        Typ: Funktionsgraph
- Zeigt: $f(x)=1/(1+x^2)$ (blau) auf $[-2;\,2]$ mit den Taylorpolynomen um $0$ der Ordnungen $k=2$, $4$, $8$ (grün, drei Strichsorten oder Helligkeiten, Ordnung 16 als vierte Kurve nur wenn die Skala trägt, Ordnungsachse auf $[-1{,}5;\,2{,}5]$ beschnitten). Senkrechte gestrichelte Linien bei $x=\pm1$ (Konvergenzradius) und eine Marke bei $x=0{,}5$ und $x=1{,}5$ (Stellen aus dem Text).
- Warum: Der Absatz nennt Fehler $5{,}0\cdot10^{-2}\dots3{,}1\cdot10^{-6}$ und $1{,}6\dots455$ in Zahlen; das Bild zeigt sofort, dass die Polynome innerhalb von $|x|<1$ anliegen und außerhalb davon aufschwingen. Das ist das Standard-Bild zum Konvergenzradius.
- Bildunterschrift (Vorschlag): Taylorpolynome um $0$ der Ordnungen $2$, $4$ und $8$ für $1/(1+x^2)$: Innerhalb von $|x|<1$ schmiegen sie sich an, außerhalb entfernen sie sich mit wachsender Ordnung immer weiter.
- Verweis im Text (Vorschlag): „Das Standardbeispiel ist $f(x)=1/(1+x^2)$ (@abb:taylor-runge) …" (S108:258)
- Widget in der Nähe: ja, `TaylorOrdnungSchaetzung` (S108:241) – nur für $e^x$, das Bild für $1/(1+x^2)$ fehlt dort.

### 10.8 – Newton-Schritt in einer Variablen: die Parabel $T_2$   [Nutzen: hoch]
- Stelle: `src/chapters/10-differentialrechnung/S108.mdx:558` – vor `:::beispiel[#newton-schritte-von-hand]`
- Lage: rand        Typ: Funktionsgraph
- Zeigt: $f(x)=x^3/3-x$ auf $[0;\,2{,}5]$ (blau), das Minimum bei $x^*=1$. Im Startpunkt $x^{(0)}=2$ die Parabel $T_2$ (grün, durch $f(2)$ mit Steigung $f'(2)=3$ und Krümmung $f''(2)=4$) und ihr Scheitel bei $x^{(1)}=1{,}25$ markiert; ein zweiter, schwächerer Schritt von $1{,}25$ nach $1{,}025$ angedeutet.
- Warum: Das Didaktik-Review (10d) hat genau diese Brücke vorgeschlagen: „legt eine Parabel an und springt in ihren Scheitel" ist im Text eine Formel, die vor dem Höhenlinien-Widget in 2D als Bild nicht vorkommt.
- Bildunterschrift (Vorschlag): Newton-Schritt in $x^{(0)}=2$: Die Parabel $T_2$ schmiegt sich an $f(x)=x^3/3-x$ an, ihr Scheitel $x^{(1)}=1{,}25$ ist der nächste Iterationspunkt.
- Verweis im Text (Vorschlag): „Von $x^{(0)}=2$ aus entstehen $1{,}25$, $1{,}025$ und $1{,}0003$ (@abb:newton-parabel)." (S108:568)
- Widget in der Nähe: ja, `NewtonSchaetzung` (S108:652, Höhenlinien in 2D, steht erst nach dem Beispiel und der Vertiefung) – zeigt die 1D-Parabel nicht, deshalb Bild.

---

## 10.9 Zusammenfassung und 10.10 Übungsempfehlungen

Keine Kandidaten. 10.9 enthält nur Rückblick, eine leere Tabelle der Tensorfälle und Störungsanalyse; ein Bild zur Tensor-Erklärung wäre eine Wiederholung des Bildes „Ableitungsformate" aus 10.2 (dort mit Verweis aus 10.9 `@abb:ableitungsformate` genügt). 10.10 ist eine Aufgabenliste.

---

## Zusammenfassung

| Abschnitt | Wörter (grob) | Kandidaten hoch/mittel |
| --- | --- | --- |
| 10.1 Ableitung als lineare Approximation | 2000 | 0 / 1 |
| 10.2 Der Gradient | 2300 | 2 / 1 |
| 10.3 Die Jacobimatrix | 2900 | 1 / 3 |
| 10.4 Ableitungen mit Matrizen | 3200 | 1 / 0 |
| 10.5 Stetigkeit und Linearität | 2000 | 0 / 1 |
| 10.6 Produkt- und Kettenregel | 3300 | 3 / 1 |
| 10.7 Ableitungen höheren Grades | 3800 | 3 / 2 |
| 10.8 Taylorapproximation | 3200 | 2 / 0 |
| 10.9 Zusammenfassung | 1200 | 0 / 0 |
| 10.10 Übungsempfehlungen | 150 | 0 / 0 |
| **Summe** | **ca. 22000** | **12 / 9** |

Bewusst nicht vorgeschlagen, weil ein Widget direkt daneben dasselbe zeigt:
Sekante und Tangente (10.1, Betrag am Knick), Taylorpolynome von $e^x$ (10.8),
Newton in 2D (10.8), Gradientenabstieg-Zickzack (10.2), die Hesse-Höhenlinien
und der Sattel von $x_1^2+3x_1x_2+2x_2^2$ (10.2, 10.7), Logistik-Sigmoid (10.6).
