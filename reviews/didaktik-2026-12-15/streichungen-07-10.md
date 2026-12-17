# Straffungsprüfung Kap. 07–10 (Längenbremse, Regeln 3, 4, 6, 7)

Bezug: `git diff 5f4ff9f -- <ordner>`. Geprüft wurden zwei Gruppen: alter Text, den der
abgebrochene Vorgänger in 3cc309b „zurückgeholt“ hatte (nach der alten, inzwischen
aufgehobenen Regel), und neuer oder alter Text, der nach Regel 3 überflüssig ist. Statische
`:::abbildung`-Blöcke blieben unverändert (Phase E). Labels und IDs wurden weder gelöscht
noch umbenannt. Wurde ein Block mit Label in eine Vertiefung verschoben, sind die Verweise
darauf geprüft (siehe „Für den Dozenten“).

Entscheidungen: **H** = bleibt im Haupttext (gekürzt), **V** = in die Vertiefung, **weg** = gestrichen.

## Wortzahlen (Haupttext, Basis 5f4ff9f)

Die Zahlen „ohne Bildunterschriften“ zählen nach Regel 8. `zaehlen.mjs` zählt die
Unterschriften der `:::abbildung`-Blöcke dagegen als Haupttext.

| Kapitel | 5f4ff9f | vorher (zaehlen.mjs) | nachher (zaehlen.mjs) | vorher ohne Bildunterschr. | nachher ohne Bildunterschr. |
|---|---:|---:|---:|---:|---:|
| 07-kq | 10116 | 11164 (+10,4 %) | 10897 (+7,7 %) | 10951 (+8,3 %) | 10684 (+5,6 %) |
| 08-la-misc | 10099 | 10727 (+6,2 %) | 10104 (+0,0 %) | 10647 (+5,4 %) | 10024 (−0,7 %) |
| 09-tensoren | 10060 | 10772 (+7,1 %) | 10338 (+2,8 %) | 10655 (+5,9 %) | 10221 (+1,6 %) |
| 10-differentialrechnung | 22643 | 24153 (+6,7 %) | 23948 (+5,8 %) | 23857 (+5,4 %) | 23652 (+4,5 %) |

Kap. 08 und 09 liegen jetzt unter +2 %. Kap. 07 und 10 liegen darüber. Der verbleibende
Zuwachs besteht dort fast nur aus tragenden Beispielen, Definitionen und Selbsttestfragen,
die nach Regel 3/4 bleiben (siehe „Für den Dozenten“).

## Kap. 07

