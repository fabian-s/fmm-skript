# Zusammenfassung: offene Punkte für den Dozenten (Didaktik-Durchgang 2026-12-15)

Stand: 16.12.2026, Commit `6d8f506`. Gesammelt aus allen Berichten in diesem Ordner (Phase A,
Gegenprüfungen, `streichungen-*.md`, `C-popups.md`). `13-pruefung.md` und die Phase-B-Berichte
`B-*.md` lagen beim Schreiben noch nicht vor; ihre Punkte fehlen hier. Jeder Punkt ist gegen den
aktuellen Text geprüft; was ein späterer Schritt schon erledigt hat, steht in §5.

## 1. Überblick

- Phase A: alle 13 Kapitel in 27 Scherben überarbeitet (Fehler, Stolperstellen, Beispiele,
  Selbsttestfragen; nur MDX). Gegenprüfung mit Nachrechnen für Kap. 3–12; Kap. 13 läuft.
- Streichungsprüfung Kap. 02–06 (holte budgetbedingt Gestrichenes zurück), danach unter der
  Längenbremse Straffungsprüfung Kap. 07–10 (47 Stellen gestrichen oder in Vertiefungen).
- Phase C: 134 Pop-ups an die Skriptnotation angeglichen, 7 neue angelegt, aber noch nicht im
  Text verlinkt. Phase E (64 Randabbildungen) kam über PR #11 dazu.
- Haupttext laut `zaehlen.mjs` (zählt Bildunterschriften mit, die nach Regel 8 nicht zählen):
  01 +0,4 %, 02 +2,2 %, 03 +6,1 %, 04 +6,5 %, 05 +6,2 %, 06 +6,8 %, 07 +7,7 %, 08 0,0 %,
  09 +2,8 %, 10 +5,8 %, 11 +8,1 %, 12 +5,5 %, 13 +2,5 %. Ohne Unterschriften (Berichte):
  07 +5,6 %, 08 −0,7 %, 09 +1,6 %, 10 +4,5 %, 12 +4,2 %; 03–06 lagen vor den Bildern bei
  +4,2 bis +5,7 %, 11 bei +6,0 %. Ziel der Längenbremse: +2 % je Kapitel.

## 2. Entscheidungen, die nur der Dozent treffen kann

Format: **Ort.** Frage. *Optionen.* *Empfehlung des Berichts.* (Quelle)

### 2.1 Fachlich strittig oder nur an Quelle/Folie prüfbar

1. **`01-intro/S11.mdx:73` (Tabelle), `05-lgs/S51.mdx:147`.** Trägt die Quelle den Rekord
   $O(n^{2{,}25+\varepsilon})$ (Preprint Okt. 2026, in `5f4ff9f` eingetragen)? *Lassen; „laut
   einem Preprint von 2026"; zurück auf ω < 2,3714 (dann S11: Zeile ≈ 1,3·10⁷, Satz darunter
   ≈ 3·10⁹, Faktor rund 300).* *Quelle prüfen; unbegutachtet: Preprint nennen.* (01-02 §5, 05 §5)
