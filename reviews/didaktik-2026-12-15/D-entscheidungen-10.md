# Umsetzung der Dozentenentscheidungen in Kap. 10 (Differentialrechnung)

Grundlage: ZUSAMMENFASSUNG.md §6 (Entscheidungen vom 16.12.), §2 (Hintergrund), §4 und
`streichungen-07-10.md` (Straffungskandidaten), HANDOFF „Längenbremse". Labels und IDs sind
unverändert. Neue nummerierte Umgebungen gibt es keine; die verschobenen Beweise und Blöcke
behalten ihre Reihenfolge, Nummern verschieben sich also nicht.

## Wortzahlen (Haupttext, Basis `5f4ff9f`)

„mit BU" = `zaehlen.mjs` (zählt die Unterschriften der `:::abbildung`-Blöcke mit);
„ohne BU" = dieselbe Zählung ohne `:::abbildung`-Blöcke (Längenbremse Regel 8).

| Datei | 5f4ff9f | vorher mit BU | nachher mit BU | vorher ohne BU | nachher ohne BU |
|---|---:|---:|---:|---:|---:|
| S102 | 2868 | 3101 | 3092 | 3049 | 3040 |
| S103 | 2563 | 2715 | 2706 | 2673 | 2664 |
| S106 | 3045 | 3228 | 2568 | 3167 | 2507 |
| S107 | 2917 | 3165 | 3134 | 3086 | 3055 |
| S108 | 2715 | 3022 | 3000 | 2960 | 2938 |
| S109 | 1940 | 1940 | 1940 | 1940 | 1940 |
| **Kap. 10** | **22643** | **23937 (+5,7 %)** | **23206 (+2,5 %)** | **23641 (+4,4 %)** | **22910 (+1,2 %)** |

Ziel ≤ +2 % ohne Bildunterschriften ist erreicht (Grenze 23 095). S101, S104, S105, SUe
unverändert.

## 4 a – Vorwärtsverweis „partielle Ableitungen sichern keine Differenzierbarkeit"

`S102.mdx`, nach @definition:partielle-ableitung, vor @definition:gradient.