| Datei | Stelle | Text (wörtlich) | Entsch. | Grund |
|---|---|---|---|---|
| S71 | Einleitung, Anwendungen | „, im Training :k[neuronaler Netze]{#neural-network} (der quadratische Verlust ist ein KQ-Kriterium), in der Computer Vision (Kamerakalibrierung, 3D-Rekonstruktion aus 2D-Bildern), im Signal Processing (De-Noising, Signalschätzung) und in der Geodäsie (GPS-Positionsbestimmung gleicht widersprüchliche Distanzmessungen aus)“ | weg | Anwendungsliste (Regel 3), von 3cc309b zurückgeholt, war in Phase A (07a #9) gestrichen. Der Satz endet jetzt bei „(dort löst man iterativ gewichtete KQ-Probleme).“ |
| S72 | Kondition | „Wie empfindlich genau, hängt zusätzlich von der Richtung von $\bb$ innerhalb des Spaltenraums und von den Singulärrichtungen von $\bA$ ab.“ | weg | technische Feinheit ohne Folgen, zurückgeholt |
| S72 | Literatur | „mit der vollständigen Störungsanalyse inklusive des Beweises …; zum KQ-Problem als Optimierungsproblem und seiner Rolle in der Regression außerdem“ → „mit dem Beweis von @satz:stoerung-der-designmatrix-erste-ordnung; zum KQ-Problem in der Regression MML §7.1 und §9.2.“ | H (gekürzt) | Rückkehr zur kürzeren Fassung |
| S73 | Orthogonale Transformation | „Jedes $\bx$ liefert im transformierten Problem also denselben Zielfunktionswert wie im ursprünglichen; insbesondere stimmen die Minimierer überein.“ → „Also stimmen auch die Minimierer überein.“ | H (gekürzt) | Wiederholung des eben Gezeigten |
| S74 | MGS | „MGS ändert in @eq:gram-schmidt-schritt nur eines: Es berechnet $R_{jk}$ nicht als $\bq_j^\top\ba_k$ aus der Originalspalte, sondern als $\bq_j^\top\bv$ aus dem Rest $\bv$, der von $\ba_k$ nach Abzug der Anteile längs $\bq_1, \dots, \bq_{j-1}$ noch übrig ist. Der Unterschied zeigt sich erst ab der dritten Spalte.“ | V | Detail der Variante, an den Anfang von `::::vertiefung[Numerische Stabilität der Gram-Schmidt-Varianten]`. Haupttext jetzt: „Das *modifizierte Gram-Schmidt-Verfahren* (MGS) ordnet dieselbe Rechnung nur um. In exakter Arithmetik ändert das nichts, …“ |
| S75 | Beweis nach `:::satz[#wahl-von-c-und-s]` | ganzer `::::beweis` (4 Schritte) | V | in `:::::vertiefung[Beweis der Wahl von c und s]`. Satz und Formeln bleiben im Haupttext. |
| S75 | Householder, Vorzeichenwahl | „$v_1 = a_1 - \alpha = $“; „Dabei gilt $\sign(0) := 1$, sonst wäre für $a_1 = 0$ auch $\alpha = 0$ und die Spiegelung träfe nicht mehr die Achse. Für $\ba = \bnull$ ist nichts zu eliminieren.“ | H (gekürzt) | Sonderfälle ohne Folgen. $\sign(0) := 1$ steht weiter in der Formelzeile. |
| S76 | SVD-Lösung | „Außerdem *konstruiert* @eq:svd-loesung-des-kq-problems die Lösung explizit: Liegt die SVD vor, bleiben nur Matrix-Vektor-Produkte.“ | weg | zurückgeholt, laut 07b #19 ohne Beitrag |

Nicht gestrichen: die beiden in 3cc309b zurückgeholten Selbsttestfragen in S71 (`AA⁺b = proj b`,
`b = proj_V b + proj_{V⊥} b`), weil Selbsttestfragen nach Regel 4 bleiben, und das
Mittelwert-Beispiel in S71 (kleinstes durchgerechnetes Beispiel im Kerntext).

## Kap. 08

| Datei | Stelle | Text (wörtlich) | Entsch. | Grund |
|---|---|---|---|---|
| S81 | Eigenwertprobleme | „An beiden wird aktiv geforscht.“ | weg | zurückgeholt, Ausblick |
| S81 | `:::bemerkung[#warum-das-charakteristische-polynom-kein …]` | ganze Bemerkung | V | in `::::vertiefung[Warum das charakteristische Polynom kein Algorithmus ist]`. Vorangehender Satz jetzt „…taugt dieser Weg allerdings wenig (@bemerkung:warum-das-charakteristische-polynom-kein).“ Label bleibt, Verweise S85:10, S85:92 funktionieren weiter. |
| S81 | Ähnlichkeitssatz, Beweis Teil (2) | „Teil (2) folgt direkt aus der Definition von $\bB$. … $\by \neq \bnull$.“ | V | in die bestehende Beweis-Vertiefung, umbenannt in `:::::vertiefung[Beweis der beiden Teile]`, danach „Teil (1) zeigen wir über das charakteristische Polynom:“ |
| S81 | Liste der Zielgestalten | „Analog gibt es LU- und Cholesky-Iterationen.“ | weg | Feinheit ohne Folgen |
| S81 | dto. | „In der Praxis kommen zu beiden noch Techniken hinzu, die sie stabil und schnell genug machen: *Shifted QR* und *Implicitly Restarted Lanczos*.“ | weg | Ausblick |
| S81 | QR-Iteration | „Im allgemeinen Fall konvergiert $\bQ_k$ gegen den Orthogonalfaktor der Schur-Zerlegung; nur dessen erste Spalte ist ein Eigenvektor, die übrigen rechnen wir aus der Dreiecksmatrix zurück.“ | weg | technische Feinheit |
| S81 | Aufwand-Bemerkung | „Für große dünnbesetzte Matrizen sind iterative Verfahren wie die Lanczos-Iteration (@bemerkung:welche-zielgestalt-welches-verfahren) und ihre Varianten für die SVD noch schneller; sie kommen in @sec:anwendungen wieder vor.“ | weg | Ausblick, in S82 ohnehin ausgeführt |
| S81 | Quiz-Erklärung (Frage bleibt) | „Bei symmetrischem $\bA$ heißt das anschaulich: Der Startvektor steht senkrecht auf dem gesuchten Eigenvektor.“ | weg | zurückgeholt |
| S82 | Aufwand der partiellen SVD | „; hinzu kommen Orthogonalisierung und eine Schrittzahl, die von den Abständen zwischen den Eigenwerten und der Toleranz abhängt, sodass sich kein pauschaler Beschleunigungsfaktor wie $p/k$ angeben lässt“ | weg | zurückgeholt, Feinheit |
| S82 | R-Lauf | „In diesem Lauf ist `irlba` auch die schnellere der beiden.“ | weg | zurückgeholt |
| S82 | PageRank | „Auch die aufgefüllten leeren Spalten liefern einen Vektor mit lauter gleichen Einträgen, hier aus der Summe über die Seiten ohne Links, geteilt durch $n$.“ | weg | Feinheit ohne Folgen |
| S83 | Beweis von Korollar zahl-der-iterationen | ganzer Beweis | V | in `:::::vertiefung[Beweis der Schrittzahl]` |
| S83 | dto. | „; auch Verfahren vom Krylov-Typ wie das der konjugierten Gradienten erreichen die Lösung in exakter Arithmetik nach höchstens $n$ Schritten“ | weg | Ausblick (CG folgt in Kap. 12) |
| S84 | `bemerkung ein-fester-vektor-ist-nicht-jeder-vektor`, 2. Absatz | „Gleichmäßige Aussagen sind trotzdem möglich … gleichzeitig gut treffen.“ | V | ans Ende von `::::vertiefung[Sketching für ein Kleinste-Quadrate-Problem]`, eingeleitet mit „Für alle $\bx$ zugleich gilt @satz:zufaellige-einbettung-eines-festen nicht (@bemerkung:ein-fester-vektor-ist-nicht-jeder-vektor).“; `:k[Unterraum]{#subspace}` dort ohne Link |
| S84 | SRHT-Absatz | „Subsampling zieht nur $m$ Komponenten … beschnittene (pruned) Varianten kommen unter zusätzlichen Implementationsannahmen mit weniger aus.“ | weg | doppelt zur Vertiefung „Vergleich der Sketching-Matrizen“; dort ergänzt: „- **SRHT** (*Subsampled Randomized Hadamard Transform*) verbindet beides.“ |

## Kap. 09

| Datei | Stelle | Text (wörtlich) | Entsch. | Grund |
|---|---|---|---|---|
| S91 | Bilinearität | „Dieselbe Rechnung ohne die geometrische Deutung zeigt zugleich, dass die Multiplikation reeller Zahlen $(\cblue{x_1}, \cgreen{x_2}) \mapsto \cblue{x_1}\cgreen{x_2}$ bilinear ist“ | weg | zurückgeholt, Nebenbemerkung |
| S92 | Tensor-Hardware | „Solche Rechnungen bestehen aus sehr vielen gleichartigen Multiplikationen und Additionen auf regelmäßig angeordneten Zahlen. Spezialisierte Rechenwerke wie Googles TPUs und NVIDIAs Tensor Cores führen sie blockweise aus; für das maschinelle Lernen ist diese Hardware eine Voraussetzung.“ | weg | Ausblick |
| S93 | Äußeres Produkt, Probe | „Zur Probe mit $\bM$ aus @beispiel:aeusseres-produkt-zweier-vektoren: Für $\bx = (1, 1, 0)^\top$ ist $\inner{\cgreen{\bw}, \bx} = -2 + 3 = 1$ und $\bM\bx = (1, 2)^\top = \cblue{\bv}$. Für $\bx = (3, 2, 0)^\top$ ist $\inner{\cgreen{\bw}, \bx} = -6 + 6 = 0$ und $\bM\bx = \bnull$.“ | weg | zweite Rechnung zum selben Punkt |
| S93 | Attention | Absatz „Auch der Aufmerksamkeitsmechanismus (attention) moderner Sprachmodelle … eines je Spalte.“ | V | in `:::vertiefung[Empirische Kovarianz und Attention]` vor „In der Attention-Formel ist…“. Dabei weg: „Wie $\bU_r\bSigma_r\bV_r^\top$ in @bemerkung:die-svd-als-summe-aeusserer-produkte“ (zurückgeholt) |
| S93 | Indexnotation | „Beim Lesen anderer Texte müssen wir die Unterscheidung selbst treffen.“ | weg | zurückgeholt |
| S94 | Anwendungsliste Tensorprodukt-Basen | Punkte „**Finite-Elemente-Methoden:** Auf Rechteckgittern werden Lösungen partieller Differentialgleichungen durch tensorbasierte Polynome approximiert.“ und „**Numerik:** Dünne Gitter (sparse grids) wählen aus den $(d+1)^k$ Basisfunktionen gezielt aus und drücken den Aufwand damit weit unter den des vollen Produktgitters.“ | weg | Anwendungsliste. Ersetzt durch „Für wenige Variablen wird die Konstruktion trotzdem viel verwendet, in der Statistik als Tensorprodukt-Splines für die multivariate Regression, etwa in generalisierten additiven Modellen (generalized additive models, GAM).“ |
| S94 | `:::bemerkung[#kronecker-designmatrix-tensorprodukt-splines]` (mit R-Code) | ganze Bemerkung | V | in `::::vertiefung[Anwendung: Designmatrix für Tensorprodukt-Splines]`. Label bleibt, Verweis S95:51 funktioniert. |
| S95 | Vertauschte Faktoren | „Die Formatprobe bemerkt den Tausch nicht, denn Zeilen- und Spaltenzahl eines Kroneckerprodukts sind Produkte der Zeilen- bzw. Spaltenzahlen beider Faktoren. … haben deshalb stets dasselbe Format, hier“ → „Am Format ist der Tausch nicht zu erkennen, beide Kroneckerprodukte sind $4 \times 4$.“ | H (gekürzt) | zurückgeholte längere Fassung |

## Kap. 10

| Datei | Stelle | Text (wörtlich) | Entsch. | Grund |
|---|---|---|---|---|
| S101 | o-Notation | „; für reelles $h$ ist $o(\left\|h\right\|)$ dasselbe wie $o(h)$, denn $g(h)/h$ und $g(h)/\left\|h\right\|$ unterscheiden sich höchstens im Vorzeichen“ | weg | zurückgeholt, Feinheit |
| S101 | Einleitung | „, und zwar in beliebigen normierten Räumen“ | weg | zurückgeholt |
| S101 | Allgemeiner Ableitungsbegriff | „; einem metrischen Raum ohne Vektorraumstruktur fehlt der lineare Teil“ | weg | zurückgeholt, Feinheit |
| S101 | vor der Fréchet-Definition | „Sie reicht für alle endlich-dimensionalen Räume und für einige unendlich-dimensionale; schwächere Varianten (Gateaux- und Hadamard-Ableitung) brauchen wir in diesem Kapitel nicht.“ | weg | zurückgeholt, Ausblick |
| S101 | nach der Definition | „*Linear in $h$, beliebig in $x$.* Die Abbildung $h \mapsto \cgreen{D_x f(h)}$ ist linear, so wie in @bemerkung:was-hier-eigentlich-linear-ist. Wie $\cgreen{D_x f}$ von $x$ abhängt, schreibt die Definition in keiner Weise vor.“ | weg | zurückgeholt, wiederholt @bemerkung:was-hier-eigentlich-linear-ist |
| S102 | Ableitungsformate | „@sec:zusammenfassung kommt kurz darauf zurück.“ | weg | zurückgeholt |
| S102 | Zeilenkonvention | „, und wir müssen die beiden Fälle weder unterscheiden noch ineinander umrechnen“ | weg | zurückgeholt |
| S102 | Gradientenabstieg | „Wer den Gradienten von vornherein als Spalte definiert, spart hier das $^\top$ und braucht es dafür in der Kettenregel (@bemerkung:zeilenvektor-nicht-spaltenvektor).“ | weg | zurückgeholt, wiederholt die Bemerkung |
| S102 | dto. | „Wie eng dieser Spielraum ist, hängt an der Hesse-Matrix (@sec:hoehere-ableitungen);“ | weg | zurückgeholt, Vorgriff |
| S103 | Quadrieren in der Ebene | „Wer die Ebene als komplexe Zahlenebene liest, erkennt darin die Abbildung $z \mapsto z^2$.“ | weg | zurückgeholt, Nebenbemerkung |
| S103 | Widget-Text | „und ist bei $h = 0{,}075$ auf drei Stellen richtig“ | weg | zurückgeholt |
| S103 | Backpropagation | „also Gewichte und Biases,“ | weg | zurückgeholt; die Gewichtsmatrix wird im Folgesatz eingeführt |
| S103 | dto. | „; in der folgenden Formel hängt sie bei festem $\wh{\by}$ nicht noch einmal direkt von den Parametern ab“ | weg | zurückgeholt, Feinheit |
| S105 | Betrag | „Er ist kein Exot: Als absoluter Verlust $\left\|y - \wh{y}\right\|$ und als Strafterm des Lasso (@sec:optim/beschraenkt) steht er in statistischen Zielfunktionen.“ | weg | Anwendungshinweis/Vorgriff (Regel 3) |
| S107 | Widget Definitheit | „Steht ein Eigenwert genau auf null, so werden aus den Ellipsen Parallelen.“ (Satz wieder wie in 5f4ff9f: „Schieben wir einen Eigenwert unter null, so werden aus den Ellipsen Hyperbeln …“) | weg | nimmt die Antwort der Selbsttestfrage „Rinne (halbdefinit)“ vorweg und steht dort ohnehin |

Nicht gestrichen in Kap. 10 (geprüft): die neuen tragenden Beispiele
(`gradient-einer-quadratischen-funktion` an neuer Stelle mit Definition der partiellen
Ableitung, `jacobimatrix-drei-mal-zwei`, `kettenregel-kurve-dann-feld`,
`taylor-zweiter-ordnung-von-hand`, `newton-schritte-von-hand`), die Herleitung
$\varphi''(0) = \bh^\top\bH\bh$, die Eigenwert-Begründung des Hesse-Kriteriums und die
Format-Warnung zur Gradientenmatrix in S104. Das sind Definitionen, Sachkorrekturen oder das
eine Beispiel je Begriff.

## Zahl der Eingriffe

- Kap. 07: 9 Stellen (5 weg/gekürzt, 2 in Vertiefungen, 2 gekürzt im Haupttext)
- Kap. 08: 15 Stellen (10 weg, 5 in Vertiefungen)
- Kap. 09: 8 Stellen (5 weg, 2 in Vertiefungen, 1 gekürzt)
- Kap. 10: 15 Stellen (alle weg; 13 davon aus 3cc309b zurückgeholt)

Zusammen 47 Stellen, davon 9 Verschiebungen in Vertiefungen.

## Für den Dozenten

1. **Kap. 07 bleibt bei +5,6 %** (ohne Bildunterschriften). Weitere Kandidaten, die ich nicht
   gestrichen habe, weil sie unter Regel 4 fallen oder ein Beispiel tragen:
   - die beiden von 3cc309b zurückgeholten Erkennungsfragen im S71-Quiz
     (`AA⁺b = proj b`, `b = proj_V b + proj_{V⊥} b`, zusammen ≈ 75 Wörter). Autor 07a #10 und
     der Prüfer hatten sie gestrichen. Nach Regel 4 bleiben Selbsttestfragen. Bitte entscheiden.
   - das Mittelwert-Beispiel in S71 samt Folgesatz (≈ 90 Wörter)
   - das QR-Zahlenbeispiel in S74 (vom Orchestrator in den Haupttext geholt) und das
     R-Beispiel in S76
   - in S73 die Sätze zu dünnbesetzten Matrizen und „Grundsätzlich instabil“
2. **Kap. 10 bleibt bei +4,5 %.** Der Rest des Zuwachses besteht aus neuen tragenden
   Beispielen und Herleitungen (siehe oben). Weiter herunter ginge es nur, wenn eines davon in
   eine Vertiefung wandert. Am ehesten kommen in Frage: der Ridge-Satz in S107 („Die
   Ridge-Zielfunktion … positiv semidefinit“, ≈ 50 Wörter) und die Zahlenprobe zur
   Gradientenrichtung in S102 („Längs $\be_1$ steigt $f$ dort mit $5$ …“, ≈ 30 Wörter).
3. **Doppelung Kap. 10 / Kap. 12 (Newton):** `bemerkung:drei-vorbehalte` in S108 (Absatz
   „Die Inverse ist eine Schreibweise, keine Rechenanweisung … Cholesky …“) steht fast gleich
   in S124 (`bemerkung:was-der-schritt-voraussetzt-und-wie-wir`). Weil Kap. 12 auf Kap. 10
   aufbaut, gehört die Kürzung nach S124. Kap. 12 lag außerhalb meines Auftrags, deshalb habe
   ich dort nichts geändert. `bemerkung:warum-statistik-und-ml-voll-davon-sind` (S108) bleibt
   im Haupttext, weil S121:641 und S124:564 aus dem Haupttext darauf verweisen.
4. **Labels, die jetzt in Vertiefungen stehen** (alle Verweise geprüft, Nummern unverändert):
   `bemerkung:warum-das-charakteristische-polynom-kein` (S81, verwiesen aus S85:10 und S85:92),
   `bemerkung:kronecker-designmatrix-tensorprodukt-splines` (S94, verwiesen aus S95:51). Die
   Beweise in S75 (Givens), S81 (Ähnlichkeitssatz) und S83 (Schrittzahl) stehen jetzt in
   Vertiefungen. Die Sätze selbst bleiben im Haupttext.
5. `gen-numbers --check` meldet „unverändert“. Durch die Verschiebungen hat sich also keine
   Nummer verschoben, und `npm run gen:numbers` ist für 07–10 nicht nötig.

## Prüfungen

- `npm run typecheck:mdx`: 450 Dateien, ohne Fehler
- `node scripts/gen-numbers.mjs --check`: unverändert
- `npm run test:mdx`: 158/158 Fixtures, Orakel-Regressionstest bestanden
- `npm run verify:numbers`: 160 Prüfscripte erfolgreich
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße
