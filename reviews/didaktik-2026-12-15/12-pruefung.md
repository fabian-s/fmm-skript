# Gegenprüfung Kap. 12 (Optimierung), Scherben 12a–12d

Prüfer: unabhängige Gegenprüfung nach `PRUEF-BRIEF.md` (Vorrang Längenbremse, 16.12.).
Gegenstand: `git diff 5f4ff9f -- src/chapters/12-optim/` (S121–S126, SUe) samt
`scripts/verify/DID12/12a–12d`. Stand vor der Prüfung = HEAD `9d27549` (im Arbeitsbaum lagen
keine ungeprüften Edits eines früheren Prüfers in Kap. 12).

**Urteil: keine fachlichen Fehler** in den Änderungen der Autoren. Alle neuen Zahlen selbst
nachgerechnet (node) und gegen die Prüfskripte gehalten; die Skripte sind widerlegbar
(exakte Gleichheiten, gerundete Ablesewerte, unabhängige Gitterproben) und decken die Zahlen im
Text ab. Zwei kleine Präzisierungslücken behoben (Befunde 1, 2), dazu Straffung nach der
Längenbremse (Befunde 3–8).

## 1. Befunde und Änderungen

| Nr | Datei:Zeile | Befund | Getan |
| --- | --- | --- | --- |
| 1 | S123:181 | Neuer Satz „Gradientenabstieg auf ½xᵀAx − bᵀx ist Richardson, samt Bedingung 0 < γ < 2/λ_max" ohne Voraussetzung an A. Gradient (Ax − b)ᵀ und die Bedingung gelten nur für symmetrisches bzw. SPD-A (so auch in 8.3). | „mit :d[SPD]{#spd-matrix}-Matrix A" eingefügt; Gegenprobe (nicht-symmetrisches A) in `12d-beschraenkt.mjs`. |
| 2 | S123:758–760 | Neuer Armijo-Absatz: „φ'(0) = −‖∇f‖² < 0" ohne die Bedingung ∇f ≠ 0 (im Original stand sie); „Halten kann der Schnitt das nicht" als allgemeine Aussage zu stark (gilt sicher nur bei konvexem f). | „(bei ∇f ≠ 0ᵀ)" ergänzt; „im Allgemeinen nicht; bei konvexem f liegt er nirgends unter seiner Tangente". |
| 3 | S124:29–40 | Newton-Herleitung in 12.4 wiederholt fast wortgleich 10.8 (Längenbremse Punkt 3; von 12c als offen gemeldet). | Auf Rückverweis + Gleichung gekürzt (−52 Wörter); Wortlaut des Gestrichenen unten in §3. |
| 4 | S121:154–166 | Drei Budget-Parametrisierungen im Kapitel (S121: ‖β‖_p ≤ c; S125: ‖β‖_p^p ≤ c; Widget: Radius r). | S121 auf die Form aus S125 umgestellt (‖β‖_p^p ≤ c, Kugel vom Radius c^{1/p}); der Überbrückungssatz „Die p-te Potenz … beschreiben dieselbe Menge" entfällt damit. Jetzt zwei Formen: c im Text, r im Widget, und die Widget-Prosa in S125 rechnet c = r² bzw. c = r um. |
| 5 | S123:539–546 | Konditions-Bemerkung erzählt das neue Beispiel „Zwei Krümmungen" ein zweites Mal nach. | Auf Verweis + Schranke 1 − 2/κ_f gekürzt. |
| 6 | S124:273–276 | „der Gradientenabstieg hat für beide nur das eine γ" wiederholt den Kern des Beispiels aus 12.3. | Halbsatz gestrichen. |
| 7 | S126:37–40 | Neue Display-Formel für τ ohne Leerzeilen mitten im Satz (Darstellungsrisiko, Platz). | τ = (√5 − 1)/2 ≈ 0,618 inline. Zahlen (τ² = 1 − τ, Lage des alten Testpunkts) jetzt in `12d-beschraenkt.mjs` geprüft. |
| 8 | S122:482, S123:232, S125:139 | Kleinere Wiederholungen in neuem Text: Lücken-Einleitung der Bemerkung zu Teil 2/3; Überleitung „Woher der Faktor kommt, rechnen wir jetzt nach."; „das negative λ* ist bei einer Gleichung erlaubt" (sagt @bemerkung:auch-null-ist-ein-zulaessiger mit Verweis auf genau dieses Beispiel). | Gestrafft bzw. gestrichen. |

