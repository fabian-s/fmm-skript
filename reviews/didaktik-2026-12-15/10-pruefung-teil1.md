# Gegenprüfung Kapitel 10, Teil 1 (S101–S105)

Geprüft: `git diff 5f4ff9f -- src/chapters/10-differentialrechnung/S10[1-5].mdx
scripts/verify/DID12/10a* scripts/verify/DID12/10b*`, Hunk für Hunk gegen den aktuellen
Text; Autorenberichte `10a.md`, `10b.md` danach gelesen. Alle neuen Zahlen unabhängig in R
nachgerechnet (finite Differenzen, nicht mit den Skripten der Autoren). S106–S109 nur
gelesen.

## 1. Befunde und was getan wurde

| Nr | Datei:Zeile | Befund | Maßnahme |
| --- | --- | --- | --- |
| 1 | S101:231–232 | Grammatikfehler aus der Ersetzung von „Readout": „der letzte Zahl in der Liste". | „die letzte Zahl". |
| 2 | S102:395–397 | Sattel von Hand: $f(t,0) = t^2 > 0$ und $f(3t,-2t) = -t^2 < 0$ stehen ohne $t \neq 0$; bei $t = 0$ sind beide null. | „Für $t \neq 0$" ergänzt. |
| 3 | S103:242–243 | „trägt nach (1) nichts bei": Das nackte „(1)" steht hinter einem Korollar, gemeint ist Punkt (1) des Bausteine-Satzes. | Verweis `@satz:jacobimatrizen-der-grundbausteine(1)` (Form wie in S103:437). |
| 4 | S103:356–372 gegen S106:335–349, 449–453 | Namen der Verkettung: S103 schreibt $f \circ g$ ($g$ innen), S106 $g \circ f$ ($f$ innen). Umstellen in S103 geht NICHT ohne Bruch: S106:453 verweist seit diesem Durchgang ausdrücklich auf die Namen in 10.3 („dort heißt die innere Abbildung $g$ …", vom zweiten Prüfer inzwischen zu „dort mit vertauschten Namen $f$ und $g$" gekürzt; S106 darf ich nicht ändern); S109:172 (Selbsttest) und S102:104 schreiben ebenfalls $f \circ g$. | Nicht umgestellt. Überbrückung in S103:369–370: „dort steht auch der Beweis, mit $f$ als innerer und $g$ als äußerer Abbildung". Beide Richtungen sind jetzt überbrückt. Siehe §3. |
| 5 | S103:267 | Budget (siehe §4): Der neue Satz „Die erste Zeile ist der Gradient von …, die zweite der von …" im Beispiel Quadrieren wiederholt die Bemerkung „Die Zeilen sind Gradienten" und das neue 3×2-Beispiel, die beide direkt davor stehen. | Gestrichen (16 Wörter), um die Korrekturen 2, 4, 6 im Budget zu halten. |
| 6 | S104:304–306 | Kastenprosa „Die beiden Tafeln zur Inversen decken sich, außer dicht an $x = 0$: Dort werden die Einträge von $\bF^{-1}$ riesig" gilt nur für die ersten beiden Beispiele; bei der Drehmatrix ist $\bF(0) = \bI$. | „außer dicht an $x = 0$ in den ersten beiden Beispielen". |
| 7 | S104:256 (Vertiefung) | „für $|\rho| < 1$, sonst ist $\bSigma(\rho)$ nicht invertierbar": singulär ist sie nur bei $\rho = \pm 1$. | „bei $\rho = \pm 1$ ist $\bSigma(\rho)$ nicht invertierbar". |
| 8 | S104:701–702 (Zahlfrage, Erklärung) | „Das Rang-2-Modell … sagt dort etwa $1{,}58$ voraus" stimmt nur bei $\alpha = 0{,}05$; die Frage nennt $\alpha$ nicht mehr. Nachgerechnet (Widget-Iteration in R nachgebaut, 200 Schritte): $1{,}596$ bei $\alpha = 0{,}02$, $1{,}583$ bei $0{,}05$, $1{,}560$ bei $0{,}1$. | „etwa $1{,}6$". |

## 2. Geprüft und für richtig befunden

