/**
 * Randbild zu S114, Absatz vor dem Satz „Konvexe Funktionen von Vektoren zu
 * Skalaren": die Tangente an f(x) = x² in x liegt nirgends über dem Graphen;
 * an einer zweiten Stelle y ist die Lücke (y − x)². x = 1 und y = 2,5 frei
 * gewählt; Prüfung: scripts/verify/FIG/d.mjs.
 */
export const X = 1;
export const Y = 2.5;

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 200,
    alt: "Die Parabel f(x) = x² und ihre Tangente im Punkt x (orange). Die Tangente liegt überall unter der Parabel. An einer zweiten Stelle y ist der senkrechte Abstand zwischen Tangente und Parabel markiert und mit (y − x)² beschriftet.",
  });
  const { C } = k;
  const f = (t) => t * t;
  const tan = (t) => f(X) + 2 * X * (t - X);
  const sx = k.scale([-1.1, 3.7], [0, k.w]);
  const sy = k.scale([-1.6, 7.2], [k.h - 22, 0]);
  const yAx = sy(-1.6) + 1;
  k.line(0, yAx, k.w, yAx, { color: C.achse, width: 1 });

  // Graph (bis an den oberen Rand)
  const pts = [];
  for (let i = 0; i <= 120; i++) {
    const t = -1.1 + (4.8 * i) / 120;
    if (f(t) <= 7.2) pts.push([sx(t), sy(f(t))]);
  }
  k.poly(pts, { color: C.blau, width: 2.2 });
  k.tex("f", sx(-0.9), sy(f(-0.9)) - 6, { anchor: "b", color: C.blau, size: 15 });

  // Tangente in x
  const t0 = -0.15;
  const t1 = 3.7;
  k.line(sx(t0), sy(tan(t0)), sx(t1), sy(tan(t1)), { color: C.orange, width: 2 });

  // Stellen x und y
  for (const [t, lab] of [
    [X, "\\corange{x}"],
    [Y, "y"],
  ]) {
    k.line(sx(t), yAx, sx(t), sy(f(t)), { color: C.blass, width: 1, dash: "2 3" });
    k.tex(lab, sx(t), yAx + 5, { anchor: "t", size: 15 });
  }
  k.dot(sx(X), sy(f(X)), { color: C.orange, r: 4 });

  // die Lücke an der Stelle y
  k.dot(sx(Y), sy(f(Y)), { color: C.blau, r: 3.5 });
  k.dot(sx(Y), sy(tan(Y)), { color: C.orange, r: 3.5 });
  k.line(sx(Y), sy(f(Y)) + 4, sx(Y), sy(tan(Y)) - 4, { color: C.text, width: 1.6 });
  k.tex("(y - x)^2", sx(Y) + 6, (sy(f(Y)) + sy(tan(Y))) / 2, { anchor: "l", size: 14, bg: true });
  k.tex("\\text{Tangente}", sx(1.45), sy(tan(1.45)) + 10, { anchor: "tl", color: C.orange, size: 14 });
  return k.svg();
}