Zurückgenommen nach eigener Prüfung: ein ergänzter Satz zur Zahlfrage (Momentum 106 Schritte),
weil die Selbsttestfrage direkt davor genau das schon sagt.

## 2. Geprüft und für richtig befunden (Hunks)

- **S121**: Bisektionstabelle (f(1,25) = −0,4375, f(1,375) = −0,109); Newton von Hand
  (1,5; 1,4167) und Fehlerfolge 0,59 / 0,086 / 0,0025 / 2,1·10⁻⁶ / 1,6·10⁻¹²; Schranke 0,5 → 0,031;
  lineare Konvergenz bei doppelter Nullstelle (x/2); Fixpunktiteration γ = 0,25 (1,5; 1,4375;
  1,4209; Fehlerquotient 0,29 gegen ρ = 0,293) und Zweierzyklus bei γ = 1; ρ = 1,83; `uniroot`
  → 1,96; Scoregleichung; Bild/Verweis `newton-tangente`. Gestrichene Arkustangens-Auswertung ist
  echte Wiederholung der Schätzfrage-Auflösung; gestrichener γ_k → 0-Satz ist Randtechnik.
- **S122**: x³ − 3x auf [−3, 3] (lokal 1 mit −2, global −3 mit −18); |x| als Gegenbeispiel zur
  Differenzierbarkeit; Sattel-Lauf (0,0059; 10,25), f unbeschränkt; x⁴/x³ in der Bemerkung;
  `optim()`-Bezug.
- **S123**: Zahlen in „Zu klein, zu groß" (4,5 → 4 → 3,6 → 3,28; 4,5 → −1 → 5,6 → −2,32;
  Pendeln 4,5 / −0,5); Beispiel diag(1, 10) mit γ = 0,18 ((4,1; −0,8), (3,36; 0,64), (2,76; −0,51)),
  γ = 0,25 → x₂ über −1,5 und 2,25; μ = 1, x⁴ strikt aber nicht stark konvex; Kap.-4-Satz zu κ;
  Standardisieren-Vertiefung (κ = 10⁴, (n−1)I, Eigenwerte (n−1)(1 ± r), κ = 19 bei r = 0,9;
  `parscale`); Armijo-Zahlen am Widget (Voreinstellung c = 0,2 im TSX bestätigt: 15, −50, 40 > 5,
  8,75 ≤ 10; c = 0,3 → γ = 0,25); Korrektur „verworfen wird nur, wenn f nicht mehr sinkt" ist
  richtig; neue Reflexions-Selbsttestfrage ((2, 2) gegen (4/3, 4/3)).
- **S124**: Newton-Schritt auf dem Tal (−5, −1); Cholesky n³/6 ≈ 1,7·10¹¹; Zwischenzeile der
  affinen Invarianz; BFGS bei n = 1 = s/y; Partialsumme und 1/(1 + α) ≈ 0,53 beim Momentum; neue
  Zahlfrage (12,5·0,64^k, k ≥ 30,5 → 31); IRLS/`glm()`; Korollar-Verweis auf Taylor statt Satz.
- **S125**: Interaktiv-Kasten vorgezogen (Prosa passt zum Widget, Knöpfe korrekt zugeordnet);
  Einsetzprobe 2x² − 2x + 1; KKT der Box mit h′ = ∓1; μ = ±1 an den beiden Ungleichungs-Modi;
  Vertiefungen Schattenpreis (0,81, df*/du = −μ₂, df*/db = −λ*, Ridge μ = λ), Multinomial-ML
  (p̂ = n_k/n, λ* = n = 10, (0,3; 0,5; 0,2)) und Eckenschwelle (2A(β̂ − β) = (7,48 − 4r;
  3,72 − 1,2r), r ≤ 1,3429; (1,36; 0,04) bei r = 1,4 per Gitter); Ecke-gegen-Rand-Begründung.
- **S126**: Golden Section (Teilpunkte, τ² = 1 − τ, Wiederverwendung); 163 = 47 + 29·4 mit
  zentralen Differenzen; Tabellenzeile Golden Section/Brent.
