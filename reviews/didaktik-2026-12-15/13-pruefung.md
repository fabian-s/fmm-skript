# Gegenprüfung Kap. 13 (Funktionsapproximation), Scherben 13a–13d

Prüfer: unabhängiger Gegenprüfer (Opus), 16.12.2026. Gegenstand: `git diff 5f4ff9f -- src/chapters/13-funktionsapproximation/*.mdx`
und die Prüfskripte `scripts/verify/DID12/13*.mjs`, `13*.R`, `scripts/verify/DID13/13d-punktweise-varianz.mjs`.
Maßstab: PRUEF-BRIEF (mit Vorrang der Längenbremse), Punkte 6 und 7 besonders; HANDOFF „Längenbremse" und „Phase E".

**Urteil:** Keine fachlichen Fehler in den neuen oder geänderten Aussagen gefunden. Alle neuen Zahlen habe ich
selbst nachgerechnet (Liste unten). Die Prüfskripte prüfen das Richtige und sind widerlegbar. Geändert habe ich
vor allem der Länge wegen; dazu zwei kleine Präzisierungen.

Hinweis: Der Zwischenstands-Commit `5bc79e5` (Orchestrator) hat einen Teil meiner Änderungen (S134, S136) schon
mitgenommen; der Rest liegt uncommittet im Arbeitsbaum.

## 1. Befunde und Änderungen

| Nr | Datei:Zeile | Kat. | Befund | Status |
|---|---|---|---|---|
| 1 | S132:7–18 | Länge/Wiederholung | Der neue Einstieg stellte das volle 3×3-System $a_1 = 1$, $a_1+a_2+a_3 = 2$, $a_1+2a_2+4a_3 = 5$ auf, das @beispiel:basisdarstellung-konkret zwanzig Zeilen später noch einmal aufstellt und löst. | gekürzt: Eine Gleichung als Probe ($\wh f(2) = 5 \Rightarrow a_1+2a_2+4a_3 = 5$) mit Verweis auf das Beispiel; die Problem-vor-Begriff-Funktion bleibt |
| 2 | S134:473–502 | Längenbremse (Regel 3, Anwendungsspezifisches) | Bemerkung „B-Splines in R" (`bs()`, `df`, `intercept`, Vorhersage mit denselben Knoten) im Haupttext; dasselbe Muster steht im Haupttext von S137 („Beispiel: Glättung in R") noch einmal. | in `::::vertiefung[B-Splines in R]` verschoben, Label `b-splines-in-r` unverändert; der Verweis aus S137 trägt weiter. Rücknahme: die beiden `::::`-Zeilen löschen |
| 3 | S134:545–548 | Länge/Feinheit | Neuer Klammersatz „(mit Knoten an den Daten und zwei Randbedingungen $N = n+2$)" korrigierte das alte „$N = n$" mit einer technischen Feinheit ohne Folgen. | ersetzt durch „ist $N$ ungefähr $n$" (deckt beide Fälle ab) |
| 4 | S136:149–151 | Länge | Neuer Satz „Eine weitere gültige Dezimalstelle kostet bei vierter Ordnung $10^{1/4} \approx 1{,}78$-mal so viele Teilintervalle, bei Geradenstücken $\sqrt{10} \approx 3{,}16$-mal." ist eine zweite Illustration der Ordnung neben Faktor 16/4 (Selbsttests, Bemerkung, Widget). | gestrichen; Kommentar in `13c-konvergenz-strafterm.mjs` angepasst (Assertion bleibt als Rechenkontrolle) |
| 5 | S139:404–455 | Längenbremse (Wiederholung) | Zusammenfassung (Altbestand, 9 Punkte, 417 Wörter) wiederholt jeden Abschnitt samt Belegverweisen und Formeln. | auf je ein bis zwei Sätze verdichtet, alle neun Punkte und Abschnittsverweise bleiben (Altfassung wörtlich in §4) |
| 6 | S139:281 | A (Präzision, Punkt 7) | 13d hatte „Für Gaußfehler und den Identitätslink ergibt sich das additive Modell oben" durch „Mit $g(t) = t$ ist das wieder das additive Modell oben" ersetzt; die Verteilungsannahme fiel dabei weg. | „Mit $g(t) = t$ und normalverteilten Fehlern ist das wieder …" |
| 7 | S138:247–248 | B4 | „am rechten Rand $135{,}7$ statt $0{,}036$": Bezug der $0{,}036$ (gemittelte Varianz) nach der Kürzung durch 13d nicht mehr erkennbar. | „statt $\sigma^2 K/n = 0{,}036$" |
| 8 | S137:136 | Farbrolle | Daten im neuen Beispiel `vier-punkte-eine-gerade` ohne `\cblue`, sonst im Kapitel durchgehend blau. | ergänzt |

