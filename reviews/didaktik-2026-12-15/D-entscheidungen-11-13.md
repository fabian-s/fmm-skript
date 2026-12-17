# Umsetzung der Dozentenentscheidungen (§6) in Kap. 11–13 und Pop-ups

Stand 16.12.2026. Grundlage: ZUSAMMENFASSUNG.md §2/§6. Labels und IDs unverändert, nichts committet
(ein Zwischenstand-Commit des Orchestrators, `4414c20`, enthält bereits einen Teil dieser Änderungen).

## Wortzahlen (Haupttext, `zaehlen.mjs`, Basis `5f4ff9f`)

| Kapitel | vor diesem Schritt | nachher | Änderung | gegen Basis |
| --- | --- | --- | --- | --- |
| 11-konvexitaet | 13 038 | 12 875 | −163 | +6,7 % (vorher +8,0 %) |
| 12-optim | 20 086 | 20 078 | −8 | +5,2 % (vorher +5,3 %) |
| 13-funktionsapproximation | 23 153 | 23 032 | −121 | +2,0 % (vorher +2,5 %) |
| concepts | 26 242 | 26 241 | −1 | +5,2 % |

Je Datei Kap. 11: S112 3590 → 3603, S114 2652 → 2703, S115 2349 → 2122. Kein Kapitel wächst.

## Kapitel 12

### 7 b – `12-optim/S121.mdx`, Ridge-Absatz (Bemerkung Optimierungsprobleme in Statistik)
- alt: „Zu jeder penalisierten Lösung gehört ein Budget $c$, das dieselbe Lösung liefert
  (@beispiel:kkt-stationaritaet-fuer-ridge)."
- neu: „… das dieselbe Lösung liefert, umgekehrt aber nur, solange die Nebenbedingung bindet
  (@beispiel:kkt-stationaritaet-fuer-ridge)." (+8 Wörter, ausgeglichen in S125, siehe unten)

