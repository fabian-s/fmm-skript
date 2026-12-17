# Inventar statische Abbildungen, Gruppe f: Kapitel 12 (Optimierung)

Gelesen: S121 bis S126 und SUe vollständig (Abschnittsnummern laut `index.ts`: 12.1 bis 12.7).
Zeilenangaben beziehen sich auf den Stand der Dateien am 2026-12-16.
Farbrollen laut Kapitel 12: blau Iterierte und Wege, grün Ziel, orange Ableitungsobjekte und
daraus gebaute Schritte, rot Nebenbedingungen und Warnzeichen, violett Sattel/Zwischenfunktion.

## 12.1 Nichtlineare Gleichungen

### 12.1 – Ein Newton-Schritt an der Tangente   [Nutzen: hoch]
- Stelle: `src/chapters/12-optim/S121.mdx:518` – vor Absatz „Geometrisch ist $\cblue{x^{(k+1)}}$ der Schnittpunkt der Tangente …"
- Lage: rand        Typ: Funktionsgraph
- Zeigt: Graph von $f(x) = x^2 - 2$ (blau) auf etwa $[1;\,2{,}2]$, Nullstelle $\cgreen{x^\star} = \sqrt 2$ auf der $x$-Achse. Startpunkt $\cblue{x^{(0)}} = 2$ mit Punkt $(2,\,f(2))$, Tangente orange (Steigung $f'(2)=4$), ihr Schnitt mit der $x$-Achse bei $\cblue{x^{(1)}} = 1{,}5$; von dort senkrecht auf den Graphen, zweite Tangente bis $\cblue{x^{(2)}} = 1{,}4167$ (alle Zahlen stehen im Text direkt unter dem Absatz). Dünne Hilfslinien senkrecht von der Achse zum Graphen.
- Warum: Der Absatz beschreibt „Schnittpunkt der Tangente mit der $x$-Achse" nur in Worten, und der Bruch $f/f'$ als „Höhe geteilt durch Rate" wird erst am Bild greifbar. Beugt der Verwechslung vor, die Tangente schneide die $y$-Achse oder $x^{(k+1)}$ liege auf dem Graphen.
- Bildunterschrift (Vorschlag): Zwei Newton-Schritte für $f(x) = x^2 - 2$ von $x^{(0)} = 2$ aus: Die Tangente im aktuellen Punkt trifft die $x$-Achse in der nächsten Iterierten.
- Verweis im Text (Vorschlag): Hinter „Geometrisch ist … der Schnittpunkt der Tangente" Zusatz „(@abb:newton-tangente)".
- Widget in der Nähe: ja, NewtonNullstelle (`widgets/S121Newton.tsx`, Kasten „Die Tangente als Wegweiser", rund 90 Zeilen weiter, nach Vertiefung und Bemerkung zur Konvergenz) – Voreinstellung dort ist $x^{(0)} = 3$, nicht der Handrechnungsfall $x^{(0)} = 2$; das Bild gehört zum Haupttext-Absatz und ist im PDF ohne Widget sichtbar.

### 12.1 – Bisektion: Intervall halbiert sich   [Nutzen: mittel]
- Stelle: `src/chapters/12-optim/S121.mdx:277` – vor Absatz „Ein Beispiel, das im Rest des Abschnitts wiederkehrt: $f(x) = x^2 - 2$ auf $[1, 2]$ …"
- Lage: rand        Typ: Funktionsgraph
- Zeigt: $f(x) = x^2 - 2$ auf $[1;\,2]$ mit $\cblue{f(1)} = -1$, $\cblue{f(2)} = 2$; darunter drei gestapelte Intervallbalken auf einer $x$-Achse: $[1;\,2]$, $[1;\,1{,}5]$, $[1{,}25;\,1{,}5]$, $[1{,}375;\,1{,}5]$ (Zahlen aus der Tabelle im Text), die Mittelpunkte $\corange{m}$ als orange Marken, $\cgreen{\sqrt 2}$ als grüne Linie, die durch alle Balken läuft.
- Warum: Die Tabelle zeigt Zahlen, aber nicht, dass die Nullstelle in jedem Balken eingeschlossen bleibt und die Länge halbiert wird. Das ist die Idee des Verfahrens und der Schrittzahlformel.
- Bildunterschrift (Vorschlag): Die Bisektion für $f(x) = x^2 - 2$ auf $[1, 2]$: Jeder Durchlauf halbiert das Intervall, die Nullstelle $\sqrt 2$ bleibt eingeschlossen.
- Verweis im Text (Vorschlag): Hinter „Die ersten drei Durchläufe:" ein „(@abb:bisektion-intervalle)".
- Widget in der Nähe: ja, BisektionStepper – zeigt dasselbe Beispiel Schritt für Schritt, steht aber rund 190 Zeilen später hinter Satz, Beweis und R-Code; deshalb mittel und nur als statische Fassung für den Haupttext und die Druckfassung.

### 12.1 – Ridge und Lasso: Ellipse berührt Kugel   [Nutzen: hoch]
- Stelle: `src/chapters/12-optim/S121.mdx:153` – im Beispiel `:::beispiel[#optimierungsprobleme-in-statistik-und]`, Absatz „und daran lässt sich die Geometrie ablesen: Liegt der KQ-Schätzer außerhalb der $p$-Norm-Kugel …" (Bild also vor dem Beispiel-Kasten, Randbild neben ihm; Kasten ist lang, das Bild landet beim Ridge/Lasso-Teil)
- Lage: rand        Typ: Höhenlinien (Wege in der Ebene, deshalb keine 3D-Fläche)
- Zeigt: Zwei Teilbilder nebeneinander (`bild="a b"`), je die $\beta_1$-$\beta_2$-Ebene mit KQ-Schätzer als Punkt $\wh{\bbeta} = (1{,}6;\ 0{,}9)$ und elliptischen Höhenlinien des Verlusts $(\bbeta-\wh\bbeta)^\top\bA(\bbeta-\wh\bbeta)$, $\bA = \begin{pmatrix}2 & 0{,}6\\0{,}6 & 1\end{pmatrix}$ (beides aus der Vertiefung in S125, Zeile 373 bis 376). Links Kreisscheibe $\|\bbeta\|_2 \le r$, rechts Raute $\|\bbeta\|_1 \le r$, beide rot; die erste berührende Ellipse blau; Berührpunkt grün. Radius $r = 1$ (frei gewählt, liegt unter der Eckenschwelle $1{,}3429$, damit die Lasso-Lösung in der Ecke $(1;\,0)$ sitzt und die Ridge-Lösung am Kreisrand mit beiden Koordinaten $\neq 0$).
- Warum: Das Beispiel nennt „Punkt, an dem eine wachsende Niveaumenge die Kugel zuerst berührt" und „bei $p=1$ oft eine Ecke auf einer Achse" ausschließlich in Worten, und zwar zwei Abschnitte vor dem Widget. Mit dem Bild ist die Aussage „Lasso setzt Koeffizienten auf null" schon hier sichtbar.
- Bildunterschrift (Vorschlag): Der Kleinste-Quadrate-Verlust, über der Kugel $\|\bbeta\|_2 \le r$ (links) und $\|\bbeta\|_1 \le r$ (rechts) minimiert: Die wachsende Ellipse berührt den Rand zuerst, bei der Raute in einer Ecke auf der Achse.
- Verweis im Text (Vorschlag): Im Satz „… und daran lässt sich die Geometrie ablesen (@abb:ridge-lasso-statisch)"; in S125 in der Bemerkung „Kreis gegen Raute" zurückverweisen.
- Widget in der Nähe: nein in S121; in S125 steht RidgeLassoGeometrie mit exakt diesen Zahlen. Das Bild nimmt den Befund des Widgets vorweg und darf dessen Zahlen übernehmen (Prüfskript: Berührpunkte nachrechnen). Falls der Dozent das Bild lieber in S125 hat: dann mittel (Widget folgt unmittelbar).

### 12.1 – Fixpunktiteration an der Geraden $y = x$   [Nutzen: mittel]
- Stelle: `src/chapters/12-optim/S121.mdx:675` – vor Absatz „Für $f(x) = x^2 - 2$, $\cblue{x^{(0)}} = 2$ und $\corange{\gamma} = 0{,}25$ ist …" (Vertiefung „Fixpunktiteration erster Ordnung")
- Lage: breit        Typ: Funktionsgraph (Treppen-/Cobweb-Diagramm), zwei Teilbilder (`bild="a b"`)
- Zeigt: $g(x) = x - \gamma(x^2 - 2)$ mit der Winkelhalbierenden $y = x$. Links $\corange{\gamma} = 0{,}25$: Treppe $2 \to 1{,}5 \to 1{,}4375 \to 1{,}4209$ (Zahlen im Text) auf den Fixpunkt $\cgreen{\sqrt 2}$ zu. Rechts $\cred{\gamma = 1}$: das Quadrat $2 \to 0 \to 2 \to 0$ (der Zyklus der Länge 2, rot).
- Warum: „Fixpunkte von $g$ sind Nullstellen von $f$" und „pendelt für immer zwischen 2 und 0" sind Bildaussagen. Die Steigung $g'(x^\star) = 1 - \gamma f'(x^\star)$ ist die Rate $\rho$ des folgenden Satzes; im Cobweb sieht man $|g'| < 1$ gegen $|g'| > 1$. Das Widget zeigt nur 2D-Systeme (Spiralen), keinen 1D-Fall.
- Bildunterschrift (Vorschlag): Fixpunktiteration $x \mapsto x - \gamma(x^2 - 2)$: Für $\gamma = 0{,}25$ läuft die Treppe auf $\sqrt 2$ zu, für $\gamma = 1$ pendelt sie zwischen $2$ und $0$.
- Verweis im Text (Vorschlag): Nach „… zwischen $2$ und $0$." Zusatz „(@abb:fixpunkt-treppe)".
- Widget in der Nähe: ja, FixpunktSpirale – nur zweidimensionale lineare Systeme, nicht diesen 1D-Fall $x^2 - 2$; die Didaktik-Notiz 12a schlägt genau dieses Bild als leichteren Einstieg vor. Weil die Stelle in einer Vertiefung liegt, nur mittel.

Sonst in 12.1 kein Bild: Definitionen und Quizfragen zum Zwischenwertsatz sind algebraisch (die Sprungfunktion steht als Wort im Quiz); die Newton-Probleme (Arkustangens, Doppelwurzel) zeigt das Widget direkt daneben.

## 12.2 Optimalität und Sattelpunkte

### 12.2 – Lokales und globales Minimum, Randminimum   [Nutzen: hoch]
- Stelle: `src/chapters/12-optim/S122.mdx:13` – vor `:::definition[#lokales-und-globales-minimum]`
- Lage: rand        Typ: Funktionsgraph
- Zeigt: $f(x) = x^3 - 3x$ auf $\Xcal = [-3;\,3]$ (rot unterlegtes Intervall auf der $x$-Achse = zulässige Menge). Strikt lokales Minimum bei $x = 1$ mit $f(1) = -2$ (blauer Punkt), globales Minimum am Rand $x = -3$ mit $f(-3) = -18$ (grüner Punkt); lokales Maximum bei $x = -1$ ($f(-1) = 2$) als offener Punkt. Zahlen $f(1)$ und $f(-3)$ aus dem Vorschlag der Didaktik-Notiz 12a, im dortigen Prüfskript nachgewiesen; zusätzlich im Text ergänzen, dass $f(-1)$ lokal maximal ist (nur anzeigen, falls das Beispiel in den Text kommt; sonst ohne $x = -1$).
- Warum: Die Definition hat weder Bild noch Beispiel. Das Bild trennt „lokal" (Umgebung $U$) von „global" (alle $\bx \in \Xcal$) und zeigt zugleich, dass ein globales Minimum am Rand mit $f' \ne 0$ liegen kann (Brücke zu 12.5). Beugt der Verwechslung „lokales Minimum = tiefster Punkt im Bild" vor.
- Bildunterschrift (Vorschlag): $f(x) = x^3 - 3x$ auf $[-3, 3]$: lokales Minimum bei $x = 1$, globales Minimum am Rand bei $x = -3$.
- Verweis im Text (Vorschlag): Nach der Definition ein Satz mit dem Beispiel und „(@abb:lokal-global)". Der Text enthält das Beispiel bislang nicht (Befund 11 der Didaktik, offen, rund 30 Wörter).
- Widget in der Nähe: nein.

### 12.2 – Der Standardsattel als Fläche   [Nutzen: hoch]
- Stelle: `src/chapters/12-optim/S122.mdx:302` – vor `:::beispiel[#der-standardsattel]`
- Lage: rand        Typ: 3D-Fläche
- Zeigt: Fläche $f(x,y) = x^2 - y^2$ über etwa $[-1{,}5;\,1{,}5]^2$ mit dem Sattelpunkt $\cpurp{\bx^\star = (0;0)}$ (violett). Zwei Schnittkurven auf der Fläche: $f(t,0) = \cgreen{t^2}$ (grün, nach oben geöffnete Parabel) und $f(0,t) = \cred{-t^2}$ (rot, nach unten geöffnet), beide durch den Ursprung. Hilfslinien nur dünn.
- Warum: „Zwei Parabeln mit entgegengesetzter Öffnung" und „in einer Richtung der tiefste, in der anderen der höchste Punkt seiner Umgebung" sind räumliche Aussagen; die Höhenlinien (Geraden $y = \pm x$, Hyperbeln) im Text sind die schwerere Lesart. Pilot-Vorbild: `kubisch-flaeche.fig.mjs`.
- Bildunterschrift (Vorschlag): Die Fläche $f(x,y) = x^2 - y^2$ mit dem Sattelpunkt im Ursprung: In $x$-Richtung (grün) ein Minimum, in $y$-Richtung (rot) ein Maximum.
- Verweis im Text (Vorschlag): In „Was das geometrisch heißt." nach „zwei Parabeln mit entgegengesetzter Öffnung" Zusatz „(@abb:standardsattel)".
- Widget in der Nähe: ja, SattelpunktWidget – zeichnet Höhenlinien und zwei Verfahren (Newton, Gradientenabstieg), nicht die Fläche und nicht die Achsenschnitte; deshalb trotzdem Bild.

### 12.2 – Ohne konvexe Menge keine Eindeutigkeit   [Nutzen: mittel]
- Stelle: `src/chapters/12-optim/S122.mdx:183` – vor Absatz „*Ohne :d[konvexe Menge]{#konvexe-menge .hilfreich} keine Eindeutigkeit.*"
- Lage: rand        Typ: Funktionsgraph
- Zeigt: Parabel $f(y) = y^2$ auf $[-1{,}5;\,1{,}5]$, nur die zwei Punkte $y = \mp 1$ der zulässigen Menge $\cred{\Xcal = \{-1,+1\}}$ als rote Punkte auf der Parabel (beide Wert $1$), der nicht zulässige Mittelpunkt $\bz = 0$ als offener Punkt im Tal (Wert $0$), die Sehne zwischen den roten Punkten gestrichelt.
- Warum: „Der Mittelpunkt hätte den kleineren Wert, ist aber nicht zulässig" ist die ganze Pointe des Absatzes und lässt sich nur sehen. Beugt vor, Eindeutigkeit allein auf Konvexität von $f$ zu schieben.
- Bildunterschrift (Vorschlag): Auf $\Xcal = \{-1, +1\}$ sind beide Punkte optimal; der bessere Mittelpunkt $0$ ist nicht zulässig.
- Verweis im Text (Vorschlag): Hinter „… er ist aber nicht zulässig" Zusatz „(@abb:zulaessige-menge-nicht-konvex)".
- Widget in der Nähe: nein.

Sonst in 12.2 kein Bild: die Beweise (Bedingung 1. und 2. Ordnung), die vier Verlustfunktionen (rechnerisch; höchstens ein Hinge-Verlust-Graph, hier nicht empfohlen), die Tabelle der Hesse-Fälle ($x^4$, $-x^4$, $x^3$ stehen in der Bemerkung des Vorkapitels, Verweis genügt).

## 12.3 Nelder-Mead und Gradientenabstieg

### 12.3 – Die vier Züge des Simplex   [Nutzen: hoch]
- Stelle: `src/chapters/12-optim/S123.mdx:41` – vor `:::algorithmus[#nelder-mead-simplexverfahren]`
- Lage: breit        Typ: 2D-Skizze (vier Teilbilder, `bild="a b c d"`; im Rand zu klein)
- Zeigt: Ein Dreieck im $\R^2$ mit Ecken $\cblue{\bx_{(1)}}$ (beste), $\bx_{(2)}$, $\cblue{\bx_{(3)}}$ (schlechteste) und dem Schwerpunkt $\cblue{\bc}$ der zwei besten Ecken. Je Teilbild ein Zug als orange Punkte und Pfeile: Reflexion $\corange{\bx_r} = \bc + (\bc - \bx_{(3)})$, Expansion $\corange{\bx_e} = \bc + 2(\bc - \bx_{(3)})$, Kontraktion (halber Weg zwischen $\bc$ und dem besseren von $\bx_r$, $\bx_{(3)}$), Schrumpfen (alle Ecken zur besten). Koordinaten frei gewählt; passend zum Selbsttest ($(2,0)$, $(0,2)$, schlechteste $(0,0)$, $\bc = (1,1)$, $\bx_r = (2,2)$) und damit aus dem Text. Neues Dreieck jeweils dünn.
- Warum: Der Algorithmus beschreibt Spiegeln, Weitergehen, Zurückziehen und Zusammenziehen nur in Formeln; das Widget zeigt einen Lauf, aber nicht den Zug einzeln. Ein Bild je Zug macht die Fallunterscheidung (und die Kosten der Züge: 1 bis 2 Auswertungen, Schrumpfen $n$) lesbar.
- Bildunterschrift (Vorschlag): Die vier Züge des Simplex im $\R^2$ mit der schlechtesten Ecke $(0,0)$: Reflexion, Expansion, Kontraktion und Schrumpfen.
- Verweis im Text (Vorschlag): Im Algorithmus-Einleitungssatz „… ersetzt in jedem Schritt seine schlechteste Ecke durch eine bessere (@abb:nelder-mead-zuege)".
- Widget in der Nähe: ja, NelderMeadSimplex – läuft auf einer Testfunktion mit Höhenlinien, ohne die Zugkonstruktion einzeln zu benennen; steht aber erst rund 50 Zeilen nach dem Algorithmus. Das Bild ist die Voraussetzung, den Lauf dort zu lesen.

### 12.3 – Zickzack im schmalen Tal   [Nutzen: hoch]
- Stelle: `src/chapters/12-optim/S123.mdx:320` – vor `:::beispiel[#zwei-kruemmungen-eine-schrittweite]`
- Lage: rand        Typ: Höhenlinien (Weg in der Ebene)
- Zeigt: Höhenlinien von $f(\bx) = \tfrac12(x_1^2 + 10x_2^2)$ (Ellipsen, flach in $x_1$, steil in $x_2$), Weg $\cblue{\bx^{(0)}} = (5;1) \to (4{,}1;\,-0{,}8) \to (3{,}36;\,0{,}64) \to (2{,}76;\,-0{,}51)$ (Zahlen im Text, $\gamma = 0{,}18$) als blaue Punkte mit Linien; Minimum $\cgreen{\bnull}$. Optional zweiter Weg mit $\cred{\gamma = 0{,}25}$ in Rot (Faktor $-1{,}5$ in $x_2$: $1 \to -1{,}5 \to 2{,}25$), hier nur die ersten zwei Schritte, die divergieren. Achsen verzerrt ($x_1$ breit), damit der Zickzack sichtbar bleibt.
- Warum: „$x_2$ springt in jedem Schritt auf die andere Talseite, $x_1$ kommt nur um 18 % voran, der Weg läuft im Zickzack" ist eine Bewegung in Worten; ohne Bild bleibt der Begriff „schmales Tal" für die Leserin abstrakt. Dient später als gemeinsamer Bezug für Momentum (12.4) und Newton (12.4, siehe unten).
- Bildunterschrift (Vorschlag): Gradientenabstieg mit $\gamma = 0{,}18$ auf $\tfrac12(x_1^2 + 10x_2^2)$ von $(5, 1)$: Der Weg pendelt quer zum Tal und kommt in Talrichtung kaum voran.
- Verweis im Text (Vorschlag): Nach „Der Weg läuft im Zickzack." Zusatz „(@abb:zickzack-tal)".
- Widget in der Nähe: ja, CanyonWidget (`Zickzack im schmalen Tal`) – dessen Voreinstellung ist genau dieser Lauf, steht aber rund 300 Zeilen später hinter Lipschitz, Konvergenzsätzen und Beweis. Das Bild ist die erste Begegnung mit dem Zickzack und steht im PDF; deshalb hoch.

### 12.3 – Armijo: Schnitt, Tangente, flachere Gerade   [Nutzen: mittel]
- Stelle: `src/chapters/12-optim/S123.mdx:747` – im Absatz „Das Bild dazu ist eindimensional. Entlang der Geraden sehen wir nur den Schnitt …" (Bild vor diesem Absatz)
- Lage: rand        Typ: Funktionsgraph
- Zeigt: Der Schnitt $\varphi(\gamma) = f(\bx^{(k)} + \gamma\bd)$ (violett, nach oben geöffnete Parabel) für die Quadrik $f(\bx) = \tfrac12 x_1^2 + \tfrac52 x_2^2$ aus dem Widget-Text (dort: $\varphi(0) = 15$, $\varphi'(0) = -50$), dazu die Tangente in $\gamma = 0$ (orange), die Armijo-Gerade $\varphi(0) + c\gamma\varphi'(0)$ mit $c = 0{,}2$ (grau gestrichelt). Rot verworfen $\gamma = 1$ ($\varphi = 40$ gegen Gerade $5$), blau akzeptiert $\gamma = 0{,}5$ ($\varphi = 8{,}75$ gegen Gerade $10$); der exakte Minimierer $\gamma^\star = 1/3$ als Marke.
- Warum: Der Absatz erklärt in Worten drei Kurven. Wer im Algorithmus die Formel liest, hat das Bild noch nicht; das Bild verhindert „Bedingung heißt: Wert muss unter der Tangente liegen" (falsch, bei konvexem $f$ liegt der Schnitt nie darunter).
- Bildunterschrift (Vorschlag): Backtracking-Linienauswahl: Der Schnitt $\varphi(\gamma)$ liegt nie unter seiner Tangente; akzeptiert wird, was unter der flacheren Armijo-Geraden liegt.
- Verweis im Text (Vorschlag): Am Anfang des Absatzes „Das Bild dazu ist eindimensional (@abb:armijo-schnitt)."
- Widget in der Nähe: ja, ArmijoWidget – zeigt dieselben Kurven und Zahlen interaktiv, steht aber nach Algorithmus und Bemerkung, rund 70 Zeilen weiter. Nach Regel eher kein Kandidat; mittel nur, weil das Bild im PDF fehlt und der Absatz es schon beschreibt. Der Dozent kann es auch weglassen.

Sonst in 12.3 kein Bild: das 1D-Beispiel „Gradientenabstieg von Hand" ($4{,}5 \to 1{,}5 \to 2{,}1 \to 1{,}98$) deckt GdStepper1D unmittelbar darunter ab; Lipschitz und starke Konvexität (Parabel-Krümmungsschranken $\mu$, $L$) tragen als Formeln; die Abbruchkriterien-Gegenbeispiele sind rechnerisch.

## 12.4 Newton, Quasi-Newton und SGD

### 12.4 – Newton-Schritt als Parabelscheitel   [Nutzen: mittel]
- Stelle: `src/chapters/12-optim/S124.mdx:24` – vor Absatz „Statt einer Geraden legen wir also eine Parabel an …"
- Lage: rand        Typ: Funktionsgraph
- Zeigt: $\cblue{f(x)} = x - 2\ln x$ auf $x \in (0{,}3;\,4)$ (strikt konvex, Minimum bei $\cgreen{x^\star} = 2$), Startpunkt $\cblue{x^{(0)}} = 1$, die Modellparabel $\corange{T_2}$ im Punkt $(1, f(1))$ in Orange, ihr Scheitel bei $\cblue{x^{(1)}} = 1{,}5$ (Zahl aus der Iterationstabelle des Beispiels), ein kurzes Stück Tangente (grau, gestrichelt), die zum Gradientenabstieg gehört.
- Warum: „Eine nach oben geöffnete Parabel hat einen tiefsten Punkt, und den können wir ausrechnen" ist ein Bild, das die Tangente-gegen-Parabel-Unterscheidung (Gradientenabstieg gegen Newton) einführt, bevor Hessian und Gleichungen kommen.
- Bildunterschrift (Vorschlag): Das quadratische Modell von $f(x) = x - 2\ln x$ im Punkt $x^{(0)} = 1$: Sein Scheitel ist die nächste Iterierte $x^{(1)} = 1{,}5$.
- Verweis im Text (Vorschlag): Im Absatz „Statt einer Geraden legen wir also eine Parabel an (@abb:newton-parabel)".
- Widget in der Nähe: ja, NewtonParabelLab – voreingestellt genau diese Funktion und dieser Start; steht aber hinter Vertiefung und Handrechnung (rund 130 Zeilen weiter). Mittel, weil das Bild für die Einleitung und den PDF-Text gebraucht wird; Widget und Bild zeigen denselben Fall.

### 12.4 – Newton spürt die Kondition nicht   [Nutzen: hoch]
- Stelle: `src/chapters/12-optim/S124.mdx:269` – vor `:::bemerkung[#warum-newton-die-kondition-nicht-spuert]` (Absatz „Die Schrittzahl des Gradientenabstiegs hängt an der Konditionszahl …")
- Lage: rand        Typ: Höhenlinien (Wege in der Ebene)
- Zeigt: Dasselbe Tal wie in 12.3: Höhenlinien von $\cblue{f(\bx)} = \tfrac12(x_1^2 + 10x_2^2)$, Start $(5;1)$. Blau der Gradientenabstiegs-Weg ($\gamma = 0{,}18$, Punkte $(4{,}1;-0{,}8)$, $(3{,}36;0{,}64)$, $(2{,}76;-0{,}51)$ aus dem Text), orange ein einziger Pfeil $\bd = (-5;-1)$ direkt in $\cgreen{\bnull}$. Dieselbe Achsenwahl und Zeichnung wie `abb:zickzack-tal` (12.3), damit der Vergleich ohne Umdenken gelingt.
- Warum: Der Kernsatz „Newton teilt jede Gradientenkomponente durch ihre eigene Krümmung und trifft $\bnull$ sofort" ist als Gegenüberstellung nirgends gezeigt (Didaktik 12c: „Es fehlt ein Bild …"). Das Bild beugt der Lesart vor, Newton sei einfach „ein besserer Zickzack".
- Bildunterschrift (Vorschlag): Dasselbe Tal wie in @abb:zickzack-tal: Der Newton-Schritt (orange) trifft das Minimum in einem Schritt, der Gradientenabstieg (blau) pendelt.
- Verweis im Text (Vorschlag): Im Absatz hinter „… und trifft $\cgreen{\bnull}$ sofort" Zusatz „(@abb:newton-tal)".
- Widget in der Nähe: nein (BfgsStepper und NewtonParabelLab zeigen Ähnliches, aber nicht diese Gegenüberstellung; Didaktik schlug einen Newton-Umschalter im Canyon-Widget vor, das ersetzt kein statisches Bild).

### 12.4 – SGD: Rauschband bei fester Schrittweite   [Nutzen: hoch]
- Stelle: `src/chapters/12-optim/S124.mdx:765` – vor `:::bemerkung[#rauschen-mini-batches-und-lernraten]`
- Lage: rand        Typ: Funktionsgraph
- Zeigt: Zielwert (oder Abstand zum Minimum) gegen die Iterationszahl $k$. Eine glatt fallende graue Kurve (Gradientenabstieg mit vollem Gradienten), darüber eine zackige blaue Kurve (SGD, $b = 1$) mit fester Schrittweite, die sich einem Band um das Minimum nähert und dort schwankt; schraffiertes „Rauschband" orange. Eine dritte, schwächere Zackenkurve für einen Mini-Batch mit $b = 32$ (Band etwa $\sqrt{32} \approx 5{,}7$-mal schmaler, Zahl aus dem Text). Konkrete Kurven aus einer kleinen Simulation (Prüfskript unter `scripts/verify/FIG/`), nichts von Hand gezeichnet; Datenwahl „frei gewählt".
- Warum: „Die Iterierten laufen nicht mehr glatt bergab, sondern schwanken, und bei fester Schrittweite bleibt ein Rauschband, das nicht kleiner wird" und „Mini-Batch drückt das Rauschen nur um den Faktor $5{,}7$" sind reine Bewegungsbeschreibungen; zu SGD gibt es weder Bild noch Widget (Didaktik 12c).
- Bildunterschrift (Vorschlag): Voller Gradient gegen SGD mit fester Schrittweite: SGD fällt schneller, bleibt aber in einem Rauschband; ein Mini-Batch verengt das Band nur mit $1/\sqrt b$.
- Verweis im Text (Vorschlag): In „Kosten und Gewinn" hinter „… ein Rauschband, das nicht kleiner wird" Zusatz „(@abb:sgd-rauschband)".
- Widget in der Nähe: nein.

Sonst in 12.4 kein Bild: Newton gegen Gradientenabstieg an $x^2$ (rein algebraisch), Sekantenbedingung (eindimensional, Formel trägt), BFGS (BfgsStepper), nicht-konvexes Newton ($x^4/4 - x^3/3 - x^2 + 2$; NewtonParabelLab deckt Startpunkte $0{,}5$ und $1{,}2$ ab), Momentum (MomentumVergleich zeigt den Fall), Beweise der Unverzerrtheit.

## 12.5 Beschränkte Optimierung

### 12.5 – Die Parabel auf der Nebenbedingung (3D)   [Nutzen: mittel]
- Stelle: `src/chapters/12-optim/S125.mdx:28` – vor `:::bemerkung[#das-optimum-liegt-oft-auf-der]`
- Lage: rand        Typ: 3D-Fläche
- Zeigt: Paraboloid $f(x,y) = x^2 + y^2$ über $[-1{,}2;\,1{,}5]^2$, die Gerade $\cred{x + y = 1}$ als rote Kurve **auf** der Fläche (senkrecht darüber projiziert, dünn gestrichelt), der Punkt $\cgreen{\bx^\star = (\tfrac12,\tfrac12)}$ mit $f^\star = \tfrac12$ als Tiefpunkt der Kurve, das unbeschränkte Minimum $(0,0)$ als offener Punkt unten.
- Warum: „Das beschränkte Optimum muss auf der Geraden liegen, dort wo sie die niedrigste Höhenlinie berührt" ist die Brücke zwischen Fläche und Nebenbedingung. Das Widget zeigt die Höhenlinien-Fassung; dieses Bild zeigt, was die Nebenbedingung aus der Fläche macht: eine Kurve, entlang derer $f$ zu einer Parabel $f(x, 1-x) = 2x^2 - 2x + 1$ wird (im Beispiel später ausgerechnet).
- Bildunterschrift (Vorschlag): Das Paraboloid $x^2 + y^2$ und die Nebenbedingung $x + y = 1$: Auf der roten Kurve liegt der tiefste Punkt bei $(\tfrac12, \tfrac12)$.
- Verweis im Text (Vorschlag): In der Bemerkung hinter „… von $f$ berührt" Zusatz „(@abb:nebenbedingung-flaeche)".
- Widget in der Nähe: ja, LagrangeGeometrie – Höhenlinien, Gerade und die zwei Gradientenpfeile, rund 30 Zeilen später und unmittelbar nach der Parallelitätsformel; zeigt dasselbe Problem in Aufsicht. Das 3D-Bild ist der Gegenpol dazu, daher nur mittel.

### 12.5 – Box-Beschränkung: Rand blockiert den Abstieg   [Nutzen: hoch]
- Stelle: `src/chapters/12-optim/S125.mdx:219` – vor `:::beispiel[#eine-box-beschraenkung]`
- Lage: rand        Typ: Funktionsgraph
- Zeigt: Parabel $\cblue{f(x)} = (x - 3)^2$ auf $[-0{,}5;\,3{,}5]$; die zulässige Box $[0;\,2]$ als rot hervorgehobenes Intervall auf der $x$-Achse mit den Rändern $h_1(x) = -x$ bei $0$ und $h_2(x) = x - 2$ bei $2$ (rote Striche); Optimum $\cgreen{x^\star = 2}$ (grüner Punkt auf der Parabel, Wert $1$), das unbeschränkte Minimum bei $x = 3$ als offener Punkt. Orange Pfeil $-f'(2) = 2$ am Punkt $x = 2$, nach rechts, gegen die Wand $h_2$ (der Text beschreibt genau diesen Pfeil). Die abgelehnten Kandidaten $x = 0$ ($\mu_1 = -6 < 0$) nur durch blasse Marke.
- Warum: „Die negative Ableitung zeigt nach rechts, aber die aktive Schranke blockiert jede weitere Bewegung; diese blockierte Abstiegsrichtung entspricht $\mu_2 > 0$" ist der Kern von Komplementarität und Vorzeichen von $\mu$, steht aber nur am Ende des Beispiels in einem Satz (Didaktik 12d: „käme mit einer kleinen statischen Abbildung aus").
- Bildunterschrift (Vorschlag): $f(x) = (x-3)^2$ auf $[0, 2]$: Der Abstiegspfeil $-f'(2)$ zeigt zur oberen Schranke hin, die ihn blockiert; deshalb ist $\mu_2 > 0$.
- Verweis im Text (Vorschlag): In „Anschaulich zeigt die negative Ableitung $-f'(2) = 2$ nach rechts …" Zusatz „(@abb:box-schranke)".
- Widget in der Nähe: nein (die Ungleichungs-Knöpfe des LagrangeGeometrie-Widgets stehen 30 Zeilen oberhalb und sind 2D).

### 12.5 – Spitze: Lagrange ohne Regularität   [Nutzen: mittel]
- Stelle: `src/chapters/12-optim/S125.mdx:147` – vor Absatz „Ohne die Unabhängigkeitsbedingung gilt der Satz nicht."
- Lage: rand        Typ: 2D-Skizze
- Zeigt: Die Kurve $\cred{y^2 = x^3}$ (Neilsche Parabel mit Spitze im Ursprung, nur $x \ge 0$) in der $x$-$y$-Ebene, die Höhenlinien von $f(x,y) = x$ als senkrechte graue Linien $x = \text{const}$, das Minimum $\cgreen{(0,0)}$ an der Spitze. Orange Pfeil $\nabla f = (1,0)$ im Ursprung nach rechts. Hinweis im Bild: $\nabla g(0,0) = \bnull^\top$ (Punkt als „Spitze, keine Tangente").
- Warum: „Dort ist $\nabla g(0,0) = \bnull^\top$ … kein $\lambda$ erfüllt die Stationaritätsgleichung" ist ein Bild-Gegenbeispiel: Die Kurve hat in der Spitze keine eindeutige Tangente, deshalb steht $\nabla f$ nicht senkrecht darauf. Macht die Voraussetzung „linear unabhängige Gradienten" verständlich.
- Bildunterschrift (Vorschlag): Minimiert wird $f(x,y) = x$ auf der Kurve $y^2 = x^3$: Das Minimum liegt in der Spitze, wo die Kurve keine Tangente hat.
- Verweis im Text (Vorschlag): Hinter „… und das Minimum liegt im Ursprung" Zusatz „(@abb:spitze-ohne-regularitaet)".
- Widget in der Nähe: nein.

Sonst in 12.5 kein Bild: Ridge und Lasso (RidgeLassoGeometrie unmittelbar nach der Bemerkung „Kreis gegen Raute"; das statische Bild wurde deshalb nach 12.1 gelegt, siehe oben); die Lagrange-Funktion, KKT-Bedingungen und Regularität sind formal, ML mit Anteilen $\sum p_k = 1$ (Vertiefung) ist rechnerisch, ebenso die Preisinterpretation.

## 12.6 Optimierung in R und Zusammenfassung

### 12.6 – Golden Section Search   [Nutzen: hoch]
- Stelle: `src/chapters/12-optim/S126.mdx:27` – vor `:::bemerkung[#golden-section-search]`
- Lage: breit        Typ: 2D-Skizze (drei gestapelte Zeilen)
- Zeigt: Ein unimodaler Funktionsverlauf $f$ (frei gewählt, einfache asymmetrische Mulde) über einem Intervall $[a;\,b]$ mit zwei inneren Testpunkten $x_1 < x_2$ im Verhältnis des goldenen Schnitts ($0{,}382$ und $0{,}618$ der Länge, aus „Faktor $0{,}618$" im Text). Drei Zeilen: (1) Start, die Testwerte $f(x_1), f(x_2)$ als Höhen; (2) Das rechte Teilstück $(x_2, b]$ fällt weg, weil $f(x_2) > f(x_1)$; neues Intervall $[a;\,x_2]$, der alte Punkt $x_1$ wird zum neuen oberen Testpunkt, nur ein einziger neuer Funktionswert nötig (orange markiert); (3) nächster Schritt. Verworfene Teilintervalle grau, behaltene blau.
- Warum: Die Aussage „Zwei innere Testpunkte, ein Testpunkt wird wiederverwendet, das Intervall schrumpft auf das $0{,}618$-fache" lässt sich in Worten nicht prüfen. Das Bild zeigt, warum der goldene Schnitt gerade diese Wiederverwendung erlaubt und warum „unimodal" gebraucht wird.
- Bildunterschrift (Vorschlag): Golden Section Search: Ein innerer Testpunkt wird im nächsten Schritt wiederverwendet; das Intervall schrumpft jeweils auf das $0{,}618$-fache.
- Verweis im Text (Vorschlag): Am Ende des ersten Satzes der Bemerkung „… statt eines Vorzeichenwechsels ein Minimum einschachtelt (@abb:golden-section)".
- Widget in der Nähe: nein.

### 12.6 – Die Testfunktion als Fläche mit drei Mulden   [Nutzen: hoch]
- Stelle: `src/chapters/12-optim/S126.mdx:47` – vor Absatz „Als Testfall dient uns die Funktion …"
- Lage: breit        Typ: 3D-Fläche
- Zeigt: Fläche $f(\bx) = \log(1 + (x_1^2 + \sin 3x_2)^2) + 0{,}1x_1^2 + 0{,}1x_2^2$ über dem Fenster des Widgets (Fenster aus `S126Landkarte.tsx` übernehmen), das globale Minimum $\cgreen{(0;0)}$ mit $f = 0$ als grüner Punkt und die beiden lokalen Mulden $(0;\pm 1{,}0357)$ mit $f = 0{,}1085$ als rote Punkte (Zahlen aus der Auflösung der Schätzfrage). Die Kurven $x_1^2 + \sin 3x_2 = 0$ (Täler des ersten Terms) als dünne blaue Linien auf der Fläche.
- Warum: „Der erste Term verschwindet entlang von Kurven, die quadratischen Terme ziehen zum Ursprung; im Fenster liegen genau zwei lokale Mulden" beschreibt eine Landschaft nur in Worten. Die Fläche macht die falsche Konvergenz (R-Beispiel mit `convergence = 0`) vorstellbar. Nach der Präferenz für $f\colon\R^2\to\R$ als 3D-Fläche.
- Bildunterschrift (Vorschlag): Die Testfunktion aus @eq:eq-12-6-1: Das globale Minimum im Ursprung (grün) und zwei lokale Mulden bei $(0;\pm 1{,}04)$ (rot).
- Verweis im Text (Vorschlag): Nach „… daneben genau zwei lokale Mulden." Zusatz „(@abb:testfunktion-flaeche)".
- Widget in der Nähe: ja, OptimLandkarte – Karte (Höhenlinien) mit Gradientenabstiegs-Einzugsgebieten, rund 90 Zeilen später hinter R-Ausgaben und Bemerkung; zeigt die Funktion von oben, nicht als Fläche. Das Bild ist die erste Begegnung mit der Funktion und im PDF.

Sonst in 12.6 kein Bild: `optimize()`-Aufruf (die Parabel $(x-3)^2$ steht schon in 12.5), Kettenregel-Beispiel und Entscheidungstabelle. 12.7 (Übungsempfehlungen) enthält nur Tabellen und hat keine Stelle.

## Übersicht

| Abschnitt | Wörter (grob) | Kandidaten hoch/mittel |
| --- | --- | --- |
| 12.1 Nichtlineare Gleichungen | 5000 | 2 / 2 |
| 12.2 Optimalität und Sattelpunkte | 3500 | 2 / 1 |
| 12.3 Nelder-Mead und Gradientenabstieg | 6000 | 2 / 1 |
| 12.4 Newton, Quasi-Newton und SGD | 5500 | 2 / 1 |
| 12.5 Beschränkte Optimierung | 3200 | 1 / 2 |
| 12.6 Optimierung in R und Zusammenfassung | 1700 | 2 / 0 |
| 12.7 Übungsempfehlungen | 300 | 0 / 0 |
| **Summe** | rund 25200 | **11 / 7** |

Hinweise für die Zeichnerin:
- `abb:zickzack-tal` (12.3) und `abb:newton-tal` (12.4) müssen dieselbe Achsen- und Farbwahl haben, damit die Gegenüberstellung wirkt; bitte zusammen anlegen.
- `abb:ridge-lasso-statisch` (12.1) braucht die Matrix $\bA$ und den Punkt $\wh\bbeta$ aus der Vertiefung in S125 (Zeilen 373 bis 376); Berührpunkte vor dem Zeichnen im Prüfskript nachrechnen.
- SGD-Kurven (`abb:sgd-rauschband`) und die Fläche der Testfunktion (`abb:testfunktion-flaeche`) sind Simulationen beziehungsweise Auswertungen und brauchen Prüfskripte unter `scripts/verify/`.
