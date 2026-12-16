# Phase D, Teil 2: mechanische Konsistenzpunkte Kap. 07–10

Stand 16.12.2026. Grundlage: `ZUSAMMENFASSUNG.md` §3, `C-popups.md` §3, `D-teil1.md` §2,
`B-07-10.md` (Restpunkte), `streichungen-07-10.md`, dazu zwei Zusatzaufträge des Orchestrators
(Entscheidungen des Dozenten vom 16.12.). Nur `src/chapters/07-kq`, `08-la-misc`, `09-tensoren`,
`10-differentialrechnung` geändert, außerdem das zu einem Widget gehörende Prüfskript
`scripts/verify/DID12/10c-kettenregel-hesse.mjs`. Die Änderungen hat der Orchestrator schon in den
Zwischenständen `6a7e0a0`/`ce73565` mitcommittet.

## 1. Erledigt

### 1.1 Neue Pop-ups eingehängt (C-popups §3, D-teil1 §2), alle ohne Klasse

| Datei | Stelle | Änderung |
| --- | --- | --- |
| `07-kq/S71.mdx` | „KQ-Probleme stecken auch in …" | `:k[*generalisierten linearen Modellen*]{#generalized-linear-model}` (Kursivschrift ins Label) |
| `08-la-misc/S81.mdx` | „Warum funktioniert das? Sei $\bA$ …" | `:k[diagonalisierbar]{#diagonalizable}` statt `*diagonalisierbar*` |
| `08-la-misc/S83.mdx` | „Zur Notation: … mit dem Rayleigh-Quotienten $\rho^{(k)}$ aus @sec:eigenwerte" | `:k[Rayleigh-Quotienten]{#rayleigh-quotient}` |
| `08-la-misc/S84.mdx` | Beweis „Fast-Orthogonalität", Schritt „… und die Tschebyscheff-Ungleichung liefert" | `:k[Tschebyscheff-Ungleichung]{#chebyshev-inequality}` |
| `09-tensoren/S93.mdx` | „Für $\bA = \bB = \bX^\top$ mit einer Designmatrix $\bX$" | `:k[Designmatrix]{#design-matrix}` |
| `09-tensoren/S94.mdx` | Vertiefung Tensorprodukt-Splines, „univariater B-Spline-Basen" | `:k[B-Spline]{#b-spline}-Basen` |

Nicht verlinkt, nach D-teil1 §2: S81 Vertiefung „Genauigkeit der beiden Schätzungen“
(Rayleigh-Quotient ist in S81:134 im selben Abschnitt eingeführt) und S84:329 (zweite Stelle
derselben Ungleichung im selben Abschnitt). Beide Links hatte ich zuerst gesetzt und dann wieder entfernt.

### 1.2 Verweise und Brücken (ZUSAMMENFASSUNG §3.3/§3.4)

