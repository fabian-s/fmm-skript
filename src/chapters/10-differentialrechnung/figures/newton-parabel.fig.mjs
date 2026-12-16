/**
 * Randbild zu S108, Beispiel „Newton-Schritte von Hand": f(x) = x³/3 − x
 * (blau) auf [0; 2,5]; in x⁽⁰⁾ = 2 die Parabel T₂ mit f(2) = 2/3, f'(2) = 3,
 * f''(2) = 4 (grün), ihr Scheitel x⁽¹⁾ = 1,25; schwächer der zweite Schritt
 * von 1,25 mit Scheitel 1,025. Das Minimum x* = 1.
 * Zahlen: scripts/verify/FIG/e.mjs.
 */
export const f = (x) => x ** 3 / 3 - x;
export const d1 = (x) => x * x - 1;
export const d2 = (x) => 2 * x;
// T₂ in a und ihr Scheitel
export const T2 = (a) => (x) => f(a) + d1(a) * (x - a) + 0.5 * d2(a) * (x - a) ** 2;
export const scheitel = (a) => a - d1(a) / d2(a);

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 180,
    alt: "Die Kurve f zwischen 0 und 2,5 mit Tiefpunkt bei 1. Im Kurvenpunkt über 2 schmiegt sich eine grüne Parabel an; ihr Scheitel liegt über 1,25 und ist markiert. Eine zweite, blassere Parabel im Kurvenpunkt über 1,25 hat ihren Scheitel noch näher bei 1.",
  });
  const { C } = k;
  const [ylo, yhi] = [-0.85, 2.3];
  const sx = k.scale([0, 2.5], [14, k.w - 8]);
  const sy = k.scale([ylo, yhi], [k.h - 22, 6]);
  const curve = (g, a, b, n = 100) => {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n;
      const y = g(x);
      if (y >= ylo && y <= yhi) pts.push([sx(x), sy(y)]);
    }
    return pts;
  };
  const ya = sy(0);
  k.line(sx(0), ya, sx(2.5), ya, { color: C.achse, width: 1 });
  // zweiter Schritt (blass)
  const a1 = scheitel(2);
  k.poly(curve(T2(a1), 0.55, 1.95), { color: C.gruen, width: 1.3, opacity: 0.45 });
  // erster Schritt
  k.poly(curve(T2(2), 0.6, 2.5), { color: C.gruen, width: 2 });
  k.poly(curve(f, 0, 2.5), { color: C.blau, width: 2.4 });
  // Punkte und Lote
  const x1 = scheitel(2);
  k.line(sx(2), ya, sx(2), sy(f(2)), { color: C.blass, width: 1, dash: "2 3" });
  k.line(sx(x1), ya, sx(x1), sy(T2(2)(x1)), { color: C.blass, width: 1, dash: "2 3" });
  k.dot(sx(2), sy(f(2)), { r: 3.5, color: C.blau });
  k.dot(sx(x1), sy(T2(2)(x1)), { r: 3.5, color: C.gruen });
  k.dot(sx(1), sy(f(1)), { r: 3, color: C.text, hollow: true });
  // Beschriftung der Stellen
  k.tex("x^{(0)}", sx(2), ya + 4, { anchor: "t", size: 13 });
  k.tex("x^{(1)}", sx(x1) + 2, ya - 4, { anchor: "bl", size: 13, bg: true });
  k.tex("x^*", sx(1), sy(f(1)) + 6, { anchor: "t", size: 13 });
  k.tex("\\cgreen{T_2}", sx(0.6) - 2, sy(T2(2)(0.6)) - 2, { anchor: "br", size: 14 });
  k.tex("\\cblue{f}", sx(2.45), sy(f(2.45)) + 2, { anchor: "tl", size: 14 });
  return k.svg();
}
