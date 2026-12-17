/**
 * Breites Bild zu S133, Bemerkung „Was das in Zahlen heißt": die Verschiebung
 * δ·ℓ_j des Interpolanten, wenn nur der j-te Wert um δ steigt.
 * Links Stellen 0, 1, 2 und ℓ_2(x) = x(2 − x) (in Einheiten von δ),
 * rechts zehn gleichmäßige Stellen in [0, 1], δ = 0,1 am fünften Wert
 * x_5 = 4/9; größter Ausschlag 0,40 bei x ≈ 0,035.
 * Zahlen: scripts/verify/FIG/g.mjs.
 */
import { kurve } from "./_approx.mjs";

/** Lagrange-Grundpolynom ℓ_j zu den Stellen xs (j ab 0 gezählt). */
const lagrange = (xs, j) => (x) => xs.reduce((p, xi, i) => (i === j ? p : (p * (x - xi)) / (xs[j] - xi)), 1);

export default async function ({ figure }) {
  const k = await figure({
    w: 560,
    h: 230,
    alt: "Zwei Graphen der Verschiebung des Interpolanten. Links bei drei Stellen 0, 1, 2 ein flacher Bogen mit Höhe delta an der mittleren Stelle. Rechts bei zehn Stellen in [0, 1]: Die Störung 0,1 an der fünften Stelle erzeugt am linken Rand einen Ausschlag von 0,40 nach unten und am rechten Rand einen nach oben. Beide Bilder haben denselben Höhenmaßstab mit delta = 0,1.",
  });
  const { C } = k;
  const achse = (sx, sy, [x0, x1]) => k.line(sx(x0), sy(0), sx(x1), sy(0), { color: C.achse, width: 1 });
  // gemeinsamer Höhenmaßstab: links in Einheiten von δ, rechts δ = 0,1
  const syR = k.scale([-0.47, 0.37], [k.h - 14, 30]);
  const syL = (v) => syR(0.1 * v);

  /* ---- links: drei Stellen ---- */
  {
    const sx = k.scale([-0.15, 2.25], [10, 190]);
    const sy = syL;
    achse(sx, sy, [-0.15, 2.25]);
    const l2 = lagrange([0, 1, 2], 1);
    k.poly(kurve(l2, 0, 2, sx, sy), { color: C.rot, width: 2.2 });
    for (const x of [0, 1, 2]) {
      k.dot(sx(x), sy(l2(x)), { r: 3.5, color: x === 1 ? C.rot : C.blau });
      k.tex(String(x), sx(x), sy(0) + 8, { anchor: "t", size: 14, color: C.achse });
    }
    k.line(sx(1), sy(0), sx(1), sy(1), { color: C.blass, width: 1, dash: "2 3" });
    k.tex("\\cred{\\delta}", sx(1) + 7, sy(1) - 4, { anchor: "bl", size: 15 });
    k.tex("n=3", 14, 4, { anchor: "tl", size: 15 });
  }

  /* ---- rechts: zehn Stellen ---- */
  {
    const xs = Array.from({ length: 10 }, (_, i) => i / 9);
    const d = 0.1;
    const l5 = lagrange(xs, 4);
    const g = (x) => d * l5(x);
    const sx = k.scale([-0.06, 1.06], [236, k.w - 8]);
    const sy = syR;
    achse(sx, sy, [0, 1]);
    k.poly(kurve(g, 0, 1, sx, sy, 400), { color: C.rot, width: 2.2 });
    xs.forEach((x, i) => k.dot(sx(x), sy(g(x)), { r: 3.2, color: i === 4 ? C.rot : C.blau }));
    k.tex("0", sx(0) - 7, sy(0), { anchor: "r", size: 14, color: C.achse });
    k.tex("1", sx(1) + 7, sy(0), { anchor: "l", size: 14, color: C.achse });
    k.tex("x_5", sx(4 / 9), sy(0) + 8, { anchor: "t", size: 14, color: C.achse });
    k.tex("\\cred{\\delta} = 0{,}1", sx(4 / 9) + 8, sy(d) - 2, { anchor: "bl", size: 14, bg: true });
    // größter Ausschlag am linken Rand
    let xm = 0;
    for (let i = 0; i <= 2000; i++) if (Math.abs(g(i / 2000)) > Math.abs(g(xm))) xm = i / 2000;
    k.line(sx(xm), sy(0), sx(xm), sy(g(xm)), { color: C.text, width: 1.3 });
    k.tex("0{,}40", sx(xm) + 8, sy(g(xm)) + 2, { anchor: "bl", size: 14, bg: true });
    k.tex("n=10", 242, 4, { anchor: "tl", size: 15 });
  }
  return k.svg();
}
