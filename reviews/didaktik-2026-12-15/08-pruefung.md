# Gegenprüfung Kapitel 8 (08-la-misc), Didaktik-Durchgang 2026-12-15

Geprüft: `git diff 5f4ff9f -- src/chapters/08-la-misc scripts/verify/DID12/08*`, Hunk für Hunk
gegen die aktuelle Datei; Zahlen unabhängig in node nachgerechnet (eigenes Skript, nicht das der
Autoren). Autorenberichte `08a.md`, `08b.md` danach gelesen.

## 1. Befunde und Korrekturen

| Nr | Datei (Stelle) | Was falsch war | Was getan wurde |
|---|---|---|---|
| 1 | S83, Quiz „Was kostet ein Schritt?" | Option „kostet $O(1)$" (falsch) gestrichen, obwohl weder falsch noch mehrdeutig (Begründung der Autoren: trivial, Budget). | Wortgleich zurück, an der alten Stelle (erste Option). |
| 2 | S83, Quiz „Wie viele Schritte …" | Option „$k = O(1/\eps^k)$" (falsch) gestrichen (Begründung: kein plausibler Irrtum). | Wortgleich zurück, an der alten Stelle (letzte Option). |
| 3 | S83, Quiz nach dem Richardson-Kasten | Frage „Zeigt das Richardson-Widget … Rate $\rho>1$ …" (wahr) durch die Halbierungsfrage ersetzt. Die alte Frage ist schwach, aber richtig und eindeutig. | Wortgleich zurück, hinter der neuen Frage (die neue bleibt, sie ist gut und richtig: 0,42 / 0,70). |
| 4 | S83, Beispiel `richardson-iteration` (jetzt vor Definition und Satz) | „Wir iterieren mit $\gamma = 0{,}25$": Nach dem Vorziehen stand nicht mehr da, welche Iteration gemeint ist ($\bC$ wird erst danach formal definiert; der Fall $\bC=\gamma\bI$ steht 25 Zeilen und eine Vertiefung weiter oben). | „Wir iterieren mit $\bC = \gamma\bI_2$, $\gamma = 0{,}25$, und starten …". |
| 5 | S81, neuer Absatz „warum $\bA^{(k)}$ dreieckig wird" | Schlusssatz „Für die weiteren Spalten gilt Entsprechendes" war nach „Eigenwert oben und Nullen darunter" irreführend (in Spalte $j$ steht $\lambda_j$ auf der Diagonalen, darüber im Allgemeinen keine Nullen). | Ersetzt durch „In Spalte $j$ steht entsprechend $\lambda_j$ auf der Diagonalen, mit Nullen darunter." |
| 6 | S82, neue PCA-Herleitung | $\sum_i\lambda_i c_i^2 \le \lambda_1$ benutzt, dass $\lambda_1$ der größte Eigenwert ist; die Sortierung stand nirgends. | „mit Eigenwerten $\lambda_1 \geq \dots \geq \lambda_p$" ergänzt. |
| 7 | S84, Klartext nach dem Einbettungssatz | „die Dimension $n$ kommt in der Schranke nicht vor" ist zu stark: Beim Subsampling (Beispiel weiter unten) ist $K = n\sum_j v_j^4$, bis hin zu $K = n$. | „kommt in der Schranke höchstens über $K$ vor". (Im Beispiel $m=6000$ steht die Aussage für Gauss, $K=3$, zu Recht ohne Einschränkung.) |
| 8 | S84, Absatz vor der Definition | Irrtumswarnung „Zeilen von $\bS$ sind kein Orthonormalsystem ($\E\|\bs_i\|^2 = n/m = 200$)" fürs Budget gestrichen; der neue Text spricht weiter von „fast senkrechten Achsen", was Orthonormalität nahelegt. | Kompakt zurück (ein Satz nach $\E\|\bS\bx\|^2 = \|\bx\|^2$). Dafür entfiel der redundante Satz „Die Einträge sind wie oben unabhängig $\Ncal(0,1/m)$-verteilt" nach dem R-Block. |
| 9 | Budget | Nach dem Zurückholen der drei Fragen lag das Kapitel bei 5,03 %. | Drei Füllwörter in neuen Passagen gestrichen (S82 „hier", „Die"; S83 „so"; S84 „noch"). |

Keine fachlichen Fehler in den neuen Zahlen gefunden.

## 2. Geprüft und für richtig befunden