2. **`04-fehler/S41.mdx:86`, @definition:fehlermass.** „(Semi-)Norm", obwohl Seminormen vorher
   nirgends erklärt sind (später nur „Halbnormen" in S113:652). *„(Semi-)" streichen; Halbsatz zur
   Allgemeinheit.* *Keine Festlegung, weil Definition; Prüfer teilt den Zweifel.* (04 §5,
   04-05-pruefung §3)
3. **`09-tensoren/S94.mdx:21–30`, Definition Tensorprodukt.** Der Zielraum wird durch sich selbst
   erklärt. *Umformulieren: „bilineare Abbildung in einen Vektorraum Z; ihr Bildspann heißt V⊗W";
   lassen.* *Umformulieren.* (09b §5.1, 09-pruefung)
4. **`10-differentialrechnung/S102.mdx`, neue Definition „Partielle Ableitung".** Dass partielle
   Ableitungen allein keine Differenzierbarkeit sichern, steht erst in S109:266. *Ein Satz in
   10.2 oder 10.5 mit Verweis; lassen.* *Ein Satz (Längenbremse: im Kapitel ausgleichen).*
   (10a §5, 10-pruefung-teil1)
5. **`S102`, Zeilenvektor-Bemerkung.** Der Kettenregel-Satz war vorher wörtlich falsch herum und
   ist neu formuliert. *Gegenlesen.* (10a §5)
6. **`08-la-misc/S81.mdx:67–70`.** „Auch die numerische lineare Algebra kennt direkte
   Eigenwertverfahren" passt nicht zu Punkt 1 davor (QR iteriert selbst); dazu die Schwelle
   „n > 1000". *Umformulieren; lassen.* *Nicht entschieden.* (08a §5)
7. **`12-optim/S121.mdx`, Ridge-Absatz im Motivationsbeispiel.** Gestrichen wurde „umgekehrt aber
   nur, solange die Nebenbedingung bindet"; der Rest behauptet nur die richtige Richtung. *So
   lassen; Einschränkung zurück.* *Lassen, außer Genauigkeit gewünscht.* (12a §5.2)
8. **Quellenangaben, ungeprüft:** `06-svd/S64` Faktor „grob viermal" (Flops nach Golub/Van Loan)
   und die Zeile Eckart/Young 1936, Mirsky 1960; `07-kq/S72` „Heath §3.3 mit dem Beweis von
   Satz (Störung der Designmatrix)". *Am Buch prüfen.* (06b §5, 06-pruefung §4, 07-pruefung §5)
9. **`07-kq/S76.mdx:247`, R-Ausgabe.** „QR rund 10⁻¹¹" stammt von einem bestimmten Rechner; auf
   dieser Maschine 1,48·10⁻¹⁰ (QR), 7,04·10⁻¹⁰ (SVD). *Allgemeiner formulieren („unter κε ≈ 10⁻⁹");
   lassen.* *Nicht geändert.* (07b §5.4)
10. **`07-kq`, Selbsttest 7.6 (Singulärwerte 1 und 10⁻¹⁰).** Mathematisch „falsch", aber
    `MASS::ginv` schneidet bei √ε ≈ 1,5·10⁻⁸ ab. *Halbsatz; lassen.* *Halbsatz wäre sinnvoll,
    ist aber neuer Stoff.* (07-pruefung §5)
11. **`13-funktionsapproximation/S131–S132`, Fundamentalsatz der Algebra.** Das Korollar „zu viele
    Nullstellen ⇒ Nullpolynom" folgt schon durch Abspalten von Linearfaktoren, ohne ℂ. *Auf
    Abspalten umstellen; lassen.* *Lassen, weil vermutlich Vorlesungsstoff.* (13a §5.3)
12. **`03-matrix-spur-norm/S33`, Eigenwerte von Orthogonalmatrizen.** ‖Qx‖₂ = |λ|‖x‖₂ setzt
    komplexe Eigenvektoren und komplexe 2-Norm stillschweigend voraus. *Halbsatz; lassen.*
    *Nicht geändert.* (03 §5)
13. **`05-lgs/S52`, „rund n³ … das Dreifache".** Naiv mit 5.3 gerechnet kommt 4n³/3 heraus; n³
    gilt nur bei Ausnutzen der Nullen. *Halbsatz; lassen.* *Lassen (Budget).* (04-05-pruefung §3)

### 2.2 Stoffumfang: Kern oder Vertiefung oder weg

14. **`11-konvexitaet/S115.mdx:354–427`, Bemerkung „Übersicht der Optimierungsprobleme".** Für die
    Leserin weitgehend eine Namensliste (graphisches LASSO, Spike and Slab, tSNE/UMAP/word2vec,
    Strukturgleichungsmodelle). *Je Fall zwei bis drei bekannte Verfahren im Haupttext, Rest in
    Vertiefung „Weitere Verfahren zum Nachschlagen"; lassen.* *Kürzen, spart ≈ 200 Wörter.*
    (11c §5.1)
15. **`10-differentialrechnung/S106.mdx:93–189, 357–433`, Beweise von Produkt- und
    Kettenregel** im Haupttext (≈ 900 Wörter nach Bericht), stehen vor allen Beispielen. *In
    Vertiefungen; lassen.* *Vertiefung, wenn nicht Folienstoff.* (10c §5.2)
16. **`04-fehler/S43.mdx:63–113`, SGD-Beispiel** vor Gradient (Kap. 10) im Kern (≈ 300 Wörter).
    *Vertiefung; lassen.* *Vertiefung.* (04 §5, 04-05-pruefung)
17. **`05-lgs/S54.mdx:86–91`, Hesse-Matrix/Fisher-Information** mit ∂²-Formeln, die die Leserin in
    Kap. 5 nicht lesen kann. *Formeln streichen, in Worten auf Kap. 10 verweisen; lassen.*
    *Streichen (≈ 25 Wörter).* (05 §5)
18. **`07-kq/S74.mdx:162`, QR-Beispiel via Gram-Schmidt** (vom Orchestrator aus der Vertiefung in
    den Haupttext geholt; S74 +15,8 %, ≈ 230 gezählte Wörter, meist Formeln). *Haupttext;
    Vertiefung.* *07b: Haupttext, einziges durchgerechnetes KQ-Problem über QR.* (07b §5.1,
    07-pruefung, streichungen-07-10 §1)
19. **`07-kq/S71`, Selbsttest: zwei zurückgeholte Erkennungsfragen** (`AA⁺b = proj b`,
    `b = proj_V b + proj_{V⊥} b`, ≈ 75 Wörter). Nach Regel 4 bleiben Selbsttestfragen, Autor und
    Prüfer hatten sie gestrichen. *Bleiben; weg.* *Bitte entscheiden.* (streichungen-07-10 §1)
20. **`08-la-misc/S83`, zurückgeholte Widget-Frage (ρ > 1).** Nahezu tautologisch. *Weg, falls
    nicht von Quizfolien; lassen.* (08-pruefung §3)
21. **`10-differentialrechnung/S108.mdx:281–296`, Satz „Taylorentwicklung II"** mit normiertem
    Raum und Banachraum im Haupttext. *ℝⁿ → ℝᵐ im Haupttext, allgemeine Fassung in Vertiefung;
    lassen.* *Umstellen.* (10d §5.3)
22. **`S108`, Korollar ohne die $\bx_0$-Fassung als Display.** *Zurückholen (≈ 45–50 Wörter);
    lassen.* *Lassen, außer als Prüfungsformel gebraucht.* (10d §5.1, 10-pruefung-teil2 §3.1)
23. **`10-differentialrechnung/S104.mdx:255`, Σ(ρ)-Rechnung in Vertiefung.** Einziges
    nicht-diagonales, statistisch motiviertes Handbeispiel. *Kern (≈ 60 Wörter, dafür anderes
    raus); Vertiefung lassen.* *Prüfer: lassen.* (10b §5.1, 10-pruefung-teil1)
24. **`S102`, Definition „Partielle Ableitung" nummeriert im Kern.** *Lassen; zur unnummerierten
    Erinnerung schrumpfen, falls die Vorlesung sie voraussetzt.* *Lassen.* (10a §5)
25. **`12-optim/S121.mdx:663`, Fixpunktiteration nur in Vertiefung.** *Prüfungsstoff → in den
    Kern; lassen.* (12a §5.1)
26. **`12-optim/S123.mdx:687`, Standardisieren als Vertiefung.** *Kern (≈ 120 Wörter); lassen.*
    *Lassen.* (12b §5)
27. **`12-optim/S125.mdx`, drei neue Vertiefungen** (Multinomial-ML :157, Schattenpreis :259,
    Eckenschwelle :375; zusammen ≈ 500 Wörter, Datei gesamt +26 %). *Alle behalten; einzeln
    streichen.* *Nutzenreihenfolge: Schattenpreis, Multinomial-ML, Eckenschwelle.* (12d §5)
28. **`13-funktionsapproximation/S133.mdx:314`, Bemerkung „Der Ausweg: orthogonalisierte
    Basen"** (≈ 380 Wörter). *Gram-Schmidt-Absatz bis P₂ in Vertiefung, Rest lassen; lassen.*
    *Verschieben.* (13a §5.4)
29. **`13-funktionsapproximation/S134.mdx:479–491`, R-Bemerkung (`df`, `intercept`).** *In
    Vertiefung; lassen.* *Lassen: häufigste Falle beim Nachrechnen.* (13b §5)
30. **`S137.mdx:369` und `S138.mdx:381`: in Vertiefungen gewandert** sind „Warum die
    Residuenquadratsumme auch steigen kann" (≈ 60 Wörter) und die Nichtmonotonie des Bias
    (K = 8 → 9). *Lassen; zurück in den Kern.* *Lassen.* (13c §5.2, 13d §6)
31. **`11-konvexitaet`, fehlende Verkettungsregeln.** Weder „f(A x + b)" noch „konvex und monoton
    wachsend nach konvex" steht in @satz:operationen-die-konvexitaet-erhalten. *Eine fünfte Regel
    ergänzen (Kernsatz ändert sich); lassen.* *Affine Verkettung wäre die nützlichste
    Ergänzung.* (11b §5, 11-pruefung §4.2)
32. **`01-intro/S12`, Vertiefung „Die Kapitel im Detail".** Welche Voraussetzungen hat Kap. 13
    wirklich? *Nur der Dozent weiß es.* (01-02 §5)
33. **`02-algos/S25.mdx:121`, Memoisierungs-Satz** (fängt einen Irrtum ab, vermutlich über die
    Folien hinaus) und **`S23.mdx:248`, neuer Listenpunkt „Kubisch"** in einer Folienliste.
    *Lassen; streichen.* (01-02 §5)
34. **Ergänzungsvorschläge, die in Phase A am Budget scheiterten.** Nach der Längenbremse gilt
    „nicht einbauen", wenn der Dozent nichts anderes sagt. Bitte nur ankreuzen, was trotzdem
    rein soll:
    - Kap. 3: Gegenbeispiele `tr(ABC)`, `|tr(A)|`, Zahlenprobe der Äquivalenzketten,
      Rückwärtsfehler-Beispiel 2×2 (zusammen ≈ 130 + 80 Wörter; 03 §5, 03-pruefung)
    - Kap. 6: Beispiel diag(1, ε) zur Unstetigkeit der Pseudoinversen (Vertiefung 6.3 oder 7.6);
      zwei Selbsttestfragen zu Pseudoinverse und Rang-k in der Zusammenfassung (06b §5)
    - Kap. 7: Gegenbeispiel Rangdefekt (07a Nr. 21, ≈ 40 Wörter), CGS/MGS-Frage zurück
      (≈ 40 Wörter; 07-pruefung)
    - Kap. 8: Lanczos in zwei Sätzen erklären oder die Tabellenzeile kürzen (08a Befund 25);
      `eigen()`/LAPACK-Bezug (Befund 16); beste Richardson-Schrittweite 2/7 mit
      ρ_opt = (κ−1)/(κ+1) (08b); Orthonormal-Hinweis ‖sᵢ‖² ≈ 200 in S84 (08b)
    - Kap. 9: Lyapunov-Satz in S95 durch stationäre Kovarianz Σ = AΣAᵀ + Q ersetzen
      (≈ 20 Wörter); Befunde 09b Nr. 2, 6, 7, 13 (≈ 180 Wörter); `outer()`/`%o%` (09-pruefung)
    - Kap. 10: Klartext zu „Identitäten für Matrix zu Skalar" (≈ 40 Wörter, 10b Nr. 2);
      Jacobi-Formel für n = 2 beweisen (10b Nr. 3); Beweisidee vor der Produktregel (≈ 30),
      eindimensionale Lesart der höheren Ableitung, Fisher-Ergebnis im Haupttext,
      logistische Regression mit zwei Parametern, Beispiel „Vektor zu Vektor" (10c §5);
      `glm()` bei IRLS, Lagrange-Schranke am eˣ-Beispiel, Rollenwechsel von k (10d §5.5);
      Halbsatz „konvexe Menge" im Konvexitätssatz S107 (10-pruefung-teil2 §3.3)
    - Kap. 11: quadratische Ergänzung für a, b, c; Kreislinie → Kreisscheibe; Rechteck und
      Ellipse; Schnitt-Beweis in den Haupttext (11a §5); Prüf-Absatz als nummerierte Liste
      (≈ 60 Wörter, 11b); `kmeans(…, nstart = 25)`; Hesse-Kriterium für strikte Konvexität
      (11c §5.4–5)
    - Kap. 12: Beispiel x³ − 3x auf [−3, 3] zur Minimum-Definition (≈ 30 Wörter); Brent hinter
      `uniroot()`; Fisher-Information in S122 (12a §5); zwei zurückgestellte Selbsttestfragen
      (Backtracking, Euro/Cent; 12b); Momentum-Zählkriterium, BFGS-Richtungsableitung,
      `glm()`-Halbsatz (12c); KKT-Randbeispiel, „primal/dual", Ridge-Zwischenzeile,
      glmnet-`alpha`, R-Spalte in der S126-Tabelle, `optim(hessian = TRUE)` (12d)
    - Kap. 13: Beispiel eˣ mit Geraden und Supremumsnorm zum Approximationsproblem
      (≈ 30 Wörter, 13a §5.2); gestrichener Übergangssatz in S132 (13a §5.1)

### 2.3 Notation und Benennung

35. **Kettenregel: f∘g (10.3, Selbsttest 10.9) gegen g∘f (10.6, Pop-ups `chain-rule`,
    `function-composition`).** Jetzt mit Halbsätzen überbrückt. *10.3 auf g∘f umstellen
    (S103:356–372, 570–576; S102:104; S106:453 Klammer weg; S109:172–173; vorher
    `S103Backprop.tsx` und Definitionskopie prüfen); lassen.* *Umstellen auf g∘f.* (10c §4,
    10-pruefung-teil1)
36. **Chebyshev oder Tschebyscheff.** „Chebyshev" in S133 (15×), S139, Widgets S133*;
    „Tschebyscheff" in S84 (7×, Ungleichung) und in `13-…/SUe.mdx` (generiert, Quelle
    `ratings.yaml` nicht im Repo). *Eine Form überall; Polynome/Knoten „Chebyshev",
    Ungleichung „Tschebyscheff".* *Nur „vereinheitlichen", keine Festlegung.* (C-popups §5.2)
37. **„generalisiertes" oder „verallgemeinertes" lineares Modell.** S71:122 „generalisiert";
    S111:34, 37, S115:362, S124:563 „verallgemeinert". (Eigene Begriffe, nicht betroffen:
    „generalisierte additive Modelle" S94:474, S139:270; „Generalisierte Kreuzvalidierung"
    S138.) *Eine Form.* *Keine Festlegung; Pop-up nennt beide.* (C-popups §5.3)
