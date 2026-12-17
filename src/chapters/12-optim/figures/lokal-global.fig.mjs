/**
 * Randbild zu S122 (vor @definition:lokales-und-globales-minimum):
 * f(x) = x³ − 3x auf X = [−3, 3]. Strikt lokales Minimum in x = 1, f(1) = −2;
 * globales Minimum am Rand, f(−3) = −18 (Zahlen im Text, Prüfskript FIG/f).
 */
export const f = (x) => x ** 3 - 3 * x;
export const X = [-3, 3];

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 200,
    alt: "Graph von f(x) = x³ − 3x über dem rot markierten Intervall von −3 bis 3. Eine kleine Mulde bei x = 1 ist ein lokales Minimum; der tiefste Punkt des ganzen Intervalls liegt aber am linken Rand bei x = −3.",
  });
  const { C } = k;
  const sx = k.scale([-3.3, 3.3], [0, k.w]);
  const sy = k.scale([-19, 19], [k.h - 4, 4]);
  const yA = sy(0);

  // zulässige Menge auf der Achse
  k.line(0, yA, k.w, yA, { color: C.achse, width: 1 });
  k.line(sx(X[0]), yA, sx(X[1]), yA, { color: C.rot, width: 3, cap: "butt" });
  for (const t of X) k.line(sx(t), yA - 5, sx(t), yA + 5, { color: C.rot, width: 2 });
  k.tex("\\cred{\\Xcal}", sx(2.2), yA + 6, { anchor: "t", size: 15 });

  // Graph nur über X
  const pts = [];
  for (let i = 0; i <= 120; i++) {
    const t = X[0] + ((X[1] - X[0]) * i) / 120;
    pts.push([sx(t), sy(f(t))]);
  }
  k.poly(pts, { color: C.text, width: 1.8 });
  k.tex("f", sx(2.05), sy(11), { anchor: "c", size: 15 });

  // lokales Minimum (blau), globales am Rand (grün)
  k.line(sx(1), yA, sx(1), sy(f(1)), { color: C.blass, width: 1, dash: "2 3" });
  k.dot(sx(1), sy(f(1)), { r: 3.8, color: C.blau });
  k.tex("\\text{lokal}", sx(1), sy(f(1)) + 7, { anchor: "t", color: C.blau, size: 14 });
  k.dot(sx(-3), sy(f(-3)), { r: 3.8, color: C.gruen });
  k.tex("\\text{global}", sx(-3) + 7, sy(f(-3)), { anchor: "l", color: C.gruen, size: 14 });
  k.tex("1", sx(1), yA - 5, { anchor: "b", color: C.achse, size: 13 });
  k.tex("-3", sx(-3) + 1, yA - 6, { anchor: "bl", color: C.achse, size: 13 });
  return k.svg();
}
