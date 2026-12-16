/**
 * Randbild zu S107, Beispiel „Gradient und Hesse-Matrix einer kubischen
 * Funktion": f(x) = x1³/3 − x1 + x2². Kritische Punkte (1, 0) (Minimum,
 * f = −2/3) und (−1, 0) (Sattel, f = 2/3); die beiden Probeschritte des
 * Beispiels nach (−0,8; 0) und (−1; 0,2). Zahlen: scripts/verify/FIG/kubisch.mjs.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 172,
    alt: "Höhenlinien von f auf dem Rechteck −2 ≤ x1 ≤ 2, −1,3 ≤ x2 ≤ 1,3. Getönt ist die Menge, auf der f kleiner als f(−1, 0) ist; sie ist am Sattelpunkt (−1, 0) eingeschnürt. Rechts das Minimum (1, 0). Vom Sattel zeigt ein Pfeil entlang x1 in die getönte Menge, einer entlang x2 aus ihr heraus.",
  });
  const { C } = k;
  const f = (a, b) => a ** 3 / 3 - a + b * b;
  const sx = k.scale([-2.05, 2.05], [0, k.w]);
  const sy = k.scale([-1.47, 1.47], [k.h, 0]);
  const P = (a, b) => [sx(a), sy(b)];
  const fs = f(-1, 0); // 2/3

  // Teilniveaumenge {f < f(-1,0)} tönen
  for (const c of k.contourPaths((a, b) => -f(a, b), sx, sy, [-fs], { filled: true }))
    k.path(c.d, { color: "none", width: 0, fill: C.blau, opacity: 0.13 });

  // Höhenlinien
  const levels = [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 1, 1.4, 1.8];
  for (const c of k.contourPaths(f, sx, sy, levels)) k.path(c.d, { color: C.blass, width: 0.8, opacity: 0.8 });
  for (const c of k.contourPaths(f, sx, sy, [fs])) k.path(c.d, { color: C.blau, width: 1.6 });

  // Achsen
  k.line(0, sy(0), k.w, sy(0), { color: C.achse, width: 0.8, opacity: 0.6 });
  k.line(sx(0), 0, sx(0), k.h, { color: C.achse, width: 0.8, opacity: 0.6 });
  k.tex("x_1", k.w - 4, sy(0) - 3, { anchor: "br", color: C.achse, size: 14, bg: true });
  k.tex("x_2", sx(0) + 4, 3, { anchor: "tl", color: C.achse, size: 14, bg: true });

  // Probeschritte vom Sattel (Längen wie im Text: 0,2)
  k.arrow(...P(-1, 0), ...P(-0.8, 0), { color: C.rot, width: 2, head: 6 });
  k.arrow(...P(-1, 0), ...P(-1, 0.2), { color: C.rot, width: 2, head: 6 });

  // kritische Punkte
  k.dot(...P(-1, 0), { r: 3.5, color: C.text, hollow: true });
  k.tex("\\text{Sattel}", sx(-1), sy(0) + 9, { anchor: "tr", size: 14, bg: true });
  k.dot(...P(1, 0), { r: 3.5, color: C.text });
  k.tex("\\text{Min.}", sx(1), sy(0) + 7, { anchor: "t", size: 14, bg: true });

  k.raw(`<rect x="0.5" y="0.5" width="${k.w - 1}" height="${k.h - 1}" fill="none" stroke="${C.gitter}"/>`);
  return k.svg();
}
