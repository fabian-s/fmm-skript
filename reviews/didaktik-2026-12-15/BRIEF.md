# Didaktik-Durchgang 2026-12-15: Brief für alle Agenten

> **Vorrang (16.12.):** Die „Längenbremse" in HANDOFF.md geht den Budgetregeln dieses Dokuments vor: kein Nettozuwachs im Haupttext über den dort genannten Stand, Ergänzungen im selben Kapitel ausgleichen, zu Technisches oder Anwendungsspezifisches streichen oder in eine Vertiefung verschieben (auch Altbestand, mit Begründung im Bericht). Die Regeln „Altbestand nicht streichen" und „Zurückholen bis +6 %" gelten nicht mehr; Selbsttestfragen bleiben.

Auftrag des Dozenten (wörtlich): „another pass over the text of this script to
find defects, confusions and most importantly IMPROVE didactical quality of both
text and examples and widgets. Goal is to get this to something that achieves
the quality of the best English-language textbooks on these topics, suitable for
freshmen/sophomore undergrads who JUST picked up 1-semester courses on lin alg
and calculus."

Die früheren Durchgänge haben gekürzt, entschlackt und die Widgets technisch
repariert. Dieser Durchgang fragt etwas anderes: **Versteht die Zielleserin den
Text beim ersten Lesen, und lernt sie daraus so gut wie aus Strang, Trefethen &
Bau, Boyd & Vandenberghe (VMLS), Heath oder Deisenroth et al. (MML)?**

Vor der Arbeit lesen: `STYLE.md` (ganz), in `KONVENTIONEN.md` die Abschnitte
„Technik", „Nummerierung und Verweise", „Lese-Priorität", „Begriffe des
Skripts" (Zeilen 37–306) und den Bauauftrag des eigenen Kapitels (Farbrollen!).
Dieser Brief geht älteren Aufträgen vor, wo er abweicht.

## 1. Die Leserin

Zweites/drittes Semester BSc Statistik. Sie hat **je eine einsemestrige
Vorlesung** Lineare Algebra und Analysis hinter sich, gerade eben, und wenig
davon sitzt fest.

- Sicher: Vektoren, Matrizen, Matrixprodukt, LGS und Gauß von Hand, Ableitung
  und Integral in EINER Variablen, Folgen und Grenzwerte, Summenzeichen.
- Gesehen, wackelig: Rang, Kern, Bild, Basis, Determinante, Eigenwerte,
  Skalarprodukt/Orthogonalität, Taylor in 1D, Induktion, ε-δ.
- NICHT vorausgesetzt: mehrdimensionale Analysis (partielle Ableitung, Gradient
  kommen erst in Kapitel 10), Numerik, Normen jenseits der euklidischen,
  Singulärwerte, positive Definitheit, komplexe Zahlen jenseits „i² = −1",
  Maßtheorie, lineare Modelle jenseits der einfachen Regression aus der
  Einführungsstatistik. Statistikbegriffe (Erwartungswert, Varianz, Kovarianz,
  Likelihood) kennt sie aus Statistik I/II nur als Formeln.
- Sie liest allein, ohne Dozent. Wo sie hängen bleibt, hilft ihr niemand.

Vorwissen wird über Pop-ups aufgefrischt (`:k[Text]{#concept-id}`, Module in
`src/concepts/`). Kursbegriffe aus früheren Kapiteln über `:d[…]{#id}` oder
`@definition:…`. Bevor ihr „wird nie eingeführt" meldet: `grep -rn` über
`src/chapters` und `ls src/concepts`.

## 2. Wonach wir suchen (Prüfliste, in dieser Reihenfolge der Wichtigkeit)

