/**
 * Randbild zu S121 (Newton-Raphson, Absatz „Geometrisch ist x^(k+1) der
 * Schnittpunkt der Tangente …"): f(x) = x² − 2, x^(0) = 2, zwei Schritte
 * x^(1) = 1,5, x^(2) = 1,4167 (Zahlen aus dem Text), x* = √2.
 */
export const f = (x) => x * x - 2;
export const df = (x) => 2 * x;
export function newtonIterierte(x0 = 2, n = 2) {
  const xs = [x0];
  for (let i = 0; i < n; i++) xs.push(xs[i] - f(xs[i]) / df(xs[i]));
  return xs;
}

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 190,
    alt: "Graph der Parabel f(x) = x² − 2 zwischen 1 und 2,2. Vom Graphpunkt über x0 = 2 führt die Tangente auf die x-Achse bei x1 = 1,5; von dort senkrecht hoch zum Graphen und mit der nächsten Tangente auf die Achse bei x2, dicht neben der Nullstelle √2.",
  });
  const { C } = k;
  const sx = k.scale([-0.05, 2.25], [4, k.w - 4]);
  const sy = k.scale([-2.15, 3.15], [k.h - 4, 4]);
  const xs = newtonIterierte();

  // x-Achse
  const yA = sy(0);
  k.line(0, yA, k.w, yA, { color: C.achse, width: 1 });
  k.tex("x", k.w - 3, yA - 3, { anchor: "br", color: C.achse, size: 13 });

  // Graph von f
  const pts = [];
  for (let i = 0; i <= 100; i++) {
    const t = -0.05 + (2.3 * i) / 100;
    pts.push([sx(t), sy(f(t))]);
  }
  k.poly(pts, { color: C.blau, width: 1.8 });
  k.tex("f", sx(2.12), sy(f(2.12)) + 4, { anchor: "tl", color: C.blau, size: 15 });

  // Tangenten und Lote
  for (let i = 0; i < 2; i++) {
    const x = xs[i];
    k.line(sx(x), yA, sx(x), sy(f(x)), { color: C.blass, width: 1, dash: "3 3" });
    // Tangente etwas über beide Punkte hinaus
    const t0 = xs[i + 1] - 0.08;
    const t1 = Math.min(2.2, x + 0.08);
    const tg = (t) => f(x) + df(x) * (t - x);
    k.line(sx(t0), sy(tg(t0)), sx(t1), sy(tg(t1)), { color: C.orange, width: 2.2 });
    k.dot(sx(x), sy(f(x)), { r: 3.2, color: C.blau });
  }
  // Iterierte auf der Achse
  for (const x of xs) k.dot(sx(x), yA, { r: 3.2, color: C.blau });
  // Nullstelle: liegt 0,0025 neben x^(2), also kaum 0,3 px; als Ring um x^(2)
  k.raw(`<circle cx="${sx(Math.SQRT2).toFixed(1)}" cy="${yA.toFixed(1)}" r="6" fill="none" stroke="${C.gruen}" stroke-width="1.6"/>`);

  k.tex("x^{(0)}", sx(xs[0]), yA + 6, { anchor: "t", color: C.blau, size: 14 });
  k.tex("x^{(1)}", sx(xs[1]) + 1, yA + 7, { anchor: "tl", color: C.blau, size: 14 });
  k.tex("\\cblue{x^{(2)}} \\approx \\cgreen{x^\\star}", sx(xs[2]) - 5, yA + 7, { anchor: "tr", size: 14 });
  return k.svg();
}