Selbsttestfragen (Brief Punkt 6): Gestrichen bzw. ersetzt wurden nur die Schätzfragen in S135 (minimales $t$) und
S136 (Faktor 16), beide nach ausdrücklicher Entscheidung des Dozenten (13b.md/13c.md, Commit `b420d6f`); nichts
zurückgeholt. Wortlautänderungen in S131 („$= f(x_i)$" ergänzt), S138 und S139 („Knotenzahl" → „$K$" bzw. „Zahl $K$
der Basisfunktionen") sind Präzisierungen, die Fragen bleiben inhaltlich gleich. Alle Fragen und Lösungen geprüft.

Gestrichener Altbestand der Autoren (Brief Punkt 7, Längenbremse Regel 3): alle Stellen aus 13b §4a, 13c
„Streichungen" Nr. 1–9 und 13d §3 einzeln mit `git show 5f4ff9f` verglichen. Echte Wiederholungen oder technische
Feinheiten ohne Folgen; Verschiebungen in Vertiefungen (S137 `die-residuen-fallen-nicht-immer`, S138
`der-bias-faellt-nicht-monoton`, S139 `auch-die-auswertung-kostet`) behalten ihre Labels, alle Verweise darauf
(S137:670, S138:428, S138:521) funktionieren. Einzige inhaltliche Lücke war Nr. 6 oben (GAM-Verteilung), behoben.
Die Einleitung von „Der Fluch der Dimensionalität" nennt weiter den Auswertungsaufwand als dritte Größe; belegt ist
er jetzt nur in der Vertiefung. Das genügt.

## 2. Geprüfte und für richtig befundene Hunks (selbst nachgerechnet)

- S131: Regression als Spezialfall; Selbsttest mit $y_i = f(x_i)$.
- S132: Spaltensicht von $\bB$, Designmatrix, KQ-Stichpunkt (Spalten $1, x$ ⇒ Regressionsgerade).
- S133: Einstiegsfrage zu zwei Parabeln; $\ell_2(x) = x(2-x)$ zu den Stellen $0,1,2$, $\ell_2(0{,}5) = 0{,}75$;
  `lm(poly)` gegen `lm(I(x^k))` (gleiche Kurve, gleicher Spaltenraum); Schlussabsatz „drei Ursachen" (Kondition ↔
  Basis, Runge ↔ Knoten, Fernwirkung ↔ Ansatzraum) stimmt mit @bemerkung:was-das-in-zahlen-heisst überein.
- S134: kleinster Abzählfall $4 - 1 = 3$; abgeschnittene Potenz, Basis $1, x, (x-\xi_1)_+$; Indexbereich
  $m+2q-j$ der Zwischengrade; Grad-0-Tabelle und Cox-de-Boor für $k = 1, 2, 3$ auf $\tau = (0,0,1,2,2)$;
  `splineDesign(…, ord = q+1)` mit voller Folge; `df = 10 = m+q`, `intercept`; „zehn oder elf der zwölf
  Koeffizienten, in allen drei Stücken" (eigene Rechnung: 11, 10, 10, 10, für natürlichen **und** eingespannten
  Rand, also für beide Schalterstellungen des Widgets richtig); Konditionszahlen $\kappa_1$.
- S135: $J(cx^2) = 4c^2$ auf $[0,1]$; neue Schätzfrage $J(g_{-1}) = 6 + 2 = 8$; Pythagoras-Lesart (Kreuzterm 0).
- S136: Punkt 3 der Bemerkung, log-log-Absatz ($\log_{10}16 \approx 1{,}2$).
- S137: Vier-Punkte-Gerade ($\bB^\top\bB = \begin{psmallmatrix}4&6\\6&14\end{psmallmatrix}$, $\bB^\top\by = (10, 19)$,
  $\wh\ba = (1{,}3;0{,}8)$, Residuen, RSS $1{,}8$, Orthogonalität); Strafbeispiel ($\bP = \bD^\top\bD$, Strafe 18,
  Eigenwerte $0,0,2,10$, Lösung bei $\lambda = 0{,}1$ über den Eigenvektor $(-1,3,-3,1)$ zum Eigenwert 10, Spur
  $3{,}33$, Grenzfälle); „großes $\lambda$ drückt zur Regressionsgeraden" (Nullraum der Krümmungsstrafe).
