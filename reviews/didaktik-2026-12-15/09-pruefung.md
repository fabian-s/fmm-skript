# Gegenprüfung Kapitel 9 (Tensoren), Didaktik-Durchgang 2026-12-15

Geprüft: `git diff 5f4ff9f -- src/chapters/09-tensoren scripts/verify/DID12/09*`,
Hunk für Hunk mit Umfeld; Autorenberichte `09a.md`, `09b.md` danach gelesen.
Eigene Nachrechnung mit `Rscript` (Zufallsmatrizen, auch nicht quadratisch,
20 Fälle; Simulation für die Kovarianz-Sortierung), unabhängig von den
Prüfskripten der Autoren.

## 1. Befunde und was getan wurde

| Nr | Datei:Zeile (jetzt) | Was falsch oder schwach war | Getan |
| --- | --- | --- | --- |
| 1 | S91:~286 | Selbsttestfrage „Halten wir … alle Argumente bis auf das i-te fest … linear" gestrichen, obwohl richtig und eindeutig. | wortgleich zurückgeholt (alte Position) |
| 2 | S92:~404 | Zahlfrage 64 (vier Scheiben einer 4×4-Matrix) gestrichen. Sie ist ohne Widget rechenbar (4·4·4), das Widget zeigt tatsächlich vier 4×4-Scheiben. | wortgleich zurückgeholt |
| 3 | S93:~806 | Frage „I_n ⊗_K S ist blockdiagonal" gestrichen, obwohl richtig; die Lösung passt weiter zu beiden Beispielen. | wortgleich zurückgeholt |
| 4 | S94:511 | Frage „c₂₂ = 0 gibt eine Ebene" ersetzt, obwohl richtig und ohne Widget beantwortbar. | wortgleich zurückgeholt. Die Ersatzfrage (Steigung überall 3?) gestrichen: Sie fragt denselben Punkt und wiederholt die Zahlen 3 und 8 aus der Bemerkung direkt davor; nötig fürs Budget. |
| 5 | S95:~300 | Frage „äußeres Produkt hat stets Rang 1" (falsch) ersetzt, obwohl korrekt. | wortgleich zurückgeholt; die neue vec-Frage bleibt zusätzlich (gut, prüft spaltenweises Stapeln). |
| 6 | S91:188 | Neuer Vorspann zum Darstellungssatz: „Die vier Zahlen T(e_i, e_j) …, mit k Eingangsindizes und einem Ausgangsindex j". j war im selben Satz erst Eingangs-, dann Ausgangsindex. | Indizes wie im Satz benannt, T(e_{i_1}, e_{i_2}); der Nachsatz zu den Indizes gestrichen (der Absatz nach dem Satz erklärt j). |
| 7 | S95:92 | Neue Begründung nach dem vec-Trick: „AX multipliziert jede Spalte …, deshalb ist I_q ⊗_K A blockdiagonal" nannte den Operator erst im Folgesatz der Begründung; Satzbau umgestellt, damit zuerst steht, wovon die Rede ist. | umgestellt, 2 Wörter kürzer, Aussage gleich |
| 8 | S93:28 (Definition äußeres Produkt) | R-Hinweis `outer(v, w)`/`%o%` stand IM Rumpf der Definition und wäre damit in jedes `:d`-Fenster zur Definition gewandert (src/definitions wird aus dem Rumpf erzeugt). | Hinweis entfernt, Definition wieder wortgleich mit 5f4ff9f. Der `kronecker()`-Hinweis im Beispiel bleibt (wird in 9.4/9.5 gebraucht). |
| 9 | S94:38 | Umformulierung zur universellen Eigenschaft („zwischen dessen Produkten nur die Gleichungen gelten, die die Bilinearität erzwingt") ist für die Zielleserin nicht klarer als das Original und kostete 12 Wörter. | auf den Originalwortlaut zurückgenommen (Geschmack, Budget) |
| 10 | Budget | Die Autoren hatten 516 Wörter neuen Fließtext mit drei gestrichenen und zwei ersetzten Selbsttestfragen bezahlt (Selbsttest −117). Nach dem Zurückholen lag der Haupttext bei +6,2 %. | Gestrafft in den neuen Passagen: S91 Kovarianz-Beispiel (Einleitungssatz), Schlusssatz der Additionsfrage; S92 Kastenprosa und Titanic-Absatz (erster Satz); S93 Zahlenprobe (Rechnung Mx = 0 nicht doppelt ausgeschrieben), Attention-Satz, Kastenprosa Kronecker-Rechner. Stand: Haupttext +5,0 % (10060 → 10560), siehe §4. |

Keine fachlichen Fehler der Autoren gefunden. Alle neuen Zahlen und Aussagen stimmen.

## 2. Geprüft und für richtig befunden

- **S91** Beispiel „Die Kovarianz ist bilinear": Überschrift und Formel sprechen
  korrekt von Cov (bilinear); Var(cX) = Cov(cX, cX) = c² Var(X) ist als Fall
  n = 2 der c^n-Regel der Bemerkung richtig eingeordnet (dort heißt die Zahl der
  Argumente n). Var wird nirgends „bilinear" genannt.
- **S91** neue Frage „Addition ist bilinear" (falsch): f(2·1, 1) = 3 ≠ 2 f(1, 1) = 4,
  „für y ≠ 0 nicht linear" stimmt. Die ersetzte Frage (0/0 im Rechteck-Widget)
  war nur am Widget beantwortbar; Streichung in Ordnung.
- **S91** Kürzung im Rechteck-Beispiel (zweites Argument, „Multiplikation reeller
  Zahlen ist bilinear"): Nichts im Repo verweist auf den gestrichenen Wortlaut.
  2×2-Entwicklung T(x, y) = Σ x_i y_j T(e_i, e_j) richtig.
- **S92** `Titanic`: `dim` = 4 2 2 2, Dimensionen Class, Sex, Age, Survived;
  `Titanic[1, 1, 2, 1]` = 118 = 1st, Male, Adult, No. Der Text („erwachsene
  Männer der ersten Klasse, die nicht überlebten") benennt den Eintrag richtig;
  118 kommt in der Tafel genau einmal vor.
- **S93** Zahlenprobe zum Satz über v ⊗ w (x = (1,1,0) ↦ v, x = (3,2,0) ↦ 0);
  vier Terme der Verschiebungsformel; AB^T = Σ_l a_l ⊗ b_l über die SPALTEN,
  X^T X = Σ_i x_i ⊗ x_i über die ZEILEN x_i^T von X (weil die Spalten von X^T
  die Zeilen von X sind); QK^T als Summe von d_k äußeren Produkten.
- **S93** verschobenes Kronecker-Beispiel: wortgleich, steht jetzt als 9.3.12
  direkt hinter der Definition. Indexprobe: a₂₂ b₃₁ = −5 in Zeile 6, Spalte 4
  (`(A %x% B)[6, 4]` = −5). Alle Verweise (`@beispiel:kroneckerprodukt-zweier-kleiner-matrizen`
  in S93, Bemerkung zur Nichtkommutativität mit „Stelle (2,1): 0 gegen 6", Quiz)
  zeigen weiter auf das Richtige; kein „im vorigen/folgenden Beispiel" hängt
  an der alten Reihenfolge; kein anderes Kapitel und kein Widget verweist darauf.
- **S93** Sortierungen: S ⊗_K I_n gehört zu „nach Messung sortiert" (Messung
  langsam, Person schnell), I_n ⊗_K S zu „nach Person sortiert". Per Simulation
  (n = 3 unabhängige Personen, p = 2) bestätigt; die jeweils andere Zuordnung
  weicht um 1,0 ab. Der Vorbehalt „Ist S symmetrisch" deckt das unsymmetrische
  Zahlenbeispiel (1 2; 3 4) ab.
- **S94** C = (2 −1; 3 5), det 13, nicht von der Form ab^T; (1+2x)(3−y) =
  3 + 6x − y − 2xy mit C = (1,2)^T(3,−1); Steigungen 3 (y = 0) und 8 (y = 1);
  `lm(z ~ x * y)` liefert die Koeffizienten zu 1, x, y, x:y (an exakten Daten
  2, 3, −1, 5). V × W (5 Koordinaten) gegen V ⊗ W (6 Einträge). Auf die
  gestrichenen Punkte Finite Elemente und dünne Gitter verweist nichts
  (grep über `src`).
- **S95** vec((1 3 5; 2 4 6)) = (1,…,6); (I_q ⊗_K A) und (B^T ⊗_K I_p) an
  Zufallsmatrizen; zeilenweise Stapelung: vec_z(AXB) = (A ⊗_K B^T) vec_z(X) an
  20 Zufallsfällen, im Beispiel (1,0,2,3) ↦ (5,17,2,8). Kastenprosa passt zum
  Widget: Presets „B = I" und „A = I" existieren, der Operator lässt sich
  einblenden, der „zufällig gleich"-Zweig existiert; Blöcke b_{kj} I stimmen
  mit (B^T)_{jk}. Das Preset „Beispiel 9.5.4" im Widget stimmt weiter (das
  Beispiel ist 9.5.4 geblieben).
- Prüfskripte `09a-…`, `09b-…`: Assertions sind widerlegbar und decken die
  Zahlen im Text ab (Titanic nur per Rscript, im Skript so vermerkt).
- Keine IDs umbenannt oder gelöscht, keine getippten Nummern, keine Folien,
  kein neues `.wichtig`, keine Quellen.

## 3. Für den Dozenten

- Budget: Fließtext ohne Selbsttest liegt bei +444 Wörtern (4,4 %), der
  Selbsttest bei +56; zusammen +5,0 %. Die Überschreitung der 4 % (98 Wörter)
  ist kleiner als die zurückgeholten Fragen (220 Wörter). Weiter kürzen hieße,
  echte Verbesserungen zu streichen (Zahlenprobe, V × W, X^T X) oder alten
  Text des Dozenten (z. B. der TPU-Absatz in 9.2, den 09a als entbehrlich
  nennt, 37 Wörter).
- `outer()`/`%o%` steht jetzt nirgends. Wer den Hinweis will: ein Halbsatz im
  Beispiel „Äußeres Produkt zweier Vektoren", nicht in der Definition.
- `S95Vektorisierung.tsx:29` trägt „Beispiel 9.5.4" als getippten String,
  `S93Kronecker.tsx:10` „Definition 9.3.12" im Kommentar (jetzt 9.3.11).
  Beides TSX, nicht angefasst.
- Offene Punkte der Autoren (Definition von V ⊗ W zirkulär formuliert,
  Lyapunov-Satz in 9.5) teile ich; nicht geändert.

## 4. Wortzahlen und Prüfungen

| Datei | Haupttext | davon Selbsttest |
| --- | --- | --- |
| S91 | 1394 → 1477 | 261 → 282 |
| S92 | 1607 → 1665 | 375 → 375 |
| S93 | 3542 → 3709 | 466 → 466 |
| S94 | 2289 → 2378 | 368 → 368 |
| S95 | 1228 → 1331 | 212 → 247 |
| Summe | 10060 → 10560 (+5,0 %) | 1682 → 1738 |

- `npm run typecheck:mdx`: keine Meldung zu Kapitel 9 (eine fremde Meldung:
  Env-ID „partielle-ableitung", Kapitel 10).
- `node scripts/gen-numbers.mjs --check`: keine FEHLER-Zeile.
- `npm run test:mdx`: bestanden. `npm run verify:numbers`: 136 Skripte erfolgreich.
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße.
