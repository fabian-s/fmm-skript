# Straffung Kap. 11 und 12 (Längenbremse, Phase D)

Stand 16.12.2026, nicht committet. Grundlage: HANDOFF „Längenbremse" (Regeln 2–8),
ZUSAMMENFASSUNG §4/§6, 11-pruefung §2, 12-pruefung „Für den Dozenten", D-entscheidungen-11-13.
`:::abbildung`-Blöcke und Widgets sind unverändert. Labels und IDs wurden weder gelöscht noch
umbenannt. Die beiden Blöcke mit Label, die in eine Vertiefung gewandert sind
(`bemerkung:wann-sich-nelder-mead-lohnt`), behalten ihr Label, und der Verweis aus dem Selbsttest
(S123) funktioniert weiter. `gen-numbers --check` meldet die Nummern unverändert.

Entscheidungen: **V** = in eine Vertiefung, **weg** = gestrichen, **H** = bleibt im Haupttext
(gekürzt). Wortzahlen mit ≈ sind Leerzeichen-Token wie in `zaehlen.mjs`.

## Wortzahlen (Haupttext gegen `5f4ff9f`)

Bildunterschriften = Text der `:::abbildung`-Blöcke außerhalb von Vertiefungen (die Basis hat
keine). „Ohne" zählt nach Regel 8, „mit" entspricht `zaehlen.mjs`.

| Kapitel | Basis | vorher mit | vorher ohne | nachher mit | nachher ohne | Bildunterschr. |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 11-konvexitaet | 12 069 | 12 875 (+6,7 %) | 12 632 (+4,7 %) | 12 543 (+3,9 %) | **12 300 (+1,9 %)** | 243 |
| 12-optim | 19 082 | 20 078 (+5,2 %) | 19 844 (+4,0 %) | 19 688 (+3,2 %) | **19 454 (+1,95 %)** | 234 |

Vertiefungen: Kap. 11 7 766 (Basis) → 8 253 (vorher) → 8 426; Kap. 12 4 428 → 5 059 → 5 284.

Je Datei ohne Bildunterschriften (vorher → nachher): S111 1863 → 1765, S112 3514 → 3365,
S113 2311 → 2297, S114 2646 → 2605, S115 2087 → 2057; S121 3222 → 3177, S122 2825 → 2797,
S123 4668 → 4429, S124 4081 → 4016, S125 2472 → 2459, S126 unverändert 1898.

Beide Kapitel liegen ohne Bildunterschriften unter +2 %, Kap. 12 nur knapp (9 Wörter Luft).

## Kap. 11

