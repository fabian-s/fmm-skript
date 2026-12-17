/**
 * Randbild zu S81, @beispiel:potenzmethode-an-einer-2-2-matrix:
 * A = [[5, −2], [−2, 8]], Eigenvektoren v1 = (−1, 2)/√5 (λ = 9, grün) und
 * v2 = (2, 1)/√5 (λ = 4). Iterierte x^(0) … x^(5) aus der Tabelle im Text
 * als Punkte auf dem Einheitskreis. Gestrichelt das Bild des Einheitskreises
 * unter A, verkleinert um den Faktor 1/9 (Halbachsen 1 längs v1, 4/9 längs v2).
 * Zahlen: scripts/verify/FIG/c.mjs.
 */
export const ITERIERTE = [
  [0.838, 0.545],
  [0.756, 0.654],
  [0.554, 0.833],
  [0.195, 0.981],
  [-0.131, 0.991],
  [-0.307, 0.952],
];

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 222,
    alt: "Einheitskreis mit zwei senkrechten Eigenrichtungen: v1 grün nach links oben, v2 nach rechts oben. Eine gestrichelte Ellipse, lang entlang v1, berührt den Kreis dort. Sechs blaue Punkte auf dem Kreis wandern von x0 nahe v2 gegen den Uhrzeigersinn auf v1 zu.",
  });
  const { C } = k;
  const s5 = Math.sqrt(5);
  const v1 = [-1 / s5, 2 / s5];
  const v2 = [2 / s5, 1 / s5];
  const sx = k.scale([-1.32, 1.32], [0, k.w]);
  const sy = k.scale([-1.12, 1.32], [k.h, 0]);
  const P = (a, b) => [sx(a), sy(b)];
  const O = P(0, 0);

  // Einheitskreis
  const circ = [];
  for (let i = 0; i <= 120; i++) {
    const t = 2 * Math.PI * (i / 120);
    circ.push(P(Math.cos(t), Math.sin(t)));
  }
  k.poly(circ, { color: C.gitter, width: 1.3 });

  // Bild des Kreises unter A / 9
  const ell = [];
  for (let i = 0; i <= 120; i++) {
    const t = 2 * Math.PI * (i / 120);
    const [c, s] = [Math.cos(t), Math.sin(t)];
    ell.push(P((5 * c - 2 * s) / 9, (-2 * c + 8 * s) / 9));
  }
  k.poly(ell, { color: C.achse, width: 1.1, dash: "4 3", close: true });
  const lab = k.tex("\\tfrac19\\bA(\\text{Kreis})", ...P(-1.3, -1.1), { anchor: "bl", color: C.achse, size: 13 });
  // Hinweislinie vom Etikett zur Ellipse (Ellipsenpunkt bei t = 240°)
  const [c, s] = [Math.cos((4 * Math.PI) / 3), Math.sin((4 * Math.PI) / 3)];
  k.line(lab.left + lab.width + 2, lab.top + 4, ...P((5 * c - 2 * s) / 9, (-2 * c + 8 * s) / 9), { color: C.achse, width: 0.8 });

  // Eigenrichtungen
  k.line(...P(-1.2 * v1[0], -1.2 * v1[1]), ...P(1.2 * v1[0], 1.2 * v1[1]), { color: C.gruen, width: 1.2, dash: "2 3" });
  k.line(...P(-1.2 * v2[0], -1.2 * v2[1]), ...P(1.2 * v2[0], 1.2 * v2[1]), { color: C.blass, width: 1.2, dash: "2 3" });
  k.arrow(...O, ...P(...v1), { color: C.gruen, width: 2, head: 8 });
  k.arrow(...O, ...P(...v2), { color: C.achse, width: 1.6, head: 7 });
  k.tex("\\cgreen{\\bv_1}", sx(1.18 * v1[0]) - 4, sy(1.18 * v1[1]), { anchor: "r", size: 15 });
  k.tex("\\bv_2", sx(1.2 * v2[0]) + 2, sy(1.2 * v2[1]) + 2, { anchor: "tl", size: 15, color: C.achse });

  // Iterierte
  for (let i = 1; i < ITERIERTE.length; i++)
    k.line(...P(...ITERIERTE[i - 1]), ...P(...ITERIERTE[i]), { color: C.blau, width: 1.2, opacity: 0.6 });
  ITERIERTE.forEach(([a, b], i) => {
    k.dot(...P(a, b), { r: 3.4, color: C.blau });
    k.tex(String(i), sx(1.12 * a), sy(1.12 * b), { anchor: "c", color: C.blau, size: 13 });
  });
  k.tex("\\cblue{\\bx^{(k)}}", ...P(0.78, 1.14), { anchor: "l", size: 14 });

  return k.svg();
}
