/**
 * Breites Bild zu S134, Beispiel „Die Grade 0, 1 und 3": Splines auf dem
 * Gitter 0 < 1 < 2 < 3. q = 1 und q = 3 interpolieren die Daten
 * (0,0), (1,1), (2,0), (3,−1) aus @beispiel:kubischer-spline-durch-vier-punkte
 * (q = 3: der natürliche Spline p1, p2, p3 von dort). Die Stufen der Treppe
 * (q = 0) sind frei gewählt: 0,3; 0,9; −0,4.
 * Zahlen: scripts/verify/FIG/g.mjs.
 */
import { kurve } from "./_approx.mjs";

export const p1 = (x) => (23 * x - 8 * x ** 3) / 15;
export const p2 = (x) => (-18 + 77 * x - 54 * x * x + 10 * x ** 3) / 15;
export const p3 = (x) => (78 - 67 * x + 18 * x * x - 2 * x ** 3) / 15;
export const STUFEN = [0.3, 0.9, -0.4];

export default async function ({ figure }) {
  const k = await figure({
    w: 600,
    h: 170,
    alt: "Drei kleine Graphen über dem Gitter 0, 1, 2, 3. Links eine Treppenfunktion mit drei waagerechten Stufen und Sprüngen an den Knoten 1 und 2. In der Mitte ein Streckenzug durch vier blaue Punkte mit Knicken an den Knoten. Rechts eine glatte Kurve durch dieselben vier Punkte ohne sichtbare Naht.",
  });
  const { C } = k;
  const pw = 190;
  const gap = 15;
  const daten = [
    [0, 0],
    [1, 1],
    [2, 0],
    [3, -1],
  ];
  const panels = [
    { q: 0, titel: "q = 0" },
    { q: 1, titel: "q = 1" },
    { q: 3, titel: "q = 3" },
  ];
  panels.forEach(({ q, titel }, idx) => {
    const x0 = idx * (pw + gap);
    const sx = k.scale([-0.15, 3.15], [x0 + 4, x0 + pw]);
    const sy = k.scale([-1.25, 1.3], [k.h - 22, 26]);
    k.line(sx(-0.15), sy(0), sx(3.15), sy(0), { color: C.achse, width: 1 });
    for (let t = 0; t <= 3; t++) {
      k.line(sx(t), sy(0) - 4, sx(t), sy(0) + 4, { color: C.orange, width: 2 });
      k.tex(String(t), sx(t), k.h - 2, { anchor: "b", size: 13, color: C.orange });
    }
    k.tex(titel.replace(" ", "\\,"), x0 + pw / 2, 2, { anchor: "t", size: 15 });
    if (q === 0) {
      STUFEN.forEach((v, i) => {
        k.line(sx(i), sy(v), sx(i + 1), sy(v), { color: C.gruen, width: 2.4 });
        if (i > 0) k.line(sx(i), sy(STUFEN[i - 1]), sx(i), sy(v), { color: C.gruen, width: 1, dash: "2 3", opacity: 0.6 });
      });
      return;
    }
    if (q === 1) k.poly(daten.map(([x, y]) => [sx(x), sy(y)]), { color: C.gruen, width: 2.4 });
    else {
      const s = (x) => (x <= 1 ? p1(x) : x <= 2 ? p2(x) : p3(x));
      k.poly(kurve(s, 0, 3, sx, sy, 180), { color: C.gruen, width: 2.4 });
    }
    for (const [x, y] of daten) k.dot(sx(x), sy(y), { r: 3.6, color: C.blau });
  });
  return k.svg();
}