**S101.** Vorwissensliste ohne partielle Ableitungen (Verweis auf 10.2 stimmt); Gegenbeispiel
$g(h) = 3h$ (Quotient 3); $1{,}1^2 = 1 + 0{,}2 + 0{,}01$, Rest $0{,}0001$ bei $h = 0{,}01$;
Absatz zu $\D$, $\E$ ($m \times n$-Matrix für $\R^n \to \R^m$); gekürzter Schluss des
$x^2$-Beispiels. Gestrichene Randbemerkungen (metrischer Raum, Gateaux/Hadamard, „Linear in
$h$, beliebig in $x$", $o(|h|) = o(h)$): `grep` über `src/chapters` und `src/concepts` findet
keinen Rückgriff (Hadamard kommt nur als Hadamard-Produkt und SRHT vor); die Selbsttestfrage
„linear in $h$ und $x$" stützt sich auf die Definition und die Bemerkung „Was hier linear
ist", beide vorhanden. Zahlfrage $0{,}6$: eindeutig, Toleranz passt; das Widget startet
tatsächlich mit $x = h = 0{,}6$ (`S101Sekante.tsx:112–113`).

**S102.** Dieselbe Funktion $x_1^2 + 3x_1x_2 + 2x_2^2$ im Einstieg, im Beispiel, nach dem
Satz, im Nachtrag und im Selbsttest. Schnitte $x_1^2 + 3x_1 + 2$ und $1 + 3x_2 + 2x_2^2$,
Steigungen 5 und 7, $f(1,1) = 6$, $f(1{,}1;1{,}1) = 7{,}26$, $\sqrt{74} = 8{,}602$
(Richtungsableitung längs $(5,7)^\top/\sqrt{74}$ numerisch bestätigt), $f(3t,-2t) = -t^2$,
$\det\bA = -1/4$. Definition `partielle-ableitung`: Grenzwertformel richtig, passt zum
Pop-up `partial-derivative` (dort Index $i$, anderes Beispiel, kein Widerspruch); die
übrigen `:k`-Links darauf (S103:27, S104:324, S107:119, S109:259) bleiben sinnvoll.
Eindeutigkeitsargument für die Zeile $\bg$ (mit $\bh = t\be_j$): richtig, Formate stimmen
(Zeile mal Spalte). Kettenregel-Satz der Zeilenvektor-Bemerkung: Die ALTE Fassung („in der
Reihenfolge, in der die Funktionen ausgeführt werden") war falsch, die neue („wie die
Funktionen in $f \circ g$") ist richtig: $\nabla(f \circ g) = \nabla f(g(\bx))\,\bJ_g(\bx)$,
in Spaltenkonvention $\bJ_g^\top \nabla f$; auch mit S106 verträglich
($\bJ_{g \circ f} = \bJ_g\bJ_f$, wieder die Reihenfolge der Schreibweise). Abstiegs-Kasten:
$\btheta - \alpha(\btheta^\top\bA)^\top = (\bI - \alpha\bA)\btheta$ für symmetrisches $\bA$,
Faktor $1 - \alpha\lambda_i$, Eigenwerte $(5 \pm \sqrt5)/2$, Rate $\sqrt5/5$ bei
$\alpha = 0{,}4$. Verschobenes Beispiel: ID unverändert, alle fünf Verweise liegen in S102
und passen zur neuen Reihenfolge; „ein Beispiel folgt gleich" in der Höhenlinien-Bemerkung
zeigt jetzt auf den Widget-Kasten, der die Ecke im Nullpunkt nennt. Zahlfrage 50 %:
eindeutig.

**S103.** Beispiel `jacobimatrix-drei-mal-zwei`: Jacobimatrix, $\bJ\bh = (0{,}2; 0{,}1;
0{,}2)$, tatsächlich $(0{,}2; 0{,}1; 0{,}21)$. Jacobimatrix des KQ-Residuums $= \bA$.
1D-Anschluss der Kettenregel und „$g$ steht rechts" richtig. Backprop-Absatz ($\btheta_k$
als Vektor), gekürztes ReLU-Beispiel, gekürzter Kastensatz: ohne Verlust. Zahlfragen $5$
($4(x_1^2 + x_2^2)$ an $(1; 0{,}5)$) und $4$ ($\|r(\bh)\| = \|\bh\|^2$): richtig,
eindeutig am Beispiel „Quadrieren".

**S104.** Probe $n = 1$ ($f \cdot f^{-1}f' = f'$; $(1/f)' = -f'/f^2$); Warnung vor
$-\bF^{-2}\,\partial\bF/\partial x$ (am Beispiel $(x\ 1;\ x^2\ 3x)$ weicht es um $0{,}9$ ab).
$\bSigma(\rho)$: Inverse, Produkt, Spur $-2\rho/(1-\rho^2)$, Eintrag $(1,1)$ der
Inversenformel $2\rho/(1-\rho^2)^2$, Herleitung aus $\bF\bF^{-1} = \bI$: alles numerisch
bestätigt ($\rho = -0{,}7;\ 0{,}2;\ 0{,}6$). „Angeordnet wie $\bX$; für eine Spalte die
Spalte $\nabla f(\bx)^\top$": richtig, $\tr((\partial f/\partial\bx)^\top\bh) = \nabla
f(\bx)\bh$. $\tr(\bX\bA\bX^\top) = \sum_i \bx_i^\top\bA\bx_i$ und Gradient
$\bX(\bA + \bA^\top)$ gegen Differenzenquotienten (nicht symmetrisches $\bA$). Zahlfrage
$y_{13} = 2{,}5$: eindeutig (Rang 1 erzwingt Zeilenfaktor $5/4$); die alte Frage
($1{,}583$) war nur am Widget ablesbar, der Ersatz ist nach Prüf-Brief Nr. 6 zulässig.
Kastenprosa zu den Inversentafeln passt zum Widget (rot ab Abweichung $10^{-4}$,
`S104Identitaeten.tsx:192, 309`).

**S105.** Lupen-Kasten gegen `S105Zoom.tsx`: Funktionen $x^2$, $|x|$, $\sqrt{|x|}$
(Z. 80–90), Maß $D(w) = \max|f - \text{Sehne}|/w$; nachgerechnet $w$, $1$, $1/\sqrt{w}$.
Lasso steht in @sec:optim/beschraenkt (S125). `\bF`, `\bG` statt `F`, `G`: richtig.

**Regeln.** Keine ID entfernt oder umbenannt, keine getippte Nummer, kein neues `.wichtig`,
kein neuer Gedankenstrich, Gradient überall Zeile. Keine Selbsttestfrage gestrichen; fünf
umformuliert bzw. ersetzt (vier Ablese-Aufgaben, eine nur am Widget lösbar), alle mit
gleicher oder von Hand herleitbarer Lösung. Prüfskripte `10a-*`, `10b-*`: widerlegbare
Assertions, decken die Zahlen im Text ab.

## 3. Für den Dozenten

- **Namen in der Kettenregel.** 10.3 und der Selbsttest in 10.9 schreiben $f \circ g$, 10.6
  und die Pop-ups `chain-rule`, `function-composition` $g \circ f$. Jetzt in beiden
  Richtungen mit einem Halbsatz überbrückt. Einheitlich wäre besser; dafür müssten in EINER
  Hand geändert werden: S103:356–372 und 570–575 (Satz, Prosa, Selbsttest), S102:104,
  S106:453 (Klammer streichen), S109:172–173.
- **$\bSigma(\rho)$ in den Haupttext?** Nicht verschoben. S101–S105 stehen bei +3,998 %;
  der Kern (Log-Determinante von Hand) kostet rund 60 Wörter, die nur durch Streichen von
  abgenommenem Text zu holen wären. Dazu verbietet der Brief, die Kern/Zusatz-Einteilung zu
  ändern. Wenn der Dozent es will: in die Bemerkung „Warum das in der Statistik gebraucht
  wird" hinter die Formel für $\partial\log\det/\partial\theta$ setzen, der Rest bleibt in
  der Vertiefung.
- Offene Punkte der Autoren, die ich teile: ein Satz, dass partielle Ableitungen allein
  nicht für Differenzierbarkeit reichen, fehlt in 10.2 (10.9 hat ihn); Klartext zum Satz
  „Identitäten für Matrix zu Skalar" (10b Nr. 6) ist dem Budget gewichen.
- Außerhalb des Auftrags: `01-intro/S11.mdx:97` führt partielle Ableitungen noch als
  Vorwissen; das Pop-up `partial-derivative` rechnet mit $f(x,y) = x^2 + xy$ statt mit der
  Funktion aus 10.2.

## 4. Wortzahlen und Prüfungen

Haupttext S101–S105: 11655 → 12121, +466 = +3,998 % (vor der Prüfung 12118; meine
Korrekturen netto +3). Je Datei: S101 +0,7 %, S102 +6,0 %, S103 +4,2 %, S104 +5,4 %,
S105 +2,8 %.

`npm run typecheck:mdx` (449 Dateien, ok), `gen-numbers --check` (keine FEHLER-Zeile),
`npm run test:mdx` (bestanden), `npm run verify:numbers` (146 Skripte ok),
`lese-prioritaet.mjs pruefe` (keine Regelverstöße).
