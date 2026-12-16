/**
 * Breites Bild zu S35 (Spektralkondition): Bildellipse des Einheitskreises
 * unter A = [[2, 1], [0, 1]] (σ = 2,288 / 0,874, κ₂ ≈ 2,62; Text) und unter
 * B = [[1, 1], [1, 1,01]] (σ ≈ 2,005 / 0,005, κ₂ ≈ 402; σ nachgerechnet in
 * scripts/verify/FIG/a.mjs). Gleicher Maßstab, Einheitskreis gestrichelt.
 * Lange Halbachse orange (wie λ_max im Text), kurze blau.
 */
import { circleImage, semiAxes } from "./_ellipse.mjs";

export default async function ({ figure }) {
  const W = 540;
  const k = await figure({
    w: W,
    h: 235,
    alt: "Zwei Tafeln im gleichen Maßstab mit dem gestrichelten Einheitskreis. Links die Bildellipse von A, schräg, etwa zweieinhalbmal so lang wie breit, mit langer und kurzer Halbachse. Rechts die Bildellipse der Matrix mit fast parallelen Spalten: fast ein Strich entlang der Diagonale.",
  });
  const { C } = k;
  const R = 2.45;
  const pw = 250;
  const panel = (x0, A, lab, kap, s1lab, s2lab, s2off, s1anchor) => {
    const sx = k.scale([-R, R], [x0, x0 + pw]);
    const u = sx(1) - sx(0);
    const cy = 8 + u * R * 0.82;
    const P = ([a, b]) => [sx(a), cy - u * b];
    k.line(...P([-R, 0]), ...P([R, 0]), { color: C.gitter, width: 1 });
    k.line(...P([0, -R * 0.82]), ...P([0, R * 0.82]), { color: C.gitter, width: 1 });
    const circ = [];
    for (let i = 0; i <= 120; i++) {
      const t = (2 * Math.PI * i) / 120;
      circ.push(P([Math.cos(t), Math.sin(t)]));
    }
    k.poly(circ, { color: C.achse, width: 1.2, dash: "4 3", close: true });
    const ell = circleImage(A).map(P);
    k.poly(ell, { color: "none", fill: C.blau, opacity: 0.12, close: true });
    k.poly(ell, { color: C.text, width: 1.8, close: true });
    const [a1, a2] = semiAxes(A);
    // Halbachsen in die obere Halbebene drehen
    const up = (v) => (v[1] < 0 || (v[1] === 0 && v[0] < 0) ? [-v[0], -v[1]] : v);
    const u1 = a1.u[0] < 0 ? [-a1.u[0], -a1.u[1]] : a1.u;
    const u2 = up(a2.u);
    const E1 = P([a1.s * u1[0], a1.s * u1[1]]);
    const E2 = P([a2.s * u2[0], a2.s * u2[1]]);
    k.arrow(...P([0, 0]), ...E1, { color: C.orange, width: 2.4, head: 8 });
    if (a2.s * u > 12) k.arrow(...P([0, 0]), ...E2, { color: C.blau, width: 2.2, head: 7 });
    k.tex(s1lab, E1[0] + (s1anchor === "br" ? -8 : 4), E1[1] - 2, { anchor: s1anchor, color: C.orange, size: 14 });
    k.tex(s2lab, E2[0] + s2off[0], E2[1] + s2off[1], { anchor: "b", color: C.blau, size: 14, bg: true });
    k.tex(lab, x0 + 2, 4, { anchor: "tl", size: 13 });
    k.tex(kap, x0 + pw / 2, k.h - 4, { anchor: "b", size: 15 });
  };
  panel(8, [[2, 1], [0, 1]], "\\bA = \\begin{pmatrix} 2 & 1 \\\\ 0 & 1 \\end{pmatrix}", "\\kappa_2 \\approx 2{,}62", "\\sigma_1 \\approx 2{,}29", "\\sigma_2 \\approx 0{,}87", [-16, -4], "bl");
  panel(
    W - 8 - pw,
    [[1, 1], [1, 1.01]],
    "\\begin{pmatrix} 1 & 1 \\\\ 1 & 1{,}01 \\end{pmatrix}",
    "\\kappa_2 \\approx 402",
    "\\sigma_1 \\approx 2{,}005",
    "\\sigma_2 \\approx 0{,}005",
    [-34, -6],
    "br"
  );
  return k.svg();
}
