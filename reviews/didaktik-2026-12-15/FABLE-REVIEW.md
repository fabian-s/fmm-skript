# Fable-Review zu PR #10 (Didaktik-Durchgang)

Geprüft: `git diff origin/main...HEAD` bei HEAD 829159b, unabhängig nachgerechnet (von Hand, node, R).
Nichts am Repository geändert außer dieser Datei. §6-Entscheidungen der ZUSAMMENFASSUNG und die
Dozentenentscheidungen in den B-Berichten sind nicht als Befunde gewertet.

**Ergebnis in einem Satz:** Kein fachlicher Fehler von Gewicht und kein Bruch durch Umstellungen
gefunden; drei kleine Befunde (1 fachliche Ungenauigkeit in einem Pop-up, 1 didaktischer Hinweis,
1 falsche Zahl in einem Codekommentar).

| Schwere | Anzahl |
|:---|:---|
| fachlicher Fehler | 1 (gering) |
| Bruch durch Umstellung | 0 |
| didaktisch | 1 (gering, grenzt an eine Dozentenentscheidung) |
| Konvention / Kleinigkeit | 1 (nur Codekommentar) |

## Befunde

### F1 (fachlich, gering) – `src/concepts/diagonalizable.mdx:27`

> „Hinreichend sind $n$ verschiedene Eigenwerte oder Symmetrie."