- S138: Kleinster Fall (Bias $1,0,-1$, $2/3$; Varianz $\sigma^2/3$ gegen $2\sigma^2/3$; $5/3 < 2$ bei $\sigma^2 = 3$);
  MSE-Einführung; $\sim/\asymp$-Erklärung.
- S139: 2×2-Tensorbeispiel (Werte $\tfrac12, \tfrac16, \tfrac14, \tfrac1{12}$, Reihenfolge des Kroneckerprodukts
  passt zur Liste der Produkte); $K = 10^{1/4}$ je Tabellenzeile; $x_1x_2$ nicht additiv; `s()`/`te()`;
  Logit-Link; Indexwechsel $i \to r$ (vermeidet Kollision mit dem Datenindex $i$).

**Prüfskripte**: alle laufen grün (`node` je Datei, `Rscript` für `13a-poly-lm.R`, `13b-bs-splineDesign.R`,
`13d-mgcv.R`). Inhaltlich gelesen: Die Assertions sind widerlegbar (feste Sollwerte, unabhängige Gegenrechnung, z. B.
Lagrange-Formel gegen $x(2-x)$, Gauß gegen Gram-Schmidt, numerische Spur gegen geschlossene Formel, analytische
Varianz statt Simulation in DID13). Kein Skript prüft etwas anderes als den Text. Hinweis: Die drei R-Skripte
laufen nicht in `npm run verify:numbers` mit (`run-all.mjs` sammelt nur `.mjs`).

**Phase-E-Abbildungen** (nicht verändert): Alle Bildunterschriften in Kap. 13 mit dem Text abgeglichen
(`interpolanten-vier`, `lagrange-fernwirkung`, `spline-grade`, `bspline-huete`, `bspline-band`, `spline-parabel`,
`sehnenfehler`, `glaettung-regime`, `bias-varianz-faecher`, `tensor-basis`, `tensor-gitter`). Kein Widerspruch.

**Notation über die Scherbengrenzen**: $K$ (Zahl der Basisfunktionen), $m$ (Teilintervalle), $q$ (Grad), $h$
(Gitterweite), $\tau$ (erweiterte Knotenfolge), $\bB$ (Basis-/Designmatrix), $\lambda$ (Glättungsparameter) werden
einheitlich gebraucht. Ausnahmen nur im Altbestand der Vertiefungen ($\lambda$ als Hilfsgröße im Rolle-Beweis in
S136, $h$ als RBF-Bandbreite in S139), unschädlich. Die Umstellung „Knotenzahl" → „$K$" in S138/S139 ist konsequent.

## 3. Widget-Befunde für Phase B (gesammelt aus 13a–13d und eigene)

| Datei:Zeile | Befund | Vorschlag |
|---|---|---|
| `widgets/S131Interpolanten.tsx:143–159` | Wertetabelle verrät die Spanne vor dem Auflösen der Schätzfrage (13a). | Tabelle an `zeigeSpanne` hängen. |
| `widgets/S131DreiProbleme.tsx:185–203, 223–224` | Tafel „Glättung" zeigt kein $\wh f$ (13a). | Schalter Interpolant/geglättete Kurve. |
| `widgets/S132Basisrechner.tsx` (Matrixanzeige) | Spaltensicht von $\bB$ ohne Gegenstück im Bild (13a). | Spalte ↔ Basisfunktion beim Überfahren hervorheben. |
| `widgets/S133Monombasis.tsx`, erste Tafel | Spaltenvektoren (Werte an den $n$ Stellen) nicht markiert (13a). | Stellen auf zwei benachbarten Monomen markieren, Winkel anzeigen. |
| `widgets/S134BSplineBasis.tsx` | Kastenfrage im MDX auf „was ergibt ihre Summe" umgestellt; Widget passt (13b). | kein Umbau. |
| `widgets/S135Kruemmung.tsx:184` | `<Aufgabe>` „Stellen wir zuerst eine Vermutung für die minimale Krümmung auf …" passt nicht mehr zur neuen Schätzfrage ($J$ bei $t = -1$) (13b). | „Schätzen wir zuerst $J$ bei $t = -1$, dann verschieben wir $t$." |
| `widgets/S136Konvergenz.tsx` (Konvergenzpanel) | x-Achse mit Knotenzahl beschriftet; für die log-log-Lesart des neuen MDX-Absatzes wäre $h$ klarer (13c). Faktor-Spalte ist nach Streichung der Schätzfrage per Voreinstellung `zeigeFaktor = true` sichtbar, wie der Text sagt (geprüft). | Achse in $h$, Hilfsgerade „Steigung 4". |
| `widgets/S138BiasVarianz.tsx:350` | Verdikt nennt den alten Titel der Bemerkung (ID gleich) (13d). | Titel nachziehen oder nur `ref()`. |
| `widgets/S138BiasVarianz.tsx:375` | Aufgabe „Knotenzahl mit kleinstem grauen MSE" meint $K$ (13d). | „… das $K$ mit kleinstem grauen MSE …". |
| `widgets/S134Konstruktion.tsx` | Eigene Prüfung: Die Koeffiziententafel zeigt bei Verschieben eines Messwerts 10 oder 11 geänderte Koeffizienten, in beiden Randmodi; Text stimmt. | kein Umbau. |

