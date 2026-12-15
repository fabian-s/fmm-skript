# Streichungsprüfung Kapitel 02–06

Grundlage: `git diff 5f4ff9f -- src/chapters/0[2-6]-*/S*.mdx`, jede entfernte
Stelle einzeln gegen den aktuellen Text (und, wo nötig, gegen das Widget)
gehalten. Zurückgeholt wurde wortgleich oder minimal angepasst; nichts Neues
der Autoren wurde gestrichen. Geändert: S33, S43, S52, S61, S62, S64.

## Kapitel 02 (Algorithmen)

| Datei | Gestrichene Stelle | Entscheidung |
| --- | --- | --- |
| S21 | „In R (Doppelpräzision) werden deshalb beide Terme …" | bleibt: nur umgestellt, R und Doppelpräzision stehen im neuen Satz davor |
| S23 | „der Speicher wächst dabei langsamer als die Rechenzeit" | bleibt: ersetzt durch die genauere Fassung ($nd + dm + nm$, Vierfaches) |
| S23 | Zahlfrage $n^2$ gegen $1000n + 10\,000$, alter Wortlaut | bleibt: dieselbe Frage, Richtung („schneller") im Original verdreht, jetzt richtig |
| S24 | „die Vergleichsfolge $b_n$ ist gegenüber $a_n$ nicht vernachlässigbar" | bleibt: ersetzt durch die gleichwertige, direktere Lesart („unter einem festen Vielfachen von $b_n$") |
| S25 | Summenformel, Toleranz der Zahlfrage | keine Streichung |

## Kapitel 03 (Matrizen, Spur, Norm)

| Datei | Gestrichene Stelle | Entscheidung |
| --- | --- | --- |
| S31 | Bemerkung: „Frobenius-Norm ist das Analogon zur euklidischen Vektornorm … auch für rechteckige Matrizen definiert" | bleibt: echte Wiederholung, der Absatz unmittelbar vor der Definition sagt beides („wie einen langen Vektor", $\R^{m \times n}$) |
| S31 | Zahlfrage „Voreinstellung defekt (Jordan) im Widget" | bleibt: nur am Widget ablesbar; dieselbe Matrix, Lösung und Erklärung stehen in der neuen Fassung |
| S32 | „Sie behandeln die Matrix aber wie einen langen Vektor, und jede Umordnung der Einträge lässt die Norm unverändert." | bleibt: echte Wiederholung des Kastentexts direkt darüber („Einträge durchtauschen … alle drei Normen bleiben gleich") |
| S33 | Vorverweis „In @beispiel:beispiel-3-4-6 berechnen wir aus denselben Eigenwerten die Schattennormen dieser Matrix." | **zurückgeholt** (wortgleich, am Ende von @beispiel:visualisierung) |
| S33 | Formel der $p$-Norm vor „Die wichtigsten Operatornormen" | bleibt: nach S32 verschoben, hier Verweis `@sec:matrixnormen` |
| S33 | Orthogonalmatrizen: „Für die :k[Konditionszahl] folgt $\kappa_2(\bQ) = \|\bQ\|_2\|\bQ^{-1}\|_2 = 1$ …" | **teilweise zurückgeholt**: Pop-up-Link und das Produkt $\|\bQ\|_2\|\bQ^{-1}\|_2$ wieder in der Klammer; der neue Satz („verlängert keinen Fehlervektor", Verweis auf @sec:eigenschaften) bleibt |
| S33 | `:d[Spur]` im zweiten Beispiel | bleibt: zum ersten Auftreten verschoben |

## Kapitel 04 (Fehler)

