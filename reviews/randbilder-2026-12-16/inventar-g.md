# Inventar statische Abbildungen, Gruppe g: Kapitel 13 (Funktionsapproximation)

Pfad der Quellen: `src/chapters/13-funktionsapproximation/`. Abschnittsnummern aus `index.ts`.
Bisher gibt es in diesem Kapitel keine `:::abbildung` und keinen Ordner `figures/`.
Das Kapitel hat 16 Widgets; fast jeder Kasten hat eines direkt dahinter. Wo das
Widget dasselbe Objekt zeigt, steht das ausdrücklich dabei (Abschnitt „Grenzfälle").
Alle Zahlen stammen aus dem Text. „Frei gewählt" ist markiert. Wo ein Bild
Rechnung braucht (Splines, Fits), gehört ein Prüfskript unter `scripts/verify/`
dazu, das die Textzahlen reproduziert.

## A. Sichere Kandidaten

### 13.1 – Vier Interpolanten durch drei Punkte   [Nutzen: hoch]
- Stelle: `S131.mdx:198` – vor `:::beispiel[#vier-interpolanten-durch-drei-punkte]`
- Lage: breit        Typ: Funktionsgraph
- Zeigt: die drei Punkte $\cblue{(0,1)}, \cblue{(1,2)}, \cblue{(2,5)}$ (blau) und die vier Funktionen $\wh f_1 = 1+x^2$, $\wh f_2$ (Polygonzug $x+1$ / $3x-1$), $\wh f_3 = x^3-2x^2+2x+1$, $\wh f_4 = 1+x^2+0{,}5\sin(2\pi x)$ (alle grün, durch Strichart unterschieden, Beschriftung $\wh f_1$ bis $\wh f_4$ am Kurvenende) auf $[0,2]$. Die Stelle $x=1{,}3$ markiert, dort Spanne $0{,}75$ (Werte $2{,}69\,/\,2{,}90\,/\,2{,}42\,/\,3{,}17$ laut Schätzfrage-Lösung).
- Warum: Der Beispieltext sagt „zwischen den Stützstellen völlig verschieden", der Leser sieht es nirgends. Das Bild ist die Motivation für das ganze Kapitel (Basissystem nötig). Es steht im PDF und beim Lesen vor dem Schätzen.
- Bildunterschrift (Vorschlag): Vier Funktionen, die alle durch $(0,1)$, $(1,2)$ und $(2,5)$ laufen; bei $x = 1{,}3$ liegen sie um $0{,}75$ auseinander.
- Verweis im Text (Vorschlag): im Beispiel nach „Die folgenden vier Funktionen interpolieren sie alle" `(@abb:vier-interpolanten)`; in 13.2 Zeile 3–6 („eine Parabel, ein Polygonzug, ein kubisches Polynom und eine wellige Sinuskurve") ebenfalls.
- Widget in der Nähe: ja, `VierInterpolanten` (`:::interaktiv[Vier Interpolanten, ein Datensatz]`, direkt dahinter) – zeigt dieselben Kurven, aber hinter einer Schätzfrage, einzeln zuschaltbar. Trotzdem Bild, weil das Bild das Ergebnis der Schätzfrage nicht verrät, wenn man die Spannen-Markierung weglässt, und weil das Widget im PDF fehlt. Hier ist nur „mittel" zu rechtfertigen, falls das Widget als gleichwertig gilt (siehe Abschnitt C).

### 13.2 – Funktion als Vektor: Einträge   [Nutzen: hoch]
- Stelle: `S132.mdx:37` – vor Absatz „Ein Vektor im $\R^3$ hat drei Einträge; eine Funktion hat zu jedem $x$ einen „Eintrag" …"
- Lage: rand        Typ: 2D-Skizze
- Zeigt: zwei kleine Teilbilder untereinander. Oben ein Vektor im $\R^3$ als drei Balken (Einträge 1, 2, 3, Werte frei gewählt). Unten eine Funktion $f$ auf $[a,b]$ als Graph mit drei senkrechten Hilfslinien bei $x_1,x_2,x_3$ und den abgelesenen Werten $f(x_1), f(x_2), f(x_3)$; dazu angedeutet: unendlich viele weitere $x$ (dicht gesetzte Linien). Optional ein zweiter Graph $g$ und die punktweise Summe $f+g$ gestrichelt.
- Warum: Der Text führt „Eintrag $f(x)$" und „eintragsweise gerechnet" nur in Worten ein. Das Bild zeigt, dass $f+g$ an jeder Stelle einzeln addiert wird und warum $\Fcal$ unendlichdimensional ist. Das Didaktik-Protokoll (13a, Nr. 2) nennt genau dieses Bild als fehlend.
- Bildunterschrift (Vorschlag): Ein Vektor im $\R^3$ hat drei Einträge, eine Funktion hat zu jedem $x\in[a,b]$ einen Eintrag $f(x)$; $f+g$ wird an jeder Stelle einzeln addiert.
- Verweis im Text (Vorschlag): am Satzanfang „Ein Vektor im $\R^3$ hat drei Einträge …" `(@abb:funktion-als-vektor)`.
- Widget in der Nähe: nein.

### 13.2 – Basisdarstellung konkret: Bausteine $a_k\phi_k$   [Nutzen: hoch]
- Stelle: `S132.mdx:237` – vor `:::beispiel[#basisdarstellung-konkret]`
- Lage: breit        Typ: Funktionsgraph
- Zeigt: Monombasis $\corange{\phi_1}=1$, $\corange{\phi_2}=x$, $\corange{\phi_3}=x^2$ (orange) auf $[0,2]$, darüber die gewichteten Bausteine $a_1\phi_1=1$, $a_2\phi_2=0$, $a_3\phi_3=x^2$ mit $\ba=(1,0,1)^\top$ und ihre Summe $\wh f=1+x^2$ (grün) durch die Punkte $\cblue{(0,1)},\cblue{(1,2)},\cblue{(2,5)}$. Senkrechte Hilfslinien bei $x=0,1,2$; daneben wahlweise die Matrix $\bB$ mit den dort abgelesenen Werten (Zeile je Stelle, Spalte je Basisfunktion), in derselben Farbe wie die Kurven.
- Warum: Der Text sagt „$\bB$ ist die Basisfunktionen an den Stützstellen ausgewertet" (Bem. „Was in B steckt", Z. 212). Das Bild macht Zeilen = Stellen, Spalten = Funktionen sichtbar und zeigt, dass der Interpolant eine Summe von Bausteinen ist. Es beugt der Verwechslung „$a_k$ = Funktionswert" vor.
- Bildunterschrift (Vorschlag): Die Monome $1$, $x$, $x^2$ an den Stellen $0,1,2$ ergeben die Zeilen von $\bB$; mit $\ba=(1,0,1)^\top$ addieren sie sich zu $\wh f=1+x^2$.
- Verweis im Text (Vorschlag): in Bem. Z. 212–217 nach „… $\bB\ba=\cblue{\by}$ verlangt, $\cblue{\by}$ aus diesen Spalten zu kombinieren" `(@abb:basis-bausteine)`; im Beispiel nach „Die Matrix entsteht durch Auswerten …".
- Widget in der Nähe: ja, `BasisRechner` (`:::interaktiv[Zwei Basen, ein Interpolant]`, Z. 352) – zeigt die orangen Bausteine $a_k\phi_k$ und ihre Summe für beide Basen mit verschiebbaren Messwerten. Trotzdem Bild, weil es 100 Zeilen früher gebraucht wird, im PDF fehlt und den festen Fall des Beispiels (Werte $1,2,5$) mit der ausgeschriebenen Matrix verbindet.

