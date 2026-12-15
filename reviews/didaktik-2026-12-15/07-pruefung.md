# Gegenprüfung Kapitel 7 (07-kq), Didaktik-Durchgang 2026-12-15

Geprüft: `git diff 5f4ff9f -- src/chapters/07-kq scripts/verify/DID12/07*`, Hunk für Hunk
gegen den aktuellen Text, die Widgets (`widgets/*.tsx`, nur gelesen) und die Berichte
`07a.md`, `07b.md`. Zeilenangaben: Stand nach meinen Edits.

Ergebnis in einem Satz: kein Fachfehler der Autoren, eine übersehene Stelle der
Umbenennung (S74), das QR-Beispiel steht jetzt im Haupttext, Budget +6 % gehalten.

## 1. Befunde und was getan wurde

| Nr | Datei:Zeile | Befund | Maßnahme |
|---|---|---|---|
| 1 | S74:340 | Umbenennung nicht durchgezogen: Das QR-Beispiel nannte die Gerade `ŷ = 1/3 + 3/2 x`, das Cholesky-Beispiel in S73, auf das es sich bezieht („von zuvor"), heißt seit der Umbenennung `b̂ = 1/3 + 3/2 t`. | korrigiert auf `\wh{b} = … t` |
| 2 | S74:317–346 | Auftrag des Orchestrators: Beispiel `regressionsgerade-ueber-qr` aus der Vertiefung in den Haupttext. | Vertiefungsrahmen entfernt (Fence `:::beispiel` bleibt dreistufig), Beispiel steht hinter Satz, Beweis und dem Absatz „In der Praxis …" (dort werden Rückwärtseinsetzen und ‖c₂‖ eingeführt, die das Beispiel benutzt; zwischen Satz und Beweis wäre es zu früh). Gestrafft: Matrixanzeige von A, b durch die Spalten im Satz ersetzt, c₁/c₂ nicht doppelt ausgeschrieben, Residuumsvektor gestrichen (steht in S73). Neu: Auch c₁ ist das y der Vorwärtssubstitution aus S73 (`Aᵀb = Rᵀc₁`), also „dasselbe Dreieckssystem". |
| 3 | S74:342–345 | Begründung „R = Lᵀ, denn AᵀA = RᵀR" deckte nur R. | um `Aᵀb = Rᵀc₁` ergänzt; Prüfskript erweitert (siehe 3.) |
| 4 | S74:374 | Zahlfrage „ist Qᵀb = (7,1,3,4)" sagte nicht, woher Q kommt. | „liefert die QR-Zerlegung Qᵀb = …" |
| 5 | S75:110 | „Schließt a mit der x₁-Achse den Winkel θ ein, so ist s = sin θ": Für a₂ < 0 ist s negativ, ein eingeschlossener Winkel aber nicht. Das Original sprach vom Polarwinkel, das Widget rechnet `atan2`. | „Ist θ der Winkel von der x₁-Achse zu a" (gerichtet) |
| 6 | S71:86–87 | „$m$ Beobachtungen … Fläche in m²": dasselbe Zeichen für Zeilenzahl und Meter im selben Satz. | „in Quadratmetern" |
| 7 | Budget | Nach dem Verlagern lag der Haupttext bei +6,6 %. | gestrafft auf +6,0 % (Liste unten) |

Straffungen für Nr. 7 (alle in neuen Passagen oder in direkt daneben stehender Wiederholung):

- S74:347–348 Schlussabsatz: „bauen wir Q wie beim Gauß-Verfahren spaltenweise aus einfachen
  orthogonalen Bausteinen auf" gestrichen; derselbe Satz eröffnet S75.
- S74:313–314 „Aus dem Beweis lesen wir … ab, ohne x̂ einzusetzen" → „Nach dem Beweis ist …"
  (das Beispiel zeigt es jetzt).
- S74:225 „Bei zwei Spalten ist das dasselbe" gestrichen; „erst ab der dritten Spalte" bleibt.
- S74 Selbsttest: zwei Erklärungen gekürzt (kein Inhalt entfallen).
- S75:109 „c und s ergeben sich direkt aus a₁ und a₂" (Wortlaut des Satzes darüber) gestrichen.
- S75:161–164, 405–406: Reihenfolge-Satz und Einleitung des ×-Schemas knapper.
- S76:294 „(so rechnet das Aufwands-Widget)", S72:63 „Ein Zahlenbeispiel:", S73:98 doppeltes
  „Achsenabschnitt" gestrichen.

## 2. Besondere Prüfpunkte

**Umbenennung m statt n (S71), (t_i, b_i) statt (x_i, y_i) (S73).** Lückenlos geprüft:

- S71 `lineare-regression`: m in Text, Formel, Matrix, Summe konsistent; der Satz „Vorsicht: …
  n Beobachtungen und p Parameter" stimmt. `RegressionWidget` zeigt kein n, nur `ŷ = β₀ + β₁·x`
  und `y_i − β₀ − β₁x_i`: passt zu S71 (dort bleiben x_i, y_i).
- S71 Vertiefung `rechenbeispiel-regressionsgerade-durch`: `\sum_{i=1}^3` statt `\sumin`, konsistent.
- S73 `beispiel-7-3-6`: t, b, x₁, x₂ durchgehend; Rechnung unverändert und richtig
  (M, c, L, y, x̂ = (1/3, 3/2), Residuum (1/6, −1/3, 1/6)).
- S74 greift den Datensatz auf: eine Stelle übersehen (Befund 1), behoben.
- S72 (Zahlenbeispiel Wohnungen), S75, S76, SUe: benutzen weder n als Beobachtungszahl noch
  x_i/y_i für diese Beispiele.
- Widgets S73–S76: kein Bezug auf (x_i, y_i) oder den Datensatz (grep).
- Andere Kapitel: keine Verweise auf `lineare-regression`, `beispiel-7-3-6`,
  `rechenbeispiel-regressionsgerade-durch` oder den Datensatz (grep über `src/`).

**S74 Beispiel, alle Zahlen von Hand und per Skript nachgerechnet:** R₁₁ = √3,
q₁ = (1,1,1)/√3, R₁₂ = 6/√3 = 2√3, q̃₂ = (−1,0,1), R₂₂ = √2, q₃ = (1,−2,1)/√6 ⊥ q₁, q₂;
Qᵀb = (10/√3, 3/√2, 1/√6); x̂₂ = 3/2, x̂₁ = 10/3 − 3 = 1/3; |c₂| = 1/√6 ≈ 0,41 = ‖(1/6, −1/3, 1/6)‖;
R = Lᵀ und c₁ = y aus S73. Alles richtig.

**S74 `eq-gram-schmidt-schritt` und „klassisch gegen modifiziert":** Formel richtig
(R_jk = q_jᵀa_k für j < k, q̃_k, R_kk = ‖q̃_k‖, q_k). Die MGS-Erklärung ist richtig: MGS bildet
R_jk = q_jᵀv mit dem laufenden Rest v = a_k − Σ_{i<j} R_ik q_i, projiziert also das schon
bereinigte Residuum statt der Originalspalte; für k = 2 fällt beides zusammen. Wachstumsraten
κ² (CGS) und κ (MGS) wie zuvor im Text.

**S75 Givens-Vorzeichen:** G = (c s; −s c) mit c = cos θ, s = sin θ ist die Drehung um −θ;
das Pop-up `rotation-matrix` hat (cos −sin; sin cos) für +θ; `GivensWidget` zeigt
θ = atan2(a₂, a₁) und dieselbe Matrix. Text, Widget und Pop-up stimmen überein (nach Befund 5
auch für a₂ < 0).

**S72 κ₂:** AᵀA = (3 225; 225 18125), Eigenwerte 18127,79 und 0,20686, σ = 134,64 und 0,4548,
κ₂ = 296,0. Zentriert: AᵀA = diag(3, 1250), κ₂ = √(1250/3) = 20,41. ‖A⁺‖₂ = 1/σ_min: A⁺ = V_r Σ_r⁻¹ U_rᵀ
ist selbst eine SVD (bis auf Reihenfolge), größter Singulärwert 1/σ_min; die zitierte Definition in
Kapitel 6 hat genau diese Form. Richtig.

**S71:154 Überbrückungssatz:** stimmt (`FigKQGeometrie` beschriftet die grüne Projektion mit
„ŷ" bzw. „ŷ = Ax̂") und ist mit sieben Wörtern knapp. Bleibt, bis das Widget umbeschriftet ist.

**Selbsttests** (jeweils gegen `git show 5f4ff9f`):

| Abschnitt | alt → neu | Urteil |
|---|---|---|
| 7.1 | `AA⁺b = proj b` (wahr) gestrichen; `b = proj_V b + proj_V⊥ b` (wahr) → „überbestimmt heißt nie lösbar" (falsch) | richtig, eindeutig, aus Bemerkung im Haupttext beantwortbar. Kein Verlust: Die gestrichene Aussage steht in der Erklärung der ersten Frage. |
| 7.2 | Widget-Ablesung cot(6°) → κ + κ² tan θ = 10 100 | richtig (Toleranz 50 passt); 99 % stimmt (10000/10100). |
| 7.2 | Erklärung zur ⊥-Störung | `AᵀΔb = 0 ⇒ A⁺Δb = 0` richtig. |
| 7.3 | Widget-Schätzfrage → Stellen bei κ₂ = 10⁴ | richtig: κ²ε ≈ 10⁻⁸, also 8 (mit 2⁻⁵²: 7,65; Toleranz 1 deckt beides). |
| 7.4 | drei Wiedererkennungsfragen → Falsch-Frage „QR und Normalengleichungen liefern verschiedene Vektoren", Zahlfrage ‖c₂‖ = 5 | beide richtig und aus dem Haupttext beantwortbar. Entfallen ist die Frage „CGS und MGS rechnen mathematisch Verschiedenes aus" (falsch); der Satz steht wörtlich im Text. Vertretbar, siehe 5. |
| 7.5 | Vorzeichenregel (wahr) → Zahlfrage v₁ = 8 für a = (3, 4)ᵀ | richtig (α = −5, v = (8, 4), Ha = (−5, 0)). |
| 7.6 | Widget-Ablesung → Rechnung 1,87 mit angegebenen Formeln; „Pseudoinverse regularisiert …" (wahr) → Singulärwerte 1 und 10⁻¹⁰ (falsch) | beide richtig. Zur zweiten siehe 5. |

## 3. Prüfskripte der Autoren

`07a-kq-beispiele.mjs`, `07b-qr-householder.mjs`: widerlegbare Assertions, decken alle neuen
Zahlen ab (unabhängig von Hand gegengerechnet, keine Abweichung). Ergänzt in `07b`: c₁ = y aus
`L y = Aᵀb` und `Aᵀb = Rᵀc₁` (Befund 3).

## 4. Geprüft und für richtig befunden (ohne Änderung)

S71: Residuum in der Definition (`:d`-Fenster passt weiter); Beispiel Mittelwert (g′ = 6x − 18,
g(3) = 14, g(2) = 17); Geometrie-Absatz vor den Kasten gezogen (wortgleich); b = (1,2)ᵀ und
x = 1/2 im Projektions-Kasten (Widget: 5 − 10x); Normalengleichungen 3x = 9 und 10x = 5; Verweis
auf die Gleichung in Kapitel 6; gekürzte Anwendungsliste.
S72: Pseudoinverse mit Link und Formel; `:d` relative Konditionszahl (Kap. 4 schreibt κ_rel);
Analogie zum LGS-Satz; cos²θ als unzentriertes Bestimmtheitsmaß; φ erklärt; o(1); gekürzter Worst case.
S73: LU statt LR (Kap. 5 sagt durchgehend LU); κ₂ = 6,79 und 46,1; gekürzter Satz zu den Minimierern.
S74: Lemma (iv) mit k Faktoren; Satz mit m ≥ n und Dimensionen; „R invertierbar genau für rang n".
S75: „stabil finden"; Reihenfolge der Givens-Rotationen (richtig: in Spalte k nur Zeilen ab k);
×-Schema 3×2 mit p = min(n, m−1) = 2; gekürzter Householder/Givens-Absatz.
S76: statistische Lesart des rangdefizienten Beispiels; Vorbehalt 1/σ_i; Auflösungssatz ρκ > 1
(passt zum Zweig `squaringActive` im Widget).

Regeln: keine getippten Nummern, keine entfernten IDs (nur Links entfallen), keine Folien,
kein neues `.wichtig`, kein „—", kein neuer Gedankenstrich.

## 5. Für den Dozenten

- QR-Beispiel im Haupttext: S74 wächst dadurch um 15,8 %, das Kapitel um 6,0 %.
- Selbsttest 7.4 hat jetzt drei statt vier Fragen; die CGS/MGS-Frage könnte zurückkommen,
  wenn 40 Wörter Platz sind.
- Selbsttest 7.6, Singulärwerte 1 und 10⁻¹⁰: mathematisch eindeutig „falsch". In Software
  schneiden Pseudoinversen aber mit Toleranz ab (`MASS::ginv`: Standard √ε ≈ 1,5·10⁻⁸, dort
  fiele 10⁻¹⁰ weg). Der Text sagt das nirgends; ein Halbsatz dazu wäre sinnvoll, ist aber neuer Stoff.
- S72: „Heath §3.3 mit dem Beweis von Satz (Störung der Designmatrix)" ist alter Text; ob Heath
  dort wirklich den Beweis führt, habe ich nicht am Buch geprüft.
- Offene Autorenbefunde (07a Nr. 21–23, 07b Nr. 20–22) bleiben offen; das Budget ist ausgeschöpft.

## 6. Phase B (TSX, nicht angefasst)

- `S72Kondition.tsx:180, 229` (FigKQGeometrie) und `:404, 405, 445` (WinkelWidget): Projektion
  heißt „ŷ", „ŷ′", „‖ŷ‖₂"; Text in 7.1 `b̂`, in 7.2 `proj_col(A) b`. Auf `b̂` umstellen, dann den
  Satz S71:154 streichen. Im Kasten von S72 gibt es keinen Überbrückungssatz (Budget).
- `S74Local.tsx` (GramSchmidtWidget): q₁ grün, im Beispiel darüber rot; die Kastenprosa
  (S74:212) schreibt `\cgreen{\bq_1}` passend zum Widget, also gegen das Beispiel.
- Übrige TSX-Befunde der Autoren (07a §3, 07b §3) gelesen und plausibel; nicht nachgeprüft im Browser.

## 7. Wortzahlen und Prüfungen

| Datei | Haupttext | gesamt |
|---|---|---|
| S71 | 1521 → 1638 (+7,7 %) | 2117 → 2237 |
| S72 | 1435 → 1511 (+5,3 %) | 1578 → 1654 |
| S73 | 1631 → 1625 (−0,4 %) | 1631 → 1625 |
| S74 | 1626 → 1883 (+15,8 %) | 1876 → 2133 |
| S75 | 2003 → 2097 (+4,7 %) | 2497 → 2591 |
| S76 | 1599 → 1664 (+4,1 %) | 1893 → 1958 |
| Summe | 10116 → 10720 (+6,0 %, Grenze 10722) | 11893 → 12500 (+5,1 %) |

- `npm run typecheck:mdx`: im Arbeitsverzeichnis Abbruch an fremder ID (`partielle-ableitung`,
  Kapitel 10, Nummerntabelle veraltet). In einer Kopie mit frisch erzeugter Tabelle:
  449 MDX-Dateien ohne Fehler.
- `node scripts/gen-numbers.mjs --check`: keine FEHLER-Zeile.
- `npm run test:mdx`: bestanden.
- `npm run verify:numbers`: 138 Prüfskripte erfolgreich.
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße.
- Nicht geprüft: Darstellung im Browser (lange Zeile `eq-gram-schmidt-schritt` auf schmalen Bildschirmen).