38. **KQ-Notation.** Kap. 7: Regression mit `m` Beobachtungen, Cholesky-Beispiel `(t_i, b_i)`,
    `x₁, x₂`; Kap. 11: ‖Aw − y‖² (S113, Klartext S115) neben ‖y − Xβ‖₂² (Listen S114/S115).
    *Kapitel 7 auf X ∈ ℝ^{n×p}, β, y; Kap. 11 vereinheitlichen; lassen.* *Hängt an der
    Folienkonvention.* (07a §5, 11c §5.3, 11-pruefung §4.1)
39. **`04-fehler`: LGS als A y = x** (Input heißt x), Kap. 3 und 5 A x = b. *Halbsatz in
    @sec:lgs beim ersten Rückgriff auf κ(A); lassen.* (04 §4)
40. **IRLS oder IWLS.** S108:632 und S124:562 sagen jetzt „IRLS"; die R-Hilfe zu `glm()` sagt
    „IWLS". *Lassen; beide Stellen auf IWLS.* (12c §4)
41. **`07-kq`, Aufwand.** Bemerkung zur Methodenwahl: O(mn² + n³) „für m ≫ n"; Zusammenfassung:
    O(mn²) für QR, O(min(m²n, mn²)) für die SVD. *Einheitlich O(mn²); lassen.* *Einheitlich.*
    (07b §5.5)
