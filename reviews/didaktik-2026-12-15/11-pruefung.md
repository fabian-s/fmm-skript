# Gegenprüfung Kapitel 11 (Konvexität), Didaktik-Durchgang 2026-12-15

Geprüft: `git diff 5f4ff9f -- src/chapters/11-konvexitaet scripts/verify/DID12/11*`, Hunk für
Hunk gegen die aktuelle Datei, die Widgets (`widgets/S111Huelle.tsx`, `S112PsdKegel.tsx`,
`S113Projektion.tsx`, `S115Landschaften.tsx`, `S112KonvexTest.tsx`) und das Original.
Zahlen unabhängig nachgerechnet (node, Rscript), nicht über die Prüfskripte der Autoren.

## 1. Befunde und was getan wurde

| Nr | Datei (Stelle) | Befund | Getan |
| --- | --- | --- | --- |
| 1 | S115, Kasten „Drei Landschaften" | Neue Leitfrage und Auswertung sprechen von „beiden Läufen", die links und rechts starten. Das Widget `Landschaften` ist statisch und zeigt keine Läufe (die gibt es erst im Abstiegs-Widget der Vertiefung). Text und Widget passten nicht zusammen. | Frage als Gedankenexperiment formuliert („Denken wir uns in jeder Tafel einen Abstieg, einmal von links, einmal von rechts"); Auswertung sonst belassen, Verweis auf die Gleichheit in @eq:strikte-konvexitaet aus dem Original wieder eingefügt. |
| 2 | S115, Vertiefung Trennbarkeit | „bei größeren trennbaren Datensätzen warnt es": Ob `glm()` warnt, hängt nicht an der Größe, sondern daran, ob angepasste Wahrscheinlichkeiten numerisch 0/1 erreichen. | „bei anderen trennbaren Datensätzen warnt es oft". β ≈ 23,57, `converged = TRUE`, 22 Iterationen, keine Warnung mit Rscript bestätigt. |
| 3 | S115, Liste „Neuronale Netze" | Das neue Argument endete bei „im Mittelpunkt sind beide Neuronen gleich", ohne den Schluss; „nicht einmal identifizierbar" war gestrichen. | Originalsatz wortgleich zurück, Argument dahinter mit Schluss („ein solches Netz passt in der Regel schlechter") in einem Satz. |
| 4 | S114, Bemerkung nach dem Hesse-Kriterium | Vorgriff „stark konvex" (Kapitel 12) im Haupttext; dieselbe Abgrenzung an x⁴ steht bereits in 12-optim/S123 direkt nach der Definition. | Satz zurückgenommen (Original wiederhergestellt). |
| 5 | S113, nach der Epigraph-Definition | Das neue Gegenbeispiel −x² war wortnah die Erklärung der Selbsttestfrage „Ist f konkav, so ist ihr Epigraph konvex" und nahm ihr die Antwort vorweg. | Kopie im Haupttext gestrichen; das positive Beispiel (x², Mittelpunkt (1, 5)) bleibt. |
| 6 | S114, Jensen-Bemerkung | „Mit der Wurzel folgt daraus": Bezug unklar, sobald der Likelihood-Halbsatz wieder dazwischensteht; welches X? | „Mit der konkaven Wurzel und X = S² folgt E[S] ≤ √E[S²] = σ". Richtung stimmt (konkav: f(E X) ≥ E f(X)). |
| 7 | S114, Prüf-Absatz | „Verkettungen gehören nicht dazu, (x²−1)² ist …": Komma statt Doppelpunkt, las sich als Aufzählung. Inhaltlich richtig (u² und x²−1 konvex, Verkettung hat Wert 1 bei 0 über der Sehne zwischen ±1). | Doppelpunkt gesetzt. Kein Zusatz zur Monotonie der äußeren Funktion: Eine Verkettungsregel steht im Skript nicht, siehe §4. |
| 8 | S113, Projektionsbeispiel | „Einheitskreisscheibe": Der Satz verlangt Abgeschlossenheit. | „abgeschlossene Einheitskreisscheibe". Zahlen stimmen mit der Voreinstellung des Widgets überein (x = (1,6; 1,2), x̂ = (0,8; 0,6), d = 1). |
| 9 | S111, Hüllen-Kasten | „Die Anzahl der Ecken bleibt bei einem solchen Tausch gleich" richtig (k = 4 → 5: 4 Ecken, (1,5; 1,4) fällt, (2,6; 1,5) rückt nach); die allgemeine Aussage des Originals (zwei Ecken eingeschlossen → Anzahl sinkt) war verloren. | Als Halbsatz zurück. Im Widget sinkt die Anzahl nie (3, 4, 4, 4, 5, 5, 5, 5, 5, 5, 6, 7 für k = 3 … 14), der Satz behauptet das auch nicht. |
| 10 | S111 | `\E(X)` nur in S111 (5 Stellen im ganzen Skript), sonst überall `\E[X]`. | In S111 auf `\E[X]` vereinheitlicht (nur MDX; kein Widget und kein Prüfskript hängt am Wortlaut). |

