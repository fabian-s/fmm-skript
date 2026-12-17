# Gegenprüfung Kapitel 10, zweite Hälfte (S106–S109)

Geprüft: `git diff 5f4ff9f -- src/chapters/10-differentialrechnung/S10[6-9].mdx
scripts/verify/DID12/10c* scripts/verify/DID12/10d*`, Hunk für Hunk mit Umfeld; alle
neuen Zahlen unabhängig mit node nachgerechnet, erst danach die Berichte 10c.md und
10d.md gelesen. S109 ist gegenüber `5f4ff9f` unverändert. S101–S105 nur gelesen.

Ergebnis: Kein fachlicher Fehler in den Änderungen der Autoren. Das Budget lag drei
Wörter über der Grenze; behoben. Die Konvexität der Quadratsumme (10c §5.1) ist eingebaut.

## 1. Befunde und was getan wurde

| Nr | Datei:Zeile (jetzt) | Was war | Was getan |
| --- | --- | --- | --- |
| 1 | S106–S109 gesamt | Haupttext 10617 → 11044 (+4,02 %), Grenze 11041. | Gestrafft, siehe 2–6; Endstand unten. |
| 2 | S107:505–513 | Konvexitätssatz ohne Beispiel (10c Befund 13, vom Autor als wichtigster offener Punkt genannt). | Zwei Sätze eingebaut: Ridge-Zielfunktion mit Gradient `@eq:ridge-regression`, Hesse-Matrix $2(\bX^\top\bX + \lambda\bI_p)$, wegen $\bh^\top\bX^\top\bX\bh = \|\bX\bh\|_2^2 \ge 0$ für $\lambda \ge 0$ positiv semidefinit; „jeder kritische Punkt ist globales Minimum, hier jede Lösung der Normalengleichungen". Dafür die Schlusszeile „Konvexität und ihre Folgen … behandelt @kap:konvexitaet" hinter der Vertiefung gestrichen und als „Mehr dazu in @kap:konvexitaet" an den Absatz gehängt. Nachweis: neuer Block in `scripts/verify/DID12/10c-kettenregel-hesse.mjs` (Hesse-Matrix gegen Differenzen des Gradienten für $\lambda = 0$ und $1{,}5$ am Zahlenbeispiel aus 10.6, $\bh^\top\bX^\top\bX\bh = \|\bX\bh\|^2$, Gradient $(-0{,}7; -3{,}6)$). |
| 3 | S107:226–228 (Bemerkung „Was die Symmetrie spart") | „Die Reihenfolge, in der wir partiell ableiten, spielt also keine Rolle." Seit dem neuen Absatz nach der Definition („Die 3 entsteht auf zwei Wegen …") und dem Satz von Schwarz dreifach gesagt. | Satz gestrichen (Budget). |
| 4 | S107:388 | Einzeiler „Die Hesse-Matrix beschreibt die lokale Krümmung von $f$." vor dem Hesse-Kriterium; der Autor hatte den zweiten Satz des Vorspanns hinter den Satz gezogen, übrig blieb ein Stummel, der den neuen $\varphi''(0)$-Absatz wiederholt. | Gestrichen; die Überschrift führt direkt zum Satz (wie bei „Warum das in der Praxis zählt" und „Anwendung: Fisher-Information"). |
| 5 | S107:141–142 | „… sobald $f \in \Ccal^2$ ist, also alle zweiten partiellen Ableitungen existieren und stetig sind. Das verlangen wir ab jetzt." | Gestrafft zu „… wenn alle zweiten partiellen Ableitungen stetig sind ($f \in \Ccal^2$); das verlangen wir ab jetzt." Inhalt gleich. |
| 6 | S106:453; S108:285–286; S108:453–454 | Drei neue Zusätze länger als nötig. | „(dort mit vertauschten Namen $f$ und $g$)"; „… ein *Banachraum* ist ein vollständiger normierter Raum wie $\R^m$"; Quadrik-Klammer auf „(Fläche zweiten Grades)" gekürzt (Ellipsen/Hyperbeln stehen im selben Satz). |

Keine weiteren Eingriffe. Keine ID entfernt oder umbenannt (im Diff geprüft: keine
gelöschte `#id`/`{#eq-…}`-Zeile; die drei neuen Beispiel-IDs sind eindeutig). Keine
getippten Nummern, keine Erwähnung der Folien, kein neues `.wichtig`, keine neuen
Gedankenstriche. Der Gradient bleibt überall Zeilenvektor.

## 2. Geprüft und für richtig befunden

**S106**
- Zeile $\bJ_g(\by)(\bJ_f(\bx)\bh)$ nach der Kettenregel: Formate und Aussage „steht direkt vor $\bh$, also rechts" stimmen.
- Beispiel `kettenregel-kurve-dann-feld`: $f(t) = (t, t^2)^\top$, $g(\by) = y_1y_2$, $\bJ_g(f(t)) = (t^2, t)$ ($1\times2$), $\bJ_f(t) = (1, 2t)^\top$ ($2\times1$), Produkt $3t^2 = (t^3)'$; vertauscht $(2\times1)(1\times2)$ ist $2\times2$. „Dritte Bauform" stimmt ($n=1$, $m=2$, $p=1$). Benennung $g \circ f$ nicht angefasst.
- Produktregel, dritte Bauform: $(\bJ_f\bh)^\top g = g^\top\bJ_f\bh$ (Zahl gleich ihrer Transponierten), Gradient $g^\top\bJ_f + f^\top\bJ_g \in \R^{1\times n}$; numerisch gegengeprüft.
- $(\wh y - y)\bx^\top \in \R^{1\times p}$: richtig (Skalar mal Zeile).
- „Zweite Voreinstellung": `widgets/S106Kettenregel.tsx` hat die Reihenfolge potenz, wurzel, logistisch; die alte Angabe „dritte" war falsch.
- Klammerhinweis zu `@satz:kettenregel-fuer-jacobimatrizen`: S103 schreibt weiterhin $f \circ g$ mit innerem $g$ (der Prüfer von Teil 1 hat nicht umgestellt, siehe dessen Bericht Nr. 4); der Hinweis stimmt.
- Gestrichene Klammer „(Entwicklung in Basen …)": in Ordnung.

**S107**
- Hesse-Matrix $\bigl(\begin{smallmatrix}2&3\\3&4\end{smallmatrix}\bigr)$: Die Funktion ist $x_1^2 + 3x_1x_2 + 2x_2^2$ aus `@beispiel:gradient-einer-quadratischen-funktion` (S102:117), Gradient $(2x_1+3x_2,\ 3x_1+4x_2)$ stimmt. „Erst nach $x_j$, dann nach $x_i$; Zeile $i$ = Ableitung des Gradienten nach $x_i$" passt zur Definition $\partial^2 f/\partial x_i\partial x_j$.
- $\bh^\top\bH\bh = \sum_i\lambda_ic_i^2$ in einer Orthonormalbasis aus Eigenvektoren, $\sum c_i^2 = \|\bh\|^2$: richtig. $\det = -1$, Eigenwerte $6{,}162$ und $-0{,}162$, Nullpunkt ist der Sattel aus 10.2 (dort S102:398, 513).
- $\varphi(t) = f(\bx+t\bh)$, $\varphi'(t) = \nabla f(\bx+t\bh)\bh$, $\varphi''(0) = \bh^\top\bH_f(\bx)\bh$: richtig.
- Kastenprosa „Eigenwert null → Parallelen": passt zur Voreinstellung „Rinne (halbdefinit)" (`S107Hesse.tsx:174`, $\lambda = (3, 0)$).
- Zahlfrage „Rinne": Frage nennt jetzt die Eigenwerte, Lösung $0$ unverändert und eindeutig. Die alte Fassung war nur am Widget ablesbar; Änderung zulässig, nichts zurückzuholen.
- Selbsttestfrage zu $n(n+1)/2$ verweist auf die Bemerkung „Was die Symmetrie spart"; dort stehen $5050$ und $500\,500$ weiterhin, der gestrichene Quotientensatz fehlt dem Verweis nicht.
- Vertiefung Fisher: „Erwartungswert des Gradienten" statt „erwartete Score-Funktion": richtig.

**S108**
- `taylor-zweiter-ordnung-von-hand`: Entwicklungspunkt $(1, 0)$, Auswertung in $\bx+\bh = (1{,}1;\ 0{,}2)$. $\nabla f = (1, 1)$, $\bH_f = \bigl(\begin{smallmatrix}0&1\\1&1\end{smallmatrix}\bigr)$, $\nabla f\,\bh = 0{,}3$, $\bh^\top\bH\bh = 0{,}08$, $T_1 = 1{,}3$, $T_2 = 1{,}34$, wahr $1{,}343543$, Fehler $0{,}04354$ und $0{,}003543$. Halber Zuwachs (Selbsttest): $0{,}010429$ und $0{,}00042946$, Faktoren $4{,}175$ und $8{,}250$.
- `newton-schritte-von-hand`: $f = x^3/3 - x$, Iterierte $1{,}25$, $1{,}025$, $1{,}000305$; Rekursion $x^{(k+1)} - 1 = (x^{(k)}-1)^2/(2x^{(k)})$ exakt (aus $x - (x^2-1)/(2x) - 1 = (x-1)^2/(2x)$), Teiler $4$, $2{,}5$, $2{,}05$. Zahlfrage: Schritt 4 gibt $4{,}65\cdot10^{-8}$, Schritt 5 $1{,}1\cdot10^{-15}$, Lösung $5$ eindeutig. Alte Frage war nur am Widget ablesbar; dieselbe Frage steht weiter als Schätzfrage im Widget.
- Vertiefung „Newton-Schritt in zwei Variablen": $\nabla f(\bnull) = (-4, -6)$, $\bH\bd = (4, 6)^\top$, $\bd = (0{,}6;\ 0{,}8)^\top$, Gradient danach null. Die Funktion ist der zweite Menüpunkt von `S108Newton.tsx` (Zeile 89).
- Spaltenform $\bx - \bx^{(k)} = -\bH_f^{-1}\nabla f^\top$: folgt durch Transponieren, weil $\bH_f^{-1}$ symmetrisch ist; $n = 1$: $-f'/f''$. Formate $(1\times n)(n\times1)$ und $(1\times n)(n\times n)(n\times1)$ stimmen.
- Kastenprosa Newton: Quotient $e_k/e_{k-1}^2 = 1/(2x_1^{(k-1)})$ „ab dem zweiten Schritt" stimmt (im ersten Schritt enthält $e_0$ die $x_2$-Richtung; $0{,}4$, $0{,}488$, $0{,}4998 \to 0{,}5$).
- Umstellung „Höher ist nicht automatisch besser": Wortlaut der Bemerkung unverändert, steht jetzt nach $e^x$-Beispiel und Kasten. Einziger Verweis im Repo ist die Selbsttestfrage in S108; kein „oben/unten", das nicht mehr passt. Zahlen zu $1/(1+x^2)$ nachgerechnet ($0{,}05$; $0{,}0125$; $7{,}8\cdot10^{-4}$; $3{,}05\cdot10^{-6}$; $1{,}56$; $3{,}50$; $17{,}7$; $454{,}7$). Der gestrichene Satz „Das ist Bemerkung … in Zahlen" verknüpfte zwei verschiedene Ursachen; Streichung richtig.
- Gestrichener Absatz „Grenzfall $k = 1$": dieselbe Aussage steht nach der Definition („Für $k = 1$ ist $T_1$ die Tangente aus @sec:linearisierung") und im Absatz davor („Bauform von @definition:frechet-ableitung"). Bleibt gestrichen.
- Gestrichenes $\bx_0$-Display im Korollar: Es hatte keine Gleichungs-ID; `grep` über `src/` findet Verweise nur auf `eq-taylorapproximation-fuer-vektor-zu` (die $\bh$-Fassung, unverändert) und auf das Korollar (S114:446 benutzt die $\bh$-Fassung mit $t\bh$). Die Fassung um einen allgemeinen Punkt steht ausgeschrieben im Newton-Unterabschnitt ($T_2(\bx)$ um $\bx^{(k)}$, S108:495–499). Die Bedingung für das Zurückholen ist damit nicht erfüllt; nicht zurückgeholt (rund 45 Wörter, die das Budget nicht hergibt). Siehe §3.
- Klartext nach Satz II, $T_1(\bh)$/$T_2(\bh)$ für mehrere Variablen benannt, „weil sie auch für Funktionen mehrerer Variablen gilt": richtig.

**Prüfskripte.** `10c-kettenregel-hesse.mjs` und `10d-taylor-newton.mjs` haben widerlegbare
Assertions (Vergleich gegen Differenzenquotienten, exakte Rundungen, Widget-Quelltext per
Regex) und decken alle neuen Zahlen ab, einschließlich der Selbsttestwerte.

**Selbsttests (Punkt 6).** S106: unverändert. S107: sechs Fragen wie im Original, eine
Zahlfrage umformuliert (siehe oben). S108: sieben Fragen wie im Original; Zahlfrage
umformuliert, zwei Erklärungen geändert (Widget-Messwerte durch Zahlen des Handbeispiels
ersetzt; bei $1/(1+x^2)$ nur noch die Werte bei $x = 1{,}5$). Keine Frage gestrichen oder
ersetzt, nichts zurückzuholen.

## 3. Offene Zweifel für den Dozenten

1. **$\bx_0$-Fassung im Korollar** (10d §5.1): bleibt als Satz mit Verweis auf die
   eindimensionale Bemerkung „Die zweite Schreibweise"; mehrdimensional ausgeschrieben
   erst beim Newton-Verfahren. Wer sie als Merkformel im Korollar will, holt das Display
   aus `5f4ff9f` zurück (Budget dann rund 45 Wörter über der Grenze).
2. **Selbsttest S108, Faktor $8{,}2$:** Der wahre Quotient ist $8{,}25$. Wer mit den
   gerundeten Fehlern der Erklärung ($0{,}0035/0{,}00043$) nachrechnet, erhält $8{,}1$.
   Nicht geändert, weil $8{,}2$ der richtige Wert ist.
3. **„Konvexe Menge"** steht im Konvexitätssatz weiter ohne Erklärung im Haupttext (nur in
   der Vertiefung); ein Halbsatz dazu passte nicht ins Budget.
4. Der Stummelsatz vor dem Hesse-Kriterium und der Satz zur Reihenfolge in „Was die
   Symmetrie spart" sind Originaltext, den ich als Wiederholung für die Ridge-Ergänzung
   gestrichen habe. Wer sie vermisst: `git show 5f4ff9f:…/S107.mdx`.
5. Weiter offen aus den Autorenberichten, unverändert: Rollenwechsel von $k$
   (Taylor-Ordnung, dann Schrittindex; 10d Nr. 6), `glm()` bei IRLS (10d Nr. 13),
   Beweisidee vor der Produktregel und eindimensionale Lesart der höheren Ableitung
   (10c §5.3, 5.4).
6. Die Kopien unter `src/definitions/10-differentialrechnung/` (z. B. das Korollar mit
   dem alten $\bx_0$-Display) und die Nummerntabelle sind erst nach dem nächsten
   Generatorlauf aktuell.

## 4. Wortzahlen und Prüfungen

`node reviews/didaktik-2026-12-15/zaehlen.mjs 10-differentialrechnung`, Haupttext:

| Datei | vor dem Durchgang | nach den Autoren | jetzt |
| --- | --- | --- | --- |
| S106 | 3045 | 3156 | 3153 (+3,5 %) |
| S107 | 2917 | 3044 | 3048 (+4,5 %) |
| S108 | 2715 | 2904 | 2900 (+6,8 %) |
| S109 | 1940 | 1940 | 1940 (0 %) |
| zusammen | 10617 | 11044 (+4,02 %) | 11041 (+3,99 %) |

Die Grenze ($10617 \cdot 1{,}04 = 11041{,}7$) ist ohne Selbsttest-Zuschlag eingehalten;
die Selbsttest-Blöcke sind gegenüber dem Ausgangsstand um 14 Wörter geschrumpft. Es
bleibt kein Spielraum.

- `npm run typecheck:mdx`: 449 Dateien, keine Meldung.
- `node scripts/gen-numbers.mjs --check`: keine FEHLER-Zeile.
- `npm run test:mdx`: Orakeltest bestanden.
- `npm run verify:numbers`: 146 Prüfskripte erfolgreich.
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße.
