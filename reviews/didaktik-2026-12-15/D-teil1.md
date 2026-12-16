# Phase D, Teil 1: mechanische Konsistenzpunkte (Kap. 01–06, 11–13)

Stand 16.12.2026. Nur Punkte ohne Dozentenentscheidung aus `ZUSAMMENFASSUNG.md` §3, `C-popups.md` §3 und
den Phase-B-Berichten. Kap. 07–10 nicht angefasst (Punkte unten in §2). Ein Teil der Änderungen steckt
schon in den Orchestrator-Zwischenständen `8470db5` und `e7536ff`.

## 1. Erledigt

### 1.1 Neue Pop-ups eingehängt (C-popups §3)

| Datei | Änderung |
| --- | --- |
| `03-matrix-spur-norm/S31.mdx` (Beispiel Zyklische Vertauschung) | „mit :k[Designmatrix]{#design-matrix}" (erste Verwendung im Skript) |
| `03-matrix-spur-norm/S31.mdx` („Für diagonalisierbares $\bA$ folgt …") | :k[diagonalisierbares]{#diagonalizable} |
| `06-svd/S61.mdx:6` | „Eine :k[Designmatrix]{#design-matrix} hat $n$ Zeilen …" |
| `11-konvexitaet/S111.mdx:34` | :k[verallgemeinerten linearen Modellen]{#generalized-linear-model} |
| `11-konvexitaet/S115.mdx:362` | Ziel `#linear-regression` → `#generalized-linear-model` (der Satz meint das GLM mit kanonischem Link) |
| `12-optim/S124.mdx` („Wo sie eingesetzt werden") | :k[verallgemeinerte lineare Modelle]{#generalized-linear-model} in `glm()` |
| `13-funktionsapproximation/S139.mdx:272` | :k[*Linkfunktion*]{#generalized-linear-model} |
| `13-funktionsapproximation/S133.mdx:321` | :k[Chebyshev-Polynome]{#chebyshev-polynomials .hilfreich} ($T_k$ wird sonst nirgends erklärt, wie C-popups vorschlägt) |
| `13-funktionsapproximation/S139.mdx:497` | :k[Chebyshev-Basis]{#chebyshev-polynomials} |

Nicht gesetzt: `S133.mdx:525` (Chebyshev-Knoten): zweite Stelle im selben Abschnitt, die Regel lässt nur die
erste zu. Optional `01-intro/S11.mdx:95` (`matrix-norm`): Der Satz nennt „Frobenius-Norm" nicht als Wort,
nur als $\|\cdot\|_F$; ein Link bräuchte ein zusätzliches Wort. Ausgelassen.

Prüfskript `scripts/verify/DID12/C-popups.mjs` (neu, von `run-all.mjs` automatisch erfasst): rechnet alle
Zahlen der sieben neuen Pop-ups nach (P⁻¹AP = diag(2, 3); R(x) = 2,99448, Fehler 0,0055, Winkel 3,01°;
T₂, T₃, T₅ = cos(5 arccos x), Knoten ±0,383/±0,924; P(|Z| ≥ 2) = 0,0455 gegen 1/4; π = 0,88;
Designmatrix der drei Punkte, voller Spaltenrang; Hutfunktionen, Zerlegung der Eins) und prüft, dass
die Werte wörtlich im Pop-up stehen.

### 1.2 Doppelungen und Verweise (ZUSAMMENFASSUNG §3.3–3.5)

| Datei | Änderung |
| --- | --- |
| `12-optim/S124.mdx`, @bemerkung:was-der-schritt-voraussetzt-und-wie-wir | Absatz „Die Inverse ist eine Schreibweise …" samt abgesetzter Gleichung (ohne ID, nirgends verwiesen) und Cholesky-Satz durch Rückverweis auf `@bemerkung:drei-vorbehalte` (S108) ersetzt; Formel des LGS steht noch inline, Merksatz „Invertiere niemals eine Matrix" bleibt. −31 Wörter. Wortlaut vorher: siehe `git show 8b45326:src/chapters/12-optim/S124.mdx`, Zeilen 69–83. |
| `06-svd/S64.mdx`, Absatz nach @bemerkung:drei-kriterien-fuer-die-wahl-von-k | Satz „Das Kriterium rechnet mit Quadraten, und der Energieanteil sieht deshalb besser aus als der Fehler dahinter." gestrichen (dritte Fassung von „Energie zählt Quadrate"; der Satz war im Durchgang neu, kein Altbestand). −16 Wörter. Die beiden Selbsttest-Erklärungen bleiben. |
| `13-funktionsapproximation/S138.mdx`, @bemerkung:was-die-varianzformel-erzaehlt | Rückverweis auf `@beispiel:strafe-an-vier-punkten`, wortneutral umformuliert: „… des Schätzers: ohne Strafe $K$, mit Strafe weniger (@beispiel:…)." statt „…; bei einer unbestraften Regression mit $K$ Basisfunktionen ist sie $K$." (−2 Wörter) |
| `KONVENTIONEN.md:621` | „Definition 9.3.12 und Bemerkung 9.3.13" → `@definition:kroneckerprodukt` und `@bemerkung:zwei-bedeutungen-zwei-zeichen` |
| `scripts/verify/REV29/06-svd-Widgets.mjs:105` | Meldungstext zeigte auf die ersetzte Zahlfrage „S62.mdx:729"; jetzt „Kopfkommentar S62Rechner.tsx" (dort steht der Wert 2,547 noch) |
| `13-funktionsapproximation/widgets/S131Konzeptkarte.tsx` | sichtbar getippte Kapitelnummern: Kicker „Kap. 1/4/5/7/9" und Legende „…–9" jetzt per `num("kap:…")` |
| `01-intro/widgets/S12Landkarte.tsx` | Legende „(Kap. 1–9)", „(Kap. 10–12)", „(Kap. 13)" per `num("kap:…")`. Die Kanten und `teil()`/`yOf()` hängen weiter an Kapitelnummern; das ist der Aufbau der Karte, kein Text. |
| `03-…/widgets/S35Aequivalenz.tsx:56`, `04-fehler/widgets/S42Kondition.tsx:441` | Kommentare „Bemerkung 3.5.3"/„Definition 4.2.2" → `@bemerkung:…`/`@definition:konditionszahl`. (Weitere getippte Nummern in Kommentaren gibt es in vielen Widgets; unsichtbar, nicht angefasst.) |

Schon erledigt, nichts zu tun: `S124:267`-Verweis auf `@bemerkung:warum-standardisieren-hilft` (steht in
S124:307); `S124Bfgs` (γ_k) und `S125RidgeLasso` (Budget c im Tafeltitel) aus §3.6 (Phase B);
Widget-Befunde aus `13-pruefung.md` §3 (S135Kruemmung-Aufgabe, S138BiasVarianz-Aufgabe und `ref()`).

### 1.3 Phase-B-Restpunkte

- **S12Landkarte, Kanten nach Kap. 13.** Die Karte war falsch, nicht der Text. Belege: Kap. 13 verweist per
  `@`-Verweis 7-mal auf Kap. 4, 14-mal auf Kap. 5, 18-mal auf Kap. 7, 2-mal auf Kap. 9 und nie auf Kap. 11;
  die kapiteleigene Konzeptkarte (`S131Konzeptkarte.tsx`, aus dem Vorlesungs-Repo) ankert in 1, 4, 5, 7, 9,
  genau wie die Vertiefung in S12. Kante 11 → 13 gestrichen, 4 → 13 und 5 → 13 ergänzt (31 statt 30 Kanten,
  15 Bögen). Kopfkommentar nachgezogen. `scripts/verify/REV29/01-intro-S12Landkarte.mjs` zählt jetzt 31 und
  prüft zusätzlich, dass die Vorgänger von 13 in der Karte genau die `@num:`-Kapitel des S12-Satzes sind.
  Browser: Klick auf Kap. 13 zeigt „baut auf: LA I · 1 · 4 · 5 · 7 · 9". Fachlich steht die Frage weiter als
  §2 Nr. 32 beim Dozenten; Rücknahme = die drei Kantenzeilen und die Zahl im Skript.
- **S121Newton, Tabelle bei 390 px.** Spaltenköpfe kompakt wie im Schwester-Widget S124Newton (eₖ, eₖ/eₖ₋₁,
  eₖ/eₖ₋₁²; auch in den Verdikten), Abstände `pr-1.5`, und unter 640 px entfällt die x⁽ᵏ⁾-Spalte (der Wert
  steht in der Schrittzeile direkt darüber). Gemessen: Tabelle 450 → 316 px bei 316 px Platz, alle
  Quotientenspalten sichtbar; bei 1300 px unverändert mit x-Spalte.
- **S115Landschaften, „Ende L/R" in der Plateau-Tafel.** Die Beschriftungen zeigen zur Tafelmitte und lagen
  übereinander. Liegen die beiden Endpunkte näher als 2 beieinander (nur Plateau, ±0,8), tragen sie eine
  gemeinsame Beschriftung „Enden L, R" am linken Ring; Doppelmulde (Abstand 2,43) und Schüssel (gleicher
  Punkt) unverändert. Browser 1300 hell/dunkel, 390: keine Überlappung.
- **S123NelderMead im Dunkelmodus.** Hintergrund `var(--w-bg)`, Höhenbänder in `var(--w-text)` mit Deckkraft
  0,45·q (hell wie vorher dunkle Bänder auf Weiß, dunkel helle Bänder auf Schiefer), Halos, Schwerpunkt-Quadrat
  und Achsentext über `--w-bg`/`--w-axis`, Halos auch für „Minimum (1; 1)" und die Fußzeile. Fußzeile jetzt
  „je kräftiger getönt, desto größer f" (stimmt in beiden Modi; Prosa bezieht sich nicht darauf). Zellen ohne
  Überlappung mit `crispEdges`: die feinen Gitterlinien des alten Bildes sind weg. Browser 1300/390, hell/dunkel.

## 2. Punkte für Kap. 07–10 (Teil 2)

**Pop-ups (C-popups §3):** `design-matrix` an `09-tensoren/S93.mdx` „mit einer Designmatrix $\bX$";
`generalized-linear-model` an `07-kq/S71.mdx:122` „*generalisierten linearen Modellen*";
`diagonalizable` an `08-la-misc/S81.mdx` „Sei $\bA$ *diagonalisierbar*"; `rayleigh-quotient` an
`S83.mdx` „mit dem Rayleigh-Quotienten … aus @sec:eigenwerte" und `S81.mdx` „Für symmetrische $\bA$ ist der
Rayleigh-Quotient die bessere Wahl" (Vertiefung, nach der Definition in S81:134 – prüfen, ob derselbe Abschnitt;
dann entfällt der Link); `chebyshev-inequality` an `S84.mdx:106` (die zweite Stelle `:329` liegt im selben
Abschnitt, also nur die erste); `b-spline` an `09-tensoren/S94.mdx:481`. Das Prüfskript dazu liegt schon vor.

**Doppelungen/Verweise:** S95 Vektorisierung `:d`-Rückverweis auf Kap. 3 (09b §4); `07-kq/S76`
`rangdefizientes-kq-problem` gegen S63 (Rückverweis statt Neurechnung prüfen, 06b §4); S93 Kasten
„Kroneckerprodukte selbst ausrechnen" ohne Verweis auf 9.5 (`@sec:`); S106 Rückverweis auf die Merk-Gradienten
aus 10.2; S102 Fahrplan-Tabelle, S104-Vertiefung „L ist nicht konvex" ohne Link auf Kap. 11, S109:87–100 auf
den Format-Absatz in 10.4; „lokales/globales Minimum" erst in S122 definiert, aber ab S104/S107 benutzt
(11c §4 schlägt die Definition beim Hesse-Kriterium S107 vor; berührt Kap. 10).

**Getippte Nummern:** `S95Vektorisierung.tsx`/`S93Kronecker.tsx` sind inzwischen sauber (grep ohne Treffer,
`lint:numbers` grün). Widget-Notation §3.6: Newton-Widget gegen `gradient-und-hesse-matrix-einer` (S107).

## 3. Offen, mit Grund

- `S137` Rückverweis von der Designmatrix-Definition auf `@bemerkung:was-in-b-steckt-und-was-nicht` (13a §4):
  „möglich", nicht nötig; kostet Wörter in einer Definition, und S132:212 verweist schon vorwärts.
- `S126` `parscale`-Halbsatz (12b §4), `S114` Satz zur Konvexität der logistischen Regression (11c §4), `S115`
  „stark konvex" in @bemerkung:drei-aussagen… und Abgrenzung strikt/stark in Kap. 12 (11b §4), `S63` Hinweis,
  dass `svd()` die reduzierte Form liefert (06a §4): alles neuer Text, nicht wortneutral (Längenbremse).
- `01-intro/S11.mdx:97` partielle Ableitungen nur als Pop-up: nach KONVENTIONEN („vor dem definierenden
  Kapitel immer `:k`") ist das richtig; ein Zusatzverweis auf 10.2 kostete Wörter.
- Rückverweis aus 3.5 auf die κ₂-Zeile im Operatornorm-Widget, `S23KonstantenWidget` einbauen (B-01-06 §2):
  Haupttext.
- S12Landkarte: Kanten sind korrigiert (§1.3), die inhaltliche Frage §2 Nr. 32 bleibt beim Dozenten.
- Schreibweisen (§3.2), Kettenregel, Kern/Vertiefung: wartet auf den Dozenten, nicht angefasst.

## 4. Wortzahlen (zaehlen.mjs, Haupttext gegen 5f4ff9f)

| Kapitel | vorher | nachher |
| --- | --- | --- |
| 01-intro | 1597 | 1597 |
| 03-matrix-spur-norm | 8544 | 8544 |
| 06-svd | 11316 | 11300 |
| 11-konvexitaet | 13038 | 13038 |
| 12-optim | 20117 | 20086 |
| 13-funktionsapproximation | 23155 | 23153 |

Kein Kapitel gewachsen. (Kap. 10 „gesamt" +1 stammt vom parallelen Agenten.)

## 5. Prüfungen

- `npx tsc --noEmit`: ok. `npm run typecheck:mdx`: 457 Dateien ok. `node scripts/gen-numbers.mjs --check`: ok
  (unverändert). `npm run test:mdx`: ok. `npm run verify:numbers`: 166 Prüfskripte erfolgreich (inkl. neuem
  `DID12/C-popups.mjs`; die „FEHLER"-Zeile zu `\cbblue` ist der absichtliche Negativtest). `node
  scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße. `npm run lint:numbers`: keine handgeschriebenen
  Nummern.
- Browser: eigener Dev-Server Port 5185 (beendet), Playwright, 1300 und 390 px, hell und dunkel, mit
  Interaktion: S12Landkarte (Klick auf Kap. 13), S131Konzeptkarte, S121Newton (5 Schritte), S115Landschaften
  (Abstiege eingeblendet), S123NelderMead (Start und 6 Schritte). Keine Konsolenfehler; einziger
  Überlauf-Hinweis ist der gewollte Seitwärts-Scroll der Landkarte bei 390 px. Screenshots nur im Scratchpad.
