/**
 * Randbild zu S134, Bemerkung „Bandstruktur und Aufwand": Besetzungsmuster
 * der Basismatrix B für n = 20 gleichmäßige Stellen x_i = (i−1)/19 in [0, 1].
 * Links Monome 1, x, …, x^19 (nur die Zeile zu x = 0 hat Nullen), rechts 20
 * kubische B-Splines auf 17 gleich langen Teilintervallen; das ist die
 * Kollokationsmatrix mit κ_1 = 37 aus der Bemerkung davor.
 * Zahlen: scripts/verify/FIG/g.mjs.
 */
import { bspline, offeneKnoten } from "./_approx.mjs";

export const XS = Array.from({ length: 20 }, (_, i) => i / 19);
export const TAU = offeneKnoten(0, 1, Array.from({ length: 16 }, (_, i) => (i + 1) / 17));
export const monome = () => XS.map((x) => Array.from({ length: 20 }, (_, j) => x ** j));
export const splines = () => XS.map((x) => bspline(TAU, 3, x));

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 172,
    alt: "Zwei quadratische Raster aus 20 mal 20 Kästchen. Links sind fast alle Kästchen gefüllt, nur die erste Zeile enthält bis auf das erste Kästchen Nullen. Rechts sind nur die Kästchen in einem schmalen Band entlang der Diagonale gefüllt, höchstens vier je Zeile.",
  });
  const { C } = k;
  const c = 5;
  const mats = [
    { M: monome(), x0: 8, titel: "\\text{Monome}", kap: "\\cred{\\kappa \\approx 10^{16}}" },
    { M: splines(), x0: 128, titel: "\\text{B-Splines}", kap: "\\cgreen{\\kappa \\approx 10^{1}\\text{ bis }10^{2}}" },
  ];
  const y0 = 24;
  for (const { M, x0, titel, kap } of mats) {
    k.tex(titel, x0 + 50, y0 - 12, { anchor: "c", size: 14 });
    // je Zeile die zusammenhängenden Läufe von Nicht-Null-Einträgen als ein Rechteck
    M.forEach((row, i) => {
      let j = 0;
      while (j < 20) {
        if (row[j] === 0) {
          j++;
          continue;
        }
        let e = j;
        while (e < 20 && row[e] !== 0) e++;
        k.rect(x0 + j * c, y0 + i * c, (e - j) * c, c, { fill: C.orange, color: "none", width: 0 });
        j = e;
      }
    });
    for (let i = 1; i < 20; i++) {
      k.line(x0, y0 + i * c, x0 + 20 * c, y0 + i * c, { color: C.grund, width: 0.6, cap: "butt" });
      k.line(x0 + i * c, y0, x0 + i * c, y0 + 20 * c, { color: C.grund, width: 0.6, cap: "butt" });
    }
    k.rect(x0, y0, 20 * c, 20 * c, { color: C.achse, width: 1 });
    k.tex(kap, x0 + 50, y0 + 20 * c + 10, { anchor: "t", size: 14 });
  }
  k.tex("n = 20", 120, k.h - 2, { anchor: "b", size: 13, color: C.achse });
  return k.svg();
}