| Datei | Gestrichene Stelle | Entscheidung |
| --- | --- | --- |
| S41 | Lemma „Es gilt", Notation $\bz \to \bv$ | keine inhaltliche Streichung |
| S41 | Unterschrift „(Maschinenarithmetik)" in @eq:eq-4-1-1 | bleibt: ersetzt durch „(Rundung, Approximation)", passt zum Text darunter |
| S41 | Selbsttestfrage „Der absolute Fehler trägt mehr Information als der relative" (wahr) | bleibt ersetzt: von Autor und Prüfer als mehrdeutig eingestuft ($\delta$ enthält $\|\bv\|$); die neue Frage prüft denselben Punkt, die alte Erklärung steht vollständig in der neuen. Für den Dozenten: bei Bedarf zusätzlich wieder einsetzen. |
| S42 | „Konditionszahlen sind also lokale Größen …" | bleibt: als eigener Spiegelstrich erhalten |
| S42 | Voreinstellung des Widgets mit Zahlen ausgeschrieben | bleibt: steht jetzt im Beispiel, auf das verwiesen wird |
| S43 | „Ob SGD konvergiert und wogegen, hängt außer von der Lernrate auch von Annahmen an $L$, an die Gradientenschätzung und an den Lernratenplan ab." | **zurückgeholt** (wortgleich, Ende des SGD-Beispiels): Vorbehalt; die Spiegelstriche davor nennen nur „geeignete Annahmen" |
| S43 | „Die $o(1)$-Terme machen explizit, dass dies eine asymptotische Aussage …" | bleibt: umformuliert, Inhalt vollständig erhalten |
| S44 | „kleinste Verstärkungsfaktoren" | bleibt: Korrektur („größte … im Grenzfall kleiner Störungen") |

## Kapitel 05 (LGS)

| Datei | Gestrichene Stelle | Entscheidung |
| --- | --- | --- |
| S52 | „Ob Kleinste-Quadrate-Schätzer (@sec:kq/problem) oder gemischtes Modell: …" | **zurückgeholt** (wortgleich; der neue Satz zu den Normalengleichungen folgt danach): Statistikbezug „gemischtes Modell" und Verweis waren ersatzlos weg |
| S52 | „Größenordnung (@sec:algos/landau) … in der versteckten Konstanten ein Mehrfaches" | bleibt: durch die genauere Zählung ($n^3$ gegen $n^3/3$) ersetzt; der Verweis auf @sec:algos/landau steht weiter unten in derselben Datei |
| S52 | Selbsttestfrage „Rückwärtssubstitution hat Komplexität $O(1)$" (falsch) | **zurückgeholt** (wortgleich, alte Position): weder falsch noch mehrdeutig, war reine Budgetstreichung |
| S53 | Beispiel LU 3×3, alter Platz; „Die Multiplikatoren wandern mit ihrem ursprünglichen Vorzeichen nach $\bL$" | bleibt: Beispiel vorgezogen, Satz umformuliert erhalten |
| S53 | „nur noch vier Nachkommastellen" | bleibt: Präzisierung zu „rund vier Stellen" |
| S53 | Zahlfrage „Ab wie vielen rechten Seiten … günstiger?" (2) | bleibt: wortgleiche Schätzfrage samt Antwort im Widget `LUKosten.tsx` direkt darüber |
| S54 | „**SPD**-Matrizen sind symmetrisch und positiv definit." | bleibt: in die Definition gezogen |
| S54 | Winkelangaben $45^\circ, 135^\circ, \dots$ „genau null" | bleibt: „auf den Winkelhalbierenden", gleichwertig |
| S54 | „sonst bleibt nur positive Semidefinitheit" | bleibt: jetzt begründet („stets positiv semidefinit") |
| S54 | „Faktoren $\bL$ und $\bU$ der LU-Zerlegung so wählen, dass $\bU = \bL^\top$" | bleibt: gleichwertig und richtiger ersetzt (Cholesky-$\bL$ hat keine Einsdiagonale) |
| S54 | Zahlfrage $L_{22}$ „zeigt der Sampler" | bleibt: dieselbe Frage ohne Ablesen |

## Kapitel 06 (SVD)