### 13.3 – Fernwirkung einer Datenänderung   [Nutzen: hoch]
- Stelle: `S133.mdx:416` – vor `:::bemerkung[#was-das-in-zahlen-heisst]`
- Lage: breit (zwei Teilbilder nebeneinander)        Typ: Funktionsgraph
- Zeigt: links $n=3$, Stellen $0,1,2$: $\ell_2(x)=x(2-x)$ mit $\ell_2(0{,}5)=0{,}75$. Rechts $n=10$ gleichmäßige Stellen in $[0,1]$: $\delta\cdot\ell_5$ mit $\delta=0{,}1$ (rot, $\cred{\delta}$), Stelle $x_5=4/9$ markiert, Maximum $0{,}40$ bei $x\approx0{,}035$ markiert; die neun übrigen Stützstellen als Nullstellen auf der Achse.
- Warum: Der Text beschreibt „am anderen Ende des Intervalls" nur in Zahlen. Das Bild zeigt, dass eine Störung in der Mitte am Rand am stärksten ausschlägt. Das Didaktik-Protokoll (13a) fordert dafür ausdrücklich eine Abbildung.
- Bildunterschrift (Vorschlag): Hebt man bei zehn gleichmäßigen Stellen den fünften Wert um $0{,}1$, verschiebt sich das Polynom um $\delta\,\ell_5(x)$, am stärksten (um $0{,}40$) am linken Rand.
- Verweis im Text (Vorschlag): in der Bemerkung nach „…verschiebt sich der Interpolant um bis zu $\cred{0{,}40}$" `(@abb:fernwirkung)`; auch in 13.4 bei `StoerungVergleich`.
- Widget in der Nähe: nein in 13.3. Das Widget `StoerungVergleich` steht erst in 13.4 (Z. 616).