**S81**
- Beispiel Potenzmethode, „Bis $k=2$ überwiegt der $\bv_2$-Anteil": $c_2/c_1 = 8{,}83$, mal $(4/9)^k$ gibt 1,74 bei $k=2$ und 0,78 bei $k=3$; passt auch zur Tabelle ($\sin\angle = 0{,}868 > 1/\sqrt2 > 0{,}613$). Richtiger Quadrant erst ab $k=4$: stimmt.
- Kasten Potenzmethode: $\bv_2$ liegt bei 26,57°, 27° ist 0,43° daneben; $c_1 = 0{,}0076$ gegen $0{,}112$ (Faktor 14,8); Winkelrest $< 0{,}1$ bei $k=9$ bzw. $k=6$. Der Regler des Widgets läuft in ganzen Grad, 27° ist einstellbar.
- QR-Absatz: Erste Spalte von $\bQ_k$ ist das (positiv) normierte $\bA^k\be_1$ (aus $\bA^k = \bQ_k\bR_k$), läuft unter den Voraussetzungen der Potenzmethode gegen $\pm\bv_1$; $\bQ_k^\top\bA\bq_1 \approx \lambda_1\bQ_k^\top\bq_1 = \lambda_1\be_1$ ist richtig, auch für unsymmetrisches $\bA$ (an einer unsymmetrischen 3×3-Matrix numerisch bestätigt). Die Voraussetzungen (Beträge verschieden, reell) stehen in der unmittelbar folgenden Bemerkung „Wogegen die QR-Iteration konvergiert"; der Absatz sagt „wie in der Potenzmethode". Das genügt, siehe aber §3.
- Verschobene Bemerkung „Zwei Schätzungen" (jetzt nach (8.1.1)), Rayleigh-Satz, „diagonalisierbar"-Erklärung, $\det(\bB-\lambda\bI)=\prod(b_{ii}-\lambda)$, „(bis auf Vorzeichen)", Hessenbergform/Sweep, `:k[linear]{#rate-of-convergence}`: richtig. ID der Bemerkung unverändert.
- Zahlfrage (10, 9, 1 → 0,9): richtig, eindeutig. Ersetzt eine reine Widget-Ablesefrage: zulässig.
- QR-Kasten: Eigenwerte 5 und 1 von (2 3; 1 4) richtig; die drei Knöpfe gibt es im Widget.

**S82**
- Zwei Seiten, die nur aufeinander verlinken: (0 1; 1 0), Eigenwerte ±1, richtig. „nichtnegativ" ergänzt: richtig.
- Probe $x_a = x_c/2 + x_d = 1/6 + 1/6 = 1/3$: gegen die Matrix in `S82Pagerank.tsx` gerechnet, Fixpunkt (1/3, 1/6, 1/3, 1/6). Stimmt.
- PCA: Varianz der Projektionen $= \bv^\top\bSigma\bv = \sum\lambda_i c_i^2 \le \lambda_1$, Gleichheit bei $\bv_1$: richtig ($\bX$ ist zentriert, steht davor).
- Zahlfrage $\bSigma$ = (5 2; 2 2) → 6: richtig. Ersetzt Widget-Ablesefrage: zulässig.
- Lanczos-Absatz (nnz erklärt, „Schritt = $\bX\bv$ und $\bX^\top\bu$"): richtig.

**S83**
- Beispiel: Iterierte, Residuen, exakte Brüche 7/64, 39/64, 25/256, 160/256, Fehler 0,643 → 0,210 → 0,081 → 0,033 → 0,013, Quotienten 0,326 / 0,388 / 0,402 / 0,404: alle bestätigt, alle unter $\rho = 0{,}4045$.
- $\lambda = 4{,}618$ / $2{,}382$; $\gamma^* = 2/\lambda_{\max} = 0{,}4331$; $\rho(0{,}125) = \max(0{,}423; 0{,}702)$; Schrittzahlen 8 / 15 / 23: bestätigt.
- Verweise nach der Umstellung: „weiter unten" entfernt; alle übrigen `@beispiel:richardson-iteration` zeigen jetzt rückwärts. Widget `S83Richardson.tsx` verweist per `ref()` auf den Satz, der jetzt davor steht; sein Text setzt nichts voraus, was erst später käme. Kapitel 12 (S121, zwei Stellen) verweist nur auf `@sec:la-misc/iterative-loeser`: unberührt. S85 unverändert und passend.
- Neue Fehlerrekursion vor dem Satz, „höchstens" statt „etwa", `:d[SPD]{#spd-matrix}` (Ziel existiert in S54), Diagonaldominanz, Präkonditionierung: richtig.
- Vorspann „bei dichter Matrix … kleinste Ordnung, die stimmt": behebt eine echte Mehrdeutigkeit ($O(n^3)$ als „falsch"); bleibt.