### 27 b – `12-optim/S125.mdx`, Vertiefung „Eckenschwelle" gestrichen
Die Vertiefung hatte kein Label; niemand verweist auf sie. Das Wort „Eckenschwelle" im Widget-Text
(„Unterhalb der Eckenschwelle steht die Lasso-Lösung …") bezeichnet die Schwelle der Schätzfrage
und bleibt. Schattenpreis und Multinomial-ML bleiben. Gestrichener Wortlaut:

> :::vertiefung[Die Eckenschwelle des Widgets nachgerechnet]
> Das Widget rechnet mit dem Verlust $f(\bbeta) = (\bbeta - \wh{\bbeta})^\top \bA\, (\bbeta - \wh{\bbeta})$,
> $\bA = \begin{pmatrix} 2 & 0{,}6 \\ 0{,}6 & 1 \end{pmatrix}$, um den Kleinste-Quadrate-Punkt
> $\wh{\bbeta} = (1{,}6;\ 0{,}9)^\top$; dessen Normen $\|\wh{\bbeta}\|_2$ und $\|\wh{\bbeta}\|_1$ sind die
> Schwellen $1{,}8358$ und $2{,}5$ von oben. In der Ecke $\bbeta = (r;\ 0)^\top$ ist die Abstiegsrichtung
> $$-\corange{\nabla f(\bbeta)}^\top = 2\bA\,(\wh{\bbeta} - \bbeta) = \begin{pmatrix} 7{,}48 - 4r \\ 3{,}72 - 1{,}2r \end{pmatrix} .$$
> Die beiden Kanten, die in dieser Ecke zusammenstoßen, haben die Normalen $(1;\ 1)$ und $(1;\ -1)$.
> Zwischen ihnen liegt ein Vektor, wenn seine zweite Koordinate im Betrag höchstens so groß ist wie die
> erste: $3{,}72 - 1{,}2r \le 7{,}48 - 4r$, also $r \le 3{,}76/2{,}8 = 1{,}3429$. Bis zu diesem Radius
> hält die Ecke die Abstiegsrichtung auf. Darüber geht es längs der Kante $\beta_1 + \beta_2 = r$ weiter
> bergab, und die Lösung verlässt die Ecke.
> :::

Prüfskripte: `scripts/verify/FIG/f.mjs` prüfte $\wh\bbeta = (1{,}6;\ 0{,}9)$ im S125-Text; prüft jetzt
`const MITTE = [1.6, 0.9]` im Widget `S125RidgeLasso.tsx`. Kommentare in `DID12/12d-beschraenkt.mjs`
und `figures/ridge-lasso-ecke.fig.mjs` angepasst (Rechnung bleibt, sie sichert Widget und Schätzfrage).

**Ausgleich für 7 b** (S125, Haupttext, −16 Wörter), Begründung: Literaturhinweis am Abschnittsende
nennt dieselbe Stelle („Heath … §6.2.3 (Lagrange-Multiplikatoren, hinreichende Bedingungen)"),
technische Feinheit ohne Folgen. Gestrichen:

> Hinreichende Bedingungen sind feiner (zweite Ableitungen der Lagrange-Funktion auf dem
> Tangentialraum); dazu Heath, Ch. 6.2.3.

### 43 a – Symbole in Kap. 12
- KKT-Multiplikator $\mu \to \nu$ ($\nu$ war in Kap. 12 nirgends belegt; $\lambda$ ist der
  Gleichungsmultiplikator): `S125.mdx` (alle 39 Stellen, auch $\bmu^\star \to \bnu^\star$ im Beweis,
  Ridge-Beispiel, Selbsttest), `S126.mdx` (zwei Selbsttestfragen, $\mu_j \to \nu_j$), Widgets
  `S125Lagrange.tsx` (Readouts, Statustexte, Verdikt, Kommentare) und `S125RidgeLasso.tsx`
  („NB inaktiv, ν = 0", zwei Statustexte), Kommentar in `figures/ridge-lasso-ecke.fig.mjs`,
  Prüfskript `REV29/12-optim.mjs` (sucht den Verdikt-String, jetzt „parallel, aber ν < 0").
  Unverändert: $\mu$ als Konstante der starken Konvexität (S123, S124, S126), $\mu_i$ als Eigenwerte
  in S122.
- Zahl der Ungleichungen $p \to q$ ($q$ war frei; $r$ ist in S125 der Widget-Radius):
  `S125.mdx` Def. beschränktes Optimierungsproblem „$j = 1, \dots, q$", ebenso `S121.mdx` in der
  Definition des zulässigen Bereichs. $p$ bleibt Normindex (Ridge/Lasso).
- Hinweis: In der Sans-Schrift der Widgets sieht „ν" fast wie „v" aus (Readout „ν aus 2x + ν = 0",
  Statustexte). Im MathJax-Text ist es eindeutig. Ein Versuch mit `font-serif` half nicht; zurückgenommen.

### 40 a – `12-optim/S124.mdx`
Geprüft: dort steht „Fisher-Scoring (IRLS)". Nichts geändert (der Zusatz „(in der R-Hilfe: IWLS)"
gehört an S108, Kap. 10).

### 37 b – `12-optim/S124.mdx:553`
„:k[verallgemeinerte lineare Modelle]" → „:k[generalisierte lineare Modelle]".

## Kapitel 11

### 14 a – `11-konvexitaet/S115.mdx`, Bemerkung `eine-landkarte-der-optimierungsprobleme`
Label und Titel bleiben. Im Haupttext je Fall:
- strikt konvex: Kleinste Quadrate (voller Spaltenrang), GLM mit kanonischem Link, Ridge;
- konvex, nicht strikt: Kleinste Quadrate ohne vollen Spaltenrang, LASSO;
- nicht konvex: neuronale Netze, Clusteranalyse ($k$-means, Mischverteilungen),
  Matrixfaktorisierungen.

Neu direkt hinter der Bemerkung: `:::vertiefung[Weitere Verfahren zum Nachschlagen]` mit
(wörtlich übernommen) SVM, Elastic Net (aus dem Ridge-Punkt herausgelöst), graphisches LASSO,
Probit-Satz (aus dem GLM-Punkt), Quantilregression, Bäume/CART/Random Forests/XGBoost, latente
Variablen, $L_0$/Best Subset/Spike and Slab, tSNE/UMAP/word2vec, Matrixvervollständigung/
Tensorzerlegungen/dünn besetzte Hauptkomponenten („aus demselben Grund wie die
Matrixfaktorisierung") und Absatz Hyperparameter. Verweise darin (@satz:operationen-…,
@satz:hoechstens-eine-minimalstelle, @bemerkung:kovarianzmatrizen-…) laufen weiter. Neuer Wortlaut
des dritten nicht-konvexen Punkts im Haupttext:

> Matrixfaktorisierungen, etwa nichtnegative Matrixfaktorisierung: Die Zielfunktion aus
> @sec:differentialrechnung/matrixableitungen ist in $\bU$ und in $\bV$ jeweils konvex, in beiden
> zusammen aber nicht.

Alter Wortlaut der ganzen Bemerkung (für `git diff` gegen `ba83860^` bzw. `4414c20^`): Liste mit je
5/3/7 Punkten, siehe Basis. S115 Haupttext 2349 → 2122 (−227 inkl. 38 a/31 a-Änderungen in S115).

### 31 a – `11-konvexitaet/S114.mdx`, @satz:operationen-die-konvexitaet-erhalten
- neu als Punkt 5 (Punkt 4 endet jetzt mit „;"):
  > 5. die *affine Verkettung* $g(\bz) = f_1(\bA\bz + \bb)$ mit $\bA \in \R^{n \times k}$ und
  >    $\bb \in \R^n$, und zwar auf $\{\bz \in \R^k\colon \bA\bz + \bb \in \cblue{\Xcal}\}$.
- Beweis als neuer `:::schritt` „*Zu (5).*" in der Vertiefung (wie (2) und (4)); deren Titel
  „Beweise zu Skalarmultiplikation und Grenzwerten" → „Beweise zu Skalarmultiplikation, Grenzwerten
  und affiner Verkettung":
  > *Zu (5).* Eine affine Abbildung erhält Konvexkombinationen,
  > $\bA(\lambda\bz + (1-\lambda)\bw) + \bb = \lambda(\bA\bz + \bb) + (1-\lambda)(\bA\bw + \bb)$.
  > Liegen $\bA\bz + \bb$ und $\bA\bw + \bb$ in $\Xcal$, so wegen dessen Konvexität auch dieser Punkt,
  > und die Konvexität von $f_1$ liefert $g(\lambda\bz + (1-\lambda)\bw) \le \lambda g(\bz) + (1-\lambda) g(\bw)$.
  > ::why[wie beim affinen Bild in @satz:konvexitaetserhaltung heben sich die beiden $\bb$-Anteile wegen $\lambda + (1-\lambda) = 1$ zu einem auf]
- Folgeänderungen: Überschrift „Vier Operationen, die Konvexität erhalten" → „Fünf Operationen, …";
  Vertiefungs- und Bemerkungstitel „Was die vier Regeln zusammen hergeben" → „Was die Regeln
  zusammen hergeben" (ID `was-die-vier-regeln-zusammen-hergeben` bleibt); Prüf-Absatz alt
  „Verkettungen gehören nicht dazu: $(x^2 - 1)^2$ …" → „Verkettungen gehören außer der affinen (5)
  nicht dazu: $(x^2 - 1)^2$ …"; S115-Tabelle „Regeln für Summe, nichtnegatives Vielfaches, Supremum
  und Grenzwert" → „…, Supremum, Grenzwert und affine Verkettung"; Beispiel „Zielfunktionen aus
  Bausteinen", Ridge (zugleich 38 a), alt:
  > Die Zielfunktion $f(\bw) = \left\|\bA\bw - \by\right\|^2 + \lambda\left\|\bw\right\|^2$ ist eine
  > Summe zweier konvexer Funktionen, die zweite mit dem Faktor $\lambda \ge 0$; nach den Regeln (1)
  > und (2) ist sie konvex, ohne dass wir eine Ungleichung nachrechnen.

  neu:
  > Die Zielfunktion $f(\bbeta) = \left\|\by - \bX\bbeta\right\|_2^2 + \lambda\left\|\bbeta\right\|_2^2$
  > ist eine Summe zweier konvexer Funktionen: Die erste ist die quadrierte Norm nach der affinen
  > Abbildung $\bbeta \mapsto \by - \bX\bbeta$ (Regel (5)), die zweite trägt den Faktor
  > $\lambda \ge 0$. Nach den Regeln (1) und (2) ist $f$ konvex, ohne dass wir eine Ungleichung
  > nachrechnen.
- Ausgleich: 31 a und 44 a zusammen +64 Wörter, 14 a −227; Kap. 11 netto −163.

### 38 a – Kap. 11 auf $\|\by - \bX\bbeta\|_2^2$
- `S113.mdx`, @beispiel:kleinste-quadrate-und-ridge: „Sei $\bA \in \R^{m \times n}$ die Designmatrix
  und $\by \in \R^m$" → „Sei $\bX \in \R^{n \times p}$ … $\by \in \R^n$"; durchgehend
  $\bA \to \bX$, $\bw \to \bbeta$, $\|\bA\bw - \by\|^2 \to \|\by - \bX\bbeta\|_2^2$ (auch
  $\|\bX\bbeta\|_2^2$, $\|\by\|_2^2$, $\|\bbeta\|_2^2$ mit Index 2 wie in den Listen S115).
- `S114.mdx`: Ridge (siehe 31 a), LASSO „$\lambda\|\bw\|_1$ … $w_j = 0$" → „$\lambda\|\bbeta\|_1$ …
  $\beta_j = 0$".
- `S115.mdx`: Satz kritische Punkte „$\|\bA\bw - \by\|^2$ … Normalengleichungen
  $\bA^\top\bA\bw = \bA^\top\by$" → „$\|\by - \bX\bbeta\|_2^2$ … $\bX^\top\bX\bbeta = \bX^\top\by$";
  Absatz vor @satz:die-minimalstellen-bilden-eine-konvexe und Bildunterschrift `kq-rinne`:
  „$\bA$ … $\bA\bw = (w_1 + w_2)\,\by$ … $w_1 + w_2 = 1$" → „$\bX$ … $\bX\bbeta = (\beta_1 + \beta_2)\,\by$
  … $\beta_1 + \beta_2 = 1$".
- Abbildung `11-konvexitaet/figures/kq-rinne.fig.mjs`: Beschriftungen $w_1, w_2$ → $\beta_1, \beta_2$,
  Alt-Text und Kopfkommentar; `kq-rinne.svg` mit `npm run gen:figures -- kq-rinne` neu erzeugt
  (dafür fehlte `d3-contour` in `node_modules`, nachinstalliert mit `--no-save`, package.json/Lock
  unverändert). Kommentar in `scripts/verify/FIG/d.mjs` angepasst.
- Widgets in Kap. 11: keine KQ-Notation (die $w_i$ in S111/S114-Widgets sind Konvexgewichte).
- Die $w_i$ als Konvexgewichte und $\bu, \bw$ in Beweisen bleiben.

### 44 a – `11-konvexitaet/S112.mdx`, Kegel
alt (Prosa nach dem Beweis von @satz:die-positiv-semidefiniten-matrizen):
> $\cblue{\Pcal_n}$ ist außerdem ein *Kegel* (cone): Mit $\bA$ enthält die Menge jedes Vielfache
> $t\bA$, $t \ge 0$, denn $\bx^\top(t\bA)\bx = t\,\bx^\top\bA\bx \ge 0$. Eine Kreisscheibe ist konvex,
> aber kein Kegel; die beiden Koordinatenachsen des $\R^2$ zusammen sind ein Kegel, aber nicht konvex.

neu:
> :::definition[#kegel (Kegel)]
> Eine Teilmenge $\Kcal$ eines Vektorraums heißt *Kegel* (cone), wenn mit $\bx \in \Kcal$ auch
> $t\bx \in \Kcal$ für alle $t \ge 0$ gilt.
> :::
>
> $\cblue{\Pcal_n}$ ist ein Kegel, denn $\bx^\top(t\bA)\bx = t\,\bx^\top\bA\bx \ge 0$. Eine
> Kreisscheibe ist konvex, aber kein Kegel; die beiden Koordinatenachsen des $\R^2$ zusammen sind
> ein Kegel, aber nicht konvex.

Verweis aus 11.4 (`S114.mdx`, Bemerkung `was-die-vier-regeln-zusammen-hergeben`): „bilden also einen
konvexen Kegel (@definition:kegel), analog zum Kegel …". Die neue Definition verschiebt die Nummern
der folgenden Umgebungen in 11.2 um eins (Definition jetzt 11.2.9).

### 37 b – Kap. 11
`S111.mdx:34` „:k[verallgemeinerten linearen Modellen]" → „:k[generalisierten linearen Modellen]";
`S111.mdx:37` „(in verallgemeinerten linearen Modellen …" → „(in generalisierten linearen Modellen …";
`S115.mdx` Liste strikt konvex: dasselbe. Verb „verallgemeinert" in `S114.mdx:852` (Jensen) und
„verallgemeinern" in `S111.mdx:22` bleiben (Fließtext).

## Kapitel 13

### 28 a – `13-funktionsapproximation/S133.mdx`, Bemerkung `der-ausweg-orthogonalisierte-basen`
Der Gram-Schmidt-Absatz bis $P_2$ („Das einfachste :k[Skalarprodukt]{#inner-product-functions} …
also verschiedenen Gewichtsfunktionen und Intervallen.", mit Display $p_2(x) = x^2 - 1/3$) steht
wörtlich in einer neuen `:::vertiefung[Orthogonale Polynome aus dem Gram-Schmidt-Verfahren]` direkt
hinter der Bemerkung (vor dem Widget „Die Monombasis und ihre Kondition"). Der Rest der Bemerkung
(Kondition, Tschebyscheff-Zahlen, `poly()`-Absatz) bleibt im Haupttext. Kein Label betroffen, kein
Verweis auf den Absatz. S133 Haupttext −121.

### 36 a – „Tschebyscheff" statt „Chebyshev"
- `S133.mdx` (15 Stellen inkl. Vertiefungstitel „Tschebyscheff-Knoten als Gegenmittel"),
  `S139.mdx` („:k[Tschebyscheff-Basis]{#chebyshev-polynomials}"),
- Widgets `S133Monombasis.tsx` (Knopf „Tschebyscheff-Polynome auf [−1, 1]", Kurzname, Text,
  Kommentare) und `S133Runge.tsx` (Knopf „Tschebyscheff-Knoten", Statuskopf, Readout, Kommentare);
  IDs `cheb` bleiben,
- Pop-up `src/concepts/chebyshev-polynomials.mdx`: Titel „Tschebyscheff-Polynome und
  Tschebyscheff-Knoten", Text; „(auch Tschebyscheff-Polynome)" → „(Chebyshev polynomials)" als
  englischer Begriff. `chebyshev-inequality.mdx` hatte schon „Tschebyscheff-Ungleichung"; dort bleibt
  „(Chebyshev's inequality)" als englischer Begriff.
- Dateinamen und IDs unverändert. Prüfskripte (`REV29/13-…`, `FIX-VERDACHT/check-s143-cheb.mjs`)
  nennen „Chebyshev" nur in Kommentaren/Meldungen, nicht angefasst.
- Generiert, nicht angefasst: `13-funktionsapproximation/SUe.mdx` sagt bereits „Tschebyscheff-Knoten".

### 37 b – Pop-ups
`src/concepts/generalized-linear-model.mdx`: Titel „Verallgemeinertes lineares Modell (GLM)" →
„Generalisiertes lineares Modell (GLM)"; Kommentar angepasst; Text alt „Ein *verallgemeinertes*
(oder *generalisiertes*) *lineares Modell* (generalized linear model, GLM) lockert …" → neu „Ein
*generalisiertes lineares Modell* (generalized linear model, GLM; seltener „verallgemeinertes")
lockert …". `hessian-matrix.mdx:17` „Sie verallgemeinert den …" ist Verb, bleibt. Weitere Fachbegriffe
mit „verallgemeinert" (z. B. „verallgemeinerte Inverse") gibt es in Kap. 11–13 und src/concepts nicht.

## Prüfungen

- `npx tsc --noEmit`: ok
- `npm run typecheck:mdx`: 458 MDX-Dateien ok
- `npm run test:mdx`: 158/158, Orakel ok
- `npm run verify:numbers`: Exit 0 (nach Anpassung von `FIG/f.mjs` und `REV29/12-optim.mjs`)
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße
- `node scripts/gen-numbers.mjs --check`: meldet „Tabelle ist nicht aktuell". Die Einträge dieses
  Schritts (Definition `kegel`, geänderter Bemerkungstitel) stehen schon in der Tabelle (der
  Vite-Plugin der Dev-Server schreibt sie mit); die Abweichung stammt vermutlich aus den parallelen
  Änderungen in Kap. 07/10. `npm run gen:numbers` nicht ausgeführt (Vorgabe).
- `npm run gen:figures -- --check kq-rinne` / `ridge-lasso`: aktuell.
- Browser (Port 5188, 1300/390 px): S125 Lagrange-Widget (alle drei Modi), Kreis gegen Raute,
  S133 Monombasis- und Runge-Widget, Satz 11.4.1, Definition Kegel, Übersicht 11.5, Abbildung
  kq-rinne: keine Seitenfehler, kein horizontaler Überlauf.