## 2. Streichungen der Autoren (Punkt 7), einzeln

| Scherbe | Gestrichener Altbestand | Entscheidung |
| --- | --- | --- |
| 11a | S111 Einleitung: „Meist ist die Log-Likelihood konkav (… kanonischer Link) …" | zurückgeholt, wortgleich |
| 11a | S111 Einleitung: Vorbehalt „Eindeutig ist das Minimum … damit noch nicht …; @sec:konvexe-optimierung hält die drei Aussagen auseinander" | zurückgeholt, wortgleich |
| 11a | S111 Einleitung: KL-Divergenz/Variationsinferenz, Varianz als Jensen mit abgesetzter Formel | zurückgeholt, wortgleich; der Ersatzsatz der Autoren (Verweis auf den Würfel) entfällt dafür |
| 11a | S111: „Bei abzählbar unendlichem Träger wird daraus eine Reihe …" | zurückgeholt (Präzisierung) |
| 11a | S111: Bediensatz „Die Regler geben unnormierte Werte …" | bleibt gestrichen: steht als Reglerbeschriftung und eigenes Verdikt im Widget |
| 11a | S112: „Der Ring vertritt im Selbsttest die Einheitssphäre …" | bleibt gestrichen: steht wörtlich als Fußzeile im Widget (`S112KonvexTest.tsx:561`) |
| 11a | S112 Simplex: „abgeschlossen und beschränkt" mit Begründung und `:k`-Link | zurückgeholt, wortgleich |
| 11a | S112 Simplex: multinomiale Regression und Dirichlet-Verteilung | zurückgeholt, wortgleich |
| 11a | S112: Inneres von P_n (innerhalb der symmetrischen Matrizen; kein Inneres im vollen Raum) | zurückgeholt, wortgleich, hinter dem neuen „für x ≠ 0" |
| 11a | S112: Ausblick „@sec:optim/beschraenkt geht Nebenbedingungen über Lagrange-Multiplikatoren und KKT an" (im Autorenbericht nicht genannt) | zurückgeholt, wortgleich |
| 11a | S112 Widget-Auswertung: „denn alle drei Bedingungen sind homogen" | bleibt gestrichen: ersetzt durch die Kegel-Definition mit Rechnung direkt davor |
| 11a | S112 Kegel-Frage: alte Erklärung (Untervektorraum) | bleibt ersetzt: Frage unverändert, neue Erklärung mit −I ist richtig und konkreter |
| 11b | S113: „Der Satz gilt ebenso in jedem *vollständigen* Skalarproduktraum …" | zurückgeholt, wortgleich, an der alten Stelle vor dem neuen Zahlenbeispiel |
| 11b | S114: Likelihood-Halbsatz bei Jensen für konkave f | zurückgeholt, wortgleich |
| 11b | S114: „Aussage (1) ist die Sehnenbedingung: Die Verbindungsstrecke …" | bleibt gestrichen: echte Wiederholung, Verweis auf den Abschnitt steht da |
| 11b | S114: „In einer Variablen wird (3) zur Bedingung f″ ≥ 0" | bleibt gestrichen: steht jetzt in der 1D-Brücke vor dem Satz |
| 11b | S114 Beispiel: Wiederholung von @satz:quadratische-funktionen (Q_sym, „genau dann, wenn") | bleibt gestrichen: echte Wiederholung, das „genau dann, wenn" steht am Ende des Beispiels |
| 11c | S115: Punkt „*Jeder kritische Punkt ist ein globales Minimum.* … Die vorsichtigere Fassung …" | zurückgeholt, wortgleich (grenzt gegen den naheliegenden schwächeren Satz ab) |
| 11c | S115: „Dass ∂f(x*) in inneren Punkten nicht leer ist, sichert @satz:existenz-von-subgradienten-im-inneren" | zurückgeholt, wortgleich |
| 11c | S115: „Informell kam der Begriff schon in @bemerkung:wie-wir-die-ungleichung-lesen vor" | zurückgeholt; „strikt konvex" wird in 11.3/11.4 vor der Definition benutzt, der Rückverweis erklärt das. Das neue Beispiel (Parabel/Betrag) bleibt daneben. |
| 11c | S115: Einleitungssatz „Drei Aussagen werden leicht verwechselt:" | bleibt gestrichen: der Titel der Bemerkung sagt dasselbe |
| 11c | S115: Probit/log-konkav | zurückgeholt, wortgleich |
| 11c | S115: Hinge-Detail beim SVM-Achsenabschnitt | zurückgeholt, wortgleich |
| 11c | S115: „nicht einmal identifizierbar" | zurückgeholt (Befund 3) |
| 11c | S115 Landschaften-Auswertung: „weil die Parabel koerziv ist", „zwei kritische Punkte tragen positive Krümmung" | bleibt ersetzt: Die Tafeltexte des Widgets sagen beides; die neue Auswertung nennt dafür f′ und die Zahlen. Gleichheit in @eq:strikte-konvexitaet wieder eingefügt. |

Selbsttestfragen (Punkt 6): Ersetzt wurden nur zwei reine Ablesefragen (S111 „k = 14, wie
viele Extrempunkte", S113 „roter Streifen 1,891"); beide waren ohne Widget nicht lösbar, die
Ersatzfragen sind von Hand rechenbar und richtig (Lösung 4 bzw. 3). Die Fragen zum Kreisring
(S112) und zum Jensen-Widget (S114) wurden nur um die nötigen Zahlen ergänzt, Lösungen
unverändert. Keine Frage zurückzuholen.

## 3. Geprüft und für richtig befunden

- S111: Konvexkombination am Dreieck (0,75; 0,5), Gegenbeispiele (1, −2) und (3, 2); `{0,1,2}`
  mit Extrempunkten 0 und 2, in `{0,1}` ist 1 Extrempunkt; Widget-Text „Tausch bei k = 5"
  gegen die Punktliste nachgerechnet; Zahlfrage sechs Punkte → Hülle (0,0), (2,0), (3,1),
  (1,2), also 4.
- S112: Beweismuster; Rückrichtung „conv(X) ist konvex" (erster Beweisschritt von
  @satz:konvexe-huelle-als-durchschnitt, stimmt); Ringgrenzen 0,380/0,620; A_b mit
  quadratischer Ergänzung, b = 2 mit x = (−2, 1) gibt −3; Kegel: Definition mit t ≥ 0, also
  mit Null, deckt sich mit Widget (Halbstrahl t·A, grün; Verdikt „Spitze des Kegels") und mit
  „konvexer Kegel" in S114; Gegenbeispiele Kreisscheibe und Achsenkreuz richtig;
  0,9Σ + 0,1I = A_{0,9}; Voreinstellungen b = 0, 1, 2 mit kleinerem Eigenwert 1 − b;
  Vereinigung [0,1] ∪ [2,3]; „Im Bild" vor dem Eckensatz; `\N_0` (wie in Kapitel 2).
- S113: Epigraph-Beispiel, Sehne 5 gegen f(1) = 1; Zahlfrage 7 − 4 = 3 = λ(1−λ)(x−y)²;
  Sehnenlücke 1,5 = ¼·dᵀQd (f(1,2) = 6, f(0) = 3, f(0,5; 1) = 3), Verweis auf Schritt 1 des
  Beweises stimmt.
- S114: Hinge mit y ∈ {−1, +1}; 1D-Brücke (y² − [x² + 2x(y−x)] = (y−x)²); E[S] ≤ σ;
  Stützgerade erklärt; „Tal/Kuppe nur an kritischen Punkten".
- S115: Klartext zum Hauptsatz (Gleichung ist die Tangentenungleichung);
  Normalengleichungen; zwei gleiche Spalten (A hat in @beispiel:kleinste-quadrate-und-ridge
  die Spalten (1,2,3), mit y = (1,2,3) ist der Verlust null auf w₁ + w₂ = 1); Doppelmulde
  x⁴ − 3x² − x + 3 wie im Widget, kritische Stellen −1,1309/1,3008, Werte 1,9298/−0,5139,
  f′(−0,16) = −0,056, f′(−0,17) = 0,0003, Differenz 2,44; „Nächstes Kapitel" passt zur
  Gliederung von Kapitel 12.
- Regeln: keine getippten Nummern, keine entfernten IDs, kein neues `.wichtig`, kein „—",
  Gradient bleibt Zeilenvektor (`\bnull^\top`).
- Prüfskripte `11a/11b/11c-*.mjs` und `11c-trennbar.R`: Assertions sind widerlegbar und
  decken die Zahlen des Textes. In `11b-…mjs` zwei Kommentare angepasst (Befunde 4 und 5);
  die Assertions bleiben, sie belegen weiter die Selbsttest-Erklärung bzw. die Aussage in
  Kapitel 12.

## 4. Offen für den Dozenten

1. Notation Kleinste Quadrate: 11.3 und der neue Klartext in 11.5 schreiben ‖Aw − y‖², die
   Listen am Ende von 11.5 (Altbestand) und 11.4 (Hinge) X, β. Nicht vereinheitlicht: Die
   Listen zitieren Statistik-Konvention, das Beispiel die Numerik-Konvention aus Kapitel 7;
   ein Tausch beträfe Altbestand ohne Befund.
2. Verkettungen: Der Prüf-Absatz warnt nur. Die Regel „konvex und monoton wachsend nach
   konvex ist konvex" fehlt im Skript; sie würde erklären, warum exp(x²) konvex ist und
   (x²−1)² nicht. Ein Satz in @satz:operationen-die-konvexitaet-erhalten wäre eine
   inhaltliche Erweiterung, deshalb nicht eingefügt.
3. „Kegel" ist in Prosa definiert, ohne Label; 11.4 („konvexer Kegel") verweist nicht darauf.
4. Das Argument zur Nichtkonvexität neuronaler Netze ist eine Plausibilitätsüberlegung („in
   der Regel schlechter"), kein Beweis; so ist es jetzt auch formuliert.
5. Budget: Das Kapitel steht mit den Rückholungen an der Grenze von +6 %. S115 allein liegt
   bei +9 %, weil dort drei Rückholungen auf die neuen Absätze treffen. Wer kürzen will:
   zuerst der Klartext-Absatz nach dem Hauptsatz (KQ-Halbsatz) oder der Extrempunkt-Halbsatz
   „sinkt sie sogar" in S111.
6. Widget-Wunsch für Phase B: Im Kasten „Drei Landschaften" wären zwei eingezeichnete
   Abstiegsläufe je Tafel die passende Darstellung zur neuen Leitfrage.

## 5. Wortzahlen und Prüfungen

```
S111.mdx                     Haupttext   1750 ->   1864 (6,5 %)   gesamt 2379 -> 2493 (4,8 %)
S112.mdx                     Haupttext   3254 ->   3498 (7,5 %)   gesamt 4628 -> 4883 (5,5 %)
S113.mdx                     Haupttext   2249 ->   2311 (2,8 %)   gesamt 4017 -> 4148 (3,3 %)
S114.mdx                     Haupttext   2479 ->   2593 (4,6 %)   gesamt 5353 -> 5467 (2,1 %)
S115.mdx                     Haupttext   2126 ->   2314 (8,8 %)   gesamt 3247 -> 3489 (7,5 %)
SUe.mdx                      Haupttext    211 ->    211 (0,0 %)   gesamt 211 -> 211 (0,0 %)
SUMME 11-konvexitaet         Haupttext  12069 ->  12791 (6,0 %)   gesamt 19835 -> 20691 (4,3 %)
```

Vor der Gegenprüfung: Haupttext 12541 (+3,9 %). Grenze nach Punkt 7: 12793 (+6 %).

- `npm run typecheck:mdx`: 449 Dateien, keine Meldung.
- `node scripts/gen-numbers.mjs --check`: keine FEHLER-Zeile.
- `npm run test:mdx`: 158/158.
- `npm run verify:numbers`: 146 Prüfskripte erfolgreich.
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße.
- `Rscript scripts/verify/DID12/11c-trennbar.R`: läuft durch (β = 23,57, 22 Iterationen).
