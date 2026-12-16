# Inventar statische Abbildungen (Phase E) – Auftrag für die Lese-Agenten

Repo: `/home/fabians/lehre/FMM/fmm-skript-randbilder` (Branch `randbilder-pilot`).
Das Skript ist ein deutsches Begleitskript für BSc-Statistik im 2./3. Semester
(eine Vorlesung Lineare Algebra, eine Analysis). Bisher gibt es darin nur
interaktive Widgets, aber **keine einfachen statischen Bilder**. Das soll sich
ändern. Deine Aufgabe ist NUR die Bestandsaufnahme: Stellen finden, an denen ein
kleines statisches Bild (oder Diagramm) das Verständnis deutlich verbessert, und
jedes Bild so konkret beschreiben, dass jemand es ohne Rückfrage zeichnen kann.

## Vorher lesen

1. `KONVENTIONEN.md`, Abschnitt „Statische Abbildungen: `:::abbildung`" (Regeln,
   Randbild vs. `{breit}`, 3D-Fläche als Standard für f: R² → R).
2. Die drei abgenommenen Pilotbilder als Maßstab:
   - `src/chapters/11-konvexitaet/S111.mdx` (Anfang) mit
     `figures/konvexkombination.fig.mjs` und `figures/sehne.fig.mjs`:
     Begriffsabsatz → je ein Bild pro Begriff.
   - `src/chapters/10-differentialrechnung/S107.mdx`, Beispiel „Gradient und
     Hesse-Matrix einer kubischen Funktion", mit `figures/kubisch-flaeche.fig.mjs`:
     durchgerechnetes Beispiel → Bild seines konkreten Falls (gleiche Funktion,
     gleiche Punkte, gleiche Bezeichner).
3. Hinweise aus dem Didaktik-Durchgang: `grep -n -i -E "bild|abbildung|skizze|grafik" reviews/didaktik-2026-12-15/<deine Kapitel>*.md`.
   Das sind Hinweise, nicht die Liste: prüfe sie am Text und ergänze eigene Funde.

## Was zählt

Gute Kandidaten:
- Beispiele (`:::beispiel`) mit geometrischem Inhalt: das konkrete Objekt des
  Beispiels zeigen (Vektoren, Gerade/Ebene, Ellipse, Graph, Fläche, Punkte).
- Einleitende Begriffsabsätze und Definitionen, deren Idee ein Bild trägt
  (Projektion, Norm-Einheitskugel, Konditionsellipse, Spline-Basisfunktionen …).
- Schemata statt Formeln: Matrixformate/Blockstrukturen (Formen bei SVD/QR,
  Dreiecksformen, Kronecker-Blöcke, Bandstruktur), Ablaufdiagramme eines
  Algorithmus, Kästen-und-Pfeile-Diagramme (z. B. Kettenregel-Pfade).
- Stellen, an denen der Text eine Lage, Form oder Bewegung in Worten beschreibt
  („liegt oberhalb", „dreht sich", „schrumpft auf").

Kein Kandidat:
- Ein Widget direkt daneben (gleicher Absatz/Kasten oder unmittelbar folgend)
  zeigt schon dasselbe. Ausnahme: Das Widget startet in einem anderen Zustand
  oder zeigt den konkreten Fall des Beispiels nicht – dann sag das.
- Rein algebraische oder kombinatorische Stellen ohne anschaulichen Gehalt.
- Beweise im Detail; Vertiefungen nur, wenn das Bild dort wirklich trägt.

Sei wählerisch, aber nicht karg: Rechne grob mit einem guten Kandidaten pro
1000–2000 Wörter, je nach Stoff. Lieber zehn Bilder, die jeder Dozent sofort
zeichnen würde, als dreißig mittelmäßige. Wenn ein Abschnitt keine Stelle hat,
schreib das in einer Zeile.

## Ausgabe

Schreibe NUR die Datei `reviews/randbilder-2026-12-16/inventar-<gruppe>.md`
(Gruppe steht in deinem Auftrag). Keine anderen Dateien ändern, keine
git-Befehle, keinen Build starten. Format je Kandidat:

```
### <Kap.Abschnitt> – <kurzer Titel>   [Nutzen: hoch | mittel]
- Stelle: `src/chapters/<kap>/<Datei>.mdx:<Zeile>` – vor <Absatzanfang „…" | :::beispiel[#id]>
- Lage: rand | breit        Typ: 2D-Skizze | Funktionsgraph | 3D-Fläche | Höhenlinien | Matrixschema | Diagramm
- Zeigt: <konkret: Objekte, Koordinaten/Funktionen/Zahlen AUS DEM TEXT, Bezeichner, Farbrollen aus dem Text>
- Warum: <welcher Gedanke wird erst mit dem Bild klar; welche Verwechslung beugt es vor>
- Bildunterschrift (Vorschlag, ein Satz, deutsch, Mathe in $…$): …
- Verweis im Text (Vorschlag): wo `(@abb:<name>)` stehen sollte
- Widget in der Nähe: nein | ja, <Name> – zeigt <…>, deshalb trotzdem Bild weil <…>
```

Am Ende der Datei eine Tabelle: Abschnitt | Wörter (grob) | Kandidaten hoch/mittel.
Zahlen und Funktionen nur aus dem Text übernehmen; wo du etwas frei wählen
würdest (Lage zweier Punkte), schreib „frei gewählt".