**A. Fehler.** Falsche Aussagen, falsche Zahlen, Voraussetzungen, die fehlen,
Beweisschritte, die nicht folgen, Vorzeichen/Indizes/Dimensionen, die nicht
passen, Beispiele, deren Rechnung nicht stimmt, Selbsttest-Antworten, die
falsch oder mehrdeutig sind, Text und Widget, die einander widersprechen.
Jede Zahl, an der ihr zweifelt, **nachrechnen** (node, `Rscript`), nicht
abschätzen.

**B. Stolperstellen (confusions).** Lest jeden Abschnitt einmal so, wie die
Leserin ihn liest, und notiert jede Stelle, an der sie hängen bleibt:

1. Begriff oder Symbol benutzt, bevor es erklärt ist (auch: erst zwei
   Abschnitte später definiert; nur im Pop-up, aber ohne Link; Notation
   wechselt stillschweigend, z. B. $\bx$/$x$, $n$/$p$, Zeile/Spalte).
2. Schritt übersprungen, den sie nicht selbst füllen kann („man sieht
   leicht", „offensichtlich", eine Umformung über zwei Zeilen hinweg, eine
   Ungleichung ohne Namen).
3. Aussage ohne Dimensionen/Definitionsbereich: Welche Größe hat die Matrix,
   was ist Skalar, was Vektor?
4. Zwei Lesarten möglich; Pronomen ohne klaren Bezug; „dies", „das" über
   einen Absatz hinweg.
5. Satz, der richtig ist, aber nur für jemanden, der es schon weiß
   (Experten-Kurzschrift, Fachjargon im Vorübergehen, englischer Begriff
   ohne Erklärung).
6. Voraussetzung eines Satzes ohne Wort dazu, wozu sie da ist und was ohne
   sie schiefgeht.
7. Rückverweis auf etwas, das über 10 Seiten zurückliegt, ohne Halbsatz
   Erinnerung.

**C. Didaktik.** Der Maßstab der guten Lehrbücher, konkret:

1. **Problem vor Begriff.** Jeder Abschnitt und jede Definition beginnt mit
   der Frage, die sie beantwortet, am besten an einem kleinen konkreten Fall.
   Fehlt das: zwei, drei Sätze davor, keine halbe Seite.
2. **Jede Definition bekommt sofort ein kleinstes nichttriviales Beispiel**
   (2×2, drei Datenpunkte, von Hand nachrechenbar) und, wo der Begriff eine
   Grenze zieht, ein Gegenbeispiel. Jeder Satz bekommt einen Satz Klartext:
   Was sagt er, wozu brauchen wir ihn?
3. **Beispiele tragen die Erklärung.** Ein gutes Beispiel ist klein, hat
   „schöne" Zahlen, zeigt genau EINEN Punkt und wird vollständig gerechnet.
   Schlechte Beispiele: zu groß, um sie nachzurechnen; Sonderfall, der den
   Punkt verdeckt (Diagonalmatrix, wo es um Nichtdiagonales geht); nur
   Ergebnis ohne Weg; dasselbe Beispiel wie die Definition nur mit Zahlen.
   Ersetzt schwache Beispiele durch bessere, statt weitere danebenzustellen.
   Ein durchlaufendes Beispiel über einen Abschnitt hinweg ist besser als
   fünf unverbundene.
4. **Bild/Geometrie vor Algebra**, wo es eines gibt (Projektion, Ellipse,
   Höhenlinien, Tangente). Steht die Anschauung erst nach dem Beweis:
   umstellen.
5. **Warum sollte eine Statistikerin das wissen wollen?** Jeder Abschnitt
   hat mindestens einen konkreten Bezug (Regression, Kovarianzmatrix, MLE,
   Glättung, `lm()`/`qr()`/`chol()`/`optim()` in R) – einen Halbsatz, kein
   Exkurs. Vorhandene Bezüge prüfen: stimmen sie, sind sie für die Leserin
   verständlich?
6. **Typische Irrtümer benennen**, wo es sie gibt (κ ist keine Eigenschaft
   des Algorithmus; $\bA^{-1}$ rechnet man nicht aus; Gradient = 0 heißt
   nicht Minimum; O-Notation ist keine Laufzeit).