42. **`07b` Befunde 20–22, unentschieden:** komplexe Eigenwerte im Lemma, „mehr dazu in der
    Übung", n als Vektorlänge in 7.5; dazu „Tikhonov-Regularisierung (Ridge-Regression)"
    ohne Erklärung (S76:180). (07b §5.6–7)
43. **`12-optim`, Symbole.** μ ist Konstante der starken Konvexität (S123, S126) und
    KKT-Multiplikator (S125); p ist in S125 erst Zahl der Ungleichungen, dann Normindex.
    *Umbenennen; lassen.* *Nicht geändert, IDs hängen daran.* (12d §4)
44. **`11-konvexitaet/S112`, Kegel** ist nur in Prosa definiert, ohne Label; 11.4 („konvexer
    Kegel") verweist nicht darauf. *Label/Definition; lassen.* (11a §5.4, 11-pruefung §4.3)
45. **`10-differentialrechnung/S107`, Hesse-Eintrag (i, j):** „erst nach x_j, dann nach x_i".
    Für C² folgenlos. *Anpassen, falls die Vorlesung es umgekehrt sagt.* (10c §5.8)
46. **Wortlaut der Definition der Singulärwerte (S62)** ist neu (σᵢ = √λᵢ, inhaltlich gleich).
    *Abnehmen oder alte Fassung per `git diff 5f4ff9f`.* (06a §5, 06-pruefung)

### 2.4 Geschmack

47. **`04-fehler`, Kehrwert-Beispiel mit x = 10⁻¹⁷** (zwei Beispiele, eine Quizfrage) legt
    Maschinengenauigkeit nahe. *x = 0,01 mit Messfehler ±0,01; lassen.* *Umstellen.* (04 §5)
48. **`04-fehler/S41`, Selbsttest:** alle drei Wahr/Falsch-Fragen sind jetzt „falsch".
    *Erste Frage umdrehen; lassen.* (04 §5)
49. **Reihenfolge Beispiel vor Satz** in S53 (5.3), umgestellt in 8.3 und 12.5 (Idee → Widget →
    Bemerkung → Definition → Satz → Beispiel). Nummern ändern sich automatisch. *Lassen;
    zurückschieben, falls an die Vorlesung gebunden.* (05 §5, 08b §5, 12d §5)
50. **Gestrichene Quizoptionen**: S52 „O(1)" (inzwischen als eigene Frage zurück), S83 „Schritt
    kostet O(1)" und „k = O(1/ε^k)". *Vierer-Auswahl wiederherstellen; lassen.* (05 §5, 08b §5)
51. **`11-konvexitaet/S114`, Beweis zu Regel (4) mit lim sup** (Vertiefung). *Gewöhnliche
    Grenzwerte, drei Zeilen kürzer; lassen.* *Nicht geändert, der Text verteidigt die Wahl.*
    (11b §5)
52. **`09-tensoren/S93`, Datensatz `Titanic`.** *Lassen; `HairEyeColor`.* (09a §5)
53. **`04-fehler/S41`, Klammer in der Fehlerzerlegung** jetzt „(Rundung, Approximation)" statt
    „(Maschinenarithmetik)". *Zurück, falls Folienwortlaut.* (04 §5)

## 3. Arbeitsliste Phase D (Orchestrator)

Alles hier braucht keine Dozentenentscheidung oder setzt eine Empfehlung aus §2 um, sobald sie
bestätigt ist. Ergänzungen nur, wenn sie im Kapitel wortneutral bleiben (Längenbremse).

**3.1 Neue Pop-ups einhängen** (C-popups §3; Stand HEAD: keine der sieben IDs ist verlinkt):

| Pop-up | Stellen |
| --- | --- |
| `design-matrix` (wichtigster; Begriff in 19 Dateien ohne Erklärung) | `03-…/S31.mdx:145` (erste Verwendung), `06-svd/S61.mdx:6`, `09-tensoren/S93.mdx:217` |
| `generalized-linear-model` | `11-…/S115.mdx:362` Ziel von `#linear-regression` umstellen; `07-kq/S71.mdx:122`; `11-…/S111.mdx:34`; `12-optim/S124.mdx:563`; `13-…/S139.mdx:272` („Linkfunktion") |
| `diagonalizable` | `08-la-misc/S81.mdx:107`; `03-…/S31.mdx:178` |
| `rayleigh-quotient` | `08-la-misc/S83.mdx:199`; `S81.mdx:304` (Vertiefung) |
| `chebyshev-polynomials` | `13-…/S133.mdx:321` (`.hilfreich` vertretbar), `:525`; `S139.mdx:497` |
| `chebyshev-inequality` | `08-la-misc/S84.mdx:106`, `:329` |
| `b-spline` | `09-tensoren/S94.mdx:481` |
| optional `matrix-norm` | `01-intro/S11.mdx:95` (Frobenius-Norm) |

Zeilennummern vor dem Einhängen nachsehen (Phase B ändert Dateien). Dazu das vorgeschlagene
Prüfskript `scripts/verify/DID12/C-popups.mjs` mit den Zahlen aus C-popups §3 anlegen.

**3.2 Schreibweisen** (nach Entscheidung §2 Nr. 36, 37, 40): Chebyshev/Tschebyscheff,
generalisiert/verallgemeinert, IRLS/IWLS. `^T` statt `^\top` in `07-kq/SUe.mdx`
(`(1,1,1,1)^T`) ist generiert; Korrektur gehört in `ratings.yaml`/Generator (fmm-lmu).

**3.3 Doppelungen zwischen Kapiteln**
- „Die Inverse ist eine Schreibweise, keine Rechenanweisung" samt Cholesky-Hinweis steht in
  `S108.mdx:594` und `S124.mdx:69`. In S124 durch Rückverweis ersetzen (≈ 60 Wörter); der
  Merksatz „Invertiere niemals eine Matrix" (S124:83) bleibt. (12c §4, streichungen-07-10 §3)
- Vektorisierung doppelt definiert (3.2.3 `matrixnormen-vektorisierung`, 9.5.2): in S95 ein
  `:d`-Rückverweis auf Kap. 3. (09b §4)
- `07-kq/S76` `rangdefizientes-kq-problem` rechnet fast dasselbe wie S63 (Einsen-Matrix, Lösung
  (1, 1)ᵀ): Rückverweis statt Neurechnung prüfen. (06b §4)
- `06-svd/S64`: „Energie zählt Quadrate" steht dreimal (Kriterium-3-Absatz, Erklärung Frage 1,
  Frage 5). (06-pruefung §4)
- S137 definiert „Designmatrix" förmlich, 13.2 nennt sie vorher: Rückverweis auf
  `@bemerkung:was-in-b-steckt-und-was-nicht` möglich. (13a §4)

**3.4 Fehlende Brücken und Verweise** (je ein Halbsatz, nur wortneutral)
- `S93`: Kasten „Kroneckerprodukte selbst ausrechnen" nutzt den vec-Trick vor 9.5; „(folgt in
  9.5)" fehlt. (09b §4)
