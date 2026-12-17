/**
 * Randbild zu S63, @beispiel:fortsetzung-die-pseudoinverse-der-rang-1:
 * A A^+ b für b = (1, 3, 5)^T ist (2, 2, 0)^T, der Fußpunkt auf der Geraden
 * col(A) = span{(1, 1, 0)^T}; das Residuum b − A A^+ b = (−1, 1, 5)^T (rot
 * wie in S63) steht senkrecht darauf. Zahlen: scripts/verify/FIG/b.mjs.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 220,
    alt: "Räumliches Koordinatensystem mit der grünen Geraden col(A) in Richtung (1, 1, 0) in der Grundebene. Der Vektor b gleich (1, 3, 5) zeigt schräg nach oben. Sein Fußpunkt (2, 2, 0) auf der Geraden ist A A plus b, als grüner Pfeil vom Ursprung. Von dort führt das rote Residuum senkrecht zur Geraden hinauf zur Spitze von b.",
  });
  const { C } = k;
  const b = [1, 3, 5];
  const p = [2, 2, 0];
  const { proj } = k.view3d({
    box: [
      [0, 3.2],
      [0, 3.2],
      [0, 5],
    ],
    az: -55,
    el: 24,
    rect: { x: 10, y: 14, w: 220, h: 196 },
  });
  const P = (v) => proj(...v);
  const O = P([0, 0, 0]);

  // Achsen
  for (const [e, lab, anc] of [
    [[3.3, 0, 0], "x_1", "c"],
    [[0, 3.3, 0], "x_2", "br"],
    [[0, 0, 5.2], "x_3", "c"],
  ]) {
    k.line(...O, ...P(e), { color: C.gitter, width: 1 });
    const [lx, ly] = P(e.map((t) => t * 1.06));
    k.tex(lab, anc === "br" ? lx - 8 : lx, ly, { anchor: anc, color: C.blass, size: 12 });
  }
  // Fußpunkt-Hilfslinien in der Grundebene: b liegt über (1, 3, 0)
  k.line(...P([1, 3, 0]), ...P(b), { color: C.blass, width: 1, dash: "2 3" });
  k.line(...O, ...P([1, 3, 0]), { color: C.blass, width: 1, dash: "2 3" });

  // col(A)
  k.line(...P([-0.4, -0.4, 0]), ...P([3.2, 3.2, 0]), { color: C.gruen, width: 2 });
  k.tex("\\col(\\bA)", ...P([3.2, 3.2, 0]), { anchor: "tl", color: C.gruen, size: 14 });

  // Projektion und Residuum
  k.arrow(...O, ...P(p), { color: C.gruen, width: 2.6, head: 9 });
  k.line(...P(p), ...P(b), { color: C.rot, width: 2.2 });
  // rechter Winkel am Fußpunkt: Richtungen −u1 und Residuum
  const s = 0.32;
  const d1 = [-Math.SQRT1_2, -Math.SQRT1_2, 0];
  const r = [-1, 1, 5];
  const rn = Math.hypot(...r);
  const d2 = r.map((t) => t / rn);
  const at = (a, c) => p.map((t, i) => t + a * d1[i] + c * d2[i]);
  k.poly([P(at(s, 0)), P(at(s, s)), P(at(0, s))], { color: C.text, width: 1 });

  k.arrow(...O, ...P(b), { color: C.text, width: 1.8, head: 8 });
  k.tex("\\bb", ...P(b), { anchor: "br", size: 16 });
  k.tex("\\bA\\bA\\pinv\\bb", P(p)[0] + 4, P(p)[1] + 6, { anchor: "tl", color: C.gruen, size: 14 });
  const mid = P(p.map((t, i) => (t + b[i]) / 2));
  k.tex("\\bb - \\bA\\bA\\pinv\\bb", mid[0] + 6, mid[1], { anchor: "l", color: C.rot, size: 13, bg: true });

  return k.svg();
}