| Datei | Stelle | Text (wörtlich) | Entsch. | Grund |
|---|---|---|---|---|
| S111 | nach `definition:konvexkombination` | „Ein Fall mit $k = 3$: Aus $\bx_1 = (0,0)^\top$, $\bx_2 = (2,0)^\top$ und $\bx_3 = (1,2)^\top$ machen die Gewichte $\tfrac12, \tfrac14, \tfrac14$ den Punkt $\cgreen{(0{,}75;\ 0{,}5)^\top}$ im Dreieck mit diesen Ecken. Die Gewichte $1, 1, -1$ (Summe $1$, aber eines negativ) geben $\cred{(1, -2)^\top}$ unter dem Dreieck, die Gewichte $0, 1, 1$ (nichtnegativ, aber Summe $2$) geben $\cred{(3, 2)^\top}$ rechts daneben." | V (≈ 60) | zweites Beispiel zum Begriff (tragend ist der Erwartungswert; Widget und Abbildung zeigen dieselben drei Fälle). Jetzt als Absatz „*Beide Bedingungen zählen.*" am Ende von `beispiel:konvexe-huelle-dreier-punkte` in der Vertiefung „Die konvexe Hülle dreier Punkte ausführlich berechnet", die dasselbe Dreieck benutzt. |
| S111 | Einleitung „Die konvexe Hülle" | „Aus zwei Punkten entsteht so eine Strecke, aus drei Punkten das Dreieck im Kasten oben. Die konvexe Hülle sammelt für eine beliebige Menge $\Xcal$ alles, was sich aus ihren Punkten kombinieren lässt." → „Die konvexe Hülle sammelt alles, was sich aus den Punkten einer beliebigen Menge $\Xcal$ kombinieren lässt." | H (−16) | neuer Überleitungssatz ohne Inhalt; Basisfassung zurück |
| S111 | Hüllen-Widget, Auswertung | „Die Anzahl der Ecken bleibt bei diesem Tausch gleich; schließt ein neuer Punkt zwei alte Ecken ein, sinkt sie sogar." | weg (≈ 20) | ZUSAMMENFASSUNG §4 („sinkt sie sogar"); Feinheit, die Aussage „die Liste wächst nicht monoton" steht im Satz davor |
| S112 | `beispiel:der-simplex`, *Geometrie* | „Der Simplex ist außerdem :k[abgeschlossen und beschränkt]{#closed-bounded-set}, denn er ist durch Gleichungen und nichtstrikte Ungleichungen beschrieben und erfüllt $\left\|\bx\right\|_1 = 1$." | V (≈ 21) | von 11-pruefung zurückgeholt; nach Regel 6 neu bewertet: im Kapitel nirgends benutzt. Jetzt in der Vertiefung nach dem Beispiel, umbenannt in „Der Simplex: Extrempunkte und weitere Eigenschaften" (vorher „Warum die Ecken des Simplex seine Extrempunkte sind"; kein Label). |
| S112 | dto., *Bedeutung in der Statistik* | „Dieselbe Menge trägt die multinomiale Regression und die Dirichlet-Verteilung, die Verteilungen über $\cblue{\Delta^N}$ beschreibt." | V (≈ 14) | zurückgeholt; Anwendungsaufzählung (Regel 3, Regel 6 nennt Dirichlet ausdrücklich). Steht jetzt am Ende derselben Vertiefung. |
| S112 | Einleitung „Der Kegel der positiv semidefiniten Matrizen" | „Es ist die Menge, in der alle Kovarianzmatrizen liegen." | weg (≈ 9) | neuer Satz; dieselbe Aussage macht `bemerkung:kovarianzmatrizen-sind-semidefinit-nicht` wenige Zeilen später |
| S112 | `bemerkung:kovarianzmatrizen-sind-semidefinit-nicht`, letzte zwei Absätze | „Die positiv definiten Matrizen bilden ebenfalls eine konvexe Menge, mit demselben Beweis und strikten Ungleichungen für $\bx \neq \bnull$; sie ist das Innere von $\cblue{\Pcal_n}$ *innerhalb des Raums der symmetrischen Matrizen*. Im vollen $\R^{n \times n}$ hat $\cblue{\Pcal_n}$ für $n \ge 2$ gar kein Inneres, denn die Forderung $\bA = \bA^\top$ sperrt die Menge in einen echten Untervektorraum." und „Statistisch heißt Konvexität: Jede Mischung $\lambda\bSigma_1 + (1-\lambda)\bSigma_2$ zweier Kovarianzmatrizen ist wieder eine. Schrumpfungsschätzer (shrinkage) nutzen das: Mit $\cred{\bSigma}$ von oben ist $0{,}9\,\cred{\bSigma} + 0{,}1\,\bI = \bA_{0{,}9}$ positiv definit." | V (≈ 80) | Inneres von $\Pcal_n$: zurückgeholt, Regel 6 nennt es; technische Feinheit ohne Folgen im Kapitel. Shrinkage: neue Anwendung (Regel 3). Beide wortgleich in der neuen `:::vertiefung[Positiv definite Matrizen und Mischungen von Kovarianzmatrizen]` direkt hinter der Bemerkung. Der Verweis aus der Vertiefung „Weitere Verfahren zum Nachschlagen" (graphisches LASSO, S115) auf die Bemerkung bleibt sinnvoll. |
| S112 | nach `satz:konvexitaetserhaltung` | „Die Vereinigung fehlt in der Liste: $\cred{[0,1] \cup [2,3]}$ enthält $1$ und $2$, aber nicht deren Mittelpunkt $1{,}5$." | weg (≈ 18) | neuer Satz; nimmt die Übungsaufgabe MML 7.3 (SUe: „Schnitt, Vereinigung und Differenz konvexer Mengen") vorweg |
| S113 | nach `satz:projektionstheorem` | „Der Satz gilt ebenso in jedem *vollständigen* Skalarproduktraum; wir brauchen nur den endlichdimensionalen Fall." | weg (≈ 14) | zurückgeholt; echte Wiederholung: die Vertiefung „Beweisskizze und Voraussetzungen" sagt unter *Endliche Dimension* dasselbe ausführlicher („In unendlichdimensionalen Räumen gilt der Satz ebenfalls, dort allerdings nur für *vollständige* Räume …") |
| S114 | `bemerkung:gewichte-als-wahrscheinlichkeiten` | „Mit der konkaven Wurzel und $X = S^2$ folgt $\E[S] \le \sqrt{\E[S^2]} = \sigma$: Die Stichprobenstandardabweichung $S$ unterschätzt $\sigma$ im Mittel, obwohl $S^2$ :k[erwartungstreu]{#unbiased-estimator} ist." | weg (≈ 25) | neues zweites Anwendungsbeispiel zu Jensen; tragend ist `beispiel:die-varianz-ist-nicht-negativ` direkt danach |
| S114 | Einleitung „Konvexität an der Ableitung ablesen" | „…, und in einer Variablen kennen wir beide Kriterien als Bild. Die :k[Tangente]{#tangent-line} an $f(x) = x^2$ in $\corange{x}$ liegt nirgends über dem Graphen (@abb:tangente-unter-graph), denn $y^2 - \left[x^2 + 2x(y - x)\right] = (y - x)^2 \ge 0$, und …" → „…, und in einer Variablen kennen wir beide Kriterien als Bild: Die :k[Tangente]{#tangent-line} an $f(x) = x^2$ liegt nirgends über dem Graphen (@abb:tangente-unter-graph), und …" | H (−16) | Rechnung steht in der Bildunterschrift („an der Stelle $y$ ist die Lücke $(y - x)^2$"); die Überleitung bleibt |
| S115 | nach `satz:kritischer-punkt-und-globales-minimum` | „Für den Kleinste-Quadrate-Verlust $\left\|\by - \bX\bbeta\right\|_2^2$ (@beispiel:kleinste-quadrate-und-ridge) wird (2) zu den :k[Normalengleichungen]{#normal-equations} $\bX^\top\bX\bbeta = \bX^\top\by$. Weil er konvex ist, genügt es, sie zu lösen." | weg (≈ 24) | ZUSAMMENFASSUNG §4 (KQ-Halbsatz im Klartext-Absatz); Kap. 7 und S113 haben dasselbe. Der Bild-Teil des Absatzes bleibt. |
| S115 | Landkarte, Punkt neuronale Netze | „; das Problem ist nicht einmal identifizierbar" | weg (≈ 6) | zurückgeholt (11-pruefung Befund 3), Regel 6; der neue Satz danach (Mittelpunkt zweier gleichwertiger Lösungen) trägt das Argument |

Nach Regel 6 neu angesehen und im Haupttext gelassen (11-pruefung §2): Log-Likelihood konkav/
negative Log-Likelihood (S111, fachlich nötig), Vorbehalt Eindeutigkeit/Existenz (S111, Vorgriff
auf 11.5), KL-Divergenz-Halbsatz (S111, ein Halbsatz in der Motivation; eine eigene Vertiefung
lohnt nicht, Streichen wäre möglich, ≈ 12 Wörter), „abzählbar unendlicher Träger" (S111,
Präzisierung), Ausblick auf @sec:optim/beschraenkt (S112, ein Verweis), Likelihood-Halbsatz bei
Jensen (S114), „Jeder kritische Punkt ist ein globales Minimum" (S115, grenzt ab), Rückverweis
„Informell kam der Begriff schon …" (S115). Probit, Hinge-Detail und SVM stehen seit 14 a schon in
der Vertiefung „Weitere Verfahren zum Nachschlagen". Der Vorgriff „stark konvex" in S114 (§4)
existiert nicht mehr.

## Kap. 12

| Datei | Stelle | Text (wörtlich) | Entsch. | Grund |
|---|---|---|---|---|
| S121 | `bemerkung:umkehrfunktionen-binaersuche-und-die` | „In R berechnet `uniroot(function(x) pnorm(x) - 0.975, c(0, 5))` so das Normalverteilungsquantil $1{,}96$." | weg (≈ 13) | neuer Software-Einzelfall (Regel 3) |
| S121 | `bemerkung:quadratische-konvergenz` | „Vom Startwert $2$ aus sind die Fehler im Beispiel $0{,}59$, $0{,}086$, $0{,}0025$, $2{,}1 \cdot 10^{-6}$ und $1{,}6 \cdot 10^{-12}$; die Schranke der Bisektion fällt in vier Schritten nur von $0{,}5$ auf $0{,}031$." | weg (≈ 30) | neu; Wiederholung der Vertiefung „Newton-Raphson einmal vollständig durchgerechnet" direkt davor (Tabelle und Stellenzahlen 0,2/1,1/2,6/5,7/11,8). Die Rechnung $x^{(1)} = 1{,}5$, $x^{(2)} = 1{,}4167$ im Haupttext bleibt (sie prüft `scripts/verify/FIG/f.mjs` gegen die Abbildung `newton-tangente`). |
| S122 | `bemerkung:maximieren-ist-minimieren` | „, in R etwa `optim()`," | weg (4) | Software-Einzelheit, `optim()` hat 12.6 |
| S122 | `bemerkung:warum-die-rueckrichtung-nicht-gilt` | „Weder die notwendige Bedingung aus Teil 2 noch die hinreichende aus Teil 3 lässt sich umkehren. Teil 3 nicht: … Teil 2 nicht: $\cred{f(x) = x^3}$ erfüllt $f'(0) = 0$ und $f''(0) = 0 \ge 0$ und hat in $0$ kein Minimum." → Basisfassung „Teil 3 lässt sich nicht umkehren: $\cred{f(x) = x^4}$ … nicht positiv definit. Aus einem lokalen Minimum folgt nur die Semidefinitheit aus Teil 2." | H (−32) | ZUSAMMENFASSUNG §4 (Gegenbeispiel-Paare): $x^3$ steht im nächsten Satz derselben Bemerkung und in `bemerkung:wenn-die-hesse-matrix-nichts-entscheidet` |
| S123 | `bemerkung:wann-sich-nelder-mead-lohnt` (Tabelle, Kosten, Garantien, In R) | ganze Bemerkung | V (≈ 150) | ZUSAMMENFASSUNG §4/12-pruefung Punkt 4; in `::::vertiefung[Wann sich Nelder-Mead lohnt]`, Label bleibt, Verweis aus dem Selbsttest S123 funktioniert. Die Übersichtstabelle in 12.4 und „Wann welches Verfahren" in 12.6 nennen das Wesentliche. |
| S123 | `bemerkung:drei-lesarten-desselben-schritts` | „Auf $f(\bx) = \tfrac12\bx^\top\bA\bx - \bb^\top\bx$ mit :d[SPD]{#spd-matrix}-Matrix $\bA$ und Gradient $(\bA\bx - \bb)^\top$ ist sie die Richardson-Iteration aus @sec:la-misc/iterative-loeser, samt deren Bedingung $0 < \gamma < 2/\lambda_{\max}(\bA)$." | weg (≈ 28) | ZUSAMMENFASSUNG §4 („Richardson-Satz"); der Bezug zu Richardson steht schon in der Vertiefung „Fixpunktiteration erster Ordnung" (S121) |
| S123 | `bemerkung:die-konditionszahl-einer-funktion` | „In @sec:kondition-eines-linearen maß sie, wie stark die Lösung von $\bA\bx = \bb$ auf Fehler in $\bb$ reagiert, hier misst sie, wie langsam der Gradientenabstieg ist." | weg (≈ 25) | ZUSAMMENFASSUNG §4 („Kap.-4-Satz"); Rückblick ohne Folgen |
| S123 | Armijo-Widget, Auswertung | „In der Voreinstellung ($c = 0{,}2$) ist $\varphi(0) = 15$ und $\varphi'(0) = -50$. Bei $\gamma = 1$ liegt die Armijo-Gerade auf $15 - 0{,}2\cdot 50 = 5$, der Schnitt auf $40$: verworfen. Bei $\gamma = 0{,}5$ liegt sie auf $10$, der Schnitt mit $8{,}75$ darunter: angenommen, obwohl …" → „In der Voreinstellung wird $\gamma = 1$ verworfen und $\gamma = 0{,}5$ angenommen, obwohl …" | H (−34) | ZUSAMMENFASSUNG §4 („Armijo-Zahlenprobe"); Basisfassung; das Widget zeigt die Zahlen |
| S124 | `bemerkung:wie-die-tabelle-zu-lesen-ist`, letzter Absatz | „*Wo sie eingesetzt werden.* Nelder-Mead ist die Rückfalloption … die Voreinstellung von `optim()` ist es nicht (@sec:optim-in-r)." | V (≈ 65) | ZUSAMMENFASSUNG §4/12-pruefung Punkt 4: Anwendungsaufzählung (Regel 3). Wortgleich (ohne die kursive Einleitung) in der neuen `:::vertiefung[Wo die vier Verfahren eingesetzt werden]` direkt hinter der Bemerkung; IRLS-Schreibweise (40 a) und „generalisierte" (37 b) unverändert |
| S125 | `beispiel:kkt-stationaritaet-fuer-ridge` | „In R rechnet `glmnet()` die penalisierte Form, für ein ganzes Gitter von $\lambda$-Werten." | weg (≈ 13) | neuer Software-Einzelfall |

Nicht umgesetzt, obwohl in §4 genannt:
- S121 „Verwandtschaft zur Binärsuche" (≈ 35): bleibt, weil das Ziel ohne ihn erreicht ist und der
  folgende Punkt „Die Grenze. Beide Verfahren …" sich darauf bezieht. Kandidat, falls Kap. 12
  mehr Luft braucht.
- S124 Inverse-Absatz: schon in einem früheren Schritt auf den Rückverweis gekürzt.
- Gegenbeispiel-Paare S125: Das Beispiel $\min x$ unter $x^2 \le 0$ steht in der Vertiefung
  „Beweis und Grenzen von KKT" und in einer Selbsttestfrage; Selbsttests bleiben (Regel 4), die
  Vertiefung zählt nicht.
- Nach §6 bleiben die Vertiefungen Fixpunktiteration und Standardisieren, Schattenpreis und
  Multinomial-ML; unverändert.

## Zahl der Eingriffe

Kap. 11: 13 (V 4, weg 7, H gekürzt 2). Kap. 12: 10 (V 2, weg 6, H gekürzt 2). Zusammen 23.
Nebenbei: In S115 wurde der `glm()`-Satz in der Vertiefung zur logistischen Trennung kurz
gestrichen und sofort wiederhergestellt (er steht in einer Vertiefung und zählt nicht).

## Für den Dozenten

- Kap. 12 liegt mit +1,95 % knapp unter dem Ziel; jede weitere Ergänzung dort braucht einen
  Ausgleich (Kandidat: Binärsuche-Absatz in S121 als Vertiefung, ≈ 35 Wörter).
- Die neue Vertiefung in S112 enthält den Satz über positiv definite Matrizen als Inneres von
  $\Pcal_n$. Die Widget-Auswertung zum Kegel („innen liegen die positiv definiten") steht weiter im
  Haupttext und braucht ihn nicht.
- Mit `zaehlen.mjs` (Bildunterschriften mitgezählt) stehen 11 bei +3,9 % und 12 bei +3,2 %.

## Prüfungen

- `npm run typecheck:mdx`: 458 MDX-Dateien statisch geprüft, ohne Fehler.
- `node scripts/gen-numbers.mjs --check`: keine FEHLER-Zeilen, Nummern unverändert.
- `npm run test:mdx`: 158/158 Fixtures, Inventartest bestanden.
- `npm run verify:numbers`: Exit 0 (die Zeile „FEHLER: Makroname erscheint als Literaltext" stammt
  aus dem absichtlichen Negativtest `QA-O0/check-cbblue.mjs`). Ein Zwischenstand ohne die
  Newton-Zahlen in S121 ließ `FIG/f.mjs` scheitern; die Zahlen sind deshalb im Haupttext geblieben.
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße.