- `S106`: Rückverweis auf die Merk-Gradienten aus 10.2 beim Gradienten der Residuenquadratsumme;
  schließt 10a Befund 9 ohne Mehrtext in 10.2. (10a §4)
- „lokales/globales Minimum" wird erst in S122 definiert, aber ab S104/S107/S111/S113 benutzt;
  sauberer wäre ein Verweis oder die Definition beim Hesse-Kriterium S107. (11c §4)
- `S114`: Konvexität der logistischen Regression steht nur in einer Vertiefung, S111/S115 stützen
  sich im Haupttext darauf; ein Satz (Hesse-Matrix = Summe nichtnegativer Vielfacher von xᵢxᵢᵀ).
  (11c §4)
- `S115` @bemerkung:drei-aussagen-die-auseinanderzuhalten ohne „stark konvex"; Kap. 12
  @definition:starke-konvexitaet grenzt nicht gegen „strikt" ab (Beispiel x⁴ oder eˣ). (11b §4)
- `S124:267` („ungünstig gewähltes Koordinatensystem") → `@bemerkung:warum-standardisieren-hilft`;
  `S126` `parscale` (12b §4). `S138` `was-die-varianzformel-erzaehlt` →
  `@beispiel:strafe-an-vier-punkten` (13c §4).
- `S102`, Tabelle „Fahrplan" ohne Formate; `S104`-Vertiefung „L ist nicht konvex" ohne Link auf
  Kap. 11 (10b §4). `S109:87–100` könnte auf den Format-Absatz in 10.4 verweisen.
- `01-intro/S11.mdx:97` verlinkt partielle Ableitungen nur als Pop-up; seit 10a gibt es die
  Definition in 10.2. (10-pruefung-teil1)
- `S63`/`S62`: dass `svd()` standardmäßig die reduzierte Form liefert, steht nur in S62:732.
  (06a §4)

**3.5 Getippte Nummern** (Regelverstoß, stimmen nicht mehr)
- `KONVENTIONEN.md:621`: „Definition 9.3.12 und Bemerkung 9.3.13". (09a §4)
- `09-tensoren/widgets/S95Vektorisierung.tsx:29`: sichtbarer String „Beispiel 9.5.4";
  Kommentare in `S95Vektorisierung.tsx:9`, `S93Kronecker.tsx:10`. (09-pruefung; Phase B prüfen)
- `scripts/verify/REV29/06-svd-Widgets.mjs:105`: Kommentar zeigt auf eine ersetzte Zahlfrage.

**3.6 Widget-Notation, falls Phase B sie nicht erledigt** (gegen `B-*.md` abgleichen)
- `S124Bfgs.tsx`: Schrittweite α statt γ_k (α ist im Abschnitt der Momentumparameter);
  Verdikt-Text schreibt die Endlichkeit nach n Schritten dem Sekantensatz zu. (12-pruefung)
- `S125RidgeLasso.tsx`: Radius r, Text ‖β‖_p^p ≤ c. (12-pruefung §1)
- Pop-up `partial-derivative` rechnet mit x² + xy, der Haupttext mit x₁² + 3x₁x₂ + 2x₂²; Angleichen
  hieße Widget umbauen, C-popups hält den Unterschied für vertretbar. (C-popups §5.4)
- Newton-Widget und `gradient-und-hesse-matrix-einer` (S107) nutzen fast, aber nicht ganz
  dieselbe Funktion. (10d §4)

**3.7 Generator und Abschluss**: `npm run gen:numbers` (Definitionskopien unter
`src/definitions/10-differentialrechnung/` tragen noch das alte $\bx_0$-Display;
10-pruefung-teil2 §3.6), alle Prüfungen, voller Build, Wortzahlen ohne Bildunterschriften in
den PR.

**3.8 Bewusst nicht anfassen**: doppelte Pop-ups `kernel`/`null-space`,
`matrix-multiplication`/`matrix-product`, `linear-map`/`linear-transformation` (alle verlinkt,
Zusammenlegen hieße IDs umhängen; C-popups §4).

## 4. Weitere Straffungskandidaten je Kapitel

Wortzahlen aus den Berichten; „wc" = grob mit `wc -w` am Abschnitt gemessen (Formeln zählen
dort anders als in `zaehlen.mjs`). Kandidaten, die schon in §2 als Entscheidung stehen, sind mit
der Nummer verwiesen.

