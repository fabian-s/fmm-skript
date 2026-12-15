# Gegenprüfung Kapitel 6 (06-svd), Didaktik-Durchgang 2026-12-15

Geprüft: `git diff 5f4ff9f -- src/chapters/06-svd scripts/verify/DID12/06-*`,
Hunk für Hunk gegen die aktuelle Datei, Zahlen unabhängig nachgerechnet
(von Hand, `Rscript`). Ergebnis: kein fachlicher Fehler in den Änderungen der
Autoren. Eingegriffen habe ich nur zum Straffen (Budget).

## 1. Eigene Änderungen (alle: Straffung, kein Inhalt entfernt)

| Datei:Zeile | Was | Wörter |
|---|---|---|
| S62:265–269 | Absatz „Damit sind die Fragen … beantwortet": zwei Sätze zu einem, „Die Richtung stärkster Streckung" gestrichen (steht im Beispiel, auf das verwiesen wird) | −3 |
| S62:412–415 | nach `svd(A)`: „deshalb" gestrichen, Umbruch geglättet | −1 |
| S62:438–440 | Satz zur Designmatrix: „der zugehörige Vektor" gestrichen | −3 |
| S62:606–608 | Überleitung zum Hauptsatz: „Multiplikation von rechts … liefert" zu „Multiplizieren wir …, so steht … da" (Wir-Form, gleich lang) | 0 |
| S62:720–721 | `svd(A)` „gibt nur min(m,n) Spalten aus" (ohne „von U") | −2 |
| S63:259–260 | `ginv`-Punkt gekürzt; „setzt … vorher auf null" zu „behandelt … wie null" (trifft den Code genauer: `ginv` lässt diese σ weg) | −3 |
| S64:135–136 | „Er wiegt halb so viel" zu „der zweite mit √10 die halbe" | −2 |
| S63:604, S64:195 | nur Zeilenumbrüche | 0 |

Prüfskripte unverändert (keine Zahl geändert).

## 2. Besondere Prüfpunkte

- **Definition Singulärwerte (S62:153).** Äquivalent zur alten Fassung.
  m ≥ n: q = n, σᵢ = √λᵢ für alle n Eigenwerte, die Nullen unter ihnen sind
  die „aufgefüllten" Nullen der alten Fassung. m < n: Rang ≤ m, also
  λ_{m+1} = … = λ_n = 0; die m größten Eigenwerte enthalten alle positiven,
  bei Rangdefekt (r < m) zusätzlich m − r Nullen, genau wie vorher. Die neue
  Fassung ist als `:d`-Fenster selbsttragend (nennt λᵢ und AᵀA) und passt an
  allen acht verlinkenden Stellen (S72:46, S73:175, S74:84, S76:170, S82:201,
  S85:27, S63:171; `@definition:singulaerwerte` in S64:15, S65:10, S65:172).
  S65:172 zitiert wörtlich σᵢ = √λᵢ: passt jetzt besser als vorher.
- **Gewichtetes Mittel (S62:89–100).** xᵀAᵀAx = Σ λᵢcᵢ² mit Σcᵢ² = 1 stimmt;
  Maximum λ₁ bei x = v₁, Minimum λ_n bei v_n. Verweis
  `@eq:gewichtetes-mittel-der-eigenwerte` löst auf (typecheck).
