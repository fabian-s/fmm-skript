# Phase C: Konzept-Pop-ups (`src/concepts/*.mdx`)

Stand 16.12.2026. Alle 134 vorhandenen Pop-ups gelesen, dazu die Pop-up-Befunde aus den Berichten der
Phase A und den Prüfberichten. Geändert wurden nur Dateien in `src/concepts/`. Die Registrierung läuft
automatisch über `src/mdx/concepts-mdx.tsx` (Dateiname = ID), deshalb musste außerhalb nichts angefasst
werden. Die Änderungen stecken in den Zwischenstands-Commits `60f99fe`, `e576ed7` und `5bc79e5`, der Rest
ist noch nicht committet. Gesamtdiff: `git diff 60f99fe^ -- src/concepts`.

Umfang: 24 949 → 26 238 Wörter. Davon entfallen rund 1 150 auf die sieben neuen Pop-ups; die
vorhandenen sind netto nur um etwa 140 Wörter gewachsen. Die Pop-ups zählen nicht zum Haupttext.

## 1. Mechanische Vereinheitlichung (Notation wie im Skript)

| Befund | Änderung | Dateien |
| --- | --- | --- |
| Transposition als `^T`/`^{T}` (102 Stellen in 23 Pop-ups), im Skript sonst `^\top` (1 823 gegen 5) | überall `^\top` | cholesky, diagonal-matrix, dot-product, eigenvalue-eigenvector, euclidean-norm, gradient, hessian, lu, normal-equations, null-space, orthogonal-*, orthonormal-basis, outer-product, positive-definite, quadratic-form, reflection, rotation-matrix, sherman-morrison, symmetric-matrix, transpose, triangular-matrix; `qr-factorization` hatte `^{\mathsf T}` |
| `transpose.mdx` erklärte das „hochgestellte $T$" | Satz auf $\top$ umgestellt, die doppelte Nennung „$\bA^\top$ oder $\bA^\top$" entfernt | transpose |
| `\bzero` (6), `\mathbf{0}` (4); im Skript nur `\bnull` | `\bnull` | eigenvalue-eigenvector, gradient, kernel |
| `\operatorname{Var/Cov/tr/rk/span}` statt der Makros `\var \cov \tr \rang \spann` | Makros | covariance-matrix, variance, cauchy-schwarz, kernel, … |
| Kern als `\ker`, `\operatorname{null}`; im Skript `\operatorname{Kern}` | `\operatorname{Kern}`, den Hinweis „im Skript auch Kern(A)" gestrichen | kernel, null-space, rank-nullity-theorem |
| Spaltenraum als `\operatorname{Im}(\bA)`, `\spann(\bA)`, `\mathrm{span}(\bA)`; im Skript `\col(\bA)` (120 Stellen), `\spann` nur für Vektoren | `\col(\bA)` | image, span, null-space, orthonormal-basis, orthogonal-complement |
| KQ-Problem als `\bA\bx \cong \bb`; im Skript `\approx` | `\approx` | linear-least-squares |
| Konditionszahl als `\operatorname{cond}`; im Skript `\kappa`, `\kappa_2` | `\kappa`, `\kappa_2`; in normal-equations jetzt $\kappa_2(\bA^\top\bA) = \kappa_2(\bA)^2$ | condition-number, normal-equations |
| `\corange{\kappa_2(\bA)}` im SVD-Pop-up, eine Farbe ohne Rolle | Farbe entfernt | singular-value-decomposition |
| Dezimalpunkt in der Mantisse `(1.b_1 …)_2` neben `(1{,}101)_2` | `1{,}b_1` | floating-point |
| `2{,}2 \times 10^{-16}`; im Skript `\cdot` | `\cdot` | machine-epsilon, rounding-error |
| `\mathcal{O}(n^3)`; im Skript `O(n^3)` | `O(…)` | sherman-morrison-formula |
| Tensor als `\mathsf{A}` mit $a_{ijk}$; Kap. 9 schreibt Tensoren als gewöhnliche Großbuchstaben | $T$, $t_{ijk}$ | tensor |
| `Gram–Schmidt` mit Halbgeviertstrich, im Skript 17-mal `Gram-Schmidt` | Bindestrich | gram-schmidt |
| `\epsilon` statt des Skript-Makros `\eps` | `\eps` | bisection |

## 2. Inhaltliche Änderungen an vorhandenen Pop-ups