| Kap. | Stelle | Vorschlag | Wörter |
| --- | --- | --- | --- |
| 03–06 | Gewachsen vor allem durch Rückholungen (streichungen-02-06) | nach Regel 6 erneut ansehen | – |
| 04 | S43 SGD-Beispiel (§2 Nr. 16) | Vertiefung | ≈ 300 (wc) |
| 05 | S54 Hesse/Fisher (§2 Nr. 17) | streichen | ≈ 25 |
| 05 | Hilbert-Beispiel: zwei von drei Zahlensätzen | Vertiefung | k. A. |
| 06 | S63:259 `ginv`-Punkt; Vergleich mit (2, 0)ᵀ im Ausblick | kürzen | k. A. |
| 06 | S64 dreifaches „Energie zählt Quadrate" (§3.3) | einmal | k. A. |
| 07 | S71 Mittelwert-Beispiel samt Folgesatz | Vertiefung oder weg | ≈ 90 |
| 07 | S71 Erkennungsfragen (§2 Nr. 19) | weg? | ≈ 75 |
| 07 | S74 QR-Beispiel (§2 Nr. 18); S76 R-Beispiel | Vertiefung | ≈ 230 + k. A. |
| 07 | S73 Sätze zu dünnbesetzten Matrizen und „Grundsätzlich instabil" | weg | k. A. |
| 07 | S75:408–413 ×-Schema; Zahlfrage in S74 | weg | ≈ 80 Formel-Token |
| 10 | S106 Beweise Produkt-/Kettenregel (§2 Nr. 15) | Vertiefung | ≈ 900 |
| 10 | S107 Ridge-Satz („Die Ridge-Zielfunktion … positiv semidefinit") | Vertiefung | ≈ 50 |
| 10 | S102 Zahlenprobe „Längs e₁ steigt f dort mit 5 …" | Vertiefung | ≈ 30 |
| 10 | S104 Herleitung aus F F⁻¹ = I (schon Vertiefung, zählt nicht) | weg | – |
| 11 | S115 Übersicht (§2 Nr. 14) | Vertiefung | ≈ 200 |
| 11 | zurückgeholt: KL-Divergenz (S111:45), Dirichlet/multinomial (S112:321), Simplex „abgeschlossen und beschränkt", Inneres von 𝒫ₙ, „vollständiger Skalarproduktraum" (S113:29), Probit (S115:367), „nicht identifizierbar" (S115:404) | Vertiefung (Längenbremse Regel 6) | je ein Satz |
| 11 | S115 Klartext-Absatz nach dem Hauptsatz (KQ-Halbsatz); S111 Halbsatz „sinkt sie sogar"; S114 Vorgriff „stark konvex" | weg | je ein Satz |
| 12 | S123:75 Bemerkung „Wann sich Nelder-Mead lohnt" | Vertiefung | ≈ 120 |
| 12 | S121:451 „Verwandtschaft zur Binärsuche" | Vertiefung | ≈ 35 |
| 12 | S124:559 „Wo sie eingesetzt werden" | Vertiefung | k. A. |
| 12 | Gegenbeispiel-Paare in S122/S125, die schon in einer Nachbarbemerkung stehen | weg | k. A. |
| 12 | S124:69 Inverse-Absatz (§3.3) | Rückverweis | ≈ 60 |
| 12 | S123: Armijo-Zahlenprobe, Richardson-Satz, Kap.-4-Satz (Autor hält sie für besser) | weg | 30 + 25 + 20 |
| 13 | S133:314 orthogonalisierte Basen (§2 Nr. 28) | Teil in Vertiefung | ≈ 380 (wc, ganz) |
| 13 | S139:397 „Was vom Kapitel bleibt" (9 Punkte) | straffen | ≈ 550 (Bericht), 310 (wc) |
| 13 | S134 R-Bemerkung (§2 Nr. 29) | Vertiefung | k. A. |

Kap. 01, 02, 08 und 09 liegen ohne Bildunterschriften unter +2 %; die Berichte nennen dort keine
weiteren Kandidaten.

## 5. Bereits entschieden oder erledigt

**Entscheidungen des Dozenten**
- Längenbremse (16.12.): kein Zuwachs ohne Not, Deckel je Kapitel, Ziel +2 % in Phase D;
  „Zurückholen bis +6 %" aufgehoben; Selbsttestfragen, Definitionen, Sätze, je ein tragendes
  Beispiel bleiben.
- Randabbildungen (Phase E) sind von der Längenbremse ausgenommen; Bildunterschriften zählen
  nicht zum Haupttext.
- Kap. 12: Newton-Herleitung in 12.4 bleibt auf den Rückverweis auf 10.8 gekürzt; die zwei
  ersetzten widget-gebundenen Selbsttestfragen kommen nicht zurück.
- Kap. 13: neue Schätzfrage in S135 bleibt (alte weg); Schätzfrage „Faktor 16" in S136 gestrichen;
  Beispiel „Grad 2: ein Rekursionsschritt" in S134 gestrichen; „P-Splines" für die
  Differenzenstrafe auf Hutfunktionen ist in Ordnung.
- Arbeitsweise: alle Agenten Opus, höchstens fünf gleichzeitig.

**Durch spätere Schritte erledigt (stand in Berichten als offen)**
- S61 Spektralsatz-Frage und S52 Frage „O(1)" zurückgeholt (streichungen-02-06); S64 Frage
  diag(2,5; 2,5) zurückgeholt (Orchestrator); gestrichene Selbsttestfragen aus 09a von der
  Gegenprüfung zurückgeholt.
- Attention-Absatz in 9.3 in Vertiefung verschoben, TPU-Absatz in 9.2 und Anwendungsliste
  (Finite Elemente, dünne Gitter) in S94 gestrichen, Lasso-Vorverweis in S105 gestrichen
  (streichungen-07-10). 10a-Randbemerkungen in 10.1/10.3 bleiben gestrichen (ebd.).
- Schreibweise Erwartungswert: S111 auf 𝔼[X] vereinheitlicht (11-pruefung).
- Budget-Parametrisierung im Text einheitlich ‖β‖_p^p ≤ c (S121, S125; 12-pruefung); offen nur
  noch das Widget (§3.6).
- κ(x) für die Krümmung in S135 entfernt (13b).
- Pop-ups: `geometric-series` (endliche Summe), `convexity` (konvexe Mengen zuerst, ersetzt das
  gewünschte Pop-up „konvexe Menge"), `rate-of-convergence` (superlinear), `expected-value`
  (Linearität), `partial-derivative` (Grenzwertformel) überarbeitet; GLM-, Designmatrix-,
  B-Spline-, Tschebyscheff-, Rayleigh-, Diagonalisierbarkeits-Pop-ups angelegt (C-popups).
  Offen bleibt nur das Einhängen (§3.1).
- `rotation-matrix` und Givens-Vorzeichen: Text, Widget und Pop-up stimmen überein (C-popups §2).
- Selbsttest S108, Faktor 8,2: richtiger Wert, kein Handlungsbedarf (10-pruefung-teil2).

## 6. Entscheidungen des Dozenten vom 16.12.2026 (verbindlich für die Umsetzung)

Der Dozent hat alle Empfehlungen aus dem Chat übernommen, mit zwei Abweichungen (37, 50).
Kurzfassung je Nummer (Details in §2):

- 1 c: Matrixmultiplikation auf ω < 2,3714 zurück; S11-Tabelle ≈ 1,3·10⁷, Satz darunter ≈ 3·10⁹,
  Faktor ≈ 300 (Zahlen nachrechnen, Prüfskript), S51 entsprechend.
- 2 a: „(Semi-)" streichen. 3 a: Tensorprodukt umformulieren (bilineare Abbildung in Z, Spann des
  Bildes heißt V⊗W). 4 a: ein Satz mit Vorwärtsverweis in 10.2, im Kapitel ausgleichen.
  5: gegengelesen werden muss nur. 6 a: S81 umformulieren, Schwelle „n > 1000" weg.
  7 b: Einschränkung „umgekehrt aber nur, solange die Nebenbedingung bindet" zurück.
  8: bleibt (Dozent prüft am Buch). 9 a: „beide unter κ·ε ≈ 10⁻⁹". 10 a: Halbsatz zu `MASS::ginv`
  (Abschneiden bei √ε). 11 b: lassen. 12 a: Halbsatz komplexe Eigenvektoren. 13 a: Halbsatz
  „wenn wir die Nullen ausnutzen".
- 14 a: S115-Übersicht: je Fall 2–3 bekannte Verfahren im Haupttext, Rest in Vertiefung
  „Zum Nachschlagen". 15 a: Beweise Produkt- und Kettenregel (S106) in Vertiefungen, je ein Satz
  Beweisidee im Haupttext. 16 a: SGD-Beispiel S43 in Vertiefung. 17 a: ∂²-Formeln in S54 streichen,
  in Worten auf Kap. 10 verweisen. 18 a: QR-Beispiel S74 bleibt im Haupttext. 19 b: die zwei
  Erkennungsfragen in S71 weg. 20 a: Widget-Frage „ρ > 1" in S83 weg. 21 a: Taylor II im Haupttext
  für ℝⁿ → ℝᵐ, allgemeine Fassung in Vertiefung. 22: erledigt. 23 b, 24 a, 25 b, 26 b: lassen.
  27 b: S125 Vertiefung „Eckenschwelle" weg, Schattenpreis und Multinomial-ML bleiben.
  28 a: Gram-Schmidt-Teil bis P₂ in S133 in Vertiefung. 29 a, 30 a: Vertiefungen bleiben.
  31 a: affine Verkettung f(Ax + b) als fünfte Regel in @satz:operationen-die-konvexitaet-erhalten.
  32: Kanten 4→13, 5→13 statt 11→13 sind richtig. 33: Memoisierung (S25) bleibt, Listenpunkt
  „Kubisch" (S23) weg. 34: nur der Kap.-9-Tausch (S95: Lyapunov-Satz durch stationäre Kovarianz
  Σ = AΣAᵀ + Q ersetzen, nicht länger als vorher), sonst nichts.