Das Pop-up definiert Diagonalisierbarkeit für $\bA \in \R^{n \times n}$ über $\bA = \bP\bD\bP^{-1}$
mit Eigenvektoren als Spalten von $\bP$, also reell. Dann genügen $n$ verschiedene Eigenwerte nur,
wenn sie reell sind. Gegenbeispiel aus dem Skript selbst: Die Drehung um 90° (Voreinstellung im
Spur-Widget, `S31SpurWidget.tsx`, „komplexes Paar λ = ±i") hat zwei verschiedene Eigenwerte, aber
keinen reellen Eigenvektor; S81 („bei einem komplexen Eigenwertpaar") rechnet ebenfalls mit solchen
Matrizen. Vorschlag: „Hinreichend sind $n$ verschiedene reelle Eigenwerte oder Symmetrie."

### D1 (didaktisch, gering) – `src/chapters/05-lgs/S53.mdx:323–331` mit `widgets/LUStepper.tsx:148`

> „Welche Einträge speichert die LU-Zerlegung zusätzlich zur Arbeitsmatrix? […] Zu jeder neuen Null
> der Arbeitsmatrix erscheint an derselben Position in $\bL$ der Multiplikator, der sie erzeugt hat."

Der Stepper startet mit partieller Pivotierung (Dozentenentscheidung vom 16.12., B-01-06.md:153;
die Voreinstellung selbst ist deshalb kein Befund). Folge, die der Rahmentext nicht auffängt: Direkt
nach @beispiel:lu-zerlegung-einer-3-3-matrix (Pivots 2 und −8, $l_{21} = 2$, $l_{31} = -1$,
$l_{32} = -1$) zeigt das Widget für dieselbe Matrix als Erstes einen Zeilentausch 1↔2 und liefert
$\bU = (4\ {-6}\ 0;\ 0\ 4\ {-1};\ 0\ 0\ 3)$, $\bL = (1\ 0\ 0;\ 0{,}5\ 1\ 0;\ {-0{,}5}\ 1\ 1)$ und eine
Matrix $\bP$ (nachgerechnet: $\bP\bA = \bL\bU$ stimmt, Lösung $(2, 5/3, 2/3)$ wie im Beispiel). Wer das
Handbeispiel im Widget wiederfinden will, findet andere Faktoren; der Satz des Rahmens stimmt nach
einem Tausch nur noch sinngemäß (die Multiplikatoren wandern mit). Auch der Kopfkommentar
`LUStepper.tsx:138` („Standardbeispiel ist die 3×3-Matrix aus …") verschweigt das.
Vorschlag: ein Satz im Rahmen, etwa „Das Widget tauscht zuerst die Zeilen (Häkchen, vgl.
@algorithmus:gauss-elimination-mit-partieller); ohne Häkchen entstehen genau $\bL$ und $\bU$ des
Beispiels."

### K1 (Kleinigkeit, nur Kommentar) – `src/chapters/12-optim/widgets/S123Armijo.tsx:47`

> „γ = 1 (φ = 40 > 6), γ = 0,5 (φ = 8,75 > 7,5), γ = 0,25 (φ = 7,1875 ≤ 11,25)"

Die Armijo-Gerade bei γ = 1 liegt mit c = 0,3 bei $15 - 0{,}3 \cdot 1 \cdot 50 = 0$, nicht bei 6
($f(5;1) = 15$, $\|\nabla f\|^2 = 50$). Die beiden anderen Werte (7,5 und 11,25) und das Ergebnis
„zwei Verkleinerungen" stimmen, der sichtbare Text der Schätzfrage ist richtig. Vorschlag: „> 0".

## Was nachgerechnet wurde (alles ohne Abweichung)

- **Kap. 01–03:** $1000^{2{,}3714} \approx 1{,}3 \cdot 10^7$; ulp 128 bei $10^{18}$; $2^n > 1000n^2$ ab
  $n = 19$; Schnittpunkt $n \approx 1010$ (Widget-Richtung jetzt richtig); Normen √30/10/4 und
  2,1/1,5/1,2; $\bA^\top\bA$, $\kappa_2 \approx 2{,}62$ bzw. 402; Spur-Widget (Eigenwerte fallen bei
  $a_{12} = -0{,}25$ zusammen).
- **Kap. 04:** Kehrwert bei $x = 0{,}01$; LGS-Beispiel (Faktor 57,28, $\kappa \approx 82{,}0$, 410 %).
- **Kap. 05:** LU-Beispiel, pivotierte Zerlegung des Widgets, SPD-Widget ($(4\ 2; 2\ 3)$: 1,438/5,562;
  $(1\ 2; 2\ 1)$: Nullrichtungen 105°/165°), `chol()` liefert $\bL^\top$.
- **Kap. 06:** `svd()` der 3×2-Beispielmatrix in R (3,09/1,21, Vorzeichen wie im Text), $v_{21} = 0{,}883\,v_{11}$,
  Länge 1,334; Scherung σ = 2 und 0,5; $\bA^+\bb$; Rang-1-Blöcke; 98,59 %.
- **Kap. 07:** QR-Beispiel, $\kappa_2 \approx 296$ / 20,4, Zahlfragen, `ginv`-Toleranz, $\cot(\alpha/2)$
  (1 → 2,41), $\eps^2 \le 2^{-53}$, Aufwandsverhältnis 1 … 2.
- **Kap. 08:** Potenzmethode bei 27° ($c_1$ um Faktor 14,8 kleiner, Winkelrest < 0,1 bei $k = 9$ statt 6),
  PageRank-Probe, Richardson-Beispiel (alle Iterierten, Fehlerfolge, $\rho \approx 0{,}405$,
  $\gamma^* \approx 0{,}433$, $\gamma_{opt} = 2/7$, $\rho = \sqrt5/7$, $\gamma = 0{,}125 \to 0{,}70$),
  Sketching ($\chi^2_m/m$, $1/\sqrt{2m}$, $m = 200$, Faktor 167).
- **Kap. 09:** Additions-Frage, `Titanic[1,1,2,1]` = 118, Kronecker-Indexrechnung, $\bS \kron \bI$ gegen
  $\bI \kron \bS$, elementarer Tensor $(1+2x)(3-y)$, Steigungen 3 und 8, zeilenweises vec
  ($\bA \kron \bB^\top$ → (5,17,2,8)), VAR(1)-Gleichung, $4^{10}$ und 286.
- **Kap. 10:** partielle Ableitungen, Jacobi-Beispiele, Kettenregel $g \circ f$ (keine $f \circ g$-Reste,
  Zeile (10, 42, 66)), Σ(ρ)-Probe der Matrixidentitäten, Taylor-Beispiel, Newton von Hand,
  Hesse-Knopf (2 3; 3 4) (3 ± √10, 54,22°), Taylor-Quotienten 8,07 / 4,34.
- **Kap. 11:** Konvexkombinationen (auch die neuen Widget-Voreinstellungen), Kegel, Projektion,
  Jensen, Doppelmulde (−1,13/1,30, 1,93/−0,51), Abstiege der drei Landschaften, Ridge, perfekte
  Trennung (`glm`: β ≈ 23,6 in R bestätigt).
- **Kap. 12:** Bisektion, Newton, doppelte Nullstelle ($x \mapsto x/2$), Fixpunktiteration,
  GD-Beispiele, Armijo (8,75 / 7,1875; eine bzw. zwei Verkleinerungen), BFGS ($s_0$, $y_0$, 150/50 = 3,
  $\gamma_0 = 1/3$), Momentum, KKT-Vorzeichen (ν, q durchgängig; μ nur noch starke Konvexität),
  Schattenpreis, goldener Schnitt.
- **Kap. 13:** Lagrange-Basis, B-Spline-Rekursion, P-Spline-Beispiel (Eigenwerte 0, 0, 2, 10;
  tr = 3,33), Tensorbasis, Tschebyscheff-/„generalisiert"-Umstellung ohne Reste,
  `scripts/verify/DID12/13d-mgcv.R` läuft.
- **Pop-ups:** alle 57 geänderten/neuen Dateien gelesen; Zahlen der sieben neuen nachgerechnet
  (Tschebyscheff-Knoten ±0,383/±0,924; 0,046; Rayleigh 2,9945 bei 3°; σ(2) ≈ 0,88; endliche
  geometrische Reihe; Beispielmatrix (2 1; 0 3)).
- **Konventionen in hinzugefügten Zeilen (grep über MDX, Pop-ups, Widgets):** kein „—", keine
  Erwähnung von Folien, keine getippten Skriptnummern im sichtbaren Text (nur Verweise auf Heath/MML),
  kein Dezimalpunkt in Formeln.

## Abdeckung

- **Gründlich** (Diff vollständig gelesen, Beispiele, Zahlfragen und Musterantworten nachgerechnet):
  MDX aller 13 Kapitel; Pop-ups (`src/concepts/*.mdx`).
- **Überflogen** (nur die hinzugefügten Zeilen gelesen, Zahlen in Verdikten und Kommentaren
  nachgerechnet, Widgets nicht im Browser bedient): Widget-Diffs aller Kapitel.
- **Nicht geprüft:** die 64 Abbildungen selbst (SVG und Erzeugerskripte `scripts/fig*`,
  `scripts/verify/FIG/*`; nur die Bildunterschriften im MDX); `scripts/verify/DID12/*` und `DID13/*`
  bis auf zwei R-Skripte (`13d-mgcv.R`, sinngemäß `11c-trennbar.R`); `SUe.mdx`-Zusammenfassungen;
  generierte Dateien; Längenbremse (`scripts/lese-prioritaet.mjs`); Layout/Darstellung (kein
  Browserlauf); Widget-Pop-ups in `src/concepts/widgets`; S137 „zehn oder elf der zwölf
  Koeffizienten" (widgetabhängig, nicht nachgestellt). Die mechanischen Prüfungen
  (`typecheck:mdx`, `test:mdx`, `verify:numbers`, `build`) habe ich nicht wiederholt.