**S84**
- $\E\|\bS\bx\|^2 = \|\bx\|^2$: Varianz von $\bs_i^\top\bx$ ist $\|\bx\|^2/m$ (unabhängige Einträge), Summe über $m$ Zeilen: richtig.
- Einbettungssatz gegen Wortlaut: Zeilen i.i.d., $\E[\bs_i\bs_i^\top] = \bI/m$, viertes Moment $\le K/m^2$, $\bx$ fest; Beispiel nutzt Gauss mit $K=3$ und „vorher festgelegtes Punktepaar": passt. $m = 3/(0{,}05\cdot 0{,}01) = 6000$; $10^6/6000 = 166{,}7 \approx 167$; $10^4/6000 \approx 1{,}7$.
- Tschebyscheff-Formel, Streuung $1/\sqrt{n} = 0{,}01$ bei $n=10\,000$, Faustregel-Herleitung ($\var[\chi^2_m/m] = 2/m$, Wurzel halbiert): richtig.
- Zahlfrage $m = 200$: richtig, Toleranz passend. Ersetzt Widget-Ablesefrage: zulässig.
- $K_i \to J_i$: konsistent an beiden Stellen.

**Regeln**: keine entfernten oder umbenannten IDs, keine getippten Nummern, kein neues `.wichtig`, keine Folien, keine Gradienten-„Korrektur". Stil der neuen Sätze unauffällig.
**Prüfskripte** `08a-eigenwerte.mjs`, `08b-la-misc-s83-s84.mjs`: echte, widerlegbare Assertions (laufende Iterationen, nicht nur Formeln); decken die Textzahlen ab.

## 3. Offen für den Dozenten

- S82, PageRank-Selbsttest: Die alte Frage „Im PageRank-Widget bleibt die Summe der vier Scores bei jedem Schritt gleich" wurde zur allgemeinen Aussage über spaltenstochastische Matrizen umformuliert (gleiche Antwort, bessere Begründung). Ich habe sie als Umformulierung gewertet und die alte nicht zusätzlich eingesetzt (wäre zweimal dieselbe Frage).
- S83: Die zurückgeholte Widget-Frage ($\rho>1$) ist nahezu tautologisch; falls sie nicht von den Quizfolien stammt, kann sie weg.
- S81, QR-Absatz: gibt die Idee, keinen Beweis; die Voraussetzungen stehen erst in der Bemerkung danach.
- S83: Das Beispiel heißt „Richardson-Iteration", der Name wird erst in der Liste der drei Verfahren erklärt.
- Vorschläge der Autoren, die am Budget scheiterten (08a §5, 08b §5), bleiben offen.

## 4. Wortzahlen und Prüfungen

```
S81  Haupttext 3564 -> 3653 (2,5 %)
S82  Haupttext 1270 -> 1383 (8,9 %)
S83  Haupttext 2107 -> 2291 (8,7 %)   davon Selbsttest 369 -> 428
S84  Haupttext 2090 -> 2208 (5,6 %)
SUMME Haupttext 10099 -> 10603 (5,0 %); gesamt 13304 -> 13830 (4,0 %)
```

Aufgeteilt: außerhalb der Selbsttests +399 Wörter (3,95 %, Grenze 4 %); in `quiz`-Blöcken +105 (1,04 Prozentpunkte, zulässig bis etwa 1). Zusammen 4,99 %.

- `npm run typecheck:mdx`: bricht derzeit an einer fremden Datei ab (`10-differentialrechnung/S102.mdx`, neue Env-ID `partielle-ableitung` fehlt in der Nummerntabelle; paralleler Agent). Die sechs MDX-Dateien von Kapitel 8 einzeln durch `typecheckMdxSources` geschickt: 0 Diagnosen.
- `gen-numbers --check`: keine FEHLER-Zeile zu Kapitel 8.
- `npm run test:mdx`: 158/158, Orakel bestanden.
- `npm run verify:numbers`: 136 Skripte erfolgreich.
- `lese-prioritaet.mjs pruefe`: keine Regelverstöße.
- Nummerntabelle muss wegen der Umstellung in 8.3 neu erzeugt werden (nicht von mir).
