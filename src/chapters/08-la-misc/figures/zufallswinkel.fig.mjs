/**
 * Randbild zu S84, „Fast orthogonale Zufallsvektoren": Dichte des Winkels θ
 * zwischen zwei unabhängigen N(0, I_n)-Vektoren, f_n(θ) ∝ sin^{n−2} θ auf
 * [0°, 180°] (exakte Verteilung; steht nicht im Text, Herleitung und Probe in
 * scripts/verify/FIG/c.mjs). Jede Kurve ist auf Maximum 1 skaliert, damit
 * n = 2 (flach) und n = 10 000 (Nadel) im selben Bild Platz haben.
 */
export const DIMENSIONEN = [2, 10, 100, 10000];

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 170,
    alt: "Vier Kurven über dem Winkel von 0 bis 180 Grad, jeweils mit Höhe 1 in der Mitte: für n = 2 eine waagerechte Linie, für n = 10 ein breiter Buckel, für n = 100 ein schmaler Gipfel und für n = 10 000 eine Nadel bei 90 Grad.",
  });
  const { C } = k;
  const sx = k.scale([0, 180], [14, k.w - 14]);
  const sy = k.scale([0, 1.12], [k.h - 26, 22]);
  const farbe = { 2: C.blass, 10: C.orange, 100: C.gruen, 10000: C.blau };

  // Achse und Marken
  k.line(sx(0), sy(0), sx(180), sy(0), { color: C.achse, width: 1 });
  for (const d of [0, 60, 90, 120, 180]) {
    k.line(sx(d), sy(0), sx(d), sy(0) + 4, { color: C.achse, width: 1 });
    k.tex(`${d}^\\circ`, sx(d), sy(0) + 6, { anchor: "t", color: C.achse, size: 12 });
  }
  k.tex("\\theta", sx(150), sy(0) + 5, { anchor: "t", color: C.achse, size: 14 });

  for (const n of DIMENSIONEN) {
    const pts = [];
    // feineres Raster um 90°, damit die Nadel für n = 10 000 aufgelöst wird
    const N = 400;
    for (let i = 0; i <= N; i++) {
      const u = -1 + (2 * i) / N;
      const d = 90 + 90 * Math.sign(u) * Math.abs(u) ** 2.2;
      const v = n === 2 ? 1 : Math.exp((n - 2) * Math.log(Math.sin((d * Math.PI) / 180) || 1e-300));
      pts.push([sx(d), sy(v)]);
    }
    k.poly(pts, { color: farbe[n], width: n === 10000 ? 1.8 : 2 });
  }
  // Etiketten
  k.tex("n = 2", sx(8), sy(1) - 4, { anchor: "bl", color: C.achse, size: 13 });
  k.tex("10", sx(42), sy(Math.sin((42 * Math.PI) / 180) ** 8) - 2, { anchor: "br", color: C.orange, size: 13 });
  k.tex("100", sx(77), sy(0.5), { anchor: "r", color: C.gruen, size: 13 });
  k.line(sx(90.9), sy(0.62), sx(136), sy(0.62), { color: C.blau, width: 0.8 });
  k.tex("10\\,000", sx(137), sy(0.62), { anchor: "l", color: C.blau, size: 13, bg: true });

  return k.svg();
}
