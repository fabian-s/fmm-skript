# Phase D: Entscheidungen des Dozenten (16.12.) in Kap. 01–06

Grundlage: ZUSAMMENFASSUNG §6. Labels und IDs sind unverändert. Neues Prüfskript:
`scripts/verify/DID12/D-entscheidungen-01-06.mjs` (Nr. 1 c, 2 a, 13 a, 16 a, 47 a, 48 a).
Kein `gen:numbers` gelaufen, nichts committet.

## Wortzahlen (Haupttext, `zaehlen.mjs`, gegen `5f4ff9f`)

| Kapitel | Basis 5f4ff9f | vorher (HEAD eee4aeb) | nachher |
| --- | ---: | ---: | ---: |
| 01-intro | 1590 | 1597 | 1597 (±0) |
| 02-algos | 7214 | 7375 | 7354 (−21) |
| 03-matrix-spur-norm | 8049 | 8544 | 8544 (±0) |
| 04-fehler | 7114 | 7574 | 7284 (−290) |
| 05-lgs | 6907 | 7338 | 7331 (−7) |
| 06-svd | 10591 | 11300 | 11300 (±0) |

Kein Kapitel wächst. Kap. 01 und 03 sind durch kleine Kürzungen ausgeglichen (siehe Nr. 1 c, 12 a).

## Je Nummer

### 1 c: Matrixmultiplikation zurück auf ω < 2,3714

Nachgerechnet (Tabelle rechnet n^Exponent für n = 1000 ohne Konstanten): 1000^2,3714 = 1,30·10⁷;
10 000^2,3714 = 3,06·10⁹; 10¹²/3,06·10⁹ ≈ 327, also „Faktor 300". Rekord Alman et al. 2024:
ω < 2,371339 < 2,3714, deshalb steht O(n^{2,3714}) ohne ε. Kein vorhandenes Prüfskript prüfte
die alte Zahl.

- `01-intro/S11.mdx`, Tabelle
  - alt: `| Asymptotisch schnellere Verfahren | $\approx 5{,}6 \cdot 10^6$ | $\approx O(n^{2{,}25})$ |`
  - neu: `| Asymptotisch schnellere Verfahren | $\approx 1{,}3 \cdot 10^7$ | $O(n^{2{,}3714})$ |`
- `01-intro/S11.mdx`, Satz darunter
  - alt: „Für $n = 10\,000$ stehen grob $10^{12}$ Operationen der naiven Methode etwa $10^{9}$ der
    schnellsten Verfahren gegenüber, ohne Konstanten gerechnet ein Faktor 1000."
  - neu: „Für $n = 10\,000$ stehen $10^{12}$ Operationen der naiven Methode etwa $3 \cdot 10^{9}$
    der schnellsten Verfahren gegenüber, ohne Konstanten gerechnet ein Faktor 300."
    („grob" gestrichen: 10 000³ = 10¹² exakt; gleicht das Zusatzwort aus.)
- `05-lgs/S51.mdx:146`
  - alt: „Der aktuelle Rekord (2026) ist $O(n^{2{,}25 + \varepsilon})$ für jedes $\varepsilon > 0$,
    der Exponent lässt sich also beliebig nah an $9/4$ drücken."
  - neu: „Der aktuelle Rekord liegt bei $O(n^{2{,}3714})$ (Alman et al., 2024)."

### 2 a: „(Semi-)" gestrichen

- `04-fehler/S41.mdx:86`, @definition:fehlermass
  - alt: „Sei $V$ ein Vektorraum mit (Semi-)Norm $\left\| \cdot \right\|$"
  - neu: „Sei $V$ ein Vektorraum mit Norm $\left\| \cdot \right\|$"

### 12 a: Halbsatz komplexe Eigenvektoren

- `03-matrix-spur-norm/S33.mdx`, @bemerkung:operatornormen-eigenschaften-von-orthogonalmatrizen
  - alt: „… $= |\lambda| \left\| \bx \right\|_2$, also $|\lambda| = 1$."
  - neu: „… also $|\lambda| = 1$ (bei komplexem $\lambda$ mit $\bx \in \C^n$ und der komplexen 2-Norm)."
- Ausgleich in derselben Bemerkung (−11 Wörter):
  - „Insbesondere ist $\left\| \bQ \right\|_2 = 1$: Jeder Normquotient ist exakt 1." →
    „Insbesondere ist $\left\| \bQ \right\|_2 = 1$." (gestrichen wörtlich: „Jeder Normquotient ist exakt 1.")
  - „hat also ebenfalls Spektralnorm 1" → „hat also Spektralnorm 1"
  - „(mehr dazu bei der QR-Zerlegung in @kap:kq)" → „(QR-Zerlegung, @kap:kq)"