- 35 a: Kettenregel überall g∘f (10.3, Selbsttest 10.9, S102, S106, S109, `S103Backprop.tsx`),
  Überbrückungs-Halbsätze entfernen. 36 a: überall „Tschebyscheff" (auch Polynome/Knoten in Kap. 13,
  Widgets, Pop-ups; IDs/Dateinamen bleiben). **37 b (Abweichung): „generalisiert" statt
  „verallgemeinert" – beim GLM und auch sonst bei Fachbegriffen** (z. B. „generalisierte Inverse";
  das Verb „verallgemeinern" in Fließtext bleibt). 38 a: Kap. 11 auf ‖y − Xβ‖² vereinheitlichen,
  Kap. 7 lassen. 39 a: Halbsatz zur Umbenennung A y = x in Kap. 4. 40 a: IRLS, beim ersten
  Auftreten „(in der R-Hilfe: IWLS)". 41 a: Kap. 7 einheitlich O(mn²) für m ≫ n.
  42: „mehr dazu in der Übung" streichen, „Tikhonov" mit Verweis auf Kap. 12, Rest lassen.
  43 a: Kap. 12: KKT-Multiplikator μ → ν (oder λ, wenn frei), Zahl der Ungleichungen p → q oder r
  (Labels bleiben). 44 a: Kegel in S112 als kurze nummerierte Definition mit Label (Prosa fällt
  weg), Verweis aus 11.4. 45 lassen. 46 a: neuer Wortlaut bleibt.
- 47 a: Kehrwert-Beispiel S41 auf x = 0,01 mit Messfehler ±0,01 (nachrechnen). 48 a: erste
  Wahr/Falsch-Frage in S41 umdrehen. 49 a: Reihenfolge lassen. **50 a (Abweichung): in S83 die
  Vierer-Auswahl mit „Schritt kostet O(1)" und „k = O(1/εᵏ)" wiederherstellen.** 51 b, 52 Titanic,
  53 a: lassen. 54, 55: ok.