7. **Spannungsbogen.** Reihenfolge innerhalb des Abschnitts: Kann man einen
   Absatz nur verstehen, wenn man den übernächsten schon kennt? Dann
   umstellen. Übergänge zwischen Unterabschnitten sagen, warum es jetzt
   damit weitergeht.
8. **Beweise**: Idee in einem Satz vor dem Beweis; jeder Schritt mit
   `::why[…]`; die Begründung nennt das benutzte Resultat beim Namen.
9. **Selbsttests** prüfen Verständnis, nicht Wiedererkennen; falsche
   Antwortoptionen sind plausible Irrtümer; die Erklärung sagt, WARUM.
   Triviale, mehrdeutige oder nur per Widget lösbare Fragen verbessern.
10. **Ton**: ermutigend-sachlich. Keine Einschüchterung („trivial",
    „bekanntlich", „offensichtlich", „wie man leicht sieht" streichen oder
    durch den Grund ersetzen).

**D. Widgets und `:::interaktiv`-Kästen.** In Phase A (Text) werden Widgets
nur BEURTEILT, nicht umgebaut (TSX bleibt zu; Phase B macht das mit Browser):

- Hat der Kasten eine echte Frage davor, die die Leserin erst beantworten
  will? Löst die Prosa danach sie auf (2–4 Sätze) und sagt, was man
  mitnehmen soll? Passt die Prosa zu dem, was das Widget wirklich zeigt
  (TSX lesen: Presets, Startzustand, Verdikt-Texte, Achsen)?
- Ist das Widget das richtige für diese Leserin, oder zeigt es etwas, das
  eine statische Abbildung oder ein gerechnetes Beispiel besser zeigte?
- Wo FEHLT ein Bild oder Widget, weil der Text ein geometrisches Argument
  in Worten quält?
- Befunde zu TSX in den Bericht unter „Widget-Befunde für Phase B"
  (Datei:Zeile, was die Leserin sieht, was sie sehen sollte). Die
  MDX-Prosa im Kasten dürft und sollt ihr jetzt schon verbessern.

## 3. Was ihr ändern dürft

Anders als im Straffungs-Durchgang ist **neuer Inhalt erlaubt**, wenn er eine
benannte Lücke schließt: ein fehlender Zwischenschritt, ein Motivationsabsatz,
ein besseres oder zusätzliches kleines Beispiel, ein Gegenbeispiel, ein
Klartext-Satz nach einem Satz, eine Warnung vor einem Irrtum, eine bessere
Selbsttestfrage, ein fehlender `:k`/`:d`-Link, eine Umstellung der
Reihenfolge.

Aber: **Das Skript galt bei den Studierenden als erschlagend und wurde im
September um 15 % gekürzt. Blast es nicht wieder auf.**

- Budget: Der Haupttext eines Kapitels darf netto um höchstens **+4 %**
  wachsen (messen: `node reviews/didaktik-2026-12-15/zaehlen.mjs <kapitel>`).
  Wer hinzufügt, sucht zuerst, was dafür weichen kann: der Absatz, den das
  neue Beispiel überflüssig macht; die Wiederholung; der Experten-Exkurs.
- **Ersetzen schlägt Ergänzen.** Ein unklarer Satz wird nicht durch einen
  zweiten erklärt, sondern neu geschrieben.
- Jede Änderung muss einen Befund aus §2 beheben. Kein Umformulieren aus
  Geschmack: Der Stil ist vom Dozenten abgenommen. Absätze ohne Befund
  bleiben wortgleich.
- **Vorhandenen Text nicht fürs Budget opfern.** Gestrichen wird nur echte
  Wiederholung. Inhaltliche Aussagen des Dozenten (Präzisierungen,
  Anwendungsbeispiele, Vorbehalte) bleiben, auch wenn sie am Rand stehen.
  Reicht das Budget nicht: weniger hinzufügen und den Rest als Vorschlag
  mit Wortlaut in den Bericht.