| Datei | Änderung |
| --- | --- |
| `09-tensoren/S95.mdx` | Doppelte Definition der Vektorisierung: In der Einleitung von „Vektorisierung von Matrixgleichungen“ steht jetzt der `:d`-Rückverweis auf Kap. 3: „Also machen wir aus $\bX$ mit der :d[Vektorisierung]{#matrixnormen-vektorisierung} einen Vektor.“ (vorher „Also stapeln wir die Matrix zu einem Vektor um.“). Davor „aber diese Unbekannte ist eine Matrix“ → „aber diese ist eine Matrix“. Wortneutral. |
| `10-differentialrechnung/S106.mdx` | Ridge-Beispiel, nach dem Gradienten der Residuenquadratsumme: „Ausmultipliziert liefern @beispiel:gradient-einer-linearen-funktion und @satz:gradient-der-quadratischen-form dasselbe.“ (10a Befund 9, 10a §4). Ausgleich in derselben Datei (wörtlich gestrichen): „stets“ (vor „positiv definit“), „Ein Zahlenbeispiel zur Kontrolle“ → „Zur Kontrolle“, „numerischer“ (vor „Differenzenquotient“), „dabei“ (in „sinkt dabei von“), „einzelne“ (in „nicht jede einzelne Komponente“). Fachlich geprüft: $\lVert\by-\bX\bbeta\rVert^2 = \by^\top\by - 2\by^\top\bX\bbeta + \bbeta^\top\bX^\top\bX\bbeta$, Gradient $-2\by^\top\bX + 2\bbeta^\top\bX^\top\bX$ ($\bX^\top\bX$ symmetrisch, wie der Satz verlangt). |
| `10-differentialrechnung/S104.mdx` (Vertiefung Matrix Completion) | „nicht konvex“ → „nicht :k[konvex]{#convexity} (@kap:konvexitaet)“ (10b §4); „globales Minimum“ → „globales Minimum (@definition:lokales-und-globales-minimum)“ |
| `10-differentialrechnung/S107.mdx` | Beispiel „Gradient und Hesse-Matrix einer kubischen Funktion“, erste Verwendung von „lokales Minimum“ im Kapitel: Vorwärtsverweis „(@definition:lokales-und-globales-minimum)“ auf Kap. 12 (11c §4, D-teil1 §2: nur Verweis, kein neuer Text). Ausgleich: „gilt etwa“ → „gilt“. |

Schon erledigt, kein Eingriff nötig:
- S93, Kasten „Kroneckerprodukte selbst ausrechnen“: verweist seit Phase B auf @sec:zusammenfassung und setzt vec(X) nicht mehr voraus.
- S102, Fahrplan-Tabelle ohne Formate: Die Abbildung `ableitungsformate` direkt darunter (Phase E) zeigt die Gestalt des Ableitungsobjekts je Zelle.
- S109:87–100: verweist schon auf @bemerkung:der-ableitungsterm-ist-ein-skalarprodukt und @eq:identitaeten-fuer-matrix-zu-skalar-3.
- Getippte Nummern in `S95Vektorisierung.tsx` und `S93Kronecker.tsx` (§3.5): seit Phase B sauber.

### 1.3 Getippte Nummern in Quelltextkommentaren (B-07-10 „Nicht erledigt“, P3)

Ersetzt durch Label-IDs. Die Nummern stimmten nicht mehr; die Zuordnung ergibt sich aus dem Inhalt
des Kommentars:

| Datei | alt | neu |
| --- | --- | --- |
| `widgets/S102Gradient.tsx:26` | Bemerkung 10.2.5 | `bemerkung:der-gradient-steht-senkrecht-auf-der` |
| `widgets/S102Gradient.tsx:35` | Satz 10.2.4 | `satz:richtung-des-staerksten-anstiegs` |
| `widgets/S102Gradient.tsx:707` | Beispiel 10.2.6 | `beispiel:gradient-einer-quadratischen-funktion` (FELDER[0] = x₁² + 3x₁x₂ + 2x₂²) |
| `widgets/S103Backprop.tsx:21` | Bemerkung 10.3.11 | `bemerkung:wo-die-kette-aufhoert` |
| `widgets/S104Anstupsen.tsx:21` | Satz 10.4.10 | `bemerkung:der-ableitungsterm-ist-ein-skalarprodukt` (Eintrag (i, j) = Antwort auf einen Stups) |
| `widgets/S104Completion.tsx:18` | Satz 10.4.12 | `satz:gradienten-der-completion` |
| `widgets/S104Identitaeten.tsx:7, 16` | Satz 10.4.4 | `satz:identitaeten-fuer-skalar-zu-matrix` |
| `widgets/S105Merkregel.tsx:19`, `S105Zoom.tsx:59` | Beispiel 10.5.3 | `beispiel:die-betragsfunktion-am-nullpunkt` |
| zusätzlich `widgets/S106Kettenregel.tsx:27` | Satz 10.6.8 | `satz:kettenregel` |
| zusätzlich `widgets/S107Hesse.tsx:83` | Bemerkung 10.7.10 | `bemerkung:wenn-die-hesse-matrix-nichts-entscheidet` |
| zusätzlich `widgets/S108Taylor1D.tsx:33` | Beispiel 10.8.6 | `beispiel:taylorapproximation-der` |

Ein grep nach `(Satz|Beispiel|Definition|Bemerkung|…) N.N.N` in 07–10 findet jetzt nichts mehr. Die
Abschnittsangaben „§10.4“ usw. in den Dateiköpfen sind stehen geblieben.

### 1.4 Zusatzauftrag: S107-Knopf „Rinne (halbdefinit)“ umbenannt (Entscheidung des Dozenten)

- `widgets/S107Hesse.tsx`: Die Voreinstellung heißt jetzt **„Eigenwerte 3 und 0“**, Tooltip
  „λ₁ = 3, λ₂ = 0, Achsen um 20° gedreht“ (vorher „ein Eigenwert genau null“). Werte unverändert
  (l1 3, l2 0, grad 20). Kopfkommentar und Kommentar über `VOREINSTELLUNGEN` angepasst. Das Verdikt
  nach dem Klick nennt weiter „Rinne mit waagerechtem Boden“; das ist die Antwort, die man nach dem
  Probieren bekommen soll.
- `S107.mdx`, Zahlfrage: „Die Voreinstellung „Rinne (halbdefinit)“ des Definitheits-Widgets setzt die
  Eigenwerte $\lambda = (3, 0)$.“ → „Die Voreinstellung „Eigenwerte 3 und 0“ des Definitheits-Widgets
  setzt $\lambda = (3, 0)$.“ (wortneutral)
- `scripts/verify/DID12/10c-kettenregel-hesse.mjs`: Regex auf den neuen Namen. Das REV29-Skript
  `10-differentialrechnung-S107Hesse.mjs` liest die Voreinstellungen per Regex aus und läuft
  unverändert durch („vier Voreinstellungen, Eigenwerte und Klassifikation geprüft“).
- Browser: Der Knopf wird gefunden und gedrückt, das Verdikt erscheint. Bei 390 px stehen die Knöpfe
  ohne Überlauf in drei Zeilen (Screenshot geprüft).

Laut Dozent nichts zu tun: Das S108-Newton-Widget bleibt bei x₂² (Text x₂²/2, B-07-10 „Für den
Dozenten“ 3). Damit ist auch der Punkt „Newton-Widget gegen Beispiel S107“ (§3.6, D-teil1 §2) erledigt.

## 2. Offen, mit Grund

- **`07-kq/S76` `rangdefizientes-kq-problem` gegen S63** (§3.3, 06b §4): keine echte Doppelung. S76 rechnet
  mit $\bA = $ Einsen $3\times2$, $\bb = (1,2,3)^\top$, S63 mit $\bigl(\begin{smallmatrix}1&1\\1&1\\0&0\end{smallmatrix}\bigr)$ und
  $\bb = (1,3,5)^\top$. Ein Rückverweis setzt voraus, dass ein Beispiel umgebaut wird. Das ist Autorenarbeit, also eine Entscheidung.
- **„lokales/globales Minimum“ in S107**: Gesetzt ist nur der Vorwärtsverweis. Die Alternative aus 11c §4
  (Definition beim Hesse-Kriterium) bringt neuen Text und braucht eine Entscheidung. Ein `:k`-Pop-up zu
  Minimum/Extremum gibt es nicht.
- **Prüfskript `scripts/verify/DID12/C-popups.mjs`**: laut D-teil1 §2 schon angelegt (Teil 1), deshalb nicht angefasst.
- **`KONVENTIONEN.md:621`** („Definition 9.3.12 und Bemerkung 9.3.13“, §3.5): liegt außerhalb der vier Ordner.
- **B-07-10, übrige Restpunkte** (PageRank-Netz, Sketching-Zähler, S91 dritter Knopf, S92/S93/S94/S95-Umbauten,
  S102–S107 neue Funktionen): Großumbauten, neue Funktionen oder blockiert, weil Prüfskripte Zeilen parsen.
  Nicht klein genug für diesen Schritt.
- Nicht angefasst, wie vorgegeben: Schreibweisen (Chebyshev/Tschebyscheff, generalisiert/verallgemeinert,
  IRLS/IWLS), Kettenregel f∘g/g∘f, Kern/Vertiefung, Beweise S106, alles aus ZUSAMMENFASSUNG §2. S108 nicht
  angefasst (Inverse-Absatz bleibt dort, S124 ist auf den Rückverweis gekürzt).

## 3. Wortzahlen (Haupttext gegen 5f4ff9f, `zaehlen.mjs`)

| Kapitel | vor Teil 2 | nach Teil 2 |
| --- | --- | --- |
| 07-kq | 10891 (+7,7 %) | 10891 (+7,7 %) |
| 08-la-misc | 10104 (0,0 %) | 10104 (0,0 %) |
| 09-tensoren | 10330 (+2,7 %) | 10330 (+2,7 %) |
| 10-differentialrechnung | 23937 (+5,7 %) | 23937 (+5,7 %) |

Alle Ergänzungen sind innerhalb derselben Datei ausgeglichen. Pop-up-Links sind wortneutral.

## 4. Prüfungen

- `npx tsc --noEmit`: sauber.
- `npm run typecheck:mdx`: 458 Dateien, sauber.
- `node scripts/gen-numbers.mjs --check`: unverändert. Kein `gen:numbers` gelaufen.
- `npm run lint:numbers`: keine handgeschriebenen Nummern.
- `npm run test:mdx`: bestanden (Orakel-Regressionstest).
- `npm run verify:numbers`: 167 Prüfskripte erfolgreich. Die Zeile „FEHLER: Makroname erscheint als
  Literaltext“ zu `\cbblue` ist der absichtliche Negativfall eines Makrotests.
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße.
- Browser (eigener Dev-Server auf Port 5186, am Ende beendet; Playwright, 1300 und 390 px), Kap. 07–10
  komplett durchgescrollt, Vertiefungen geöffnet: keine Konsolenfehler, kein waagerechter Überlauf. Die
  neuen Pop-ups rendern und öffnen mit dem richtigen Titel (GLM, Diagonalisierbare Matrix, Designmatrix,
  B-Splines, Konvexität). Tschebyscheff erst nach „kompletten Beweis zeigen“, weil der Beweis
  schrittweise aufgedeckt wird. Der `:d`-Link „Vektorisierung“ steht in S95, die beiden Verweise auf
  `lokales-und-globales-minimum` in Kap. 10 sind Links, S107-Knopf siehe 1.4. Die Widgets mit
  geänderten Kommentaren rendern unverändert (Kap. 10: 1904 SVG, keine Fehler).
  Hinweis: Weil parallele Agenten Dateien änderten, lud der Dev-Server öfter neu; die Läufe wurden wiederholt.
