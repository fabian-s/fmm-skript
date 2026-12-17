import { Aufgabe, ConceptFlow, FMM_COLORS, type FlowEdge, type FlowNode } from "../../../lib";
import { chapters } from "../../index";
import { num } from "../../numbers.generated";

/**
 * Einsicht: Ein angeklicktes Kapitel macht seine unmittelbaren Voraussetzungen
 * und Folgen im Kursnetz sichtbar.
 * Farbrollen: Grau = Vorwissen, Blau = Teil 1, Orange = Teil 2, Violett =
 * Teil 3; die Farben gruppieren Kursabschnitte und sind keine Fehler- oder
 * Lösungsfarben aus Beispiel 1.1.1.
 * Provenienz: Kantenstruktur aus conceptmap.qmd des Kurs-Repos, Darstellung
 * mit der lokalen ConceptFlow-Komponente.
 * Verifizierte Zahlen (scripts/verify/REV29/01-intro-S12Landkarte.mjs,
 * 2026-08-29, Kanten nach Kap. 13 korrigiert 2026-12-16): 13 Kapitel (Anzahl
 * kommt aus der Registry src/chapters/index.ts), 3 Vorwissensknoten und 31
 * Abhängigkeiten in der Kantenliste unten (5 Vorwissenskanten + 11
 * Lesereihenfolge + 7 Vorgriffe + 8 Anker); genau 3 Kapitel bauen laut Karte
 * direkt auf Kapitel 6 auf.
 */

// Kurztitel für die Kästen — der volle Titel steht in der Detailzeile.
const KURZ: Record<number, string> = {
  1: "Worum geht's?",
  2: "Algorithmen & Komplexität",
  3: "Spur & Matrixnormen",
  4: "Fehler, Kondition & Stabilität",
  5: "Lineare Gleichungssysteme",
  6: "Singulärwertzerlegung",
  7: "Kleinste Quadrate",
  8: "Numerische LA: Iteration & Zufall",
  9: "Tensoren & Tensorprodukte",
  10: "Differentialrechnung",
  11: "Konvexität",
  12: "Gleichungen & Optimierung",
  13: "Funktionsapproximation",
};

const SPINE_X = 440;
const TOP = 128;
// Kastenhöhe 44 statt 38 und entsprechend größerer Abstand: bei 390 px bleibt
// so auch im Scrollcontainer unten ein Antippziel von rund 42 px übrig.
const STEP = 62;
const BOX_H = 44;
// Extra-Luft vor Kapitel 10 und 13: dort beginnt jeweils ein neuer Teil.
const yOf = (num: number) => TOP + (num - 1) * STEP + (num >= 10 ? 18 : 0) + (num >= 13 ? 18 : 0);

const teil = (num: number) => (num <= 9 ? "teil1" : num <= 12 ? "teil2" : "teil3");

const kapitel: FlowNode[] = chapters.map((c) => ({
  id: String(c.num),
  label: [KURZ[c.num]],
  badge: String(c.num),
  name: `Kap. ${c.num} · ${c.title}`,
  x: SPINE_X,
  y: yOf(c.num),
  w: 285,
  h: BOX_H,
  group: teil(c.num),
  href: `?k=${c.id}`,
}));

const vorwissen: FlowNode[] = [
  { id: "LA", label: ["Lineare Algebra I"], x: 265, y: 40, w: 150, h: 34, group: "vor" },
  { id: "AN", label: ["Analysis I"], x: 440, y: 40, w: 130, h: 34, group: "vor" },
  { id: "R", label: ["R-Programmierung"], x: 620, y: 40, w: 155, h: 34, group: "vor" },
];

const edges: FlowEdge[] = [
  // Vorwissen
  { from: "LA", to: "1" },
  { from: "AN", to: "1" },
  { from: "R", to: "1" },
  { from: "AN", to: "10", side: "left" },
  { from: "LA", to: "13", side: "left" },
  // Lesereihenfolge (Kap. 13 setzt Teil 2 nicht voraus, deshalb keine Kante 12→13)
  ...Array.from({ length: 11 }, (_, i) => ({ from: String(i + 1), to: String(i + 2) })),
  // Vorgriffe innerhalb von Teil 1
  { from: "3", to: "5", side: "right" },
  { from: "3", to: "6", side: "right" },
  { from: "4", to: "7", side: "right" },
  { from: "5", to: "7", side: "right" },
  { from: "2", to: "8", side: "right" },
  { from: "6", to: "8", side: "right" },
  { from: "6", to: "9", side: "right" },
  // Anker über Teilgrenzen hinweg
  { from: "3", to: "10", side: "left" },
  { from: "4", to: "12", side: "left" },
  { from: "10", to: "12", side: "right" },
  // Kap. 13 stützt sich auf 1, 4, 5, 7 und 9 (Text in S12 und Konzeptkarte S131);
  // auf Kap. 11 verweist es nirgends.
  { from: "1", to: "13", side: "left" },
  { from: "4", to: "13", side: "left" },
  { from: "5", to: "13", side: "left" },
  { from: "7", to: "13", side: "left" },
  { from: "9", to: "13", side: "left" },
];

export function KursKarte() {
  return (
    <div>
      <Aufgabe>Tippen wir ein Kapitel an und verfolgen wir seine direkten Voraussetzungen und Folgen.</Aufgabe>
      {/* Bei 390 px skalierte die Karte sonst auf knapp die Hälfte herunter und
          die Beschriftungen landeten bei rund 6 px. Deshalb bekommt die Grafik
          eine lesbare Mindestbreite und ihr Container den Seitwärts-Scroll;
          Legende und Detailzeile (Geschwister des SVG) behalten die volle
          Kastenbreite und laufen weiter normal um. Ab lg fällt die
          Mindestbreite weg, dort ist der Kasten ohnehin breit genug. */}
      <div className="[&>div]:overflow-x-auto [&_svg]:min-w-[680px] lg:[&_svg]:min-w-0">
        <ConceptFlow
          ariaLabel="Abhängigkeitskarte der 13 Kapitel: Lesereihenfolge von oben nach unten, Bögen zeigen, welche Kapitel über die Reihenfolge hinaus aufeinander aufbauen."
          nodes={[...vorwissen, ...kapitel]}
          edges={edges}
          groups={[
            { key: "vor", label: "Vorwissen", color: FMM_COLORS.grau },
            { key: "teil1", label: `Einführung und Teil 1 · Numerische lineare Algebra (Kap. ${num("kap:intro")}–${num("kap:tensoren")})`, color: FMM_COLORS.blau },
            { key: "teil2", label: `Teil 2 · Analysis & Optimierung (Kap. ${num("kap:differentialrechnung")}–${num("kap:optim")})`, color: FMM_COLORS.orange },
            { key: "teil3", label: `Teil 3 · Funktionsapproximation (Kap. ${num("kap:funktionsapproximation")})`, color: FMM_COLORS.violett },
          ]}
          openLabel="Kapitel öffnen"
        />
      </div>
    </div>
  );
}