- **Selbsttestfragen nie fürs Budget streichen.** Viele stammen von den
  Quizfolien der Vorlesung und sind Kernstoff. Ersetzen oder ändern nur,
  wenn eine Frage falsch, mehrdeutig oder nur am Widget ablesbar ist; die
  alte Frage dann im Bericht wörtlich zitieren. Neue Fragen zusätzlich
  sind erlaubt, wenn das Budget reicht.
- Kern/Zusatz-Einteilung (Haupttext gegen `:::vertiefung`) nicht ändern;
  die Folien, die das entscheiden, liegen hier nicht vor. Neues, das über
  den Kern hinausgeht, kommt in eine vorhandene oder neue Vertiefung.
- Nichts erfinden, was ihr nicht belegen könnt: keine erfundenen
  Literaturstellen, keine historischen Anekdoten aus dem Gedächtnis, keine
  Benchmark-Zahlen. Literaturhinweise nur, wo ihr Kapitel/Abschnitt sicher
  kennt.
- **Jede neue oder geänderte Zahl ist nachgerechnet** und der Nachweis liegt
  als Skript unter `scripts/verify/DID12/<kapitel>-<thema>.mjs` (node,
  `assert`, widerlegbare Assertions; Muster: `scripts/verify/KAP09/`).
  `npm run verify:numbers` muss es aufnehmen (siehe `scripts/verify/run-all.mjs`).
- Neue R-Schnipsel nur, wenn sie mit `Rscript` gelaufen sind; Ausgaben als
  `#>`-Zeilen im selben Format wie die vorhandenen Blöcke (erzeugt durch
  `scripts/r-outputs.R <Datei>`; nur für die eigene Datei aufrufen).
  Vorhandene R-Blöcke nur ändern, wenn sie falsch sind.

## 4. Nicht anfassen / harte Regeln

- IDs und Anker (`#id`, `{#eq-…}`, `:id[…]`, `key:`) nie umbenennen oder
  löschen; andere Kapitel, Konzepte und Widgets verweisen darauf. Neue IDs:
  sprechend, kebab-case, global eindeutig (`grep -rn "<id>" src/`).
