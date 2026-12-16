/**
 * Randbild zu S111 (Einleitung): Die Sehne einer konvexen Funktion liegt über
 * dem Graphen; für die lineare (affine) Funktion durch dieselben Endpunkte
 * gilt Gleichheit. f(t) = 0,28 (t − 1,2)² + 0,5 frei gewählt, λ = 0,35.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 185,
    alt: "Graph einer konvexen Funktion f und die Gerade durch zwei ihrer Graphpunkte über x und y. An der Stelle λx + (1 − λ)y liegt der Funktionswert unter der Geraden.",
  });
  const { C } = k;
  const f = (t) => 0.28 * (t - 1.2) ** 2 + 0.5;
  const sx = k.scale([-0.2, 3.4], [0, k.w]);
  const sy = k.scale([0.05, 2.0], [k.h - 22, 0]);
  const x = 0.35;
  const y = 2.95;
  const lam = 0.35;
  const z = lam * x + (1 - lam) * y;
  const ell = (t) => f(x) + ((f(y) - f(x)) / (y - x)) * (t - x);

  // t-Achse
  const yAx = sy(0.05) - 1;
  k.line(0, yAx, k.w, yAx, { color: C.achse, width: 1 });

  // Graph von f
  const pts = [];
  for (let i = 0; i <= 120; i++) {
    const t = -0.2 + (3.6 * i) / 120;
    pts.push([sx(t), sy(f(t))]);
  }
  k.poly(pts, { color: C.blau, width: 2.2 });
  k.tex("f\\ \\text{konvex}", sx(1.2), sy(f(1.2)) + 6, { anchor: "t", color: C.blau, size: 14 });

  // lineare Funktion durch die Endpunkte = Sehne
  k.line(sx(-0.2), sy(ell(-0.2)), sx(3.4), sy(ell(3.4)), { color: C.orange, width: 1.2, dash: "4 3" });
  k.line(sx(x), sy(f(x)), sx(y), sy(f(y)), { color: C.orange, width: 2.4 });
  k.tex("\\ell", sx(1.15), sy(ell(1.15)) - 7, { anchor: "br", color: C.orange, size: 14 });

  // Stellen x, z, y auf der Achse
  for (const [t, lab] of [
    [x, "\\bx"],
    [y, "\\by"],
  ]) {
    k.line(sx(t), yAx, sx(t), sy(f(t)), { color: C.blass, width: 1, dash: "2 3" });
    k.tex(lab, sx(t), yAx + 5, { anchor: "t", size: 15 });
    k.dot(sx(t), sy(f(t)), { r: 3, color: C.text });
  }
  k.line(sx(z), yAx, sx(z), sy(ell(z)), { color: C.blass, width: 1, dash: "2 3" });
  k.tex("\\lambda\\bx+(1-\\lambda)\\by", sx(z), yAx + 5, { anchor: "t", size: 14 });

  // die Lücke: Sehne über Graph
  k.dot(sx(z), sy(ell(z)), { r: 3.5, color: C.orange });
  k.dot(sx(z), sy(f(z)), { r: 3.5, color: C.blau });
  k.line(sx(z), sy(ell(z)) + 4, sx(z), sy(f(z)) - 4, { color: C.text, width: 1.6 });
  k.tex("f \\le \\ell", sx(z) - 6, (sy(ell(z)) + sy(f(z))) / 2 + 2, { anchor: "r", size: 15 });

  return k.svg();
}
