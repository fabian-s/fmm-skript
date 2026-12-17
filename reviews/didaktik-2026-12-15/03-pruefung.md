# Gegenprüfung Kapitel 3 (Spur und Matrixnormen), Didaktik-Durchgang 2026-12-15

Geprüft: `git diff 5f4ff9f -- src/chapters/03-matrix-spur-norm scripts/verify/DID12/03-*`,
Hunk für Hunk mit Umfeld, Widgets `S31SpurWidget.tsx` und `S33OperatornormWidget.tsx` im
Quelltext, alle neuen Zahlen unabhängig in node nachgerechnet. Den Autorenbericht `03.md`
habe ich erst danach gelesen.

Ergebnis vorweg: **kein Fachfehler, keine falsche Zahl, kein Regelverstoß** im Durchgang des
Autors. Ein Querverweis aus Kapitel 5 hatte durch eine Streichung sein Ziel verloren; dazu
sechs kleine Sprach- und Straffungskorrekturen.

## 1. Befunde und was ich getan habe

| Nr | Datei:Zeile | Was war falsch | Was ich getan habe |
|---|---|---|---|
| 1 | S33:240–241 | Der Autor hat `κ₂(Q) = 1` aus dem Einschub zu Orthogonalmatrizen gestrichen. `05-lgs/S51.mdx:26` nennt aber „Orthogonalmatrizen mit ihrer perfekten Kondition κ₂(Q) = 1 (@sec:matrix-spur-norm/operatornormen)" und schickt die Leserin dafür nach 3.3; dort stand die Aussage nicht mehr. | Aussage als Klammer mit Vorverweis wiederhergestellt: „… verlängert keinen Fehlervektor (mit der Konditionszahl aus @sec:eigenschaften: κ₂(Q) = 1)". Ohne `:k`-Link, ohne `.hilfreich`. Der Einwand des Autors (Begriff vor Definition) ist durch den Verweis abgefangen. |
| 2 | S33:59 | „Sonst liegt die Ellipse schräg" stimmt nicht für jede Nichtdiagonalmatrix (Drehung, `(0 1; 2 0)`). | „Meist liegt die Ellipse schräg". |
| 3 | S33:115 | Die Formel der p-Norm stand nach der Ergänzung in 3.2 doppelt (in 3.3 zudem mit `v` statt `x`). | In 3.3 durch „(@sec:matrixnormen)" ersetzt (spart 7 Wörter in S33). |
| 4 | S33:52–55 | Der neue Absatz zu `diag(3, 1)` ließ sich ohne Verlust kürzen. | Zwei Sätze zusammengezogen (spart 6 Wörter); Rechnung unverändert. |
| 5 | S33:145–147 | „Warum Spalten?": etwas lang. | Zwei Wörter gestrichen, Inhalt gleich. |
| 6 | S31:226 | Nach dem Ersetzen des ersten Punkts der Bemerkung hing „heißt sie auch Hilbert-Schmidt-Norm" ohne Bezugswort. | „heißt die Frobenius-Norm auch …". |
| 7 | S34:180 | Die Herleitung von √10 hörte bei `6 + 2√4` auf. | `= 10` ergänzt. |
| 8 | S35:29–30 | Der neue Satz zur Konvergenz stand zwischen „Beweis führen wir nicht aus" und „Für die Praxis zählt" und riss den Zusammenhang. | Vor den Beweis-Satz gezogen, mit „also" an den Satz angeschlossen. |
| 9 | S35:366–370 | Zwei Formeln stießen aneinander („hat (Matrix) κ₂ ≈ 402"); 2,62 ist nicht „zweieinhalbmal". | Satz umgestellt („ist κ₂ ≈ 402 für (Matrix): …"), „gut zweieinhalbmal". |

Wortzahl danach: Haupttext 8049 → 8369 (+3,98 %, Grenze 8370). S33 1534 → 1647 (vorher
1655). Weiter ließ sich S33 nicht kürzen, ohne eine der Ergänzungen zu opfern, die ich alle
für nützlich halte.

## 2. Geprüft und für richtig befunden

- **S31 Satz + `::why`** (rechteckige Zyklizität): richtig, Indexgrenzen stimmen (`i` bis `m`);
  nachgerechnet an 2×3 · 3×2.
- **S31 interaktiv**: Startmatrix des Widgets ist `(2 −1; 0 3)`, `a₂₁ = 0`, der Regler `a₁₂`
  bewegt die Eigenwerte tatsächlich nicht; Voreinstellung „symmetrisch" existiert und zeigt
  alle Fälle. Hinweis stimmt.
- **S31 Bemerkung**: √30 ≈ 5,48 richtig; der gestrichene Punkt wiederholte den Einleitungssatz.
- **S31 Zahlfrage**: Lösung 4 eindeutig, jetzt ohne Widget lösbar.
- **S32**: p-Norm-Formeln richtig; `convexity` und `spectral-theorem` existieren; Zahlen
  √30, 10, 4 richtig, Farben wie in den Definitionen darüber; die gestrichenen Sätze
  wiederholten den Kastentext.
- **S33**: `‖Dx‖² = 1 + 8x₁²`, Maximum 3 (auch per Abtastung); Spur 6, Det 4; `:d[Spur]` an die
  erste Erwähnung verschoben; Lesart von `QᵀQ`; `A₂` in 3.2 ist wirklich Permutationsmatrix;
  gestrichener Vorverweis auf 3.4 unschädlich (3.4 verweist zurück).
- **S34**: `(σ₁+σ₂)² = 6 + 2·2 = 10`, Farben konsistent; Klammer zu „unitär".
- **S35**: `‖x‖∞ ≤ ‖x‖₂ ≤ √n‖x‖∞`; κ₂ = 2,618 für `(2 1; 0 1)`; κ₂ = 402,01 für
  `(1 1; 1 1,01)`; Singulärwerte sind an dieser Stelle (nach 3.4) eingeführt.
- **Regeln**: keine ID entfernt oder umbenannt, keine getippte Nummer, keine Folien-Erwähnung,
  keine Quelle erfunden, kein `.wichtig`/`.hilfreich` neu, kein „—", kein neuer Gedankenstrich.
- **Prüfskript**: Assertions sind widerlegbar und decken alle neuen Zahlen im Text ab
  (Spektralnorm zusätzlich per Abtastung).

## 3. Offene Zweifel für den Dozenten

- **S32:46 `:k[konvex]{#convexity}`**: Das Fenster erklärt zuerst konvexe *Funktionen*; konvexe
  Mengen kommen erst im vierten Absatz. Für „die Kugel ist konvex" passt es nur halb. Belassen
  (ohne Klasse); ein eigenes Pop-up „konvexe Menge" wäre besser.
- **`05-lgs/S51.mdx:26`**: Wer `κ₂(Q) = 1` lieber nur in 3.5 haben will, nimmt meine Klammer in
  S33 wieder heraus und stellt den Verweis in S51 auf `@sec:matrix-spur-norm/eigenschaften` um.
- **Prüfskript-Kopf**: `03-matrix-spur-norm-beispiele.mjs` nennt sich „Nachweis der neu
  eingefügten Zahlen", prüft aber auch vier Vorschläge, die nicht im Text stehen (`tr(ABC)`,
  `(2 1; 1 2)`, `|tr|` an `diag(1, −1)`, Kette 2,288 ≤ 2,449 ≤ 3,236). Harmlos, im
  Autorenbericht vermerkt; ich durfte nur MDX ändern.
- **S34:181**: `λ₁λ₂ = det(AᵀA)` (Produkt der Eigenwerte = Determinante) wird im Kapitel nicht
  eigens gesagt, nur die Summe (Spur). Für 2×2 aus dem charakteristischen Polynom ablesbar;
  belassen.
- Die vom Autor aus Budgetgründen offen gelassenen Posten (Gegenbeispiele `tr(ABC)`,
  `|tr(A)|`, Zahlenprobe der Äquivalenzketten, Rückwärtsfehler-Beispiel) halte ich für
  sinnvoll, aber sie brauchen eine Budgetentscheidung.

## 4. Prüfungen (nach meinen Edits)

- `npm run typecheck:mdx`: 449 Dateien, ohne Fehler.
- `node scripts/gen-numbers.mjs --check`: 0 FEHLER-Zeilen.
- `npm run test:mdx`: 158/158, Orakeltest bestanden.
- `npm run verify:numbers`: 136 Prüfskripte erfolgreich.
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße.