- **Selbsttests**: Anzahl je Datei unverändert (13/8/15/10/7/8). Zwei Fragen ersetzt
  (Nelder-Mead-Zugzähler, Momentum-Zahlfrage); beide Originale waren nur am Widget ablesbar, ihr
  Inhalt steht weiter in der Schätzfrage-Auflösung bzw. in der Frage davor. Nichts zurückgeholt.
- **Gestrichener Altbestand (Punkt 7)**: alle Streichungen der Autoren mit dem Original
  verglichen (Ridge-Kurzschrift S121, „20 Schritte" in der Vertiefung, Arkustangens, γ_k → 0,
  Überleitungen S122, Rate 1 − μ/L (steht im Satz selbst), Eigenrichtungs-Absatz S123 (jetzt
  Beispiel + Satz), Armijo-Bemerkung (in den Absatz vor dem Algorithmus gewandert), Farblegende
  Lagrange-Kasten (steht im Widget), „Standardwert 0,9 aus dem Deep Learning" (bleibt im Selbsttest
  und im Widget)). Unter der Längenbremse bleibt keine davon zurückzuholen.
- **Phase E**: Alle acht Abbildungen passen zum Text (Notation x₍₁₎/x₍₃₎/c bei Nelder-Mead,
  γ = 0,18 und Start (5, 1) beim Zickzack, Ridge/Lasso ohne c-Beschriftung, daher von Befund 4
  nicht berührt). Keine Bildänderung.
- Konventionen: keine getippten Nummern, keine gelöschten/umbenannten IDs, Zeilengradient
  durchgehend, keine Folienerwähnung, kein neues `.wichtig`.

## 3. Gestrichener Altbestand dieser Prüfung (wörtlich, zum Zurücknehmen)