- **Merkregel (S62:731–739).** Vᵀvᵢ = eᵢ und Ueᵢ = uᵢ: Richtung jetzt
  richtig; die alte Fassung („auf die Richtungen vᵢ") war verkehrt herum.
  Etappe 2 („entlang dieser Achsen") bezieht sich nun korrekt auf die
  Koordinatenachsen.
- **S64, Beispiel A = (4 0; 3 5).** AᵀA = (25 15; 15 25), λ = 40, 10,
  v₁,₂ = (1, ±1)/√2, u₁ = (1, 2)/√5, u₂ = (2, −1)/√5, Bausteine
  (2 2; 4 4) + (2 −2; −1 1) = A, Normen √40 und √10, Konkurrent „erste
  Spalte behalten" mit Fehler 5 in beiden Normen, 80 % Energie, σ₂/σ₁ = 50 %:
  alles richtig.
- **S64, Selbsttest.** (26,475² + 6,060²)/27,353² = 98,592 % (Toleranz 0,2;
  Werte stimmen mit `REV29/06-svd-Widgets.mjs` überein). Spaltenmittel nach
  Zurückhalten der 5: erste Spalte 5, ?, 2, ? → 2, eindeutig. „90 % Energie
  heißt 10 % Fehler": falsch, √0,1 ≈ 31,6 %; für 10 % braucht es 99 %.
  Alle drei Fragen sind eindeutig gestellt.
- **S62, neue Zahlfrage.** A = (1 1; 0 1; 1 0): AᵀA = (2 1; 1 2), λ = 3, 1,
  σ₁ = √3 ≈ 1,732: richtig.
- **Gestrichene/ersetzte Selbsttestfragen.**
  - S61 „Jede symmetrische Matrix = QDQᵀ (wahr)": reine Wiedergabe des
    Spektralsatzes; die folgende Frage („jede quadratische Matrix …", falsch)
    prüft dieselbe Grenze mit Begründung. Nicht zurückgeholt.
  - S62 Verhältnis σ₁/σ₂ = 2,547 (Ablesen am Widget): der Bezug zu κ₂ steht
    unverändert im Beispiel „Singulärwerte der Beispielmatrix". Kein Verlust.
  - S64 diag(2,5; 2,5) als „beste Rang-1-Approximation" (falsch, Rang 2):
    Die Frage hatte einen echten Kern (die Rangbedingung ist das, was das
    Problem schwer macht; diese Matrix liegt in der Spektralnorm sogar näher
    an A als A₁), ihre Erklärung sprach ihn aber nicht aus. Zurückholen
    kostet rund 60 Wörter; das Kapitel liegt bei +3,96 %, dafür müsste eine
    echte Verbesserung weichen. Nicht zurückgeholt, siehe §4.

## 3. Geprüft und für richtig befunden

S61: Klammer zu P und D; „(im Widget v₁)". S62: Bemerkung zu breiten
Matrizen mit A = (1 1) (Eigenwerte 2, 0; σ = √2); gekürzte Definition der
Singulärvektoren; Einlösung der Fragen aus 6.1 (vᵢᵀAᵀAvⱼ = λⱼvᵢᵀvⱼ = 0);
Länge 1,334 und Vorzeichen (R: v₁ = (−0,750; −0,662), zweite Spalten in `u`
und `v` beide gedreht, mit `Rscript` bestätigt); Satz zur Designmatrix;
Begründung linker Kern; Überleitung AV = UΣ; `svd(A, nu = 3)` (dritte Spalte
(0,267; −0,535; 0,802), `svd(A)$u` ist 3×2). S63: ausgeschriebene Projektion
und Begründung der Aussagen 3 und 4; A⁺b = (1, 1)ᵀ, (2, 0)ᵀ mit Länge 2 gegen
√2; `MASS::ginv` (Quelltext gelesen: SVD, Schwelle √ε·σ₁). S64: Herkunft der
Fehlerformeln, gekürzter erster Punkt der Bemerkung, Kriterium-3-Absatz.
S65: „abgeschnittene SVD (truncated SVD)". Keine ID entfernt oder umbenannt,
keine getippten Nummern, kein neues `.wichtig`, keine neuen Gedankenstriche.
Prüfskripte: widerlegbare Assertions, decken die neuen Zahlen ab (einzelne
Zeilen wie `40/50 = 0,8` sind tautologisch, schaden nicht).

## 4. Offen für den Dozenten

- S64, ersetzte Frage diag(2,5; 2,5): bei Bedarf zurückholen, dann mit der
  eigentlichen Pointe in der Erklärung (kleinerer Fehler als A₁, aber Rang 2).
  Dafür müsste Platz geschaffen werden; die Aussage „Energie zählt Quadrate"
  steht jetzt dreimal (Kriterium-3-Absatz, Erklärung zu Frage 1, neue Frage 5).
- S64, Kriterium-3-Absatz: belegt „Energie sieht besser aus als der Fehler"
  mit dem relativen Spektralfehler (50 %). Richtig; näher an der Begründung
  läge der relative Frobeniusfehler √0,2 ≈ 45 %. Nicht geändert.
- Wortlaut der Definition der Singulärwerte ist neu (inhaltlich gleich).
- S64 `rechenaufwand` (Faktor 4, Zählweise) und die historische Zeile
  Eckart/Young 1936, Mirsky 1960: von mir nicht nachgeprüft, unverändert
  gegenüber 5f4ff9f.

## 5. Wortzahlen und Prüfungen

```
S61  1556 -> 1518 (−2,4 %)    S62  2987 -> 3200 (+7,1 %)
S63  2365 -> 2459 (+4,0 %)    S64  2622 -> 2770 (+5,6 %)
S65   796 ->  798 (+0,3 %)    SUe   265 ->  265
SUMME Haupttext 10591 -> 11010 (+3,96 %; Grenze 11014)
```

- `npm run typecheck:mdx`: 449 Dateien geprüft, keine Fehler (ein erster
  Lauf brach an einer temporären Datei eines parallelen Agenten in
  `src/concepts` ab; Wiederholung sauber).
- `node scripts/gen-numbers.mjs --check`: keine FEHLER-Zeile.
- `npm run test:mdx`: bestanden. `npm run verify:numbers`: 136 Skripte
  erfolgreich. `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße.