- **Nie eine Nummer tippen** (kein „Satz 7.2.3", kein „Abschnitt 7.3", kein
  „Kapitel 6"): immer `@satz:id`, `@sec:key`, `@kap:key`, `@eq:id`.
- Notation und Makros wie vorhanden (`\bx`, `\bA`, `\wh{}`, `\R`, `\pinv`,
  Farben `\cbred \cblue \cgreen \corange \cpurp` nach den Farbrollen des
  Kapitels: EINE Farbe = EIN Teilausdruck). Dezimalkomma in Mathe als
  `0{,}8`. **Der Gradient ist im Skript ein ZEILENVEKTOR** (Kapitel 10);
  $\btheta - \gamma(\nabla L)^\top$ ist richtig, nicht „korrigieren".
- Das Skript erwähnt die Vorlesungsfolien nicht und kritisiert sie nicht.
- Kein TSX, keine Registry (`index.ts`), nichts unter `src/lib/`,
  `src/concepts/` (Befunde dazu in den Bericht), keine `*.generated.*`.
- Nur die Dateien aus dem eigenen Auftrag bearbeiten. Andere Agenten
  arbeiten gleichzeitig im selben Repo, auch im selben Kapitel.
- **Kein git außer lesend** (`git diff`, `git show`, `git log`). Niemals
  `add`, `commit`, `stash`, `checkout`, `reset`, `restore`. Nicht
  `npm run dev`, `npm run build`, `npm run gen:numbers` (schreiben geteilte
  Dateien).
- Neue `:k`-Links: nur vorhandene Konzept-IDs; Bewertung `.wichtig` nie neu
  vergeben, `.hilfreich` nur nach der Regel in KONVENTIONEN.md
  (im Zweifel ohne Klasse). Ein `[` in einem `::why[…]`- oder Env-Label
  bricht die Direktive.
- Stil: Wir-Form, kurze Hauptsätze, höchstens ein Gedankenstrich („ – ") pro
  ~300 Wörter, kein „—", keine Formelwendungen („Genau das …", „nicht nur …,
  sondern auch …", „Wichtig:"), kein Vorgeplänkel, keine Dreierlisten aus
  Gewohnheit, kein Gendern mit Sonderzeichen. Neue Sätze dürfen nicht
  generiert klingen: konkret, mit Zahlen und Namen statt Abstrakta.

## 5. Arbeitsweise

1. Eigene Dateien GANZ lesen (in Stücken), dazu so viel vom Rest des
   Kapitels und von früheren Kapiteln überfliegen, dass ihr wisst, was die
   Leserin an dieser Stelle schon kennt. Die Widgets eurer Abschnitte im
   Quelltext lesen.
2. Befundliste schreiben (Bericht, siehe §7), BEVOR ihr editiert. Lieber
   15 Befunde, die einer Studentin wirklich helfen, als 60 Kleinigkeiten.
3. Befunde abarbeiten: chirurgische Edits mit dem Edit-Werkzeug, nie ganze
   Dateien neu schreiben. Nach jeder Datei die schnellen Prüfungen.
4. Am Ende den geänderten Text noch einmal als Leserin lesen
   (`git diff -- <datei>`): Ist jede Änderung besser als vorher, richtig
   und im Ton des Umfelds? Was nicht klar besser ist, zurücknehmen.

## 6. Prüfungen

```
cd /home/user/fmm-skript && npm run typecheck:mdx
cd /home/user/fmm-skript && node scripts/gen-numbers.mjs --check
cd /home/user/fmm-skript && npm run test:mdx
cd /home/user/fmm-skript && npm run verify:numbers
cd /home/user/fmm-skript && node scripts/lese-prioritaet.mjs pruefe
cd /home/user/fmm-skript && node reviews/didaktik-2026-12-15/zaehlen.mjs <kapitel>
```

`gen-numbers --check`: nur `FEHLER`-Zeilen zählen; „Tabelle ist nicht
aktuell" ist nach Edits erwartet. Fehler in fremden Dateien stammen von
parallel arbeitenden Agenten: nicht reparieren, im Bericht nennen. Schlägt
ein Prüfskript wegen eurer Umformulierung fehl: Aussage wiederherstellen
oder das Skript minimal an den Wortlaut anpassen, ohne die numerische
Prüfung aufzuweichen.

## 7. Bericht

Nach `reviews/didaktik-2026-12-15/<Dateiname aus dem Auftrag>.md`, deutsch,
knapp, keine Selbstbeweihräucherung:

1. **Befunde und was daraus wurde** als Tabelle: Nr · Datei:Zeile ·
   Kategorie (A Fehler / B Stolperstelle / C Didaktik / D Widget) ·
   Befund in einem Satz · Status (behoben / offen, weil …).
2. **Neue Inhalte** (Beispiele, Absätze, Fragen): je Posten Ort, Zweck,
   Nachweis der Zahlen (Skriptpfad).
3. **Widget-Befunde für Phase B**: Datei:Zeile, Befund, Vorschlag; dazu
   Stellen, an denen ein Bild/Widget fehlt.
4. **Befunde außerhalb des eigenen Auftrags** (andere Abschnitte, Konzept-
   Pop-ups, lib): nur melden.
5. **Für den Dozenten**: Ermessensentscheidungen und fachliche Zweifel, die
   ihr nicht selbst entscheiden wolltet.
6. Wortzahlen (zaehlen.mjs) und Ergebnis der Prüfungen.