- `S124.mdx`, nach „… und den können wir ausrechnen." (Längenbremse Punkt 3, steht fast wortgleich
  in 10.8 vor @algorithmus:newton-raphson-verfahren). Gestrichen:
  „Dazu leiten wir @eq:eq-12-4-1 nach dem Zuwachs $\bh$ ab[, wie schon für
  @algorithmus:newton-raphson-verfahren]. Der Gradient ist in unserer Konvention eine Zeile
  (@sec:differentialrechnung/gradient); der lineare Term steuert $\corange{\nabla f(\bx)}$ bei, und
  die quadratische Form hat nach @beispiel:gradient-einer-quadratischen-form den Gradienten
  $\bh^\top(\corange{\bH_f} + \corange{\bH_f^\top})/2 = \bh^\top \corange{\bH_f}$, denn die
  :k[Hesse-Matrix]{#hessian-matrix} ist nach dem Satz von Schwarz (@satz:satz-von-schwarz)
  symmetrisch:" … „Beide Seiten sind Zeilenvektoren; Auflösen nach $\bh^\top$ und Transponieren
  liefert den gesuchten Schritt. In Spalten gerechnet, als
  $\corange{\nabla f(\bx)^\top} + \corange{\bH_f(\bx)}\bh = \bnull$, kommt derselbe Schritt heraus,
  nur mischen dürfen wir die beiden Konventionen nicht."
  Ersetzt durch: „Diese Rechnung haben wir für @algorithmus:newton-raphson-verfahren schon
  ausgeführt: Der Gradient von @eq:eq-12-4-1 nach dem Zuwachs $\bh$ ist, mit der symmetrischen
  Hesse-Matrix, [Gleichung], und Auflösen nach dem Zeilenvektor $\bh^\top$ und Transponieren
  liefert den gesuchten Schritt."
- `S121.mdx`, Ridge/Lasso im Motivationsbeispiel: Die Nebenbedingung hieß
  $\left\|\bbeta\right\|_p \le c$ und die Kugel hatte den Radius $\cred{c}$ (Altbestand); jetzt
  $\left\|\bbeta\right\|_p^p \le c$ und Radius $\cred{c^{1/p}}$, wie in 12.5.

Alle übrigen Kürzungen (Befunde 5–8) betreffen Text, den die Autoren dieses Durchgangs neu
geschrieben hatten.

## 4. Wortzahlen (`zaehlen.mjs 12-optim`)

| | Haupttext | gegen 5f4ff9f |
| --- | --- | --- |
| vor der Prüfung (HEAD) | 20 238 | +6,1 % |
| nach der Prüfung | 20 122 | +5,5 % |
| dto. ohne Bildunterschriften (Längenbremse Punkt 8) | 20 004 → 19 888 | +4,8 % → **+4,2 %** |

`zaehlen.mjs` zählt die `:::abbildung`-Unterschriften (234 Wörter) mit; nach Punkt 8 zählen sie
nicht. Ohne sie lag das Kapitel bei Einführung der Bremse bei 19 893 Wörtern (+4,25 %); Phase E
hat 111 Wörter Fließtext (`@abb:`-Verweise, Einbindung) dazugebracht. Nach der Prüfung: 19 888,
also wieder unter dem Deckel. Je Datei (ohne Unterschriften): S121 +4,8 %, S122 +3,4 %,
S123 +5,5 %, S124 +2,4 %, S125 +6,0 %, S126 +4,7 %, SUe 0. Das Ziel +2 % (≈ 19 460) ist nicht
erreicht; dafür müsste Altbestand in der Größenordnung von 400 Wörtern weichen oder in
Vertiefungen wandern (Vorschläge unten).

## 5. Prüfungen

- `npm run typecheck:mdx`: 449 Dateien ohne Fehler.
- `node scripts/gen-numbers.mjs --check`: keine FEHLER-Zeile, Tabelle unverändert.
- `npm run test:mdx`: 158/158 Fixtures, Orakeltest bestanden.
- `npm run verify:numbers`: 160 Prüfskripte erfolgreich (inkl. erweitertes `12d-beschraenkt.mjs`).
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße (Kap. 12: 96 Links, 0 `!`, 26 `?`).

## Für den Dozenten

1. **Budget-Parametrisierung.** Text jetzt einheitlich $\|\bbeta\|_p^p \le c$ (S121 und S125); das
   Widget `S125RidgeLasso.tsx` arbeitet mit dem Radius r, die Kastenprosa rechnet um (c = r² bzw.
   c = r). Eine ganz einheitliche Fassung bräuchte entweder r auch im Text oder c im Widget (TSX,
   Phase B).
2. **α gegen γ.** `S124Bfgs.tsx` nennt die Schrittweite α, der Text γ_k, und α ist im selben
   Abschnitt der Momentumparameter. Nur gemeldet (TSX); ebenso der von 12c gemeldete Verdikt-Text
   im BFGS-Widget, der die Endlichkeit nach n Schritten dem Sekantensatz zuschreibt.
3. **Newton-Herleitung gekürzt** (§3). Falls 12.4 für sich lesbar bleiben soll (etwa wenn Kap. 10
   in der Vorlesung nur zitiert wird): zurücknehmen.
4. **Weiter Richtung +2 %** (nicht umgesetzt, Ihre Entscheidung): Kandidaten nach Punkt 3 der
   Längenbremse sind die Bemerkung „Wann sich Nelder-Mead lohnt" (Tabelle + Kosten/Garantien,
   ~120 Wörter) und der Absatz „Verwandtschaft zur Binärsuche" in S121 (~35 Wörter) als
   Vertiefung, die Ausblicke „Wo sie eingesetzt werden" in S124 und die Gegenbeispiel-Paare in
   S122/S125, die jeweils schon in einer Nachbarbemerkung stehen.
5. **Selbsttests**: zwei widget-gebundene Fragen sind durch Rechenfragen ersetzt (Berichte 12b,
   12c zitieren die Originale). Falls sie von Quizfolien stammen: Originale zusätzlich zurückholen
   (Selbsttest-Wörter dürfen das Budget um einen Punkt überziehen).
6. Stand der Kern/Vertiefung-Einteilung unverändert; vier neue Vertiefungen der Autoren in
   S123/S125 (Standardisieren, Multinomial-ML, Schattenpreis, Eckenschwelle) geprüft und richtig.

## Entscheidung des Dozenten (16.12.)

- Newton-Herleitung in 12.4 bleibt auf den Rückverweis auf 10.8 gekürzt.
- Die zwei ersetzten Selbsttestfragen kommen nicht zurück.
