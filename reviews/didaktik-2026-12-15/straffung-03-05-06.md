# Straffung Kap. 03, 05, 06 (Längenbremse Phase D, Regeln 2–8)

Bezug: Haupttext gegenüber `5f4ff9f`. Geändert wurden nur `S*.mdx` in
`03-matrix-spur-norm`, `05-lgs`, `06-svd`. `:::abbildung`-Blöcke sind unverändert.
Labels und IDs wurden weder gelöscht noch umbenannt. Drei Bemerkungen mit Label stehen jetzt in
einer Vertiefung (`namensgeber-und-anwendung`, `was-die-faktoren-bedeuten`, `rechenaufwand`). Auf
keine davon wird verwiesen (grep über `src/`), und die Nummerierung bleibt gleich
(`gen-numbers --check`: „unverändert“).

Entscheidungen: **V** = in eine Vertiefung verschoben, **weg** = gestrichen, **H** = bleibt im
Haupttext, gekürzt.

## Wortzahlen

„Bildunterschriften“ zählt die Zeilen der `:::abbildung`-Blöcke einschließlich der beiden
Rahmenzeilen. Sie gehören nach Regel 8 nicht zum Haupttext. `zaehlen.mjs` zählt sie mit.
Die Basis `5f4ff9f` enthält keine Abbildungsblöcke.

| Kapitel | 5f4ff9f | vorher (zaehlen.mjs) | nachher (zaehlen.mjs) | Bildunterschr. | vorher ohne | nachher ohne |
|---|---:|---:|---:|---:|---:|---:|
| 03-matrix-spur-norm | 8049 | 8544 (+6,1 %) | 8364 (+3,9 %) | 170 | 8374 (+4,0 %) | 8194 (**+1,8 %**) |
| 05-lgs | 6907 | 7331 (+6,1 %) | 7153 (+3,6 %) | 119 | 7212 (+4,4 %) | 7034 (**+1,8 %**) |
| 06-svd | 10591 | 11300 (+6,7 %) | 10896 (+2,9 %) | 125 | 11175 (+5,5 %) | 10771 (**+1,7 %**) |

Gesamtwörter (mit Vertiefungen): 03 10252 → 10141, 05 8260 → 8188, 06 14152 → 14125.

Alle drei Kapitel liegen ohne Bildunterschriften unter +2 %. Für den Abbau waren 22 Eingriffe nötig:
8 Verschiebungen in eine Vertiefung, 11 Streichungen und 3 Kürzungen im Haupttext.
Von den Streichungen betreffen 3 Altbestand oder zurückgeholten Text (S33 zweimal, S54 Kernel-Matrizen).
Der Rest war neuer Text dieses Durchgangs.

## Kap. 03

