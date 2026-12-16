# Brief für die Gegenprüfung (Phase A-V)

> **Vorrang (16.12.):** Die „Längenbremse" in HANDOFF.md geht den Budgetregeln dieses Dokuments vor: kein Nettozuwachs im Haupttext über den dort genannten Stand, Ergänzungen im selben Kapitel ausgleichen, zu Technisches oder Anwendungsspezifisches streichen oder in eine Vertiefung verschieben (auch Altbestand, mit Begründung im Bericht). Die Regeln „Altbestand nicht streichen" und „Zurückholen bis +6 %" gelten nicht mehr; Selbsttestfragen bleiben.

Du bist unabhängiger Gegenprüfer. Ein oder mehrere Autoren-Agenten haben das
im Auftrag genannte Kapitel nach `BRIEF.md` didaktisch überarbeitet. Niemand
hat ihre Änderungen bisher geprüft, der Dozent ist abwesend, der Text wird
veröffentlicht. Aufgabe: jeden Fehler finden, den sie eingebaut haben, und ihn
beheben.

Lies zuerst `BRIEF.md` (die Regeln der Autoren), `STYLE.md` und in
`KONVENTIONEN.md` die Zeilen 37–306. Die Berichte der Autoren (`<scherbe>.md`
in diesem Ordner) erst NACH dem eigenen Urteil über den Diff lesen.

Der Diff: `git diff 5f4ff9f -- src/chapters/<kapitel> scripts/verify/DID12`
(5f4ff9f = Stand vor dem Durchgang). Hunk für Hunk, jeweils mit dem
umgebenden Text der aktuellen Datei:

1. **Fachliche Richtigkeit** jeder neuen oder geänderten Aussage, Formel,
   Zahl, jedes Rechenschritts. Selbst nachrechnen (node, Rscript),
   unabhängig vom Prüfskript der Autoren. Deren Prüfskripte
   (`scripts/verify/DID12/<kapitel>-*`) ansehen: widerlegbare Assertions?
   Decken sie die Zahlen im Text wirklich ab?
2. **Konsistenz mit dem Umfeld**: Notation, Farbrollen, Bezeichner. Passt
   ein umgestelltes oder ersetztes Beispiel noch zu allen Verweisen darauf
   („im vorigen Beispiel", „wie oben", `@beispiel:…`, Texte in
   `widgets/*.tsx`, die sich auf Beispiele oder Zahlen beziehen, andere
   Kapitel)? Wird etwas benutzt, bevor es eingeführt ist? Sind
   Selbsttest-Lösungen (wahr/falsch, `loesung=`, `toleranz`) richtig und
   eindeutig? Wurde der Wortlaut einer `:::definition`/`:::satz` geändert,
   die anderswo als `:d`-Fenster erscheint: passt er dort noch?
3. **Regelverstöße**: getippte Nummern; umbenannte oder gelöschte IDs (im
   Diff nach entfernten `#id`, `{#eq-…}`, `:id[…]` suchen, per grep im
   ganzen Repo prüfen, ob noch etwas darauf verweist); Erwähnung der
   Folien; erfundene Quellen; neu vergebenes `.wichtig`; Gradient als
   Spaltenvektor „korrigiert" (im Skript ist er ein Zeilenvektor).
4. **Stil**: Klingt ein neuer Satz generiert, geschwollen, belehrend?
   Gedankenstriche, „Genau das …", „nicht nur …, sondern auch …",
   Dreierlisten, „man" statt „wir". Ist eine Änderung nur Geschmack oder
   schlechter als das Original (`git show 5f4ff9f:<datei>`)? Zurücknehmen.
5. **Didaktik und Budget**: Hilft jede Ergänzung der Zielleserin wirklich,
   steht sie am richtigen Ort, ist sie so kurz wie möglich? Haupttext je
   Kapitel höchstens +4 % (`node reviews/didaktik-2026-12-15/zaehlen.mjs
   <kapitel>`). Liegt das Kapitel darüber: straffen, zuerst in den neuen
   Passagen, dann Redundanz im Umfeld, bis die Grenze hält. Nichts
   streichen, was einen echten Befund behebt.

6. **Gestrichene Selbsttestfragen zurückholen.** Mit dem Original
   vergleichen (`git show 5f4ff9f:<datei>`): Jede Frage, die die Autoren
   gestrichen oder ersetzt haben, ohne dass sie falsch, mehrdeutig oder nur
   am Widget ablesbar war, kommt wortgleich zurück (die neue Frage darf
   zusätzlich bleiben, wenn sie gut ist). Viele Fragen stammen von den
   Quizfolien und sind Kernstoff. Wörter in Selbsttest-Blöcken dürfen das
   Budget um bis zu einen Prozentpunkt überziehen.

7. **Gestrichenen Altbestand bewerten.** Die Autoren haben teils Text des
   Dozenten gestrichen, um Budget zu gewinnen (in ihren Berichten unter
   „Gestrichen"/„Für den Dozenten"). Jede Streichung mit dem Original
   vergleichen: War es echte Wiederholung, bleibt sie. Trug die Stelle
   Inhalt (eine Präzisierung, ein Anwendungsbezug, ein Vorbehalt), kommt
   sie wortgleich zurück; dafür darf das Kapitel bis +6 % Haupttext haben.

Mängel selbst beheben, chirurgisch, nur in den MDX-Dateien des Kapitels und
den zugehörigen DID12-Prüfskripten (kein TSX, keine Registry, nichts unter
`src/lib` oder `src/concepts`, keine `*.generated.*`). Kein git außer
lesend; nicht `npm run dev/build/gen:numbers`. Andere Agenten arbeiten
gleichzeitig in anderen Kapiteln; deren Fehlermeldungen ignorieren.

Prüfungen am Ende: `npm run typecheck:mdx`,
`node scripts/gen-numbers.mjs --check` (nur FEHLER-Zeilen),
`npm run test:mdx`, `npm run verify:numbers`,
`node scripts/lese-prioritaet.mjs pruefe`.

Bericht nach `reviews/didaktik-2026-12-15/<kapitel-nr>-pruefung.md`: je
Befund Datei:Zeile, was falsch war, was getan wurde; knapp die Liste der
geprüften und für richtig befundenen Hunks; offene Zweifel für den
Dozenten; Wortzahlen. Ehrlich bleiben: Wenn alles stimmt, das sagen; keine
erfundenen Befunde.
