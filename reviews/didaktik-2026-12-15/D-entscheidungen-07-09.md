# Phase D: Entscheidungen des Dozenten (16.12.) in Kap. 07–09

Grundlage: ZUSAMMENFASSUNG §6, Längenbremse aus HANDOFF.md. Labels und IDs sind unverändert;
verschobene Blöcke behalten ihr Label. Neues Prüfskript:
`scripts/verify/DID12/D-entscheidungen-07-09.mjs` (Nr. 3 a, 6 a, 9 a, 10 a, 19 b, 20 a, 34, 41 a,
42, 50 a, Verschiebungen, Schreibweisen). Kein `gen:numbers` gelaufen, `gen-numbers --check`
meldet „unverändert", also hat sich keine Nummer verschoben. Ich habe nichts committet (der
Orchestrator hat den Stand in `bbe35ee` mitgenommen). „Vorher" ist der Stand `ba83860`.

## Wortzahlen (Haupttext gegen `5f4ff9f`)

„mit BU" = `zaehlen.mjs` (zählt Bildunterschriften mit), „ohne BU" = dieselbe Zählung ohne die
`:::abbildung`-Blöcke (Regel 8).

| Kapitel | Basis | vorher mit BU | nachher mit BU | vorher ohne BU | nachher ohne BU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 07-kq | 10116 | 10891 (+7,7 %) | 10452 (+3,3 %) | 10678 (+5,6 %) | **10239 (+1,2 %)** |
| 08-la-misc | 10099 | 10104 (0,0 %) | 10084 (−0,1 %) | 10024 (−0,9 %) | 10004 (−0,9 %) |
| 09-tensoren | 10060 | 10330 (+2,7 %) | 10329 (+2,7 %) | 10213 (+1,5 %) | 10212 (+1,5 %) |

Kap. 07 liegt ohne Bildunterschriften bei +1,2 % und damit unter dem Ziel von +2 %. Kap. 08 und 09
sind nicht gewachsen. In Kap. 07 je Datei (mit BU): S71 1684 → 1522, S75 1996 → 1947,
S76 1711 → 1483. S72, S73 und S74 sind unverändert.

## Je Nummer

### 3 a: Definition Tensorprodukt umformuliert (`09-tensoren/S94.mdx`)

- alt: `\otimes\colon V \times W \to V \otimes W,` … „eine bilineare Abbildung. Das *Tensorprodukt*
  (tensor product) von $V$ und $W$ ist der von ihren Bildern erzeugte Vektorraum"
- neu: `\otimes\colon V \times W \to Z,` … „eine bilineare Abbildung in einen Vektorraum $Z$. Das
  *Tensorprodukt* (tensor product) von $V$ und $W$ ist der Spann ihrer Bilder"
  (danach unverändert die Gleichung `V \otimes W = \spann\{…\}`)
- Die Vertiefung „Die universelle Eigenschaft" benutzte $Z$ für den Zielraum einer beliebigen
  bilinearen Abbildung $f$. Damit $Z$ nicht zweierlei bedeutet, heißt dieser Raum dort jetzt $U$
  (drei Stellen: `f\colon V \times W \to U` „in einen Vektorraum $U$", `\wt{f}\colon V \otimes W \to U`,
  `f\colon\R^m\times\R^n\to U`).
