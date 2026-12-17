# HANDOFF: Didaktik-Durchgang 2026-12-15

Stand wird nach jedem abgeschlossenen Schritt aktualisiert. Wer hier
weitermacht: diese Datei lesen, dann `BRIEF.md`, dann beim ersten Posten mit
Status „offen" weitermachen.

- Branch: `claude/festive-allen-y8kkxk` (alles gepusht, was hier als „fertig" steht)
- Ausgangs-Commit: `5f4ff9f` (Wortzahlen dagegen: `node reviews/didaktik-2026-12-15/zaehlen.mjs`)
- Auftrag: Fehler und Stolperstellen finden, Didaktik von Text, Beispielen und
  Widgets auf Lehrbuchniveau heben; Zielleserin 2./3. Semester mit je EINER
  Vorlesung LinAlg und Analysis. Dozent ist abwesend, es wird autonom gearbeitet.
- Die Foliensätze und alten Klausuren liegen in dieser Umgebung NICHT vor.
  Deshalb bleibt die Kern/Vertiefung-Einteilung unangetastet.

## Ablauf

**Phase A (Text und Beispiele, nur MDX).** Je Scherbe (siehe Tabelle) ein
Agent nach `BRIEF.md`: Befundliste, Edits, Bericht `<scherbe>.md` in diesem
Ordner. Danach vom Orchestrator: Prüfungen (`npm run build`,
`npm run verify:numbers`, `node scripts/lese-prioritaet.mjs pruefe`), Commit
„Didaktik Kap. N: …", Push.

**Phase A-V (Gegenprüfung).** Je Kapitel ein unabhängiger Prüfer, der den Diff
des Kapitels gegen `5f4ff9f` Zeile für Zeile auf Fachfehler, erfundene
Inhalte, Stilbrüche und Regelverstöße prüft, Zahlen nachrechnet und Mängel
selbst behebt. Bericht `<kapitel>-pruefung.md`. Eigener Commit.

**Phase B (Widgets, TSX + Browser).** Je Kapitel ein Agent, der die
„Widget-Befunde für Phase B" aus den Scherbenberichten abarbeitet, jedes
geänderte Widget im Browser (Playwright, 1300 px und 390 px, mit Interaktion)
prüft. Dev-Server je Agent auf eigenem Port; höchstens 3–4 gleichzeitig.

**Phase C (Konzept-Pop-ups).** `src/concepts/*.mdx` gegen dieselbe Leserin
prüfen, dazu die in Phase A gemeldeten Pop-up-Befunde.

**Phase D (Abschluss).** Kapitelübergreifende Konsistenz (Notation,
Vorwärtsverweise zwischen Kapiteln), offene „Für den Dozenten"-Punkte in
`ZUSAMMENFASSUNG.md` sammeln, `npm run build`, PDF-Bau nur falls verlangt.

## Scherben Phase A

| Scherbe | Dateien | A (Text) | A-V (Prüfung) |
| --- | --- | --- | --- |
| 01-02 | 01-intro/*, 02-algos/* | fertig (57ba29f) | vom Orchestrator gegengelesen |
| 03 | 03-matrix-spur-norm/* | fertig | fertig (03-pruefung.md) |
| 04 | 04-fehler/* | fertig | fertig (04-05-pruefung.md) |
| 05 | 05-lgs/* | fertig | fertig (04-05-pruefung.md) |
| 06a | 06-svd S61–S62 | fertig | fertig (06-pruefung.md) |
| 06b | 06-svd S63–S65, SUe | fertig | |
| 07a | 07-kq S71–S73 | fertig | fertig (07-pruefung.md) |
| 07b | 07-kq S74–S76, SUe | fertig | |
| 08a | 08-la-misc S81–S82 | fertig | fertig (08-pruefung.md) |
| 08b | 08-la-misc S83–S85, SUe | fertig | |
| 09a | 09-tensoren S91–S93 | fertig | fertig (09-pruefung.md) |
| 09b | 09-tensoren S94–S95 | fertig | |
| 10a | 10-diff S101–S103 | fertig | fertig (10-pruefung-teil1.md, -teil2.md) |
| 10b | 10-diff S104–S105 | fertig | |
| 10c | 10-diff S106–S107 | fertig | |
| 10d | 10-diff S108–S109, SUe | fertig | |
| 11a | 11-konvex S111–S112 | fertig | fertig (11-pruefung.md; 15 Streichungen zurückgeholt, Haupttext +6,0 %) |
| 11b | 11-konvex S113–S114 | fertig | |
| 11c | 11-konvex S115, SUe | fertig | |
| 12a | 12-optim S121–S122 | fertig | abgebrochen (Limit), neu starten |
| 12b | 12-optim S123 | fertig | |
| 12c | 12-optim S124 | fertig | |
| 12d | 12-optim S125–S126, SUe | fertig | |
| 13a | 13-fa S131–S133 | fertig | offen |
| 13b | 13-fa S134–S135 | abgebrochen (Limit), Teilstand ungeprüft; Bericht 13b.md angefangen | |
| 13c | 13-fa S136–S137 | abgebrochen (Limit), Teilstand ungeprüft; Bericht 13c.md angefangen | |
| 13d | 13-fa S138–S139, SUe | abgebrochen (Limit), Teilstand ungeprüft; Bericht 13d.md angefangen | |

Phase B, C, D: offen.

## Protokoll

- 2026-12-15: Brief, Zählskript, Handoff angelegt. Ausgangsstand: `npm run build`
  grün, 124 Prüfskripte grün, lese-prioritaet ohne Verstöße.

## Wiederaufnahme nach Abbruch

1. `git status` und `git log --oneline | head`: Uncommittete Änderungen in
   `src/chapters/<kap>/` stammen von einem unterbrochenen Agenten. Wenn zur
   Scherbe ein Bericht in diesem Ordner liegt, war der Agent (fast) fertig:
   Prüfungen laufen lassen und committen. Sonst Diff ansehen; brauchbar →
   prüfen und committen, sonst `git checkout -- <dateien>` und Scherbe neu.
2. `npm ci` (frischer Container), dann `npm run build` als Ausgangsprüfung.
3. Nächste Scherbe mit Status „offen" starten (Auftragstext: siehe
   „Agenten-Auftrag" unten).

## Agenten-Auftrag (Vorlage Phase A)

> Du arbeitest am öffentlichen deutschsprachigen Vorlesungsskript in
> /home/user/fmm-skript. Lies zuerst vollständig
> reviews/didaktik-2026-12-15/BRIEF.md und befolge ihn. Deine Scherbe: <X>,
> Dateien: <…> (nur diese bearbeiten). Bericht nach
> reviews/didaktik-2026-12-15/<X>.md. Antworte am Ende mit einer
> Kurzfassung: wichtigste Befunde, was geändert wurde, was offen ist,
> Ergebnis der Prüfungen.
- 2026-12-15 ~14:20 UTC: Nutzungslimit hat alle laufenden Agenten abgebrochen.
  Stand beim Abbruch: Phase A fertig für 01-02, 03, 04, 05, 06a/b, 07a/b.
  Mitten in der Arbeit (Teil-Edits committet, UNGEPRÜFT, Bericht teils
  unvollständig): 08a, 08b, 09a, 09b; kaum begonnen: 10a, 10b, 10c.
  Gegenprüfungen 03, 04-05, 06, 07 abgebrochen (03 und 04-05 hatten schon
  Edits gemacht; 04-05-pruefung.md liegt teilweise vor). Kap. 8 liegt beim
  Haupttext bei +7,1 % (über Budget, muss der Prüfer straffen).
  Nach dem Reset werden die abgebrochenen Agenten fortgesetzt, mit
  höchstens ~5 gleichzeitig.
- Regel seit ~15:00 UTC (BRIEF §3, PRUEF-BRIEF Punkt 6): Selbsttestfragen
  werden nicht fürs Budget gestrichen. Scherben 06–09 liefen noch ohne diese
  Regel; die Prüfer holen dort gestrichene Fragen zurück (06: Frage zu
  diag(2,5; 2,5) in S64 vom Orchestrator wieder eingesetzt; S61-Frage zum
  Spektralsatz blieb gestrichen, reine Wiedergabe).
- 2026-12-15 ~17:50 UTC: Nutzungslimit zum zweiten Mal erreicht (Reset 19:20 UTC).
  Phase A + Gegenprüfung fertig für Kap. 1–9. Kap. 10: 10a, 10b, 10c fertig,
  10d (S108–S109) mitten in den Edits abgebrochen. Kap. 11: 11a, 11b, 11c
  abgebrochen (11a hatte gerade die Befundliste geschrieben). Kap. 12: 12a,
  12b abgebrochen (kaum begonnen); 12c, 12d und Kap. 13 nicht gestartet.
  Gegenprüfung Kap. 10 steht aus. Auftrag an den Prüfer von Kap. 10 zusätzlich:
  Namenstausch f∘g (10.3) gegen g∘f (10.6) vereinheitlichen oder überbrücken;
  die in 10b (Σ(ρ)-Rechnung) und 10c (Konvexität der Quadratsumme) aus
  Budgetgründen ausgelagerten bzw. weggelassenen Stücke bewerten.
  Nächste Schritte nach dem Reset: abgebrochene Agenten fortsetzen (IDs gibt
  es nur in der laufenden Sitzung; in einer neuen Sitzung die Scherbe mit der
  Vorlage unten neu starten, vorhandene Teil-Edits per
  `git diff 5f4ff9f -- <datei>` ansehen lassen), dann 12c, 12d, 13a–13d,
  Gegenprüfungen 10–13, danach Phase B–D.

- 2026-12-15, später Abend: Kap. 10 und 11 gegengeprüft und gepusht. 12c fertig. Laufend: 12d, 13a–13d
  (Autoren) sowie zwei Streichungsprüfungen für Kap. 02–06 und 07–10 (Berichte
  `streichungen-02-06.md`, `streichungen-07-10.md`; holen budgetbedingt gestrichenen Altbestand zurück,
  Haupttext darf dafür bis +6 % wachsen). Danach: Gegenprüfung Kap. 12 und 13, voller `npm run build`,
  dann Phasen B–D.

## PAUSE seit 2026-12-15, 20:40 UTC (auf Wunsch des Dozenten)

Der Durchgang ist vertagt und soll über die Weihnachtsfeiertage weiterlaufen. Drittes Limit des Tages
um ca. 20:25 UTC; danach wurde nichts mehr gestartet.

**Neue Vorgaben des Dozenten für die Fortsetzung (verbindlich):**
- Kleiner Schwarm: höchstens ZWEI Agenten gleichzeitig. Es eilt nicht; das Kontingent soll für andere
  Projekte reichen.
- Für die leichteren Aufgaben Opus-Agenten verwenden (Agent-Tool, `model: "opus"`):
  Streichungsprüfungen, Pop-ups (Phase C), Sammeln der „Für den Dozenten"-Punkte, Handoff-Pflege,
  mechanische Konsistenzprüfungen. Autorenarbeit an Fachtext, Gegenprüfungen mit Nachrechnen und
  Widgets (Phase B) bleiben beim stärkeren Modell.

**Stand:**
- Kap. 1–11: überarbeitet und gegengeprüft; Streichungsprüfung Kap. 02–06 erledigt.
- Kap. 12: alle vier Scherben fertig (12a–12d), Gegenprüfung abgebrochen (kein Bericht
  `12-pruefung.md`; evtl. einzelne Edits des Prüfers in S121–S126 im Commit-Stand, ungeprüft).
- Kap. 13: 13a fertig; 13b, 13c, 13d mitten in den Edits abgebrochen (Befundlisten stehen in
  `13b.md`, `13c.md`, `13d.md`; Dateien S134–S139 können halbfertige Edits enthalten).
- Streichungsprüfung Kap. 07–10: abgebrochen, kein Bericht `streichungen-07-10.md`.
- Nicht begonnen: voller `npm run build` (seit dem Ausgangsstand nicht gelaufen), Browser-Prüfung,
  Phase B (Widgets), Phase C (Pop-ups), Phase D (Konsistenz, `ZUSAMMENFASSUNG.md`).

**Reihenfolge beim Wiedereinstieg** (Agent-IDs der alten Sitzung sind dann ungültig; Agenten neu
starten und auf die angefangenen Berichte und `git diff 5f4ff9f -- <datei>` verweisen):
1. 13b, 13c, 13d fertigstellen (je ein Agent; erst Bericht und Diff lesen, dann weiterarbeiten).
2. Gegenprüfung Kap. 12, danach Gegenprüfung Kap. 13 (PRUEF-BRIEF.md, Punkte 6/7 betonen).
3. Streichungsprüfung Kap. 07–10 (Opus).
4. `npm run gen:numbers`, alle Prüfungen, voller `npm run build`.
5. Phase B, C, D wie oben beschrieben.

## WIEDERAUFNAHME 16.12.2026 (Dozent: „mostly OPUS not Fable", Schwarm klein halten)

- PR #11 (Phase E, Abbildungen) ist in diesen Branch gemergt und lokal nachgezogen (`64a8e62`).
- Ab jetzt: **alle Agenten mit `model: "opus"`**, auch Autoren und Prüfer; höchstens **fünf**
  gleichzeitig (Dozent, 16.12., später am Tag; vorher zwei).
- Fertig: 13b (`c1acc0f`), 13c (`4e59bcf`), Entscheidungen des Dozenten zu Kap. 13 (`b420d6f`),
  13d (im Zwischenstand `60f99fe`; Bericht `13d.md`), Gegenprüfung Kap. 12 (im Zwischenstand `caecf62`;
  `12-pruefung.md`: keine Fachfehler; ohne Bildunterschriften +4,2 %, Deckel gehalten, +2 % nicht erreicht),
  Straffungsprüfung 07–10 (`28a70f3`; ohne Bildunterschr.: 07 +5,6 %, 08 −0,7 %, 09 +1,6 %, 10 +4,5 %),
  Phase C Pop-ups (`6d8f506`; 7 neue Pop-ups, Einhängestellen in `C-popups.md` §3),
  Gegenprüfung Kap. 13 (`e409bfb`; keine Fachfehler; +2,5 %, ohne Bildunterschr. +0,7 %),
  `ZUSAMMENFASSUNG.md` (`355de7a`; 53 offene Entscheidungen, Arbeitsliste Phase D), Phase B Kap. 13
  (`37a2e5e`), R-Skripte in `verify:numbers` (`2d2b901`), Phase B Kap. 11–12 (`e6db7cf`), Phase B Kap. 01–06 (`89072c8`), Phase B Kap. 07–10 (`27a0e73`).
- Phase D Teil 1 fertig (`6d9dbbf`). Entscheidungen des Dozenten zu allen 55 Punkten: `ZUSAMMENFASSUNG.md` §6
  (`d695a94`; Abweichungen von den Empfehlungen: 37 b „generalisiert" überall, 50 a).
- Fertig: Phase D Teil 2 (`9165b90`), Entscheidungen Kap. 01–06 (im Zwischenstand `4414c20`;
  `D-entscheidungen-01-06.md`).
- Fertig: Entscheidungen Kap. 07–09 (`4e5711b`), Kap. 10 (letzter Entscheidungs-Commit), Straffung 11/12
  (`7807fdb`), Straffung 03/05/06 (`6f9ef4d`). Alle Phasen A–E abgeschlossen.
- Abschlussprüfung (16.12. spät): `gen:numbers` unverändert, `gen:figures --check` ok, tsc ok,
  `typecheck:mdx` 458 Dateien ok, `gen-numbers --check` ohne FEHLER, `test:mdx` ok, `verify:numbers`
  168 Skripte ok (inkl. R), `lese-prioritaet` ok, `lint:numbers` ok, `npm run build` ok.
  Browser (vite preview, alle 13 Kapitel durchgescrollt, 1300 und 390 px): keine Seiten-/Konsolenfehler,
  kein horizontaler Überlauf.
- Haupttext ohne Bildunterschriften (`zaehlen.mjs <kap> --ohne-abb`, Regel 8) gegen `5f4ff9f`: 01 +0,4 %,
  02 +1,9 %, 03 +1,8 %, 04 +0,2 %, 05 +2,0 %, 06 +1,7 %, 07 +1,2 %, 08 −0,9 %, 09 +1,5 %, 10 +1,2 %,
  11 +1,9 %, 12 +1,9 %, 13 +0,1 %; zusammen 148 118 → 149 824 (+1,1 %). Ziel ≤ +2 % je Kapitel erreicht.
- Offen für den Dozenten: Selbsttestfragen 10.3/10.6 fragen nach der g∘f-Umstellung fast dasselbe
  (`D-entscheidungen-10.md`); ν sieht in der Widget-Schrift wie v aus (`D-entscheidungen-11-13.md`).
- PR #10: Beschreibung aktualisiert, aus dem Entwurfsstatus genommen (16.12. spät).
- Fable-Review fertig (`FABLE-REVIEW.md`, 17.12.): kein Fachfehler von Gewicht, kein Bruch; Befunde 1 (Pop-up
  diagonalisierbar: „reelle" Eigenwerte) und 3 (Kommentar S123Armijo) behoben; Befund 2 (Rahmensatz zum
  LU-Stepper mit Pivotierung) nach OK des Dozenten ergänzt (S53, längenneutral bis auf +11 Wörter, Kap. 05 +2,0 %).
  Danach: Befunde dem Dozenten vorlegen; Korrekturen erst nach seinem OK.

## Phase E (neu, Wunsch des Dozenten vom 15.12.): Randabbildungen im ganzen Skript

**Stand: ERLEDIGT (16.12.2026, PR #11 in diesen Branch gemergt).** 64 statische Abbildungen in
Kap. 3–13, vom Dozenten in zwei Runden abgenommen (Abnahmeseite mit Urteil und Kommentar je Bild).
Werkzeug und Regeln: `KONVENTIONEN.md`, Abschnitt „Statische Abbildungen" (`:::abbildung{bild=…}`,
Verweis `@abb:…` → „Abb. N", 3D nach den Regeln der Erklärvideos). Inventar und Auswahl:
`reviews/randbilder-2026-12-16/`; dort liegen auch die nicht umgesetzten Vorschläge als Vorrat für
eine spätere Runde. Jede Zahl im Bild ist in `scripts/verify/FIG/*.mjs` nachgerechnet. Der Plan
unten ist damit überholt und bleibt nur zur Dokumentation stehen.

**Auftrag:** Neben dem Fließtext sollen durchgehend kleine Abbildungen am Rand stehen, die das zeigen,
wovon der Text gerade spricht. Vor allem Beispiele brauchen nach Möglichkeit ein gutes Bild. Das ist
die nächste Iteration nach den Phasen A–D, kein Teil des laufenden Textdurchgangs.

**Die beiden Musterstellen des Dozenten (Screenshots):**
1. `11-konvexitaet/S111.mdx`, Einleitung, Absatz „Der Begriff hat zwei eng verwandte Ausprägungen …":
   daneben gehört ein Bild der Konvexkombination (Strecke zwischen zwei Punkten, Gewichte λ und 1−λ,
   gegen eine beliebige Linearkombination) und eines der Sehne über dem Graphen (Gleichheit bei linearer
   Funktion, „≤" bei konvexer).
2. `10-differentialrechnung/S107.mdx`, Beispiel „Gradient und Hesse-Matrix einer kubischen Funktion"
   (f = x₁³/3 − x₁ + x₂²): daneben gehört ein Höhenlinienbild mit den beiden kritischen Punkten
   (1, 0) Minimum und (−1, 0) Sattel und den beiden Probeschritten aus dem Text.

**Ausgangslage:** Das Skript hat bisher keinen Baustein für Randabbildungen (keine `:::rand…`-Direktive;
Bilder gibt es nur als Widgets in `:::interaktiv`). Der Textblock ist schmal, rechts ist bei breitem
Fenster Platz (siehe Screenshots).

**Vorgehen (Vorschlag, mit dem Dozenten abzustimmen, bevor in die Breite gearbeitet wird):**
1. Baustein entwerfen: Direktive (Arbeitsname `:::randbild`) mit statischem, im Code erzeugtem SVG
   (keine Rasterbilder), Farben aus der Palette der Farbmakros, gleiche Bezeichner wie im Text,
   Bildunterschrift in einem Satz, hell und dunkel. Breites Fenster: im Rand neben dem Absatz. Schmal
   (390 px): eingerückt zwischen den Absätzen oder einklappbar. In KONVENTIONEN.md dokumentieren;
   Skill `explorable-widgets` für die Bildgestaltung heranziehen.
2. Pilot an den beiden Musterstellen und zwei bis drei weiteren Beispielen, im Browser bei 1300 und
   390 px prüfen, dem Dozenten zeigen. Erst nach seinem Einverständnis weiter.
3. Inventar: je Kapitel alle `:::beispiel` (165 im Skript) und die einleitenden Begriffsabsätze
   durchgehen; Liste „Bild sinnvoll: ja/nein, was es zeigt" nach `reviews/…/randbilder-<kap>.md`.
   Kein Bild, wo ein Widget direkt daneben dasselbe zeigt oder wo es nichts Geometrisches zu zeigen gibt.
4. Umsetzung kapitelweise, höchstens zwei Agenten gleichzeitig; jede Zahl im Bild aus dem Text oder
   einem Prüfskript, nicht geschätzt.

## Längenbremse (Vorgabe des Dozenten vom 16.12., geht allen älteren Budgetregeln vor)

Das Skript ist schon sehr umfangreich. Ab jetzt gilt: **kein weiterer Zuwachs im Haupttext, wenn er
nicht wirklich nötig ist.** Kürzen ist an dieser Stelle so viel wert wie Ergänzen. Material, das zu
tief in technische Einzelheiten oder in einzelne Anwendungen geht, soll gestrichen oder zumindest in
eine `:::vertiefung` verschoben werden.

**Stand bei Einführung der Regel** (Haupttext gegenüber Basis `5f4ff9f`, `zaehlen.mjs`): Kap. 01 +0,4 %,
02 +2,2 %, 03 +4,2 %, 04 +4,3 %, 05 +4,5 %, 06 +5,7 %, 07 +8,2 %, 08 +5,4 %, 09 +5,9 %, 10 +5,3 %,
11 +6,0 %, 12 +4,3 %, 13 +3,9 %; zusammen 148 118 → 155 433 Wörter (+4,9 %).

**Regeln für alle weiteren Schritte (Autoren, Prüfer, Phasen B–E):**
1. Deckel je Kapitel: Der Haupttext wächst nicht über den Stand oben hinaus. Jede Ergänzung wird im
   selben Kapitel durch eine Streichung oder eine Verschiebung in eine Vertiefung ausgeglichen.
2. Ziel der Schlussrunde (Phase D): Haupttext je Kapitel höchstens **+2 %** gegenüber `5f4ff9f`, lieber
   darunter. Kap. 07 (+8,2 %), 11, 09 und 06 zuerst.
3. Was zuerst geht oder in eine Vertiefung wandert: technische Feinheiten ohne Folgen für das, was
   danach kommt; Aufzählungen von Anwendungen und Ausblicke auf Spezialverfahren; zweite und dritte
   Beispiele zum selben Punkt; Wiederholungen zwischen Kapiteln (z. B. Newton-Herleitung in 10.8 und
   12.4). Das gilt für neuen Text des Durchgangs UND für Altbestand.
4. Was bleibt: Definitionen, Sätze, das eine tragende Beispiel je Begriff, Selbsttestfragen,
   fachliche Korrekturen. IDs und Labels werden nie gelöscht oder umbenannt; wird ein Block verschoben,
   bleibt sein Label, und alle Verweise darauf werden geprüft.
5. Die ältere Regel „Altbestand nicht streichen, Zurückholen bis +6 %" ist damit aufgehoben. Sie
   richtete sich gegen wahlloses Streichen, um Platz für Neues zu schaffen; das bleibt falsch.
   Gestrichen wird nach Punkt 3, mit Begründung.
6. Die ausstehende „Streichungsprüfung Kap. 07–10" wird zur **Straffungsprüfung**: nichts mehr
   standardmäßig zurückholen, sondern je Stelle entscheiden (Haupttext / Vertiefung / weg). Die in
   Kap. 02–06 und 11 zurückgeholten Stellen (`streichungen-02-06.md`, `11-pruefung.md` §2) werden in
   Phase D nach demselben Maßstab noch einmal angesehen; viele davon (Dirichlet, KL-Divergenz, Probit,
   vollständiger Skalarproduktraum) sind Kandidaten für eine Vertiefung.
7. Jede Streichung oder Verschiebung von Altbestand steht wörtlich im Bericht (Datei, Stelle, Grund),
   damit der Dozent sie einzeln zurücknehmen kann. Im Zweifel verschieben statt löschen.
8. Phase E (Randabbildungen) ist von der Längenbremse ausgenommen (Dozent, 16.12.): Die Bilder sind
   Zusatz neben dem Text. Dafür wird kein Text gestrichen, und Bildunterschriften zählen nicht zum
   Haupttext. Unterschriften trotzdem kurz halten (ein Satz).

**Prüfung:** nach jedem Schritt `node reviews/didaktik-2026-12-15/zaehlen.mjs <kapitelordner>`; ein
Schritt, der den Deckel aus Punkt 1 reißt, wird nicht committet, sondern erst ausgeglichen. Die
Zahlen je Kapitel gehören in jeden Bericht und am Ende in die Beschreibung des Pull Requests.