## 4. Wörtlich: verdichteter Altbestand (zum Zurücknehmen)

S139, @bemerkung:multivariat-kernkonzepte-des-kapitels, Stand vor dieser Prüfung (= `5f4ff9f` bis auf den von 13d
behobenen Tippfehler „mit für" in Punkt 6):

```
1. **Drei Aufgaben, ein Rechenweg.** Approximation misst global in einer
   :k[Norm]{#norm}, Interpolation verlangt exakte Treffer an den Daten,
   Glättung lässt Residuen zu, weil die Daten Rauschen tragen
   (@sec:approximation). Die Interpolationsbedingung allein legt nichts fest:
   Mit $\cgreen{p}$ ist auch $\cgreen{p} + g$ ein Interpolant, sobald
   $g(x_i) = 0$ gilt (@satz:gestalt-aller-interpolanten).
2. **Die Basisdarstellung macht daraus ein Gleichungssystem.** Mit
   $\cgreen{\wh{f}} = \sum_k a_k \corange{\phi_k}$ wird die Interpolation zu
   $\bB\ba = \cblue{\by}$ mit $B_{ik} = \corange{\phi_k(x_i)}$
   (@sec:basisdarstellung). Der Ansatzraum bestimmt die Kurve, das
   Basissystem nur Koeffizienten, Kondition und Rechenweg, die Knotenlage die
   Güte zwischen den Daten (@beispiel:dieselbe-funktion-andere-koeffizienten,
   @bemerkung:der-ausweg-orthogonalisierte-basen,
   @bemerkung:ein-ausweg-die-knoten-anders-legen).
3. **Polynome sind theoretisch einfach und numerisch problematisch.** Durch
   $n$ Punkte läuft genau ein Polynom vom Grad höchstens $n-1$
   (@sec:polynominterpolation). Die Monombasis hat eine exponentiell
   wachsende :k[Kondition]{#condition-number}, und selbst für beliebig oft
   differenzierbares $f$ muss die Folge der Interpolanten an gleichmäßig
   verteilten Knoten nicht konvergieren (Runge-Phänomen).
4. **Splines halten den Grad klein und die Wirkung lokal.** Polynome vom
   Grad höchstens $q$, $\Ccal^{q-1}$-glatt zusammengesetzt, bilden den Raum
   $\Scal_q$ der Dimension $m + q$ (@sec:splines). Die B-Spline-Basis hat
   lokale Träger und macht $\bB$ zu einer :k[dünn besetzten]{#sparse-matrix}
   Bandmatrix, lösbar in $O(N q^2)$ statt $O(N^3)$.
5. **Minimale Krümmung.** Unter allen $\Ccal^2$-Interpolanten minimiert der
   *natürliche* kubische Spline $J(f) = \int (f'')^2 \dx$; der Beweis stützt
   sich auf die Randbedingungen $\cgreen{s''(a)} = \cgreen{s''(b)} = 0$
   (@sec:minimale-kruemmung).
6. **Approximationsordnung.** Für $f \in \Ccal^4$ ist der Fehler des
   interpolierenden kubischen Splines durch
   $C \corange{h}^4 \max_x \left| f^{(4)}(x) \right|$ beschränkt,
   für den eingespannten Spline mit $C = 5/384$; stückweise linear liefert nur
   $\corange{h}^2$ (@sec:approximationsfehler).
7. **Glättung statt Interpolation.** Mit einem vollrangigen kleinen
   Ansatzraum ($K<n$) wird die Anpassung zum Kleinste-Quadrate-Problem
   $\min_{\ba} \left\| \cblue{\by} - \corange{\bB}\ba \right\|_2^2$; der
   zweite Weg bestraft in einem großen Raum die Krümmung mit
   $\lambda \int (g'')^2 \dx$ (@sec:glaettung).
8. **Bias-Varianz.** Der gemittelte quadrierte Bias ist durch $C_1K^{-8}$
   beschränkt, die gemittelte Varianz ist bei vollem Spaltenrang exakt
   $\sigma^2 K/n$, und unter der
   Proxy-Annahme $\mathrm{Bias}^2\asymp c_1K^{-8}$ balanciert
   $K\asymp n^{1/9}$ beide Terme. In der Praxis wird $K$ über
   Kreuzvalidierung, AIC, BIC oder GCV gewählt (@sec:bias-varianz).
9. **Fluch der Dimensionalität.** Die Tensor-Produkt-Basis braucht $K^p$
   Koeffizienten und garantiert selbst bei optimal gewähltem
   $K \asymp n^{1/(8+p)}$ nur die Rate $O(n^{-8/(8+p)})$. Additive
   Modelle kommen mit $O(pK)$ Koeffizienten aus und sind interpretierbar,
   verzichten aber auf Wechselwirkungen.
```

Weitere Altbestand-Stelle: S134, @bemerkung:bandstruktur-und-aufwand, `5f4ff9f`: „bei Interpolation an $n$ Punkten
ist $N = n$." → jetzt „ist $N$ ungefähr $n$." (Grund: Befund 3.)

## 5. Für den Dozenten

1. **R-Bemerkung S134** liegt jetzt in einer Vertiefung (Befund 2). Wer `bs()` im Kernstoff von 13.4 haben will:
   die zwei `::::`-Zeilen um `b-splines-in-r` löschen (+190 Wörter Haupttext). Das R-Beispiel in 13.7 bleibt im
   Haupttext und verweist darauf.
2. **Zusammenfassung S139** verdichtet (Befund 5, Altfassung in §4). Gestrichen wurden vor allem Formeln und
   Belegverweise, die im jeweiligen Abschnitt stehen; inhaltlich fehlt die Knotenlage in Punkt 2 und der Hinweis
   auf die Randbedingungen im Beweis in Punkt 5.
3. **Offen aus den Scherben, nicht entschieden**: 13a Nr. 3 (Korollar über Abspalten von Linearfaktoren statt
   Fundamentalsatz, käme ohne $\C$ aus); 13a Nr. 4 (Gram-Schmidt-Absatz in eine Vertiefung, ändert Kern/Zusatz);
   13c Nr. 3 („P-Splines" für Hutfunktionen mit Differenzenstrafe, streng genommen kubische B-Splines; Vorschlag
   „Differenzenstrafe wie bei P-Splines"). Alle drei sind fachlich vertretbar, wie sie stehen.
4. **GAM-Absatz** S139: Die Linkfunktion ist nur am Logit illustriert; die Verteilungsfamilie (Exponentialfamilie)
   kommt nur noch über „normalverteilte Fehler" beim Rückfall auf das additive Modell vor (Befund 6).
5. Der Verweis auf die logistische Regression (`@sec:differentialrechnung/produkt-kettenregel`) zielt auf eine
   Vertiefung in S106; das reicht als Erinnerung.

## 6. Wortzahlen und Prüfungen

`node reviews/didaktik-2026-12-15/zaehlen.mjs 13-funktionsapproximation` (Haupttext gegen `5f4ff9f`,
Bildunterschriften zählen dort mit):

| | Haupttext | gegen Basis |
|---|---:|---:|
| Basis `5f4ff9f` | 22 584 | |
| vor dieser Prüfung | 23 489 | +4,0 % (Deckel +3,9 %) |
| nach dieser Prüfung | 23 155 | **+2,5 %** |
| nach dieser Prüfung ohne Phase-E-Bildunterschriften (418 Wörter) | 22 737 | **+0,7 %** |

Je Datei jetzt (mit Unterschriften): S131 +2,7 %, S132 +5,5 %, S133 +5,3 %, S134 +1,2 %, S135 +4,3 %, S136 −3,3 %,
S137 +2,8 %, S138 +2,4 %, S139 +1,5 %. S132 und S133 liegen über dem Schnitt; dort stecken die Einstiegsbeispiele
und die Schlussbilanz von 13.3, die echte Befunde beheben.

Prüfungen (Arbeitsbaum mit den parallelen Änderungen anderer Agenten):
- `npm run typecheck:mdx`: grün (457 Dateien)
- `node scripts/gen-numbers.mjs --check`: keine FEHLER-Zeilen, Tabelle unverändert
- `npm run test:mdx`: grün (158/158 Fixtures, Orakeltest)
- `npm run verify:numbers`: 160 Prüfskripte grün
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße
- zusätzlich `Rscript` für die drei R-Prüfskripte zu Kap. 13: grün