- Die Bemerkung danach („Nicht jede bilineare Abbildung eignet sich als ⊗ … Nullabbildung") passt
  weiter.
- Die generierte Definitionskopie `src/definitions/09-tensoren/tensorprodukt-von-vektorraeumen.mdx`
  trägt schon den neuen Wortlaut (über den Vite-Plugin bzw. `bbe35ee` nachgezogen).

### 6 a: S81 umformuliert, Schwelle weg (`08-la-misc/S81.mdx`)

- alt: „Auch die numerische lineare Algebra kennt direkte Eigenwertverfahren. In drei
  Situationen iterieren wir trotzdem lieber:" / „- bei großen Matrizen ($n > 1000$), wo $O(n^3)$ zu
  teuer wird,"
- neu: „Auch die Standardverfahren für alle Eigenwerte iterieren, etwa die QR-Iteration
  (@algorithmus:qr-iteration), und kosten $O(n^3)$. In drei Situationen greifen wir zu
  einfacheren Iterationen:" / „- bei großen Matrizen, wo $O(n^3)$ zu teuer wird,"

### 9 a: R-Ausgabe allgemeiner (`07-kq/S76.mdx`, Beispiel „Ein KQ-Problem, drei Verfahren")

- alt: „QR und SVD liefern Fehler von rund $10^{-11}$ und $10^{-10}$, im Rahmen von
  $\kappa_2(\bA)\,\eps_{\text{mach}} \approx 10^{-9}$, also rund zehn korrekte Stellen."
- neu: „Die Fehler von QR und SVD liegen beide unter
  $\kappa_2(\bA)\,\eps_{\text{mach}} \approx 10^{-9}$, also bleiben mindestens neun korrekte Stellen."
- Nachgerechnet mit R auf dieser Maschine: κ = 6 592 188, Fehler NE 5,96·10⁻³, QR 1,48·10⁻¹⁰,
  SVD 7,04·10⁻¹⁰; κ·ε = 1,46·10⁻⁹. Beide Messreihen (Buch und hier) liegen unter κ·ε. Die
  R-Ausgabe im Codeblock (8.77e-03, 1.19e-11, 1.55e-10) habe ich gelassen, sie ist ein echter Lauf.
  „rund zehn" wurde zu „mindestens neun", weil „unter 10⁻⁹" nur das sichert.

### 10 a: Halbsatz zu `MASS::ginv` (`07-kq/S76.mdx`, Selbsttest „Singulärwerte 1 und 10⁻¹⁰")

- alt: „Weggelassen werden nur Singulärwerte, die exakt null sind. Hier ist $r = 2$, …"
- neu: „Weggelassen werden nur Singulärwerte, die exakt null sind (erst Routinen wie `MASS::ginv`
  schneiden schon unter $\sqrt{\eps_{\text{mach}}}\,\sigma_1 \approx 1{,}5 \cdot 10^{-8}$ ab). Hier ist $r = 2$, …"
- Geprüft: `MASS::ginv(diag(c(1, 1e-10)))` liefert `diag(c(1, 0))`; Toleranz
  `sqrt(.Machine$double.eps)` = 1,49·10⁻⁸, relativ zu σ₁. Steht in einer Selbsttest-Erklärung,
  zählt also mit (+14 Wörter).

### 19 b: zwei Erkennungsfragen in S71 gestrichen (`07-kq/S71.mdx`, Selbsttest)

Gestrichen, wörtlich:

```
:::frage{wahr}
$\bA \bA\pinv \bb = \proj_{\col(\bA)} \bb$

$\bA\bA\pinv\bb = \bA\wh{\bx} = \cgreen{\wh{\bb}}$: die KQ-Lösung
bildet $\bb$ gerade auf seine Projektion in den Spaltenraum ab (@satz:kq-loesung-als-projektion).
:::
```

```
:::frage{wahr}
$\bb = \proj_{V} \bb + \proj_{V^\perp} \bb$ für jeden Untervektorraum
$V \subseteq \R^m$

Wegen $\R^m = V \oplus V^\perp$ zerfällt jeder Vektor eindeutig in seine
Anteile in $V$ und im orthogonalen Komplement $V^\perp$.
:::
```

Es bleiben vier Fragen (`AA⁺ = I_m`, Residuum ⊥ col(A), „überbestimmt hat nie eine Lösung",
Zahlfrage 2,5).

### 20 a: Widget-Frage „ρ > 1" gestrichen (`08-la-misc/S83.mdx`, Quiz nach dem Richardson-Widget)

Gestrichen, wörtlich:

```
:::frage{wahr}
Zeigt das Richardson-Widget für eine Schrittweite eine Rate $\rho>1$, dann erfüllt diese Wahl die Konvergenzvoraussetzung von @satz:konvergenz-der-korrekturiteration nicht.

Die Kontraktionsschranke verlangt $\rho<1$.
:::
```

Im Quiz bleibt die Frage zur halbierten Schrittweite.

### 34: stationäre Kovarianz statt Lyapunov-Satz (`09-tensoren/S95.mdx`, Ende von @beispiel:sylvester-gleichung-per-vec-trick)

- alt (24 Wörter): „Wichtige Spezialfälle sind Lyapunov-Gleichungen, etwa für stationäre Kovarianzmatrizen von
  Zeitreihenmodellen; für große Matrizen gibt es spezialisierte Löser, die die Struktur ausnutzen."
- neu (20 Wörter): „Ebenso führt die stationäre Kovarianz $\bSigma = \bA\bSigma\bA^\top + \bQ$ einer
  VAR(1)-Zeitreihe auf $(\bI - \bA \kron \bA)\vec(\bSigma) = \vec(\bQ)$."
- Rechnung: Für $\bx_t = \bA\bx_{t-1} + \boldsymbol\varepsilon_t$ mit Cov ε = Q gilt
  Σ = AΣAᵀ + Q. Mit vec(AXB) = (Bᵀ ⊗ A)vec(X) und B = Aᵀ wird vec(AΣAᵀ) = (A ⊗ A)vec(Σ), also
  (I − A ⊗ A)vec(Σ) = vec(Q). Das Prüfskript löst das 4×4-System für ein stabiles A und
  vergleicht mit der Fixpunktrekursion Σₖ = AΣₖ₋₁Aᵀ + Q. Das ist eine Stein-Gleichung, keine
  Sylvester-Gleichung. Deshalb steht dort „Ebenso" (gleiche Technik) statt „Spezialfall".

### 36 a / 37 b: Tschebyscheff, generalisiert (Kap. 07–09 einschließlich Widgets)

Nichts zu ändern. grep über `src/chapters/07-kq`, `08-la-misc`, `09-tensoren` (MDX und
`widgets/`): „Chebyshev" kommt nur als ID `#chebyshev-inequality` vor (bleibt). Im Text steht
überall „Tschebyscheff" (S84, 7×). „generalisiert" steht schon in S71:122 (GLM) und S94:474 (GAM).
„verallgemeinert/verallgemeinern" kommt nur als Verb vor (S71:72, S91:17, S95:6) und bleibt.

### 41 a: Kap. 7 einheitlich O(mn²) für m ≫ n

- `07-kq/S76.mdx`, @bemerkung:anmerkungen-zur-methodenwahl: alt „Alle drei Methoden haben für
  $m \gg n$ eine Komplexität von $O(mn^2 + n^3)$, aber …", neu „… von $O(mn^2)$, aber …"
- dto., Zusammenfassung, Normalengleichungen: alt „… :k[SPD]{#positive-definite} ist; $O(mn^2 + n^3)$.
  Schnell, …", neu „… ist; $O(mn^2)$ für $m \gg n$. Schnell, …"
- dto., Zusammenfassung, QR: „$O(mn^2)$" (unverändert)
- dto., Zusammenfassung, SVD: alt „$O(\min(m^2n,\, mn^2))$ mit großen Konstanten", neu „$O(mn^2)$ mit
  großen Konstanten"
- `07-kq/widgets/S76Compare.tsx:158` (Verdikt „Überbestimmt", erscheint nur für m/n ≥ 1,5):
  alt „in derselben $O(mn^2 + n^3)$-Klasse", neu „in derselben $O(mn^2)$-Klasse". Die exakten
  Zählformeln an den Balken (mn²/2 + n³/6, mn² − n³/3, c·(mn² + n³)) bleiben.

### 42: Übungsverweis weg, Tikhonov mit Verweis

- `07-kq/S75.mdx:44`: alt „(eine :k[Spiegelung]{#reflection}; mehr dazu in der Übung)." neu
  „(eine :k[Spiegelung]{#reflection})."
- `07-kq/S76.mdx`, Abschnitt „SVD vs. Normalengleichungen": alt „oder die Tikhonov-Regularisierung
  (Ridge-Regression)." neu „oder die Tikhonov-Regularisierung (Ridge-Regression,
  @beispiel:kkt-stationaritaet-fuer-ridge)." Ziel ist das Beispiel in `12-optim/S125.mdx` mit der
  Ridge-Lösung (XᵀX + νI)⁻¹Xᵀy. Das Label bleibt bei der Umbenennung μ → ν in Kap. 12 bestehen.
  Das Prüfskript kontrolliert, dass es existiert.
- Komplexe Eigenwerte im Lemma und n als Vektorlänge in 7.5: unverändert („Rest lassen").

### 50 a: Vierer-Auswahl in S83 (`08-la-misc/S83.mdx`)

Hier war nichts mehr zu tun. Die Gegenprüfung Kap. 8 (`3f1324d`) hat beide Optionen schon
zurückgeholt. Der Text ist wortgleich mit `5f4ff9f` (`git diff 5f4ff9f` zeigt in beiden Quizblöcken
keine Änderung): „Mit $\bC = \gamma\bI_n$ kostet ein Iterationsschritt $O(1)$ Operationen." (falsch,
neben O(n), O(n²), O(n³)) und „… brauchen wir $k = O(1/\eps^k)$ Schritte." (falsch, neben O(1),
O(log(1/ε)), O(1/ε)). Das Prüfskript sichert alle acht Optionen.

## Längenbremse Kap. 07: Streichungen und Verschiebungen (wörtlich)

1. **`S71`, @beispiel:mittelwert-als-kq-loesung → Vertiefung** (§4-Kandidat). Der Block steht an
   derselben Stelle in `::::vertiefung[Kleinstes Beispiel: der Mittelwert]`. Label und Nummer
   (Beispiel 7.1.2) bleiben. Es gibt keine Verweise darauf. In der Vertiefung ergänzt: „Die
   Normalengleichungen aus @satz:problem-normalengleichungen lauten hier $3x = 9$."
2. **`S71`, Folgesatz nach dem Beweis der Normalengleichungen gestrichen** (gehörte zum
   Mittelwert-Beispiel, neu aus Phase A): „Für die drei Messungen lauten die Normalengleichungen
   $3x = 9$, im Miniaturbeispiel $10x = 5$: wieder $\wh{x} = 3$ und $\wh{x} = 1/2$." Der Teil
   „3x = 9" steht jetzt in der Vertiefung (Punkt 1). Die Zahlfrage unten führt das
   Miniaturbeispiel mit seinen Daten selbst ein.
3. **`S71`, die zwei Erkennungsfragen** (Nr. 19 b, siehe oben).
4. **`S75`, ×-Schema gestrichen** (§4-Kandidat, neu aus Phase A). Gestrichen: „Für eine
   $3 \times 2$-Matrix ($\times$: beliebiger Eintrag):" und die Formel
   `\bA \xrightarrow{\ \bQ_1\ } \begin{pmatrix} \times & \times \\ 0 & \times \\ 0 & \times \end{pmatrix} \xrightarrow{\ \bQ_2\ } \begin{pmatrix} \times & \times \\ 0 & \times \\ 0 & 0 \end{pmatrix}.`
   Der Anschluss lautet wieder wie in `5f4ff9f`: „Nach $p = \min(n, m-1)$ Schritten ist obere
   Dreiecksgestalt erreicht". Die Blockform zeigt @abb:qr-formen schon.
5. **`S76`, R-Beispiel „Ein KQ-Problem, drei Verfahren" → Vertiefung** (§4-Kandidat,
   Altbestand, ≈ 236 Wörter). Es steht vollständig und unverändert (bis auf 9 a) in
   `::::vertiefung[In R: ein KQ-Problem, drei Verfahren]`. Das Beispiel ist unnummeriert und hat
   kein Label. Der Einleitungstext des Genauigkeits-Widgets verwies darauf. Alt: „Im Beispiel war
   das Residuum null; was ändert sich, wenn es groß ist?" Neu: „Was ändert sich, wenn das
   Residuum groß ist?"

Nicht angefasst, obwohl in §4 genannt: das QR-Beispiel in S74 (Nr. 18 a, bleibt), die zwei Sätze
in S73 („Grundsätzlich instabil …", dünnbesetzte Inverse) und die Zahlfrage in S74
(Selbsttestfrage, Regel 4). Für das Ziel war das nicht mehr nötig. Weitere Reserven, falls der
Dozent noch Luft möchte: das κ-Zahlenbeispiel mit drei Wohnungen in S72 (≈ 47 Wörter) und der
Schlussabsatz des QR-Beispiels in S74 („Auch $\bR$ und $\bc_1$ kennen wir schon …", ≈ 41 Wörter).

Labels, die jetzt in Vertiefungen stehen: `beispiel:mittelwert-als-kq-loesung` (keine Verweise).
Die übrigen Verweise in Kap. 07 sind unverändert. `typecheck:mdx` findet keine toten Verweise.

## Browserprüfung

Geändertes TSX: `S76Compare.tsx`. Dev-Server auf Port 5189 (direkt mit `vite`, ohne `npm run dev`,
weil das `gen:numbers` aufruft). Playwright bei 1300 und 390 px: Das CostWidget mit dem Verdikt
„… in derselben O(mn²)-Klasse (Bemerkung 7.6.3)" wird korrekt gesetzt, die neue Vertiefung „In R:
ein KQ-Problem, drei Verfahren" ist zugeklappt. Keine Konsolenfehler. Der Server ist beendet.

## Prüfungen

- `npx tsc --noEmit`: ohne Fehler
- `npm run typecheck:mdx`: 458 MDX-Dateien, ohne Fehler
- `node scripts/gen-numbers.mjs --check`: unverändert
- `npm run test:mdx`: 158/158 Fixtures, Orakel-Regressionstest bestanden
- `npm run verify:numbers`: 168 Prüfscripte erfolgreich (inkl. neuem `D-entscheidungen-07-09.mjs`)
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße
