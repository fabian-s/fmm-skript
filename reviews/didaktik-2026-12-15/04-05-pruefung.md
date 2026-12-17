# Gegenprüfung Kapitel 4 und 5 (Didaktik-Durchgang 2026-12-15)

Geprüft: `git diff 5f4ff9f -- src/chapters/04-fehler src/chapters/05-lgs scripts/verify/DID12/04-* 05-*`,
Hunk für Hunk mit dem umgebenden Text, den Widgets (TSX gelesen) und eigener Nachrechnung in node.
Die Autorenberichte `04.md`/`05.md` habe ich erst danach gelesen.

Ergebnis: Keine fachlichen Fehler in den Änderungen. Zwei kleine Befunde behoben.

## 1. Befunde und was ich getan habe

| Nr | Datei:Zeile | Was falsch war | Was ich getan habe |
| --- | --- | --- | --- |
| 1 | `04-fehler/S42.mdx:283` | Neuer Satz schrieb „Normalgleichungen"; das Skript sagt an allen 81 anderen Stellen „Normalengleichungen" (auch im verlinkten Pop-up). | Wort korrigiert, Link unverändert. |
| 2 | `05-lgs/S53.mdx:114–116` | Neuer Warnsatz „Für $\bL^{-1} = \bL_2\bL_1$ gilt das nicht": „das" stand direkt hinter „Die Probe geht auf" und las sich, als ginge die Probe nicht auf. Gemeint war der Vorzeichenwechsel. | Umformuliert: „$\bL^{-1} = \bL_2\bL_1$ entsteht nicht durch bloßen Vorzeichenwechsel, dort steht links unten $-1$ statt $-l_{31} = 1$." Zahlen unverändert (nachgerechnet). |

Straffen in S42 und S54: Ich habe beide Dateien auf verlustfrei streichbare Sätze durchgesehen und
keine gefunden. Die Zuwächse sind das neue Beispiel samt Geometrie-Satz (S42), die
limsup-Erklärung mit Faustformel (S42), das SPD-Beispiel und der Absatz zum Lösen mit dem
Cholesky-Faktor (S54); jeder dieser Posten schließt eine benannte Lücke und ist knapp. Die
Kapitelsummen bleiben unter der Grenze (siehe §4). Nichts gekürzt.

## 2. Geprüfte Hunks ohne Beanstandung

Kapitel 4
- S41 Zimmer/Hamburg: 1/5 = 20 %, 1 m/600 km = 0,000167 % < 0,0002 %. Luftlinie München–Hamburg rund 610 km.
- S41 Lemma Fehlerschranken und Beweis $\bz \to \bv$: reine Umbenennung, Voraussetzung $\|\bv\| \ne 0$ jetzt genannt; kein Verweis hängt an $\bz$; Widget benutzt $\bv$.
- S41 `eq-eq-4-1-1` Unterschrift „(Rundung, Approximation)": passt zur Liste davor und zum $e^\pi$-Beispiel. ID unverändert.
- S41 neue Frage (falsch): eindeutig; aus $\bv$ und $\delta_\bv$ folgt nur $\|\bDelta_\bv\|$.
- S42 Bemerkung „Wie lesen wir das?": limsup als Supremum über $\|\bh\| \le r$, dann $r \to 0$, ist richtig; Faustformel richtig; Konzept `supremum` existiert.
- S42 neues Beispiel: Lösungen $(1;1)$ und $(0;2)$, Inputfehler 0,017458, Outputfehler 1, Faktor 57,28; $\kappa_2(\bA) = 82{,}04$, $\kappa_{rel}(f,\bx) = 82{,}03$. Stimmt mit der Widget-Voreinstellung (`S42Lgs.tsx:100, 146`) überein. Die Aussage zu korrelierten Regressoren stimmt für $\bX^\top\bX$.
- S42 Widget-Prosa: Verweis auf das Beispiel, „Faktor 57 noch nicht die ungünstigste" (57 < 82) richtig.
- S43 Maßstab $\kappa_{rel} \cdot \eps$: richtig, $\eps$ ist laut Pop-up das Skript-Kürzel; deckt sich mit der Vertiefung darunter.
- S43 gestrichener SGD-Satz: kein Verlust, die Spiegelstriche davor sagen dasselbe.
- S43 Klartext zum Kompositionssatz: linke Seite richtig benannt, $o(1)$ geht mit $\eta_g \to 0$ gegen null (wegen $\by \ne \bnull$), `@sec:klein-o-und-gross-o` löst auf.
- S43 „$z_i$ mit Mittelwert 0 und Varianz 1": nötige Präzisierung.
- S44 „größte Verstärkungsfaktoren … im Grenzfall": jetzt konsistent mit 4.2.

Kapitel 5
- S52 Statistikbezug Normalengleichungen, `@sec:kq/normalengleichungen` existiert.
- S52 „rund $n^3$ statt $n^3/3$": Standardzählung (LU plus $n$ Substitutionen, die die Nullen in $\be_j$ nutzen), Faktor 3 nachgezählt.
- S52 $(\bX^\top\bX)^{-1}$ für Standardfehler, $\eps$-Link im Hilbert-Kasten, Pivot/partielle Pivotierung im Algorithmus benannt, gestrichene $O(1)$-Frage: in Ordnung.
- S53 Umstellung des 3×3-Beispiels vor den Satz: Text wortgleich bis auf zwei Sätze; ID unverändert; der einzige Verweis (`@beispiel:…` im Fortsetzungsbeispiel) steht weiter dahinter; nichts wird benutzt, bevor es eingeführt ist ($\bL_k$, $\bL_k^{-1}$ stehen davor). $\bL_1\bA$, $\bU$, $\bL$, $\bL\bU = \bA$ und $(\bL_2\bL_1)_{31} = -1$ nachgerechnet.
- S53 $\bL\bU\bx = \bP\bA\bx = \bP\bb$: richtig.
- S53 Pivot-Kasten „rund vier Stellen": bei $\epsilon = 10^{-12}$ ist $x_1 = 0{,}999867$, Fehler $1{,}3 \cdot 10^{-4}$; das Widget-Verdikt sagt ebenfalls „rund 4 Stellen". Absorption ab $10^{-16}$ bestätigt.
- S53 Zahlfrage $n = 300 \Rightarrow J = 100$ (Toleranz 1): eindeutig mit den im Kasten genannten Kosten.
- S54 Definition, neues SPD-Beispiel ($(2x_1+x_2)^2 + 2x_2^2$), Widget-Prosa (Presets `diag(2,1)`, `diag(1,−1)` wie im TSX), Gram-Matrix-Begründung, Einleitung zum Zerlegungssatz (jetzt richtig: Cholesky-$\bL$ hat keine Einsen), $\|\bL^\top\bx\|_2^2$, Lösung für $\bb = (6,5)^\top$ gleich $(1,1)^\top$, Zahlfrage $l_{22} = 0{,}436$: alles nachgerechnet.
- S55 Tabellenzeile „in R": `solve(A, b)` rechnet per LU mit Pivotierung, `chol()` liefert den oberen Faktor.

Regeln: keine ID gelöscht oder umbenannt (Diff nach `#`, `{#eq-`, `:id[` durchsucht), keine getippten
Nummern, keine Folien-Erwähnung, keine neuen Quellen, kein neues `.wichtig`, keine Gedankenstriche
oder Formelwendungen in den neuen Zeilen.

Prüfskripte: `04-fehler-lgs-beispiel.mjs` und `05-lgs-beispiele.mjs` rechnen die Größen aus den
Matrizen neu und vergleichen mit den Textzahlen (1,7 %, 57, 82,0, $\bU$, $\bL^{-1}_{31}$, $J = 100$,
Cholesky-Lösung, Pivot-Fehler); die Assertions sind widerlegbar und decken alle neuen Zahlen ab.

## 3. Offene Zweifel für den Dozenten

- S52 „rund $n^3$ … das Dreifache": Wer naiv mit den Kosten aus 5.3 rechnet ($n^3/3 + n \cdot n^2$),
  kommt auf $4n^3/3$. Die $n^3$ gelten nur, wenn die Nullen der Einheitsvektoren genutzt werden
  (so in LAPACK und bei Heath). Belassen; ein Halbsatz dazu wäre möglich, kostet aber Budget.
- S55 Tabellenzeile „in R": `solve(A, b)` löst, `chol(A)` zerlegt nur. Sachlich richtig, aber
  nicht ganz parallel.
- S53 definiert „partielle Pivotierung" jetzt zweimal kursiv (Algorithmus in 5.2 und Absatz in 5.3). Unschädlich.
- Die offenen Punkte der Autoren (Semi-Norm in der Fehlermaß-Definition, Kehrwert-Beispiel mit
  $10^{-17}$, SGD-Beispiel vor Kapitel 10) teile ich; nichts davon ist durch den Durchgang entstanden.

## 4. Prüfungen

- `zaehlen.mjs`: 04-fehler Haupttext 7114 → 7396 (+3,96 %), 05-lgs 6907 → 7179 (+3,94 %).
- `npm run typecheck:mdx`: 449 Dateien geprüft, ohne Fehler (ein erster Lauf meldete eine fehlende ID aus `09-tensoren/S91.mdx`, fremder Agent, im zweiten Lauf weg).
- `node scripts/gen-numbers.mjs --check`: keine FEHLER-Zeilen, nur „Tabelle ist nicht aktuell".
- `npm run test:mdx`: 158/158.
- `npm run verify:numbers`: 136 Prüfskripte erfolgreich.
- `node scripts/lese-prioritaet.mjs pruefe`: keine Regelverstöße.