| Datei | Gestrichene Stelle | Entscheidung |
| --- | --- | --- |
| S61 | Selbsttestfrage „Jede symmetrische Matrix … $\bQ\bD\bQ^\top$" (wahr) samt Erklärung („Mehr sichert die Symmetrie nicht …") | **zurückgeholt** (wortgleich, alte Position): richtig und eindeutig, die Erklärung trägt eigenen Inhalt |
| S62 | „In der Basis aus den Spalten von $\bV$ skaliert $\bA^\top\bA$ also nur entlang der Achsen." | **zurückgeholt** (wortgleich, vor dem neuen Absatz zum Maximierungsproblem) |
| S62 | Definition Singulärwerte: „positive … Quadratwurzeln der positiven Eigenwerte; mit Nullen ergänzt" | bleibt: durch $\sigma_i = \sqrt{\lambda_i}$ gleichwertig ersetzt |
| S62 | Bemerkung: Maximierungsproblem aus @sec:motivation | bleibt: in den neuen Absatz davor verschoben |
| S62 | „$\sigma_i = 0$ genau dann, wenn $\lambda_i = 0$"; „in der erweiterten Liste ist das $\sigma_n = 0$" | bleibt: folgt jetzt unmittelbar aus der Definition bzw. dem letzten Spiegelstrich |
| S62 | Konvention breite Matrizen: „… ohne dass die Nullen weitere Diagonaleinträge wären" | **zurückgeholt** (als Halbsatz am Ende des Spiegelstrichs, mit „von $\bSigma$"): Präzisierung |
| S62 | Definition Singulärvektoren: „bei $m<n$ enthält sie die zusätzlichen erzwungenen Nullen" | bleibt: Wiederholung der Bemerkung, auf die verwiesen wird |
| S62 | „das Vorzeichen dürfen wir frei wählen"; „womöglich mit anderen Vorzeichen" | bleibt: konkreter ersetzt, Verweis auf die Bemerkung erhalten |
| S62 | „Sammeln wir die rechten Singulärvektoren als Spalten …"; „optimale Richtungen" | bleibt: durch die Herleitung $\bA\bV = \bU\bSigma$ bzw. die genaue Beschreibung ersetzt |
| S62 | Zahlfrage Verhältnis $\sigma_1/\sigma_2 = 2{,}547$ | bleibt: Ablesefrage; Verhältnis und Bezug zu $\kappa_2$ stehen im Beispiel „Singulärwerte der Beispielmatrix" |
| S63 | „Die Spalten von $\bU_r$ … Daraus folgen die Aussagen 1 und 2 …" | bleibt: ausführlicher ersetzt |
| S64 | Bemerkung: Fehler in Spektral- und Frobeniusnorm | bleibt: in den Absatz nach dem Satz verschoben |
| S64 | Kriterium 3: „Wenn $\sigma_1$ die übrigen Singulärwerte weit überragt, ist der Energieanteil schon bei $k = 1$ nahe bei eins, obwohl die Approximation noch grob ist." | **zurückgeholt** (wortgleich; der neue Satz schließt mit „Das Kriterium rechnet mit Quadraten …" an) |
| S64 | Zahlfragen Energie 98,59 % und Empfehlungs-Widget (1,8) | bleibt: Ablesefragen, Inhalt in den neuen Fassungen erhalten |
| S64 | Frage diag(2,5; 2,5) | war bereits von der Gegenprüfung zurückgeholt |
| S65 | „truncated SVD" | bleibt: erhalten in Klammern |

## Wortzahlen danach (Haupttext gegenüber 5f4ff9f)

| Kapitel | vorher | nach Autoren | jetzt |
| --- | --- | --- | --- |
| 02-algos | 7214 | 7375 (2,2 %) | 7375 (2,2 %) |
| 03-matrix-spur-norm | 8049 | 8369 (4,0 %) | 8388 (4,2 %) |
| 04-fehler | 7114 | 7396 (4,0 %) | 7419 (4,3 %) |
| 05-lgs | 6907 | 7179 (3,9 %) | 7216 (4,5 %) |
| 06-svd | 10591 | 11086 (4,7 %) | 11190 (5,7 %) |

## Prüfungen

- `npm run test:mdx`: 158/158, Orakeltest bestanden.
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße.
- `npm run typecheck:mdx`: bricht im Gesamtlauf an der neuen ID
  `grad-2-ein-rekursionsschritt` aus Kapitel 13 ab (fremder Agent, braucht
  `gen:numbers`). Die 30 `S*.mdx` der Kapitel 02–06 einzeln über
  `typecheckMdxSources` geprüft: 0 Fehler.

## Offen für den Dozenten

- S41: die ersetzte Frage „Der absolute Fehler trägt mehr Information …" ist
  nicht zurückgeholt (als mehrdeutig eingestuft). Wer sie für eindeutig hält,
  kann sie zusätzlich wieder einsetzen.
- S24: die alte Lesart von Groß-O („$b_n$ gegenüber $a_n$ nicht
  vernachlässigbar") ist durch eine gleichwertige ersetzt, nicht zurückgeholt.