### 13 a: Halbsatz „wenn wir die Nullen ausnutzen"

- `05-lgs/S52.mdx:35`
  - alt: „Gezählt sind es aber rund $n^3$ statt $n^3/3$ Multiplikationen, das Dreifache."
  - neu: „… das Dreifache, wenn wir die Nullen in den $\be_j$ ausnutzen."
  - Nachgezählt (Prüfskript, n = 400): mit Ausnutzen der Nullen ≈ n³, naiv ≈ 4n³/3.

### 16 a: SGD-Beispiel S43 in Vertiefung

- `04-fehler/S43.mdx`: Die Unterüberschrift „### Eine verwandte Idee aus dem maschinellen Lernen:
  SGD" (gestrichen) wird zum Titel von `::::vertiefung[Eine verwandte Idee aus dem maschinellen
  Lernen: SGD]`. Darin unverändert: Einleitungsabsatz, @beispiel:stochastic-gradient-descent
  (Label bleibt, Nummer 4.3.2 bleibt, weil das Beispiel weiter gezählt wird) und der
  Interaktiv-Kasten mit `SgdLernratenDemo`.
- Verweise: `S43Widgets.tsx:160` zeigt auf das Beispiel (funktioniert weiter). Die Selbsttestfrage
  „Lernrate" und die Zahlfrage „In der SGD-Demo" bleiben (Regel 4); sie sprechen von der
  „SGD-Demo oben", die jetzt in der eingeklappten Vertiefung direkt darüber steht.
- Haupttext Kap. 04 −≈ 300 Wörter; damit ist Platz für Nr. 39 a und 48 a.

### 17 a: ∂²-Formeln in S54 gestrichen

- `05-lgs/S54.mdx`, Liste der SPD-Quellen, Punkt 3
  - alt: „**:k[Hesse-Matrizen]{#hessian-matrix}**
    $\bH = \bigl[\tfrac{\partial^2}{\partial x_i \partial x_j} f(\bx)\bigr]_{i,j}$: In der Optimierung …
    Ihr statistisches Gegenstück ist die Fisher-Information
    $\E\bigl[-\tfrac{\partial^2}{\partial \theta_i \partial \theta_j} \log L(\btheta)\bigr]_{i,j}$
    der Log-:k[Likelihood]{#likelihood}."
  - neu: „**:k[Hesse-Matrizen]{#hessian-matrix}**, die Matrizen der zweiten Ableitungen
    (@sec:differentialrechnung/hoehere-ableitungen): In der Optimierung … Ihr statistisches
    Gegenstück ist die Fisher-Information, gebildet aus den zweiten Ableitungen der
    Log-:k[Likelihood]{#likelihood}."

### 33: Listenpunkt „Kubisch" (S23) gestrichen, Memoisierung (S25) bleibt

- `02-algos/S23.mdx`, @bemerkung:interpretation-der-komplexitaetsklassen, gestrichen wörtlich:
  „- *Kubisch*, $O(n^3)$: Verdoppelt sich $n$, verachtfacht sich der führende Aufwand, wie
  eben beim Matrix-Matrix-Produkt mit $n = d = m$."
- `02-algos/S25.mdx`: unverändert.

### 36 a, 37 b: Tschebyscheff, generalisiert

- Per grep über `src/chapters/01-*` bis `06-*` (MDX und Widgets): kein „Chebyshev"/„Chebychev",
  kein „verallgemeinerte(s/r)" als Fachbegriff. Die Treffer zu „verallgemeinert" sind Verben im
  Fließtext (S11:90, S12:43, S23:57, S63:682) und das Nomen „Verallgemeinerung" (S62:214,
  S65:23, „die Verallgemeinerung der Inversen auf beliebige Matrizen"); sie bleiben. Keine
  Änderung nötig.

### 39 a: Halbsatz zur Umbenennung A y = x in Kap. 4

- `04-fehler/S42.mdx`, vor @satz:kondition-der-loesung-eines-lgs (erster Rückgriff auf κ(A))
  - alt: „… $\kappa(\bA) = \left\| \bA \right\| \left\| \bA^{-1} \right\|$ aus
    @sec:matrix-spur-norm/eigenschaften."
  - neu: „… aus @sec:matrix-spur-norm/eigenschaften. Dort hieß das System $\bA\bx = \bb$; hier
    heißt die rechte Seite $\bx$, weil sie der Input ist."

### 47 a: Kehrwert-Beispiel auf x = 0,01 mit Messfehler ±0,01

Nachgerechnet (Prüfskript): f(x) = 100; x̃ ∈ (0; 0,02) ⇒ f(x̃) ∈ (50, ∞); κ_abs = 1/x² = 10⁴,
κ_rel = 1; Störung relativ zu x bis zu 100 %; Verstärkung |x|/|x+ε| unbeschränkt für ε → −0,01.

- `04-fehler/S42.mdx`, @beispiel:kehrwert-nahe-null
  - alt: „Sei $f(x) = x^{-1}$ mit Input $x = 10^{-17}$, und sei der gestörte Input
    $\wt{x} = x + \cred{\eps}$ mit $\cred{\eps} \in \left(-10^{-17},\, 10^{-17}\right)$. Dann
    durchläuft $\wt{x}$ das Intervall $\left(0,\, 2 \cdot 10^{-17}\right)$ und damit"
  - neu: „Sei $f(x) = x^{-1}$ mit Input $x = 0{,}01$, gemessen mit einem Fehler von höchstens
    $\pm 0{,}01$: Der gestörte Input ist $\wt{x} = x + \cred{\eps}$ mit
    $\cred{\eps} \in \left(-0{,}01;\, 0{,}01\right)$. Dann durchläuft $\wt{x}$ das Intervall
    $\left(0;\, 0{,}02\right)$ und damit"
  - `\left( \tfrac{1}{2} \cdot 10^{17},\, \infty \right)` → `\left( 50,\, \infty \right)`;
    „$f(x) = 10^{17}$" → „$f(x) = 100$"; „$\cred{\eps} \to -10^{-17}$" → „$\cred{\eps} \to -0{,}01$";
    „obwohl die Störung absolut winzig ist: $|\cred{\eps}| < 10^{-17}$" → „… absolut klein ist:
    $|\cred{\eps}| < 0{,}01$".
- `04-fehler/S42.mdx`, @beispiel:der-kehrwert-aufgeloest: „$x = 10^{-17}$" → „$x = 0{,}01$";
  „$\frac{1}{x^2} = 10^{34}$" → „$\frac{1}{x^2} = 10^{4}$"; „bei winzigem $x$ eine riesige
  relative Störung" → „bei kleinem $x$ eine große relative Störung".
- `04-fehler/S42.mdx`, Selbsttest, zweite Frage: „bei $x = 10^{-17}$ riesig" → „bei $x = 0{,}01$
  groß"; „$\kappa_{abs} = 10^{34}$" → „$\kappa_{abs} = 10^{4}$".
- `04-fehler/widgets/S42Kondition.tsx` (Verdikt „Verstärkung nahe 1" und Auflösung der
  Schätzfrage): zweimal `x = 10^{-17}` → `x = 0{,}01`.

### 48 a: erste Wahr/Falsch-Frage in S41 umgedreht

- `04-fehler/S41.mdx`, Selbsttest
  - alt: „:::frage{falsch} Ein absoluter Fehler von $0{,}36$ ist ein kleiner Fehler." Erklärung
    begann mit „Ohne Bezugsgröße sagt der absolute Fehler nichts." (gestrichen)
  - neu: „:::frage{wahr} Ob ein absoluter Fehler von $0{,}36$ klein ist, hängt von der
    Bezugsgröße ab." Erklärung sonst unverändert (7,2 % bzw. über 70 %).
  - Muster jetzt wahr/falsch/falsch.

## Prüfungen

- `npx tsc --noEmit`: ok
- `npm run typecheck:mdx`: 458 MDX-Dateien ok
- `node scripts/gen-numbers.mjs --check`: unverändert
- `npm run test:mdx`: 158/158, Orakel-Regressionstest bestanden
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße
- `npm run verify:numbers`: alle Skripte aus Kap. 01–06 und das neue Prüfskript grün; einziger
  Fehlschlag `scripts/verify/FIG/f.mjs` (prüft `12-optim`, Arbeitsbereich eines anderen Agenten).
- Browser (Vite-Dev-Server Port 5187, Playwright, 1300 und 390 px): Kap. 01, 04, 05 ohne
  Konsolenfehler und ohne MathJax-`merror`; S11-Tabelle, Kehrwert-Beispiel und die neue
  SGD-Vertiefung angesehen; im DOM von Kap. 04 kein `10^{-17}` mehr. Server beendet.
