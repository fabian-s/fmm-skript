/**
 * Breites Bild zu S134 vor „Für q = 1 kennen wir sie schon": die B-Splines
 * zum Gitter 0 < 1 < 2. Links q = 1, τ = (0, 0, 1, 2, 2): die drei Hüte.
 * Rechts q = 2, τ = (0, 0, 0, 1, 2, 2, 2): vier Funktionen, B_2^(2) hat an
 * der Naht x = 1 den Wert 1/2. Gestrichelt jeweils die Summe (≡ 1).
 * Zahlen: scripts/verify/FIG/g.mjs.
 */
import { bspline, kurve } from "./_approx.mjs";

export const TAU1 = [0, 0, 1, 2, 2];
export const TAU2 = [0, 0, 0, 1, 2, 2, 2];

export default async function ({ figure }) {
  const k = await figure({
    w: 600,
    h: 190,
    alt: "Zwei Graphen über dem Intervall von 0 bis 2. Links drei Dreiecksfunktionen: eine fällt von 1 bei x = 0 auf 0 bei x = 1, eine steigt von 0 auf 1 bei x = 1 und fällt wieder auf 0 bei x = 2, die dritte steigt von 0 bei x = 1 auf 1 bei x = 2. Rechts vier glatte, quadratische Hügel; die beiden inneren reichen über zwei Teilintervalle. In beiden Graphen liegt die Summe aller Funktionen als gestrichelte Linie bei 1.",
  });
  const { C } = k;
  const dash = [undefined, "6 3", "2 3", "9 3 2 3"];
  const teil = [
    { tau: TAU1, q: 1, x0: 0 },
    { tau: TAU2, q: 2, x0: 310 },
  ];
  for (const { tau, q, x0 } of teil) {
    const sx = k.scale([-0.12, 2.12], [x0 + 22, x0 + 290]);
    const sy = k.scale([0, 1.12], [k.h - 24, 26]);
    k.line(sx(-0.12), sy(0), sx(2.12), sy(0), { color: C.achse, width: 1 });
    k.line(sx(0), sy(0), sx(0), sy(1.12), { color: C.achse, width: 1 });
    k.line(sx(0) - 4, sy(1), sx(0), sy(1), { color: C.achse, width: 1 });
    k.tex("1", sx(0) - 7, sy(1), { anchor: "r", size: 13, color: C.achse });
    for (const t of [0, 1, 2]) {
      k.line(sx(t), sy(0) - 4, sx(t), sy(0) + 4, { color: C.orange, width: 2 });
      k.tex(String(t), sx(t), sy(0) + 6, { anchor: "t", size: 13, color: C.orange });
    }
    // Summe ≡ 1
    k.line(sx(0), sy(1), sx(2), sy(1), { color: C.achse, width: 1.2, dash: "4 4" });
    const anz = tau.length - q - 1;
    for (let j = 0; j < anz; j++) {
      const f = (x) => bspline(tau, q, x)[j];
      // nur auf dem Träger [τ_j, τ_{j+q+1}] zeichnen
      k.poly(kurve(f, tau[j], tau[j + q + 1], sx, sy, 60 * (tau[j + q + 1] - tau[j])), { color: C.orange, width: 2.2, dash: dash[j] });
    }
    k.tex(`q=${q}`, x0 + 22, 4, { anchor: "tl", size: 15 });
    // Beschriftung der Basisfunktionen an ihrem Gipfel
    const lab = q === 1 ? [[0.0, "tl", 6, 6], [1, "b", 0, -5], [2, "tr", -6, 6]] : [[0, "tl", 6, 4], [0.67, "b", 0, -5], [1.33, "b", 0, -5], [2, "tr", -6, 4]];
    lab.forEach(([x, an, dx, dy], j) => {
      const v = bspline(tau, q, Math.min(x, 2))[j];
      k.tex(`B_${j + 1}^{(${q})}`, sx(x) + dx, sy(v) + dy, { anchor: an, size: 14, color: C.orange, bg: true });
    });
    if (q === 2) {
      const v = bspline(tau, 2, 1)[1];
      k.dot(sx(1), sy(v), { r: 3, color: C.text });
      k.tex("1/2", sx(1) + 7, sy(v) + 2, { anchor: "tl", size: 13, bg: true });
    }
  }
  return k.svg();
}