### 13.3 – Runge-Phänomen   [Nutzen: mittel]
- Stelle: `S133.mdx:456` – vor `:::beispiel[#runge-1901]`
- Lage: breit        Typ: Funktionsgraph
- Zeigt: $f(x)=1/(1+25x^2)$ auf $[-1,1]$ (violett oder schwarz) und die Interpolanten $\cgreen{p_{n-1}}$ für $n=5$, $10$ und $15$ gleichmäßige Knoten (Fehler $0{,}44$, $0{,}30$, $7{,}2$ laut Tabelle, Maxima bei $x\approx\pm0{,}80\,/\,0{,}93\,/\,0{,}96$), als drei Teilbilder; Knoten blau. Die Ränder der $n=15$-Kurve laufen aus dem Bild (Achsenbereich begrenzen, z. B. $[-1{,}5;\,1{,}5]$, frei gewählt, und Ausschlag mit Pfeil und „$7{,}2$" beschriften).
- Warum: „Oszillationen nahe den Intervallenden, in der Mitte immer besser" ist reine Beschreibung einer Form. Das Bild trägt die Aussage „nicht gleichmäßig konvergent" ohne Formel.
- Bildunterschrift (Vorschlag): Interpolation von $1/(1+25x^2)$ an $5$, $10$ und $15$ gleichmäßigen Knoten: In der Mitte wird es besser, an den Rändern schwingt das Polynom immer stärker aus.
- Verweis im Text (Vorschlag): im Beispiel nach „…durch immer stärkere Oszillationen nahe den Intervallenden" `(@abb:runge)`; in 13.4 Z. 8 bei `(@beispiel:runge-1901)`.
- Widget in der Nähe: ja, `RungeExplorer` (`:::interaktiv[Runges Funktion, zwei Knotenfamilien]`, Z. 527, nach der Vertiefung) – zeigt dasselbe live mit Regler und Chebyshev-Knoten, hinter einer Schätzfrage. Trotzdem mittel statt hoch, weil Widget dasselbe zeigt; Bild lohnt für PDF und als Vorbereitung auf die Schätzfrage.

### 13.4 – Die Grade 0, 1 und 3   [Nutzen: hoch]
- Stelle: `S134.mdx:58` – vor `:::beispiel[#die-grade-0-1-und-3]`
- Lage: breit (drei Teilbilder nebeneinander)        Typ: Funktionsgraph
- Zeigt: gemeinsames Gitter $\corange{0}<\corange{1}<\corange{2}<\corange{3}$ (orange Marken). Links $q=0$: Treppenfunktion mit Sprüngen an den Knoten; Mitte $q=1$: Streckenzug mit Knicken; rechts $q=3$: kubischer Spline ohne sichtbaren Knick. Für $q=1$ und $q=3$ dieselben Daten $\cblue{(0,0)},\cblue{(1,1)},\cblue{(2,0)},\cblue{(3,-1)}$ wie in 13.4 Z. 217 (natürlicher Spline mit $p_1,p_2,p_3$ aus dem Text). Die Treppe $q=0$: Werte frei gewählt (z. B. Mittel der Nachbardaten) und als solche kenntlich.
- Warum: Der Beispieltext lautet wörtlich „sehen die drei gebräuchlichsten Grade so aus" und zeigt dann nichts. Der Unterschied Sprung / Knick / glatt ist genau das, was die Definition ($\Ccal^{q-1}$) behauptet.
- Bildunterschrift (Vorschlag): Splines vom Grad $0$, $1$ und $3$ auf dem Gitter $0<1<2<3$: Sprünge, Knicke, keine sichtbare Naht.
- Verweis im Text (Vorschlag): nach „sehen die drei gebräuchlichsten Grade so aus" `(@abb:spline-grade)`; auch in der Bemerkung „Der Fall $q=0$".
- Widget in der Nähe: nein.

### 13.4 – Kubischer Spline durch vier Punkte   [Nutzen: mittel]
- Stelle: `S134.mdx:217` – vor `:::beispiel[#kubischer-spline-durch-vier-punkte]`
- Lage: rand        Typ: Funktionsgraph
- Zeigt: Punkte $\cblue{(0,0)},\cblue{(1,1)},\cblue{(2,0)},\cblue{(3,-1)}$, die drei Stücke $\cgreen{p_1}$, $\cgreen{p_2}$, $\cgreen{p_3}$ in drei Grüntönen (Formeln aus dem Text), Knoten bei $1$ und $2$ als senkrechte Marken, an $x=1$ die gemeinsame Steigung $-1/15$ als kurze Tangente.
- Warum: Die drei Teilpolynome sind nur Formeln; das Bild zeigt, dass die Naht unsichtbar ist, obwohl links und rechts verschiedene Polynome stehen.
- Bildunterschrift (Vorschlag): Der natürliche kubische Spline durch vier Punkte setzt sich aus drei Polynomstücken zusammen; an den Nähten $x=1$ und $x=2$ stimmen Wert, Steigung und Krümmung überein.
- Verweis im Text (Vorschlag): nach „Die Lösung lautet …" `(@abb:spline-vier-punkte)`.
- Widget in der Nähe: ja, `SplineKonstruktion` (`:::interaktiv[Das Zwölf-mal-zwölf-System]`, Z. 251, direkt dahinter) – zeigt denselben Fall mit verschiebbaren Messwerten. Nur für PDF ein Gewinn, deshalb mittel; wenn das Gitter-Bild (Grade) kommt, ist dieses verzichtbar.

### 13.4 – B-Splines: Hutfunktionen und ein quadratischer B-Spline   [Nutzen: hoch]
- Stelle: `S134.mdx:276` – vor Absatz „Für $q = 1$ kennen wir sie schon: Der Streckenzug durch die Daten ist die Summe „Messwert mal *Hutfunktion*"."
- Lage: breit (zwei Teilbilder)        Typ: Funktionsgraph
- Zeigt: links $q=1$, $\xi=(0,1,2)$, $\tau=(0,0,1,2,2)$: die drei Hüte $B_1^{(1)}=1-x$ auf $[0,1)$, $B_2^{(1)}$ (Dreieck mit Spitze 1 bei $x=1$), $B_3^{(1)}=x-1$ auf $[1,2]$, in drei Orangetönen, die Summe als gestrichelte Linie bei $1$. Rechts $q=2$, $\tau=(0,0,0,1,2,2,2)$: die vier $B_k^{(2)}$ mit $B_2^{(2)}=2x-\tfrac32x^2$ bzw. $\tfrac12(2-x)^2$, Wert $\tfrac12$ an der Naht $x=1$. Die Träger durch Klammern am unteren Rand markiert (Länge $q+1$ Intervalle).
- Warum: Im Haupttext kommen B-Splines nur als Rekursionsformel; Hutfunktionen stehen mit Zahlen nur in der Vertiefung (Z. 384). Das Didaktik-Protokoll (13b, Nr. 3) nennt „kein Bild und kein kleinster Fall" als offen. Das Bild zeigt lokaler Träger, Zerlegung der Eins und „je Grad ein Intervall breiter, eine Ableitung glatter" in einem Blick.
- Bildunterschrift (Vorschlag): B-Splines vom Grad $1$ (Hutfunktionen) und $2$ zum Gitter $0<1<2$: Jede Basisfunktion lebt nur auf wenigen Intervallen, und die Summe aller ist überall $1$.
- Verweis im Text (Vorschlag): nach „Die Hutfunktion eines Knotens ist dort $1$, fällt linear auf $0$ …" `(@abb:b-spline-huete)`; in Satz „Die B-Splines sind eine Basis" bei den Aussagen 1 und 2.
- Widget in der Nähe: ja, `BSplineBasis` (`:::interaktiv[Die B-Spline-Basis erkunden]`, Z. 352, nach dem Satz) – zeigt allgemeine Gitter und Grade. Trotzdem Bild, weil es vor der Definition als erste Anschauung gebraucht wird und die zwei kleinsten Fälle mit den Zahlen der Vertiefung verbindet.

### 13.4 – Bandstruktur der Basismatrix   [Nutzen: hoch]
- Stelle: `S134.mdx:539` – vor `:::bemerkung[#bandstruktur-und-aufwand]`
- Lage: rand        Typ: Matrixschema
- Zeigt: zwei Matrixschemata nebeneinander für $n=N=20$ (Zahl aus 13.4 Z. 518): links Vandermonde-Matrix voll besetzt (alles eingefärbt), rechts kubische B-Spline-Matrix mit höchstens $q+1=4$ Einträgen je Zeile, als schmales Band um die Diagonale (orange); darunter die Konditionszahlen $10^{16}$ gegen $10^{1}$ bis $10^{2}$ als Beschriftung (Werte aus der Tabelle).
- Warum: „höchstens $q+1$ Einträge ungleich null, und sie stehen nebeneinander" und „Bandmatrix mit Bandbreite etwa $q$" sind genau der Fall, wo ein Schema mehr sagt als der Satz. Es verbindet Lokalität (Träger) mit Aufwand $O(Nq^2)$.
- Bildunterschrift (Vorschlag): Besetzungsmuster von $\bB$ für $n=20$ Stellen: die Vandermonde-Matrix ist voll besetzt, die kubische B-Spline-Matrix hat höchstens vier Einträge je Zeile.
- Verweis im Text (Vorschlag): in der Bemerkung nach „…$\bB$ ist eine dünn besetzte *Bandmatrix* mit Bandbreite ungefähr $q$" `(@abb:bandstruktur)`; in 13.2 bei „Lokalität" (Z. 379) und in 13.6 Punkt 1 der „Vier Stärken".
- Widget in der Nähe: nein (`StoerungVergleich` weiter unten zeigt Kurven, keine Matrix).

### 13.5 – Spline gegen Parabel   [Nutzen: hoch]
- Stelle: `S135.mdx:303` – vor `:::beispiel[#drei-punkte-zwei-interpolanten]`
- Lage: breit (zwei Teilbilder untereinander oder nebeneinander)        Typ: Funktionsgraph
- Zeigt: Teilbild 1: Punkte $\cblue{(0,0)},\cblue{(1,1)},\cblue{(2,0)}$, Spline $\cgreen{s}$ (grün, $1{,}5x-0{,}5x^3$ links, gespiegelt rechts) und Parabel $\cred{p}=-x^2+2x$ (rot) auf $[0,2]$. Teilbild 2: ihre zweiten Ableitungen $\cgreen{s''}$ (zwei Geradenstücke von $0$ auf $-3$ und zurück, Knick bei $x=1$) und $\cred{p''}\equiv-2$; Flächen unter den Quadraten beschriftet mit $J(\cgreen{s})=6$ und $J(\cred{p})=8$.
- Warum: Die Kurven liegen nah beieinander, der Unterschied von $6$ zu $8$ ist am Graphen von $f$ nicht zu sehen, am Graphen von $f''$ sofort. Die Kernidee („wenig Krümmung heißt kleine Fläche unter $(f'')^2$") hängt an diesem zweiten Teilbild.
- Bildunterschrift (Vorschlag): Natürlicher Spline $\cgreen{s}$ und Parabel $\cred{p}$ durch dieselben drei Punkte; unten ihre zweiten Ableitungen mit $J(\cgreen{s})=6$ gegen $J(\cred{p})=8$.
- Verweis im Text (Vorschlag): im Beispiel nach „Zum Vergleich die Parabel …" `(@abb:spline-gegen-parabel)`.
- Widget in der Nähe: ja, `KruemmungsVergleich` (`:::interaktiv[Eine ganze Schar von Interpolanten]`, Z. 371, direkt dahinter) – zeigt die Schar $g_t=\cgreen{s}+t\,\cred{h}$ und in der zweiten Ansicht $s''$ gegen $p''$, hinter einer Schätzfrage. Deshalb mittel bis hoch; Bild lohnt für PDF und weil der Vergleich $f$/$f''$ vor dem Rechnen gebraucht wird (siehe Abschnitt C).

### 13.5 – Biegeleiste (Name „Spline")   [Nutzen: mittel]
- Stelle: `S135.mdx:47` – vor Absatz „Um „möglichst glatt" rechenbar zu machen …" bzw. Satz „*Spline* hieß die biegsame Leiste, die Zeichner durch feste Punkte bogen"
- Lage: rand        Typ: 2D-Skizze
- Zeigt: vier feste Punkte (als Nägel oder kleine Kreise, blau), durch die eine biegsame Leiste (grüne Kurve) läuft; die Leiste läuft links und rechts als Gerade aus (natürliche Randbedingung $s''=0$); der Verlauf ist der natürliche Spline zu frei gewählten Punkten. Zusätzlich eine zweite, gestrichelte Kurve, die stärker schwingt, durch dieselben Punkte (rot, „mehr Biegeenergie").
- Warum: Das mechanische Vorbild steht nur im Text. Das Bild erklärt den Namen, die Randbedingung „geradeaus auslaufen" und die Idee Energie $\approx\int(f'')^2$ in einem Blick.
- Bildunterschrift (Vorschlag): Eine Biegeleiste durch feste Punkte nimmt die Form mit der kleinsten Biegeenergie an, das ist der natürliche kubische Spline; sie läuft an den Enden gerade aus.
- Verweis im Text (Vorschlag): nach „Das Vorbild ist mechanisch: *Spline* hieß die biegsame Leiste …" `(@abb:biegeleiste)`.
- Widget in der Nähe: nein.

### 13.6 – Fehler der stückweise linearen Interpolation   [Nutzen: hoch]
- Stelle: `S136.mdx:133` – vor `:::satz[#fehler-der-stueckweise-linearen]`
- Lage: rand        Typ: 2D-Skizze
- Zeigt: eine glatte konkave Kurve $f$ (frei gewählt) über einem Teilintervall $[\corange{x_{i-1}},\corange{x_i}]$ der Breite $h_i$, die Sehne $\cgreen{p}$ (grün), eine feste Zwischenstelle $\wt{x}$ und der Abstand $\cred{|f-p|}$ als roter senkrechter Abschnitt; das größte Maß in der Mitte des Intervalls, beschriftet mit $\tfrac{h^2}{8}\max|f''|$. Knotenmarken orange.
- Warum: Der Satz und der Rolle-Beweis werden ohne Skizze kaum lesbar: die Hilfsfunktion $g=f-p-\lambda w$ und die drei Nullstellen sind eine Geometrie. Das Bild zeigt auch, warum der Fehler an den Knoten null und in der Mitte maximal ist und warum die Krümmung die Sehne vom Graphen entfernt.
- Bildunterschrift (Vorschlag): Auf einem Teilintervall der Breite $h_i$ liegt die Sehne $\cgreen{p}$ unter der Kurve $f$; der Abstand ist an den Knoten null und höchstens $\tfrac{h^2}{8}\max|f''|$.
- Verweis im Text (Vorschlag): nach dem Satz in Z. 144 bei „Bei Geradenstücken steht $h^2$ neben $f''$" `(@abb:sehnenfehler)`; im Beweis Schritt 1 bis 3.
- Widget in der Nähe: nein.

### 13.6 – Ein Buckel auf dem Einheitsintervall   [Nutzen: hoch]
- Stelle: `S136.mdx:245` – vor `:::beispiel[#buckel-auf-dem-einheitsintervall]`
- Lage: breit (zwei Teilbilder)        Typ: Funktionsgraph
- Zeigt: $f(x)=\exp(-40(x-\tfrac25)^2)$ auf $[0,1]$ (violett) und der eingespannte kubische Spline $\cgreen{s}$ für $5$ Knoten ($h=0{,}25$): Spitze $0{,}71$ statt $1$, Unterschwingen bis $-0{,}056$ rechts davon, Fehler $0{,}324$. Rechts derselbe Aufbau für $9$ Knoten (Fehler $0{,}0239$), Kurven nahezu deckungsgleich. Knoten als orange Marken auf der Achse. Unten optional der Fehler $f-s$ mit Nullstellen an den Knoten.
- Warum: Das Beispiel nennt Spitze, Unterschwinger und „Fehler entsteht fast nur um die Spitze" in Zahlen. Das Bild zeigt, was das Gitter an der schmalen Spitze verpasst, und begründet, warum die ersten Faktoren ($13{,}6$, $21{,}6$) nicht bei 16 liegen.
- Bildunterschrift (Vorschlag): Der Buckel $f$ und sein eingespannter kubischer Spline bei $5$ und $9$ Knoten; bei $5$ Knoten fehlt der Spitze fast ein Drittel ($0{,}71$ statt $1$).
- Verweis im Text (Vorschlag): im Beispiel nach „Der Spline erreicht an der Spitze nur $0{,}71$ …" `(@abb:buckel-spline)`.
- Widget in der Nähe: ja, `SplineKonvergenz` (`:::interaktiv[Vom groben zum feinen Gitter]`, Z. 311) – beginnt bei drei Knoten, also in einem anderen Zustand als der Beispieltext (fünf Knoten); es zeigt die Fälle aber live. Bild trotzdem, weil es den im Text beschriebenen Fall $n+1=5$ festhält.

### 13.6 – Ein breites Teilintervall   [Nutzen: mittel]
- Stelle: `S136.mdx:120` – vor Absatz „Wie viel an Punkt 3 hängt, zeigt $f(x)=\sin(2\pi x)$ auf $[0,1]$ …"
- Lage: rand        Typ: Funktionsgraph
- Zeigt: $\sin(2\pi x)$ auf $[0,1]$ und der natürliche Spline zu zehn Knoten, deren linke Hälfte ein einziges Stück bildet, rechte Hälfte acht Stücke ($h=0{,}5$): Fehler $0{,}479$. Daneben (oder als zweite Kurve) der Spline zu neun gleichmäßigen Knoten: Fehler $0{,}00107$ (praktisch deckungsgleich).
- Warum: „Gitterweite ist ein Maximum, kein Mittelwert" bleibt ohne Bild abstrakt; die Lücke links ist sofort als verdorbene Stelle erkennbar.
- Bildunterschrift (Vorschlag): Zehn Knoten mit einer Lücke der Breite $0{,}5$ approximieren $\sin(2\pi x)$ schlechter ($0{,}479$) als neun gleichmäßige Knoten ($0{,}00107$).
- Verweis im Text (Vorschlag): nach „…rund 450-mal genauer" `(@abb:breites-teilintervall)`; Selbsttest-Frage 4 in 13.6.
- Widget in der Nähe: nein.

### 13.7 – Vier Punkte, eine Gerade   [Nutzen: hoch]
- Stelle: `S137.mdx:135` – vor `:::beispiel[#vier-punkte-eine-gerade]`
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Punkte $(0,1),(1,3),(2,2),(3,4)$ (blau), Regressionsgerade $\cgreen{\wh f}=1{,}3+0{,}8x$ (grün), Residuen $\cred{r_i}$ als senkrechte rote Strecken mit Werten $-0{,}3;\ 0{,}9;\ -0{,}9;\ 0{,}3$, dazu $\operatorname{RSS}=1{,}8$.
- Warum: Das Bild verbindet die Normalengleichungen mit der Schulgeometrie (Quadrate der senkrechten Abstände in $y$-Richtung) und ist der Moment, in dem Residuen $\neq 0$ als Merkmal der Glättung sichtbar werden (13.1: Residuen aus den Daten berechenbar). Es dient auch dem späteren Beispiel „Strafe an vier Punkten" (gleiche Punkte).
- Bildunterschrift (Vorschlag): Die vier Datenpunkte und die Kleinste-Quadrate-Gerade $\wh f=1{,}3+0{,}8x$; die Residuen (rot) sind $-0{,}3;\ 0{,}9;\ -0{,}9;\ 0{,}3$.
- Verweis im Text (Vorschlag): nach „die Regressionsgerade der Einführungsstatistik" `(@abb:vier-punkte-gerade)`; in der Vertiefung „Die Strafe an vier Punkten" (Z. 496) erneut.
- Widget in der Nähe: nein.

### 13.7 – Fünfzig verrauschte Punkte: drei Regime   [Nutzen: hoch]
- Stelle: `S137.mdx:322` – vor `:::beispiel[#fuenfzig-verrauschte-punkte]`
- Lage: breit (drei Teilbilder nebeneinander)        Typ: Funktionsgraph
- Zeigt: $f(x)=\sin x+\tfrac12\sin 2x$ auf $[0,2\pi]$ (violett), $n=50$ Datenpunkte (blau, $\sigma=0{,}3$, Startwert wie im Widget; Daten aus `S137Glaettung.tsx` übernehmen), Spline-Fit $\cgreen{\wh f}$ für $K=4$ (zu starr, Abstand $0{,}247$), $K=11$ (passend, $0{,}072$) und $K=40$ (zu flexibel, Abstand $1{,}908$, Ausschläge verlassen das Bild; Achse begrenzen und Pfeile setzen). Zahlen in der Tabelle für $K=4,10,20,40$; für $K=11$ nur der Wert $0{,}072$ im Text.
- Warum: „Zu starr", „im Rauschband", „Ausschläge" sind Formbeschreibungen, die eine Tabelle nicht ersetzt. Dasselbe Bild ist Bildbeleg für „Warum Interpolation das Rauschen erbt" (Z. 298).
- Bildunterschrift (Vorschlag): Dieselben $50$ Punkte, angepasst mit $K=4$, $K=11$ und $K=40$ Basisfunktionen: zu starr, passend, dem Rauschen folgend.
- Verweis im Text (Vorschlag): in der Tabellenerläuterung nach „Die Tabelle zeigt drei Regime." `(@abb:drei-regime)`; in Bem. Z. 298 und in 13.8 Z. 6.
- Widget in der Nähe: ja, `SplineGlaettung` (`:::interaktiv[Ein Regler für die Flexibilität]`, Z. 379, direkt dahinter) – zeigt dieselben Fits live. Nur PDF-Argument, deshalb eigentlich mittel; wegen der Beschreibung dreier Formen mit hoch eingestuft (siehe Abschnitt C).

### 13.8 – Der kleinste Fall: Mittelwert gegen Gerade   [Nutzen: hoch]
- Stelle: `S138.mdx:51` – vor `:::beispiel[#kleinster-fall-mittelwert-gegen-gerade]`
- Lage: rand        Typ: 2D-Skizze
- Zeigt: $f(x)=x$ an $x=0,1,2$ (Punkte auf der Geraden), der Mittelwert-Schätzer als waagerechte Linie bei $1$ (er schätzt im Erwartungswert $\E[\bar y]=1$), der Bias als rote senkrechte Strecken $1,\,0,\,-1$ an den drei Stellen; daneben die Gerade ($K=2$) deckungsgleich mit $f$ (Bias null), mit gestricheltem Schlauch für die größere Varianz $2\sigma^2/3$ gegen $\sigma^2/3$.
- Warum: „Das zu kleine Modell schätzt $f$ genauer als das richtige" ist kontraintuitiv. Das Bild zeigt Bias (fest, rot) gegen Varianz (Streuschlauch) an dem kleinsten Fall und bereitet die Bias-Varianz-Zerlegung vor.
- Bildunterschrift (Vorschlag): Der Mittelwert ($K=1$) verfehlt $f(x)=x$ um $1,\,0,\,-1$ (Bias), die Gerade ($K=2$) trifft im Erwartungswert, streut aber doppelt so stark.
- Verweis im Text (Vorschlag): im Beispiel nach „…verfehlt $f$ dort systematisch um $1,0,-1$" `(@abb:mittelwert-gegen-gerade)`.
- Widget in der Nähe: nein.

### 13.8 – Bias und Varianz bei wiederholten Ziehungen   [Nutzen: hoch]
- Stelle: `S138.mdx:167` – vor Absatz „Der zweite Summand $\bB^+\cred{\beps}$ trägt den Zufall …" (Satz „Ziehen wir die Daten mehrfach neu …")
- Lage: breit (drei Teilbilder nebeneinander)        Typ: Funktionsgraph
- Zeigt: $f(x)=\sin(3x)$ auf $[0,2\pi]$ (violett, gestrichelt), je Teilbild zwölf dünne grüne Schätzkurven (Wiederholungen) und die dicke grüne Mittelkurve für $K=5$ (alle nahe beieinander, aber systematisch daneben; Bias$^2=0{,}4103$), $K=12$ (passend; MSE $0{,}0120$) und $K=40$ (Mittel trifft, einzelne Kurven fächern weit auf; Varianz $0{,}0358$). Zahlen aus der Tabelle in 13.8 Z. 358.
- Warum: Der Absatz beschreibt „fast übereinander und alle in dieselbe Richtung daneben" gegen „im Mittel richtig, einzeln weit auffächernd" in Worten. Das ist die Kernanschauung des Abschnitts und wird sonst erst 180 Zeilen später im Widget sichtbar.
- Bildunterschrift (Vorschlag): Zwölf Wiederholungen der Simulation für $K=5$, $K=12$ und $K=40$: wenig Streuung, aber systematisch daneben, gegen im Mittel richtig, aber weit gestreut.
- Verweis im Text (Vorschlag): im Absatz „Ziehen wir die Daten mehrfach neu …" `(@abb:bias-varianz-faecher)`; auch beim Beispiel Z. 351.
- Widget in der Nähe: ja, `BiasVarianzExplorer` (`:::interaktiv[Bias, Varianz und MSE in der Simulation]`, Z. 388, nach dem Beispiel) – obere Tafel zeigt genau diese Kurven mit Regler. Dennoch Bild, weil die Erklärung 220 Zeilen vor dem Widget steht und die Schätzfrage die Tafel erst am Ende zeigt.

### 13.9 – Tensor-Produkt-Basis, zwei mal zwei   [Nutzen: hoch]
- Stelle: `S139.mdx:47` – vor `:::beispiel[#tensor-produkt-basis-zwei-mal-zwei]`
- Lage: breit (vier kleine Teilbilder)        Typ: 3D-Fläche
- Zeigt: vier 3D-Flächen über $[0,1]^2$ (Standard für $f\colon\R^2\to\R$): $\corange{(1-x_1)(1-x_2)}$, $\corange{x_1(1-x_2)}$, $\corange{(1-x_1)x_2}$, $\corange{x_1x_2}$; jede ist an genau einer Ecke $1$, an den anderen $0$ (Ecke jeweils hervorgehoben). Der Beispielpunkt $(\tfrac14,\tfrac13)$ als Punkt auf dem Grundquadrat, die vier Funktionswerte $\tfrac12,\tfrac16,\tfrac14,\tfrac1{12}$ an den Flächen. Als fünfte kleine Fläche optional die Summe mit Koeffizienten $a_{j_1j_2}$ (Eckwerte frei gewählt) als bilineare Fläche.
- Warum: „in je einer Ecke gleich $1$, in den anderen $0$" und „Koeffizienten sind die Eckwerte" ist 3D-Gestalt; das Bild lässt den Satz „Produkt zweier Hüte" sehen und liefert das Bild zur Zeile der Designmatrix als Kroneckerprodukt.
- Bildunterschrift (Vorschlag): Die vier Produkte $\phi_{1j_1}(x_1)\phi_{2j_2}(x_2)$ über $[0,1]^2$: Jedes ist in genau einer Ecke $1$; am Punkt $(\tfrac14,\tfrac13)$ haben sie die Werte $\tfrac12,\tfrac16,\tfrac14,\tfrac1{12}$.
- Verweis im Text (Vorschlag): im Beispiel nach „…in je einer Ecke des Quadrats $[0,1]^2$ gleich $1$ und in den anderen $0$" `(@abb:tensor-2x2)`.
- Widget in der Nähe: nein.

### 13.9 – Das Gitter wächst mit jeder Variablen   [Nutzen: hoch]
- Stelle: `S139.mdx:65` – vor `:::bemerkung[#was-kapitel-9-dazu-schon-gesagt-hat]` (Satz „Anschaulich legen wir ein Gitter über den $p$-dimensionalen Raum, das mit jeder Variablen um den Faktor $K$ wächst")
- Lage: rand        Typ: Diagramm
- Zeigt: das Koeffizientenraster für $K=4$ (frei gewählt, klein halten) bei $p=1$ (Reihe aus $4$ Kästchen), $p=2$ ($4\times4$-Quadrat) und $p=3$ (Würfel $4\times4\times4$, perspektivisch) mit der Beschriftung $K,\ K^2,\ K^3$; Pfeil „$p=10$, $K=10$: $10^{10}$ Koeffizienten" am Rand.
- Warum: Der Satz „Gitter wächst um Faktor $K$ je Variable" ist ein Bild, das ausgeschrieben wird. Das Diagramm macht den exponentiellen Fluch plausibel, bevor die Speicher-Tabelle folgt.
- Bildunterschrift (Vorschlag): Der Koeffizienten-Tensor wächst mit jeder weiteren Variablen um den Faktor $K$: $K$, $K^2$, $K^3$ Einträge.
- Verweis im Text (Vorschlag): in der Bemerkung nach „…das mit jeder Variablen um den Faktor $K$ wächst" `(@abb:tensor-gitter)`; in 13.9 vor der Speicher-Tabelle.
- Widget in der Nähe: nein (`SkalierungTensorGam` rechnet $K^p$ über $p$ auf logarithmischer Achse, zeigt aber nicht das Raster).

### 13.9 – Additives Modell gegen Wechselwirkung   [Nutzen: hoch]
- Stelle: `S139.mdx:271` – vor `:::bemerkung[#der-gewinn-und-was-er-kostet]` (Absatz „*Die Einschränkung.* Wechselwirkungen fallen weg …", Z. 286)
- Lage: breit (zwei 3D-Flächen nebeneinander)        Typ: 3D-Fläche
- Zeigt: links eine additive Fläche $f(x_1,x_2)=f_1(x_1)+f_2(x_2)$ mit frei gewählten Komponenten (z. B. $f_1=\sin$, $f_2$ quadratisch), die Schnittkurven in $x_1$-Richtung sind für alle $x_2$ parallel verschoben (einige Kurven eingezeichnet); rechts $f(x_1,x_2)=x_1x_2$ (Text nennt das Beispiel) als Sattel auf $[-1,1]^2$ (Bereich frei gewählt), wo sich die Form der Schnittkurven mit $x_2$ ändert (Steigung wechselt das Vorzeichen).
- Warum: „Wirkung von $x_1$ hängt vom Wert von $x_2$ ab; schon $x_1x_2$ ist keine Summe" ist die zentrale Grenze der GAMs. In der Fläche sind „parallel verschobene Kurven" und „verdrehte Kurven" sofort unterscheidbar.
- Bildunterschrift (Vorschlag): Links eine additive Fläche $f_1(x_1)+f_2(x_2)$: Die Schnitte in $x_1$-Richtung sind nur gegeneinander verschoben. Rechts $f=x_1x_2$: Die Wirkung von $x_1$ kehrt mit $x_2$ ihr Vorzeichen um, das kann kein additives Modell darstellen.
- Verweis im Text (Vorschlag): in „Die Einschränkung" nach „…schon $x_1x_2$ ist keine Summe $f_1(x_1)+f_2(x_2)$" `(@abb:additiv-wechselwirkung)`.
- Widget in der Nähe: nein (das Widget zählt nur Koeffizienten).

## B. Weitere, weniger zwingende Kandidaten

### 13.2 – Newton-Basis: Dreiecksgestalt   [Nutzen: mittel]
- Stelle: `S132.mdx:295` – vor `:::beispiel[#dieselbe-funktion-andere-koeffizienten]`
- Lage: rand        Typ: Matrixschema
- Zeigt: die beiden Matrizen $\bB$ aus „Basisdarstellung konkret" (Monome) und „Dieselbe Funktion, andere Koeffizienten" (Newton-Basis) nebeneinander als Besetzungsmuster: links voll mit Nullen nur in der ersten Zeile, rechts untere Dreiecksmatrix (Nullen oberhalb der Diagonale markiert). Darunter die Newton-Bausteine $1$, $x$, $x(x-1)$, die an den Stellen $0$ bzw. $0,1$ verschwinden (Nullstellen als Punkte).
- Warum: „$\phi_3$ verschwindet in $0$ und $1$, deshalb Dreieck" ist ein sichtbarer Zusammenhang zwischen Funktionsgraph und Matrixmuster; er erklärt, warum Vorwärtssubstitution greift.
- Bildunterschrift (Vorschlag): Dieselbe Funktion $1+x^2$ in zwei Basen: Die Newton-Basis verschwindet an den vorderen Stellen, und $\bB$ wird eine untere Dreiecksmatrix.
- Verweis im Text (Vorschlag): im Beispiel nach „Sie ist eine untere Dreiecksmatrix, denn …" `(@abb:newton-dreieck)`.
- Widget in der Nähe: ja, `BasisRechner` (Z. 352) – schaltet beide Basen um und zeigt die Kurven, aber nicht das Matrixmuster. Deshalb mittel: Das Muster fehlt dort.

### 13.3 – Zwei Parabeln durch dieselben Punkte   [Nutzen: mittel]
- Stelle: `S133.mdx:16` – vor Absatz „Können zwei verschiedene Parabeln durch dieselben drei Punkte laufen?"
- Lage: rand        Typ: Funktionsgraph
- Zeigt: zwei verschiedene Parabeln $p$ und $q$ (frei gewählt), die sich in zwei Punkten schneiden (Stellen $x_1,x_2$ markiert), und die Differenz $p-q$ als eigene Parabel mit genau diesen beiden Nullstellen; eine dritte Stützstelle $x_3$ markiert, an der $p-q\neq0$ ist, also können nicht beide durch drei Punkte gehen.
- Warum: „höchstens $n-1$ Nullstellen" und „zwei Parabeln schneiden sich in höchstens zwei Punkten" sind geometrisch einfach, im Text nur als Satz der Algebra und Korollar.
- Bildunterschrift (Vorschlag): Zwei verschiedene Parabeln schneiden sich in höchstens zwei Punkten; ihre Differenz ist ein Polynom vom Grad höchstens $2$ mit höchstens zwei Nullstellen.
- Verweis im Text (Vorschlag): nach „Ihre Differenz wäre ein Polynom vom Grad höchstens $2$ mit drei Nullstellen …" `(@abb:zwei-parabeln)`.
- Widget in der Nähe: nein.

### 13.4 – Randbedingungen eines kubischen Splines   [Nutzen: mittel]
- Stelle: `S134.mdx:197` – vor `:::bemerkung[#zwei-bedingungen-fehlen-randbedingungen]`
- Lage: rand        Typ: Funktionsgraph
- Zeigt: dieselben vier Punkte wie im Beispiel $(0,0),(1,1),(2,0),(3,-1)$, drei Splines übereinander: natürlich (läuft gerade aus, $s''=0$), eingespannt mit vorgegebener Steigung (z. B. $s'(a)=s'(b)=0$, frei gewählt, Tangentenmarken an den Rändern) und periodisch (Anfangs- und Endsteigung gleich; Daten dafür frei gewählt, $y_0=y_m$).
- Warum: Die Tabelle nennt drei Gleichungen; das Bild zeigt, wie sich die Randkurve unterscheidet, und rechtfertigt, warum „natürlich" der Standard ist.
- Bildunterschrift (Vorschlag): Drei Randbedingungen für denselben Datensatz: natürlich (gerade auslaufend), eingespannt (vorgegebene Randsteigung), periodisch.
- Verweis im Text (Vorschlag): nach der Tabelle `(@abb:randbedingungen)`.
- Widget in der Nähe: nein.

### 13.7 – Die Strafe an vier Punkten   [Nutzen: mittel]
- Stelle: `S137.mdx:496` – vor `:::beispiel[#strafe-an-vier-punkten]` (in einer Vertiefung)
- Lage: rand        Typ: Funktionsgraph
- Zeigt: dieselben vier Punkte $(0,1),(1,3),(2,2),(3,4)$ wie in „Vier Punkte, eine Gerade", dazu die drei Streckenzüge $\wh\ba=(1;3;2;4)$ ($\lambda=0$, Interpolation), $(1{,}15;\,2{,}55;\,2{,}45;\,3{,}85)$ ($\lambda=0{,}1$) und $(1{,}3;\,2{,}1;\,2{,}9;\,3{,}7)$ ($\lambda\to\infty$, Regressionsgerade). Beschriftung mit $\operatorname{tr}(\bH_\lambda)=4;\ 3{,}33;\ 2$.
- Warum: Die Tabelle gibt Zahlen, das Bild zeigt, wie der Streckenzug mit wachsender Strafe von „durch alle Punkte" zur Geraden wandert und wie die effektiven Freiheitsgrade von 4 auf 2 fallen.
- Bildunterschrift (Vorschlag): Die Strafe zieht den Streckenzug durch die vier Punkte ($\lambda=0$) über $\lambda=0{,}1$ zur Regressionsgeraden ($\lambda\to\infty$).
- Verweis im Text (Vorschlag): nach „Ohne Strafe interpoliert der Streckenzug." `(@abb:strafe-vier-punkte)`.
- Widget in der Nähe: nein. Stelle liegt aber in einer Vertiefung; nur nötig, wenn Vertiefungen Bilder bekommen sollen.

### 13.8 – Der Bias fällt nicht monoton   [Nutzen: mittel]
- Stelle: `S138.mdx:373` – vor `:::bemerkung[#der-bias-faellt-nicht-monoton]`
- Lage: rand        Typ: Funktionsgraph
- Zeigt: $\sin(3x)$ auf $[0,2\pi]$, die Nullstellen $k\pi/3$ markiert, die fünf inneren Knoten bei $K=9$ genau auf diesen Nullstellen (orange Marken); der rauschfreie KQ-Fit (grün) weicht zwischen den Knoten stark ab (Bias$^2=0{,}1174$). Daneben $K=8$ mit den Knoten zwischen den Nullstellen (Bias$^2=0{,}0344$).
- Warum: „Die Funktion ist zwischen den Knoten am stärksten gekrümmt, und genau dort sitzen keine Knoten" ist eine Lageaussage über Knoten und Kurve. Sie erklärt die scheinbare Anomalie in der Tabelle.
- Bildunterschrift (Vorschlag): Bei $K=9$ liegen die inneren Knoten genau auf den Nullstellen von $\sin(3x)$, dort wo $f''$ verschwindet; der Fit ist schlechter als bei $K=8$.
- Verweis im Text (Vorschlag): nach „Bei $K=9$ sitzen die fünf inneren Knoten exakt auf den Nullstellen $k\pi/3$" `(@abb:bias-nicht-monoton)`.
- Widget in der Nähe: ja, `BiasVarianzExplorer` (Z. 388) – zeigt die inneren Knoten und den Mittelwertfit für jedes $K$ (Regler). Deshalb mittel, Bild zeigt gezielt die zwei Fälle $K=8$ und $9$.

### 13.9 – Radiale Basisfunktionen und Bandbreite   [Nutzen: mittel]
- Stelle: `S139.mdx:346` – vor `:::bemerkung[#radiale-basisfunktionen]` (Vertiefung)
- Lage: rand        Typ: 2D-Skizze (oder 3D-Fläche)
- Zeigt: Gaußglocken $\rho(r)=\exp(-r^2/(2h^2))$ mit Zentren an frei gewählten Stellen in 1D (drei Zentren, drei Glocken orange), je einmal mit kleinem und großem $h$ als zwei Teilbilder; alternativ eine einzelne Glocke über der $(x_1,x_2)$-Ebene als 3D-Fläche mit dem Zentrum $\bc_k$ im Grundriss.
- Warum: „Bandbreite spielt die Rolle des Knotenabstands: klein flexibel, groß glatt" und „Gaußglocke wird nirgends exakt null" sind Formaussagen. Der Kontrast zu den kompakten B-Splines wird sichtbar.
- Bildunterschrift (Vorschlag): Gaußsche Basisfunktionen zu drei Zentren bei kleiner und großer Bandbreite $h$; anders als B-Splines werden sie nirgends exakt null.
- Verweis im Text (Vorschlag): nach „…Die Basismatrix ist im Allgemeinen voll besetzt, denn eine Gaußglocke wird nirgends exakt null" `(@abb:rbf-bandbreite)`.
- Widget in der Nähe: nein. Stelle in einer Vertiefung.

## C. Grenzfälle (Widget direkt daneben)

Das Brief-Kriterium „Widget direkt daneben zeigt dasselbe" trifft in diesem Kapitel auf
mehrere Stellen zu. Weil das Widget im PDF nicht erscheint und oft hinter einer
Schätzfrage verborgen ist, habe ich sie oben als Kandidaten geführt, aber mit dem
Vermerk. Ich würde sie in dieser Reihenfolge streichen, falls das Kriterium streng
angewandt wird:

1. 13.4 Spline durch vier Punkte (Widget zeigt exakt denselben Fall),
2. 13.5 Spline gegen Parabel (Widget zeigt die Schar und $s''$ gegen $p''$; Bild wäre das $f/f''$-Paar),
3. 13.1 Vier Interpolanten (Widget zeigt dieselben Kurven),
4. 13.3 Runge,
5. 13.7 Fünfzig Punkte, 13.8 Fächer.

Nicht aufgenommen, weil ein Widget unmittelbar dasselbe zeigt: 13.3 „Warum die
Spalten fast parallel werden" (`MonombasisFigur`), 13.4 Cox-de-Boor-Schritt
(`CoxDeBoorSchritt`), 13.9 Koeffizientenzahlen (`SkalierungTensorGam`).
Rein algebraisch ohne Anschauungsgehalt, deshalb ohne Bild: 13.3 Fundamentalsatz und Beweise,
Dimensionsabzählung in 13.4 (Z. 71–190), Satz „Gestalt aller Interpolanten" (13.1 Z. 209, abgedeckt durch das Bild zu den vier Interpolanten: Differenzen $x(x-1)(x-2)$ und $\tfrac12\sin(2\pi x)$ ließen sich dort als gestrichelte Unterkurven zeigen),
GCV/AIC/BIC (13.8), Datenbedarf-Tabelle (13.9), Rest der Beweise, 13.10 (Aufgabenliste).

## Tabelle

| Abschnitt | Wörter (grob) | Kandidaten hoch/mittel |
|---|---:|---|
| 13.1 Approximation, Interpolation, Glättung | 2000 | 1 / 0 |
| 13.2 Interpolation durch Basisdarstellung | 2400 | 2 / 1 |
| 13.3 Polynominterpolation | 3750 | 1 / 2 |
| 13.4 Splines und B-Splines | 4475 | 3 / 2 |
| 13.5 Minimale Krümmung | 2650 | 1 / 1 |
| 13.6 Approximationsfehler | 2850 | 2 / 1 |
| 13.7 Glättung und Regression | 4000 | 2 / 1 |
| 13.8 Bias-Varianz und Modellwahl | 3150 | 2 / 1 |
| 13.9 Multivariat und Zusammenfassung | 3950 | 3 / 1 |
| 13.10 Übungsempfehlungen | 400 | 0 / 0 (keine Stelle) |
| **Summe** | **29650** | **17 / 10** |

Die Summe hoch/mittel ist 27 Kandidaten. Bei 29650 Wörtern entspricht das knapp
einem Kandidaten je 1100 Wörter, an der oberen Kante des Richtwerts. Falls
gekürzt werden muss: zuerst die Vertiefungs-Stellen (13.7 Strafe, 13.9 radiale
Basisfunktionen) und die Grenzfälle aus Abschnitt C streichen; Kern bleiben dann
die Bilder zu 13.2 (Funktion als Vektor), 13.3 (Fernwirkung), 13.4 (Grade,
B-Splines, Bandstruktur), 13.6 (Sehnenfehler), 13.7 (Vier Punkte), 13.8
(kleinster Fall) und 13.9 (Tensor 2x2, additiv gegen Wechselwirkung).