| Pop-up | Befund (Quelle) | Änderung |
| --- | --- | --- |
| `geometric-series` | Nur die unendliche Reihe mit $\lvert r\rvert<1$; S25 verlinkt das Pop-up für „verdoppelt sich wie eine geometrische Folge" ($r = 2$) (01-02 §4) | Endliche Summenformel $\sum_{k=0}^{n-1} r^k = (r^n-1)/(r-1)$ mit $1+2+\dots+2^{n-1} = 2^n-1$, dazu ein Satz zu $r = 2$ |
| `convexity` | S32 verlinkt „die Kugel ist konvex", das Fenster erklärte konvexe Mengen aber erst im vierten Absatz (03-pruefung §3) | Mengen-Definition an den Anfang (mit Kugel, Halbraum, Unterraum gegen Kreisring), Epigraph-Satz am Ende als Brücke zwischen beiden Begriffen |
| `rate-of-convergence` | S124 verlinkt das Pop-up genau dort, wo „superlinear" eingeführt wird; das Pop-up kannte den Begriff nicht (12a §4) | Zwei Sätze: $e_{k+1}/e_k \to 0$; jede Ordnung $r>1$ ist superlinear, BFGS ebenso |
| `partial-derivative` | Die Formel war nur in Worten („Ableitung entlang der $x_i$-Richtung"); 10a wünscht Angleichung an die neue Definition in 10.2 (10a §4) | Grenzwertformel mit $\be_i$ wie in `@definition:partielle-ableitung`. Das Beispiel $f(x,y) = x^2 + xy$ bleibt, weil das Widget genau diese Funktion mit den Achsen $x, y$ zeigt. |
| `expected-value` | Kap. 5, 8, 9, 13 verlinken das Pop-up an „Linearität des Erwartungswerts"; davon stand im Pop-up nichts. Stattdessen stand dort ein Satz zum stochastischen Gradientenverfahren, der im Pop-up `unbiased-estimator` ein zweites Mal vorkommt. | SGD-Satz ersetzt durch die Linearität ($\E[aX+bY]$, eintragsweise für Vektoren, $\E[\bA\bx] = \bA\,\E[\bx]$) |
| `level-sets` | Gradient als Richtung ohne Transposition: „$\nabla f(\bx)$ steht senkrecht …", „$-\nabla f$" | $\nabla f(\bx)^\top$, $-\nabla f(\bx)^\top$ (Gradient ist im Skript ein Zeilenvektor) |
| `similar-matrices` | „Diagonalisierung" ohne Erklärung | Satz endet jetzt auf `:k[diagonalisierbar]{#diagonalizable}` |
| `spectral-theorem` | „orthogonal diagonalisieren" ohne Link | `:k[diagonalisieren]{#diagonalizable}` |
| `projection` | Einheitsvektor der Geraden hieß $\bb$, sonst überall die rechte Seite | $\bu$ (das Widget beschriftet ihn nicht) |
| `linear-transformation` | Abbildung hieß $\bL$, im Skript das Makro für den Cholesky- bzw. LU-Faktor | $L(\bu)$ |
| `image` | Definition über $\operatorname{Im}(\bA)$, dann „im Skript $\col(\bA)$" | gleich $\col(\bA)$ |

Geprüft und **nicht geändert**:
- `rotation-matrix` (07b, 07-pruefung): Das Pop-up nennt Givens-Rotationen. Die Vorzeichenfrage
  erklärt S75 jetzt selbst, Text, Widget und Pop-up stimmen überein.
- `newtons-method` (10d): Die Anschauung (Parabel, Sprung zum Scheitel) gehört in den Haupttext oder in
  ein Bild (Phase E), nicht ins Pop-up. Das Pop-up ist korrekt.
- `machine-epsilon` gegen `rounding-error`: Das eine Pop-up nennt die Schranke $\eps/2$, das andere „höchstens
  $\eps$". Beides stimmt, und S41 sagt wie `rounding-error` „höchstens die Maschinengenauigkeit". Belassen.
- Alle Zahlen in den Pop-ups nachgerechnet (node), soweit sie nicht schon in `scripts/verify/` stehen:
  KQ-Gerade $(2/3, 1/2)$, Linearkombination $c = (4/3, 5/3)$, Taylor $\sin 0{,}5$, Rest-Ausschöpfung
  9,9 % bei $n = 3$, Konvergenzrate 328 bzw. 4 Schritte, Eigenwerte $0{,}79/2{,}21$ der quadratischen Form,
  $(3\pm\sqrt{1+4c^2})/2$, Ähnlichkeitsbeispiel, QR-Beispiel, Bimodalität ab $2\sigma$. Keine Fehler gefunden.
- Keine getippten Nummern in Pop-ups gefunden. Literaturhinweise der Form „(vgl. Heath §3.5)" sind nach
  KONVENTIONEN erlaubt.

## 3. Neue Pop-ups und wo sie eingehängt werden sollen

Die Links im Kapiteltext habe ich nicht gesetzt. Alle Zahlen sind per node geprüft; ein Prüfskript liegt
nicht bei, weil der Auftrag auf `src/concepts/` beschränkt war (Vorschlag: `scripts/verify/DID12/C-popups.mjs`
mit den Werten unten).

| ID / Titel | Inhalt (Zahlen) | Einhängen (ohne Klasse, wenn nicht anders gesagt) |
| --- | --- | --- |
| `diagonalizable` „Diagonalisierbare Matrix" | $\bA = \bP\bD\bP^{-1}$ ⇔ $n$ unabhängige Eigenvektoren, $\bA^k = \bP\bD^k\bP^{-1}$; Beispiel $\bigl(\begin{smallmatrix}2&1\\0&3\end{smallmatrix}\bigr)$ (wie in `similar-matrices`), Gegenbeispiel $\bigl(\begin{smallmatrix}2&1\\0&2\end{smallmatrix}\bigr)$ (wie S31-Zahlfrage); hinreichend: verschiedene Eigenwerte, Symmetrie | `08-la-misc/S81.mdx:107` „Sei $\bA$ \*diagonalisierbar\*, habe also …" → `Sei $\bA$ :k[diagonalisierbar]{#diagonalizable}`; `03-matrix-spur-norm/S31.mdx:178` „Für diagonalisierbares $\bA$ folgt der Satz …" |
| `rayleigh-quotient` „Rayleigh-Quotient" | $R(\bx) = \bx^\top\bA\bx/\bx^\top\bx$, $R = \lambda$ am Eigenvektor, für symmetrische Matrizen zwischen $\lambda_{\min}$ und $\lambda_{\max}$; Beispiel $\bigl(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\bigr)$, $\bx = (1;\,0{,}9)^\top$: 3,01° Winkelfehler, $R = 2{,}99448$, Fehler 0,0055 | `08-la-misc/S83.mdx:199` „mit dem Rayleigh-Quotienten $\cblue{\rho^{(k)}}$ aus @sec:eigenwerte" (Rückverweis über ein Kapitel); `S81.mdx:304` „Für symmetrische $\bA$ ist der Rayleigh-Quotient die bessere Wahl" (Vertiefung). In S81:134 wird er definiert, dort kein Link nötig. |
| `chebyshev-polynomials` „Chebyshev-Polynome und Chebyshev-Knoten" | Rekursion, $T_2, T_3$, $T_k = \cos(k\arccos x)$, Orthogonalität mit Gewicht $1/\sqrt{1-x^2}$, Knoten $\cos((2i-1)\pi/(2n))$, für $n=4$: $\pm0{,}383$, $\pm0{,}924$; Verweis `@sec:funktionsapproximation/polynominterpolation` | `13-funktionsapproximation/S133.mdx:321` „Die Chebyshev-Polynome $T_k$ sind auf $[-1, 1]$ zu Hause" (hier `.hilfreich` vertretbar: $T_k$ wird sonst nirgends erklärt); `S133.mdx:525` „(\*Chebyshev-Knoten\*, @bemerkung:…)"; `S139.mdx:497` „die Chebyshev-Basis $T_k(2x-1)$" |
| `chebyshev-inequality` „Tschebyscheff-Ungleichung" | $\Pr(\lvert X-\E X\rvert \ge \eps) \le \var[X]/\eps^2$, Herleitung aus Markov, $2\sigma$: Schranke 1/4 gegen 0,046 bei der Normalverteilung | `08-la-misc/S84.mdx:106` „und die Tschebyscheff-Ungleichung liefert"; `S84.mdx:329` „Die Tschebyscheff-Ungleichung führt von der Varianz zur Wahrscheinlichkeit" |
| `generalized-linear-model` „Verallgemeinertes lineares Modell (GLM)" | Linkfunktion, Identität/Logit/Log, $\bx^\top\bbeta = 2 \Rightarrow \pi \approx 0{,}88$, ML über IRLS in `glm()`, kanonischer Link → konvex | `11-konvexitaet/S115.mdx:362`: in `:k[verallgemeinerten linearen Modellen]{#linear-regression}` das Ziel auf `#generalized-linear-model` umstellen (11c §4); `07-kq/S71.mdx:122` „\*generalisierten linearen Modellen\*"; `11-konvexitaet/S111.mdx:34` „in verallgemeinerten linearen Modellen"; `12-optim/S124.mdx:563` „verallgemeinerte lineare Modelle in `glm()`"; `13-funktionsapproximation/S139.mdx:272` „die \*Linkfunktion\*" (13d Befund 12) |
| `design-matrix` „Designmatrix" | $\by \approx \bX\bbeta$, Zeilen Beobachtungen, Spalten Regressoren, Einsenspalte; dasselbe Drei-Punkte-Beispiel wie `linear-least-squares`; voller Spaltenrang; `model.matrix()` | Erste Verwendung `03-matrix-spur-norm/S31.mdx:145` „In der linearen Regression mit Designmatrix …"; `06-svd/S61.mdx:6` „Eine Designmatrix hat $n$ Zeilen …"; `09-tensoren/S93.mdx:217` „mit einer Designmatrix $\bX$" (09b §4) |
| `b-spline` „B-Splines" | Basis der Splines, lokaler Träger ($q+1$ Intervalle), Zerlegung der Eins, Hutfunktionen auf dem Gitter 0, 1, 2 mit Streckenzug durch (0,1), (1,3), (2,2); dünnbesetzte Designmatrix; `splines::bs()`; Verweis `@sec:funktionsapproximation/splines` | `09-tensoren/S94.mdx:481` „B-Spline-Basen auf Gitterpunkten …" (vier Kapitel vor der Definition, 09b §4) |

Bewusst **kein** neues Pop-up:
- **Frobenius-Norm** (01-02 Befund 13): Das Pop-up `matrix-norm` erklärt sie schon in einem Satz. Für
  `01-intro/S11.mdx:95` ($\lVert\bX\bW-\bY\rVert_F^2$) reicht ein Link `:k[…]{#matrix-norm}` auf das
  Wort davor, falls Kapitel 1 einen bekommen soll.
- **Konvexe Menge** (03-pruefung): erledigt durch die Umstellung in `convexity`.
- **Markov-Ungleichung, Vereinigungsschranke, Normalverteilungsmomente** (08b §4): Markov steht jetzt im
  Pop-up `chebyshev-inequality`. Die beiden anderen braucht nur S84; eigene Pop-ups wären zu viel.
- **Logistische Regression**: in `generalized-linear-model` enthalten.

## 4. Befunde außerhalb des Auftrags

- `npm run typecheck:mdx`, `npm run test:mdx` und `lese-prioritaet pruefe` laufen ohne Fehler. Fremde
  Kapiteldateien melden zurzeit keine Fehler.
- `01-02.md` Befund 13: siehe oben (Frobenius); bleibt Sache des Kapitels.
- Doppelte Pop-ups: `kernel`/`null-space`, `matrix-multiplication`/`matrix-product` und
  `linear-map`/`linear-transformation` behandeln jeweils denselben Begriff mit eigenem Widget. Alle sechs
  werden benutzt (3 bis 15 Links). Zusammenlegen hieße, IDs in Kapiteln umzuhängen; nicht gemacht.

## 5. Für den Dozenten

1. **Neue Pop-ups einhängen**: Die Stellen stehen in §3. Solange niemand die Links setzt, sind die sieben
   Pop-ups nur über das Begriffsverzeichnis erreichbar. Am wichtigsten sind `design-matrix` (der Begriff
   steht ab Kapitel 3 ohne Erklärung in 19 Dateien) und `generalized-linear-model` (S115 verlinkt bisher
   die lineare Regression).
2. **Schreibweise Chebyshev/Tschebyscheff**: Kap. 13 schreibt „Chebyshev" (Polynome, Knoten), Kap. 8 und
   die Übungsliste von Kap. 13 schreiben „Tschebyscheff" (Ungleichung, Knoten). Ich bin dem jeweiligen
   Kapitel gefolgt und nenne im Polynom-Pop-up beide Formen. Eine einheitliche Schreibweise wäre ein
   Punkt für Phase D.
3. **„verallgemeinert" gegen „generalisiert"**: S71 und S139 sagen „generalisiert", S111, S115 und S124
   „verallgemeinert". Das Pop-up nennt beide Formen. Vereinheitlichen gehört in Phase D.
4. **`partial-derivative`**: Das Beispiel ist $f(x, y) = x^2 + xy$, der Haupttext rechnet seit 10a mit
   $x_1^2 + 3x_1x_2 + 2x_2^2$. Angleichen hieße, das Widget umzubauen (Phase B). Weil die Definition jetzt
   im Haupttext steht, ist das Pop-up nur noch eine Ergänzung; ich halte den Unterschied für vertretbar.