| Datei | Stelle | Text (wörtlich) | Entsch. | Grund |
|---|---|---|---|---|
| S31 | `bemerkung-3-1-9`, erster Punkt | „- Ein Beispiel: $\left\| \bigl(\begin{smallmatrix} 1 & -2 \\ 3 & 4 \end{smallmatrix}\bigr) \right\|_F = \sqrt{1 + 4 + 9 + 16} = \sqrt{30} \approx 5{,}48$.“ | weg | neu im Durchgang. Dieselbe Matrix und $\sqrt{30}$ stehen in S32 (`vektorisierungsnormen`) neben Summen- und Maximumsnorm. Echte Wiederholung |
| S33 | Ende von `beispiel:visualisierung` | „In @beispiel:beispiel-3-4-6 berechnen wir aus denselben Eigenwerten die Schattennormen dieser Matrix.“ | weg | Vorverweis, nach streichungen-02-06 zurückgeholt. Nach Regel 6 neu bewertet: ohne Folgen, denn S34 knüpft selbst an („Konkret rechnen wir die drei Normen für die Matrix aus @beispiel:visualisierung aus“) |
| S33 | `bemerkung:operatornormen-eigenschaften-von-orthogonalmatrizen`, vierter Punkt | „(mit der :k[Konditionszahl]{#condition-number .hilfreich} aus @sec:eigenschaften: $\kappa_2(\bQ) = \left\| \bQ \right\|_2 \left\| \bQ^{-1} \right\|_2 = 1$)“ | weg | teilweise zurückgeholt (streichungen-02-06). Wiederholung: $\kappa_2(\bQ) = 1$ steht in S35, `bemerkung:interpretation-der-konditionszahl` („Den Idealwert $\kappa_2 = 1$ erreichen zum Beispiel Orthogonalmatrizen …“), und ist Selbsttestfrage in S35. Der Satz endet jetzt mit „verlängert keinen Fehlervektor.“ |
| S34 | Ende von `beispiel-3-4-6` | „Die glatte Wurzel kommt aus $(\cred{\sigma_1} + \cblue{\sigma_2})^2 = \cred{\lambda_1} + \cblue{\lambda_2} + 2\sqrt{\cred{\lambda_1}\cblue{\lambda_2}} = 6 + 2\sqrt{4} = 10$ mit $\cred{\lambda_1}\cblue{\lambda_2} = \det(\bA^\top\bA) = 4$.“ | weg | neu, technische Feinheit ohne Folgen |
| S34 | `bemerkung:namensgeber-und-anwendung` (ganz: Robert Schatten 1911–1977; „Die unitäre Invarianz macht Schattennormen zum Standardwerkzeug für *Approximationsprobleme* … Darauf kommen wir bei der Niedrigrang-Approximation zurück.“) | V | Altbestand: Namensgeschichte und Ausblick (Regel 3). Jetzt `::::vertiefung[Namensgeber und Anwendung]`, Label bleibt, keine Verweise darauf |
| S35 | nach `satz:alle-matrixnormen-sind-aequivalent` | „Eine Folge $\bA_k$, die in einer Norm gegen $\bA$ konvergiert, tut das also in jeder.“ | weg | neu, Folgerung ohne Folgen im Kapitel |
| S35 | Absatz nach `abb:kondition-ellipsen` | alt: „… $\approx 2{,}62$ (@abb:kondition-ellipsen): Die Bildellipse ist gut zweieinhalbmal so lang wie breit. Dagegen ist $\kappa_2 \approx 402$ für $\bigl(\begin{smallmatrix} 1 & 1 \\ 1 & 1{,}01 \end{smallmatrix}\bigr)$: Ihre Ellipse ist fast ein Strich, denn die Spalten sind fast parallel, wie bei einer Designmatrix mit zwei fast kollinearen Kovariablen.“ → neu: „… $\approx 2{,}62$, für $\bigl(\begin{smallmatrix} 1 & 1 \\ 1 & 1{,}01 \end{smallmatrix}\bigr)$ mit fast parallelen Spalten (wie bei zwei fast kollinearen Kovariablen) dagegen $\kappa_2 \approx 402$ (@abb:kondition-ellipsen).“ | H (gekürzt) | neu. Die Ellipsenbeschreibung steht wörtlich in der Bildunterschrift. Zahlen und Statistikbezug bleiben |

Geprüft und bleibt: das $\bD = \diag(3,1)$-Rechenbeispiel in S33 (einzige ausgerechnete
Operatornorm vor der Formel, trägt `abb:einheitskreis-ellipse`), „Warum Spalten?“ (trägt
`abb:operatornormen-parallelogramm`), die Beispiele für Orthogonalmatrizen, der Halbsatz zu komplexen
Eigenwerten (Entscheidung 12 a), die Spurregel für rechteckige Faktoren in S31 (wird für die
Hutmatrix gebraucht) und die $p$-Norm-Formel in S32.

## Kap. 05

| Datei | Stelle | Text (wörtlich) | Entsch. | Grund |
|---|---|---|---|---|
| S51 | „Geht Matrixmultiplikation schneller?“ | „Der erste stammt von Strassen (1969): Er zerlegt beide Matrizen in vier Blöcke und kommt mit sieben statt acht Blockmultiplikationen aus. Rekursiv angewandt kostet das $O\bigl(n^{\log_2 7}\bigr)$ Operationen, also etwa $O(n^{2{,}8})$, denn $\log_2 7 \approx 2{,}807$. […] 2022 hat DeepMinds AlphaTensor per Reinforcement Learning bisher unbekannte Multiplikationsschemata für kleine Matrixformate gefunden.“ | V | Altbestand: Ausblick auf Spezialverfahren (Regel 3). Jetzt `::::vertiefung[Strassen und AlphaTensor]`, eingeleitet mit „Der erste solche Algorithmus stammt von …“. Im Haupttext bleiben „Algorithmen mit besserer Komplexität als $O(n^3)$“ und der Rekord $O(n^{2{,}3714})$ (Entscheidung 1 c). Die Bemerkung „Warum wir trotzdem mit O(nmk) rechnen“ bleibt im Haupttext. Strassen steht außerdem in der S11-Tabelle |
| S52 | Einleitung | „Der Kleinste-Quadrate-Schätzer der Regression etwa löst die Normalengleichungen $\bX^\top\bX\bbeta = \bX^\top\by$ (@sec:kq/normalengleichungen).“ | weg | neu. Wiederholung des Satzes davor (KQ-Schätzer mit Verweis) und von S54 (Gram-Matrizen, Normalengleichungen mit demselben Verweis) |
| S52 | `beispiel:hilbert-matrix-inverse-vs-loesen`, zweiter und dritter Zahlensatz | „Mit der Referenz-BLAS von R sind es $1{,}2\cdot 10^{-2}$ und $1{,}2\cdot 10^{-1}$, also nur ein Faktor von rund $10$.“ und „Das Widget unten rechnet mit einer einfachen Gauß-Elimination mit partieller Pivotierung in JavaScript und kommt auf $9{,}66\cdot 10^{-3}$ und $3{,}73\cdot 10^{-1}$, einen Faktor von $38{,}6$.“ | V | ZUSAMMENFASSUNG §4 („zwei von drei Zahlensätzen → Vertiefung“). Jetzt `::::vertiefung[Dieselbe Rechnung in anderen Umgebungen]` direkt nach dem Beispiel. Der R-Lauf und „Selbst der Faktor ist nicht stabil“ bleiben im Beispiel |
| S54 | Liste „SPD- und PSD-Matrizen“, Punkt 2 | „Auch Kernel-Matrizen in Support Vector Machines, Gauß-Prozessen und der nichtparametrischen Glättung gehören in diese Familie.“ | weg | Altbestand, Anwendungsliste (Regel 3) |
| S54 | nach `beispiel:cholesky-zerlegung-einer-2-2-matrix` | „Der Faktor enthält auch das quadratische Ergänzen aus @beispiel:spd-nachweis-quadratisch-ergaenzen, denn $\bx^\top\bA\bx = \|\bL^\top\bx\|_2^2 = (2x_1 + x_2)^2 + (\sqrt{2}\,x_2)^2$.“ | weg | neu, Querbezug ohne Folgen |
| S54 | Lösen mit dem Cholesky-Faktor | „Für $\bb = (6, 5)^\top$ ergibt das $y_1 = 6/2 = 3$ und $y_2 = (5 - 1 \cdot 3)/\sqrt{2} = \sqrt{2}$, danach $x_2 = \sqrt{2}/\sqrt{2} = 1$ und $x_1 = (3 - 1 \cdot 1)/2 = 1$.“ | weg | neu, zweites Beispiel zum selben Punkt. Die Substitutionen sind in S52/S53 durchgerechnet. Der Satz zum Lösen („erst $\bL\by = \bb$ vorwärts, dann $\bL^\top\bx = \by$ rückwärts, diesmal beide Male mit Division durch $l_{ii}$“) bleibt |

Geprüft und bleibt: die zurückgeholte Wendung „gemischtes Modell“ in S52 (kurzer Statistikbezug)
und die zurückgeholte Selbsttestfrage „$O(1)$“ in S52 (Regel 4). Ebenfalls bleiben der Hinweis auf
$(\bX^\top\bX)^{-1}$ für Standardfehler, das LU-Beispiel samt „Vorsicht: $\bL^{-1}$ …“, das neue
SPD-Beispiel durch quadratisches Ergänzen (einziges Beispiel zur Definition, trägt
`abb:spd-schuessel`), der Satz zu fehlenden Einsen auf der Diagonalen des Cholesky-$\bL$
(fachliche Korrektur) und die R-Zeile in der S55-Tabelle.

## Kap. 06

| Datei | Stelle | Text (wörtlich) | Entsch. | Grund |
|---|---|---|---|---|
| S62 | nach `satz:orthogonalitaet-der-singulaervektoren` | „und die Bilder bleiben senkrecht, denn für $i \neq j$ ist $(\bA\cblue{\bv_i})^\top(\bA\cblue{\bv_j}) = \cblue{\bv_i}^\top\bA^\top\bA\,\cblue{\bv_j} = \lambda_j\,\cblue{\bv_i}^\top\cblue{\bv_j} = 0$.“ → „und die Bilder bleiben nach @satz:orthogonalitaet-der-singulaervektoren senkrecht.“ | H (gekürzt) | neu. Die Rechnung wiederholt den Satz und dessen Beweis in der Vertiefung direkt darunter |
| S63 | `bemerkung:zum-bau-der-pseudoinversen`, letzter Punkt | „In R rechnet `MASS::ginv()` so. Singulärwerte, die nur durch Rundung von null abweichen, behandelt die Funktion wie null.“ → „In R rechnet `MASS::ginv()` so und setzt dabei Singulärwerte, die nur durch Rundung von null abweichen, gleich null.“ | H (gekürzt) | ZUSAMMENFASSUNG §4 („`ginv`-Punkt kürzen“). Die Aussage bleibt vollständig |
| S63 | `bemerkung:ausblick-kleinste-quadrate` | „Auch $(2, 0)^\top$ bildet $\bA$ auf $(2, 2, 0)^\top$ ab, dieser Vektor ist mit der Länge $2$ statt $\sqrt{2}$ aber länger.“ | weg | ZUSAMMENFASSUNG §4 („Vergleich mit (2, 0)ᵀ im Ausblick kürzen“). Das Widget direkt danach zeigt die kürzeste Lösung. $\bA\pinv\bb = (1,1)^\top$ bleibt |
| S64 | Absatz zu Kriterium 3 | „In @beispiel:summenform-einer-2-2-matrix trägt $\bA_1$ schon $40/50 = 80\,\%$ der Energie, der relative Fehler in der Spektralnorm beträgt aber $\corange{\sigma_2}/\corange{\sigma_1} = 50\,\%$.“ | weg | neu. ZUSAMMENFASSUNG §3.3/§4: „Energie zählt Quadrate“ stand dreimal (dieser Absatz, Selbsttest 1, Selbsttest 5). Beide Selbsttestfragen bleiben (Regel 4) |
| S64 | nach `satz:eckart-und-young-…` | „In @beispiel:summenform-einer-2-2-matrix ist der Rest $\cred{\bA - \bA_1}$ der zweite Baustein, in beiden Normen $\sqrt{10} \approx 3{,}16$ groß. Behalten wir stattdessen nur die erste Spalte von $\bA$, so bleibt als Rest die zweite Spalte $(0, 5)^\top$, und der Fehler ist $5$.“ | V | neu, zweites Beispiel zum Satz. Jetzt am Anfang von `::::vertiefung[Zahlenprobe und Eindeutigkeit]` |
| S64 | `bemerkung:was-der-satz-liefert-und-was-nicht`, dritter Punkt | „In der Frobeniusnorm ist $\bA_k$ eindeutig, solange $\corange{\sigma_k} > \corange{\sigma_{k+1}}$ gilt; bei Gleichheit gibt es mehrere. In der Spektralnorm ist die Lage anders. Für $\bA = \bigl(\begin{smallmatrix} 3 & 0 \\ 0 & 2 \end{smallmatrix}\bigr)$ und $k = 1$ etwa hat jede Matrix $\bB = \bigl(\begin{smallmatrix} b & 0 \\ 0 & 0 \end{smallmatrix}\bigr)$ mit $b \in [1, 5]$ den Fehler $\cred{\left\| \bA - \bB \right\|_2} = \max(|3 - b|, 2) = 2 = \corange{\sigma_2}$. $\bA_1$ ist also *eine* beste Approximation, nicht *die*. In der Frobeniusnorm ist dagegen nur $b = 3$ optimal, denn dort beträgt der Fehler $\sqrt{(3 - b)^2 + 2^2}$.“ | V | Altbestand, technische Feinheit ohne Folgen. Der fett gesetzte Kernsatz („Der Satz sagt, dass $\bA_k$ das Minimum annimmt, nicht dass es der einzige Minimierer ist“) bleibt in der Bemerkung, mit „(Beispiel in der Vertiefung unten)“. Erster Satz minimal angepasst („Eindeutig ist $\bA_k$ in der Frobeniusnorm, …; bei Gleichheit gibt es mehrere Minimierer.“). Der Selbsttest „Unter allen Matrizen vom Rang höchstens k …“ verweist weiter auf die Bemerkung, die die Aussage enthält |
| S64 | Ende von `beispiel:ein-bild-mit-659-512-pixeln` | „Der Speicherbedarf $k \cdot (659 + 512 + 1)$ wächst linear in $k$ und übersteigt ab $k = 288$ die $337\,408$ Zahlen des Bildes selbst. Kompression gibt es hier nur für $k \leq 287$.“ | V | Altbestand. Dieselbe Schwelle $k < mn/(m+n+1)$ ist Selbsttestfrage am Ende von S64. Jetzt `::::vertiefung[Bis zu welchem k lohnt sich die Kompression?]` direkt nach dem Beispiel |
| S64 | `bemerkung:was-die-faktoren-bedeuten` (ganz: Genres als rechte, Nutzerprofile als linke Singulärvektoren, Gewichte; „Eine Vorhersage ist damit ein gewichtetes Skalarprodukt …“) | V | Altbestand, Detail einer einzelnen Anwendung (Regel 3). Jetzt `::::vertiefung[Was die Faktoren bedeuten]`, Label bleibt, keine Verweise darauf. Der Absatz „Eine Zerlegung hilft, weil Geschmack Struktur hat …“ bleibt im Haupttext |
| S64 | `bemerkung:rechenaufwand` (ganz: SVD $O(\min(m^2n, mn^2))$, rund $4mn^2$; Normalengleichungen $O(mn^2 + n^3)$; „Für $m \gg n$ ist die SVD also grob viermal so teuer. … Bei schlecht konditionierten Daten lohnt sich der Faktor.“) | V | Altbestand, technische Einzelheit. Aufwand KQ gegen SVD ist Thema von Kap. 07 (Entscheidung 41 a). Jetzt `::::vertiefung[Rechenaufwand]`, Label bleibt, keine Verweise darauf. Der Absatz „Punkt 4 und Punkt 5 haben denselben Kern …“ (Kondition) bleibt. Die Quellenfrage „grob viermal“ (§2 Nr. 8) ist davon unberührt |

Geprüft und bleibt: das neue Beispiel „Eine Matrix aus zwei Bausteinen“ (einziges durchgerechnetes
Beispiel zur Summenform), die Herleitung des Maximierungsproblems in S62
(`eq:gewichtetes-mittel-der-eigenwerte` wird in der Bemerkung zu den Streckungsfaktoren
gebraucht), das Beispiel $\bA = (1\;\;1)$ zur Konvention bei breiten Matrizen, der Designmatrix-Satz
bei den fundamentalen Unterräumen, `svd(A, nu = 3)`, die Herleitung $\bA\bV = \bU\bSigma$ zum
Hauptsatz und die Projektionserklärung in S63. Ebenfalls bleiben die zurückgeholten Stellen aus
streichungen-02-06: der Selbsttest zum Spektralsatz in S61, „In der Basis aus den Spalten von
$\bV$ …“ in S62, der Halbsatz zur erweiterten Liste in S62 und der Satz zu Kriterium 3 in S64.

Die in Regel 6 genannten Kandidaten Dirichlet, KL-Divergenz, Probit und „vollständiger
Skalarproduktraum“ liegen in Kap. 11. In Kap. 03, 05 und 06 kommen sie nicht vor.

## Prüfungen

- `npm run typecheck:mdx`: 458 MDX-Dateien statisch geprüft, keine Fehler.
- `node scripts/gen-numbers.mjs --check`: „(unverändert)“, keine FEHLER-Zeilen.
- `npm run test:mdx`: 158/158, Orakeltest bestanden.
- `npm run verify:numbers`: Rückgabewert 0. DID12 03/05/06 und REV29 03/05/06 bestanden. Ein
  früherer Lauf brach einmal mit einem AssertionError in Kap. 12 (`S121.mdx`, $x^{(2)}$) ab, also
  in einer Datei, an der parallel gearbeitet wurde. Im Wiederholungslauf trat er nicht mehr auf.
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße.

Hinweis: Der Zwischenstands-Commit des Orchestrators `9bec9dd` („Zwischenstand laufender
Agenten“) enthält schon die meisten dieser Änderungen. Danach kamen nur noch zwei sprachliche
Glättungen (S35 „wie bei zwei fast kollinearen Kovariablen“, S62 Verweis auf den Satz) und dieser
Bericht. Selbst committet wurde nichts.