- alt: „Der Gradient sammelt diese $n$ :k[partiellen Ableitungen]{#partial-derivative} ein."
- neu: „Der Gradient sammelt diese $n$ :k[partiellen Ableitungen]{#partial-derivative} ein. Dass
  sie alle existieren, macht $f$ allein noch nicht differenzierbar (Gegenbeispiel im Selbsttest
  von @sec:zusammenfassung); die Definition setzt das deshalb voraus." (+22 Wörter)

Die Stelle in S109 ist eine Quizfrage ohne Label, deshalb verweist der Satz auf den Abschnitt
(gerendert: „Selbsttest von Abschnitt 10.9").

## 15 a – Beweise von Produkt- und Kettenregel in Vertiefungen

`S106.mdx`. Beide `::::beweis`-Blöcke stehen unverändert (wörtlich, alle Schritte) in je einer
`:::::vertiefung`; davor je ein Satz zur Beweisidee. Labels `satz:produktregel`,
`satz:kettenregel`, `eq:produktregel`, `eq:kettenregel` bleiben im Haupttext. Verweise geprüft:
@abb:produktregel-rechteck (aus Schritt 3 und neu aus der Beweisidee),
@eq:beschraenkte-bilineare-abbildung, die Quizfrage „… der ganze Beweis bricht an Schritt 3"
(S106) und S108 „Die Kettenregel aus @satz:kettenregel" funktionieren weiter. Der
Kettenregel-Beweis benutzt $M_f$ und $r_f$ aus dem Produktregel-Beweis; beide stehen jetzt in
Vertiefungen, die Abhängigkeit ist also unverändert.

- Produktregel, neu im Haupttext vor `:::::vertiefung[Beweis der Produktregel]`:
  „Zum Beweis ersetzen wir $f$ und $g$ durch ihre linearen Approximationen und multiplizieren
  aus: Die beiden gemischten Terme bilden die Ableitung, das Produkt der beiden Zuwächse ist
  von der Ordnung $\left\|\bh\right\|^2$, wie die rote Ecke in @abb:produktregel-rechteck."
- Kettenregel, neu im Haupttext vor `:::::vertiefung[Beweis der Kettenregel]`:
  „Die Beweisidee: Der Zuwachs $\bk = f(\bx + \bh) - f(\bx)$ ist höchstens ein festes
  Vielfaches von $\left\|\bh\right\|$, deshalb bleibt der Rest von $g$, der an $\bk$ gemessen
  klein ist, auch an $\bh$ gemessen klein."

Verschoben (wörtlich unverändert): Produktregel-Beweis, 5 Schritte (bisher S106:93–189),
Kettenregel-Beweis, 5 Schritte (bisher S106:358–434). S106 Haupttext 3228 → 2568 (mit BU).

## 21 a – Taylorentwicklung II für ℝⁿ → ℝᵐ, allgemeine Fassung in Vertiefung

`S108.mdx`. Label `satz:taylorentwicklung-ii` und `eq:taylorentwicklung-ii` bleiben am
Haupttext-Satz; die Formel ist unverändert.

- alt (Satzanfang): „Seien $V$ ein normierter Vektorraum, $W$ ein Banachraum, $U\subseteq V$
  offen, $k\ge 1$ und $f\colon U \to W$ in einer Umgebung von $\bx\in U$ $k$-mal stetig
  Fréchet-differenzierbar; kurz $f\in\Ccal^k$. Dann gibt es einen Rest $\cred{r_k(\bh)}\in W$ mit"
- neu: „Seien $U\subseteq \R^n$ offen, $k\ge 1$ und $f\colon U \to \R^m$ in einer Umgebung
  von $\bx\in U$ $k$-mal stetig differenzierbar; kurz $f\in\Ccal^k$. Dann gibt es einen
  Rest $\cred{r_k(\bh)}\in \R^m$ mit"
- gestrichen (Haupttext nach dem Satz): „Für uns ist $V = \R^n$ und $W = \R^m$; ein
  *Banachraum* ist ein vollständiger normierter Raum wie $\R^m$."
- Vertiefung umbenannt: `Beweis der allgemeinen Taylorentwicklung` →
  `Allgemeine Fassung und Beweis der Taylorentwicklung II`; neuer erster Absatz darin:
  „@satz:taylorentwicklung-ii gilt wörtlich auch für $f\colon U \to W$ mit $U$ offen in
  einem normierten Vektorraum $V$ und einem *Banachraum* $W$, also einem vollständigen
  normierten Raum wie $\R^m$; die Ableitungen sind dann Fréchet-Ableitungen. Der folgende
  Beweis führt ihn in dieser Allgemeinheit."

Der Beweis (mit $U$, $V$, $W$), @bemerkung:warum-hier-die-integralform-steht und die Quizfrage
standen schon in dieser Vertiefung und sind unverändert. Die allgemeine Fassung ist bewusst
keine eigene nummerierte Umgebung (sonst verschöben sich die Nummern).

## 35 a – Kettenregel überall g∘f

- `S103.mdx`, @satz:kettenregel-fuer-jacobimatrizen:
  alt „Seien $g\colon \R^n \to \R^m$ in $\bx$ differenzierbar und $f\colon \R^m \to \R^p$ in
  $g(\bx)$ differenzierbar. Dann ist $f \circ g$ … $\corange{\bJ_{f \circ g}(\bx)} =
  \corange{\bJ_f\bigl(g(\bx)\bigr)}\,\corange{\bJ_g(\bx)}$"
  → neu „Seien $f\colon \R^n \to \R^m$ in $\bx$ differenzierbar und $g\colon \R^m \to \R^p$ in
  $f(\bx)$ differenzierbar. Dann ist $g \circ f$ … $\corange{\bJ_{g \circ f}(\bx)} =
  \corange{\bJ_g\bigl(f(\bx)\bigr)}\,\corange{\bJ_f(\bx)}$". Formatsatz danach („$p \times m$
  mal $m \times n$") passt unverändert.
- `S103.mdx`, Text nach dem Satz: alt „… @sec:produkt-kettenregel; dort steht auch der Beweis,
  mit $f$ als innerer und $g$ als äußerer Abbildung. Für $n = m = p = 1$ ist er die bekannte
  Regel $(f \circ g)'(x) = f'(g(x))\,g'(x)$; jetzt zählt die Reihenfolge der Faktoren, die
  zuerst ausgeführte Abbildung $g$ steht rechts."
  → neu „… @sec:produkt-kettenregel; dort steht auch der Beweis. Für $n = m = p = 1$ ist er die
  bekannte Regel $(g \circ f)'(x) = g'(f(x))\,f'(x)$; jetzt zählt die Reihenfolge der Faktoren,
  die zuerst ausgeführte Abbildung $f$ steht rechts." (Überbrückungs-Halbsatz gestrichen)
- `S103.mdx`, Selbsttest (Frage „falsch"): alt „$\bJ_{f \circ g}(\bx) = \bJ_g(\bx)\,\bJ_f(g(\bx))$
  … richtig ist … $\bJ_{f \circ g}(\bx) = \bJ_f(g(\bx))\,\bJ_g(\bx)$ … Für $g\colon \R^n \to \R^m$
  und $f\colon \R^m \to \R^p$" → neu „$\bJ_{g \circ f}(\bx) = \bJ_f(\bx)\,\bJ_g(f(\bx))$ … richtig
  ist … $\bJ_{g \circ f}(\bx) = \bJ_g(f(\bx))\,\bJ_f(\bx)$ … Für $f\colon \R^n \to \R^m$ und
  $g\colon \R^m \to \R^p$". Der Formatsatz „$(m \times n)\cdot(p \times m)$" stimmt weiter.
- `S102.mdx`, @bemerkung:zeilenvektor-nicht-spaltenvektor: „in derselben Reihenfolge wie die
  Funktionen in $f \circ g$" → „… in $g \circ f$" ($\bJ_{g\circ f} = \bJ_g\bJ_f$; der Satz aus
  §2 Nr. 5 ist damit auch gegengelesen).
- `S106.mdx`, Bauform „Zwei vektorwertige Abbildungen": alt „Das ist
  @satz:kettenregel-fuer-jacobimatrizen (dort mit vertauschten Namen $f$ und $g$), der
  Spezialfall, …" → neu „Das ist @satz:kettenregel-fuer-jacobimatrizen, der Spezialfall, …"
- `S109.mdx`, Selbsttest 1. Runde (Frage „wahr"): alt „Für $g\colon \R^n \to \R^m$ und
  $f\colon \R^m \to \R$ gilt $\nabla (f \circ g)(\bx) = \nabla f(g(\bx))\,\bJ_g(\bx)$ …
  Zahlenprobe mit $g(\bx) = \bA\bx$, … $f(\by) = \left\|\by\right\|^2$ … $\nabla f(\bA\bx)\,\bA$
  … Weg über $f(g(\bx)) = …$" → neu mit vertauschten Buchstaben: „Für $f\colon \R^n \to \R^m$
  und $g\colon \R^m \to \R$ gilt $\nabla (g \circ f)(\bx) = \nabla g(f(\bx))\,\bJ_f(\bx)$ …
  Zahlenprobe mit $f(\bx) = \bA\bx$, … $g(\by) = \left\|\by\right\|^2$ … $\nabla g(\bA\bx)\,\bA$
  … Weg über $g(f(\bx)) = …$". Zahlen unverändert.
- Widgets: `S103Backprop.tsx` benennt keine Verkettung mit $f, g$ (nur Schichten $f_k$,
  Nummern über `num`/`ref`), keine Änderung nötig. `S106Kettenregel.tsx` rechnet schon
  $g(f(x))$. Keine anderen Widgets in Kap. 10 zeigen die Benennung.
- Pop-ups `chain-rule` und `function-composition` sind bereits g∘f (geprüft, nicht geändert).
  Die generierte Definitionskopie `src/definitions/…/kettenregel-fuer-jacobimatrizen.mdx`
  (gitignored) zeigt nach dem Neuerzeugen den neuen Wortlaut.
- Prüfskripte: keines prüft diese Strings (`DID12/10c-kettenregel-hesse.mjs` rechnet schon
  g∘f); keine Anpassung nötig.
- Keine weiteren Überbrückungs-Halbsätze gefunden (grep nach „vertauschten Namen",
  „innerer und", „f \circ g", „f(g(" in Kap. 10).

## 40 a – IRLS mit Hinweis auf IWLS

`S108.mdx`, @bemerkung:warum-statistik-und-ml-voll-davon-sind (erstes Auftreten in den
Kapiteln; das Pop-up `generalized-linear-model` nennt IRLS ebenfalls, liegt aber in
`src/concepts` und wurde nicht geändert):
„(IRLS) zusammen" → „(IRLS, in der R-Hilfe: IWLS) zusammen".

## 36 a / 37 b – Tschebyscheff, generalisiert

- Kap. 10 enthält weder „Chebyshev" noch „Tschebyscheff" (MDX, Widgets, Abbildungsskripte).
- `S108.mdx`, dieselbe Bemerkung: „für verallgemeinerte lineare Modelle" → „für generalisierte
  lineare Modelle".
- `S108.mdx:179` „verallgemeinert die Ableitungsdefinition" ist das Verb und bleibt.

## Längenbremse: zusätzliche Verschiebungen (§4 / streichungen-07-10)

1. `S102.mdx`, Zahlenprobe zur Gradientenrichtung, wörtlich vom Haupttext ans Ende der
   Vertiefung „Warum der Gradient die Richtung des stärksten Anstiegs angibt" (hinter den
   Beweis) verschoben:
   „In @beispiel:gradient-einer-quadratischen-funktion ist $\corange{\nabla f(1, 1)} = (5, 7)$:
   Längs $\be_1$ steigt $f$ dort mit $5$, längs $\be_2$ mit $7$ und längs
   $\bd^\ast = (5, 7)^\top/\sqrt{74}$ mit $\sqrt{74} \approx 8{,}60$."
2. `S107.mdx`, Ridge-Satz in eine neue kleine Vertiefung `Die Ridge-Zielfunktion ist konvex`
   (ohne Label). Alter Haupttext wörtlich:
   „Die Ridge-Zielfunktion mit dem Gradienten @eq:ridge-regression erfüllt sie: Ihre
   Hesse-Matrix $2(\bX^\top\bX + \lambda\bI_p)$ ist wegen
   $\bh^\top\bX^\top\bX\bh = \left\|\bX\bh\right\|_2^2 \ge 0$ für $\lambda \ge 0$ positiv
   semidefinit. Konvexe :k[Optimierungsprobleme]{#optimization} sind handhabbar, weil dort
   jeder kritische Punkt schon ein globales Minimum ist, hier jede Lösung der
   Normalengleichungen; Sattelpunkte, an denen ein Verfahren hängenbleiben könnte, gibt es
   nicht. Mehr dazu in @kap:konvexitaet."
   Neu im Haupttext: „Konvexe :k[Optimierungsprobleme]{#optimization} sind handhabbar, weil
   dort jeder kritische Punkt schon ein globales Minimum ist; Sattelpunkte, an denen ein
   Verfahren hängenbleiben könnte, gibt es nicht. Mehr dazu in @kap:konvexitaet."
   Neu in der Vertiefung: „Die Ridge-Zielfunktion mit dem Gradienten @eq:ridge-regression
   erfüllt die Bedingung: Ihre Hesse-Matrix $2(\bX^\top\bX + \lambda\bI_p)$ ist wegen
   $\bh^\top\bX^\top\bX\bh = \left\|\bX\bh\right\|_2^2 \ge 0$ für $\lambda \ge 0$ positiv
   semidefinit. Jede Lösung der Normalengleichungen ist deshalb ein globales Minimum."

23 b (Σ(ρ)-Vertiefung S104) und 24 a (Definition „Partielle Ableitung") sind unverändert.
Nichts gestrichen; alles Verschobene steht wörtlich in Vertiefungen.

## Für den Dozenten / Orchestrator

- Nach der Umstellung auf g∘f sind die Selbsttestfragen in 10.3 („Die Kettenregel lautet
  $\bJ_{g \circ f}(\bx) = \bJ_f(\bx)\,\bJ_g(f(\bx))$", falsch) und 10.6 (dieselbe Aussage mit
  Formaten, falsch) inhaltlich fast gleich. Selbsttestfragen bleiben nach Regel 4; ob eine davon
  ersetzt werden soll, bitte entscheiden.
- `gen-numbers --check` meldet „nicht aktuell". Ursache sind nur die `line`-Felder (Quellzeilen)
  der Tabelle, keine Nummer und kein Label hat sich geändert (Abgleich per Skript: 25
  Abweichungen, alle `*.line`, auch aus Kap. 07). Die Tabelle wird zudem von laufenden
  Dev-Servern der parallelen Agenten neu geschrieben. Ein abschließendes `npm run gen:numbers`
  durch den Orchestrator behebt das.

## Prüfungen

- `npx tsc --noEmit`: ohne Fehler
- `npm run typecheck:mdx`: 458 MDX-Dateien geprüft, ohne Fehler
- `node scripts/gen-numbers.mjs --check`: „nicht aktuell", nur `line`-Felder (siehe oben)
- `npm run test:mdx`: 158/158 Fixtures, Inventartest bestanden
- `npm run verify:numbers`: 167 Prüfskripte erfolgreich
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße
- Browser (Vite auf Port 5190, Playwright, 1300 und 390 px, alle Vertiefungen aufgeklappt):
  Kapitelseite rendert ohne Seitenfehler und ohne horizontalen Überlauf; die neuen Vertiefungen
  (Produktregel, Kettenregel, Taylor II, Ridge) und die neuen Sätze (Vorwärtsverweis mit
  „Abschnitt 10.9", IRLS/IWLS) erscheinen korrekt mit aufgelösten Verweisen. Keine TSX
  geändert. Server danach beendet.
