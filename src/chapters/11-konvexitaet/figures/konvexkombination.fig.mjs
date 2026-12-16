/**
 * Randbild zu S111 (Einleitung, „zwei eng verwandte Ausprägungen"):
 * Linear-, Affin- und Konvexkombination zweier Punkte im R².
 * Die Lage von x, y ist frei gewählt (keine Zahl aus dem Text); λ = 0,35.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 190,
    alt: "Zwei Punkte x und y in der Ebene als Pfeile vom Nullpunkt. Die gestrichelte Gerade durch beide Punkte, die Strecke zwischen ihnen hervorgehoben, darauf ein Punkt λx + (1 − λ)y.",
  });
  const { C } = k;
  const sx = k.scale([-0.45, 4.2], [0, k.w]);
  const sy = k.scale([-0.45, 3.2], [k.h, 0]);
  const P = ([a, b]) => [sx(a), sy(b)];

  const x = [0.7, 2.25];
  const y = [3.1, 0.75];
  const lam = 0.35;
  const z = [lam * x[0] + (1 - lam) * y[0], lam * x[1] + (1 - lam) * y[1]];

  // ganze Ebene: beliebige Gewichte
  k.raw(`<rect x="0" y="0" width="${k.w}" height="${k.h}" fill="${C.flaeche}" opacity="0.6"/>`);
  k.tex("w_1,w_2\\ \\text{beliebig}", k.w - 6, 6, { anchor: "tr", color: C.achse, size: 14 });

  // Gerade durch x und y: Summe 1
  const dir = [y[0] - x[0], y[1] - x[1]];
  const a = P([x[0] - 1.0 * dir[0], x[1] - 1.0 * dir[1]]);
  const b = P([x[0] + 2.0 * dir[0], x[1] + 2.0 * dir[1]]);
  k.line(...a, ...b, { color: C.achse, width: 1.2, dash: "4 3" });
  k.tex("w_1+w_2=1", k.w - 6, k.h - 6, { anchor: "br", color: C.achse, size: 14 });

  // Ortsvektoren
  const O = P([0, 0]);
  k.arrow(...O, ...P(x), { color: C.blass, width: 1.2, head: 6 });
  k.arrow(...O, ...P(y), { color: C.blass, width: 1.2, head: 6 });
  k.dot(...O, { r: 2.5, color: C.achse });
  k.tex("\\bnull", O[0] - 4, O[1] + 3, { anchor: "tr", color: C.achse, size: 15 });

  // Strecke: zusätzlich w_i ≥ 0
  k.line(...P(x), ...P(y), { color: C.blau, width: 3.2 });
  k.dot(...P(x), { color: C.text });
  k.dot(...P(y), { color: C.text });
  k.tex("\\bx", P(x)[0] - 7, P(x)[1] - 3, { anchor: "br" });
  k.tex("\\by", P(y)[0] + 6, P(y)[1] - 4, { anchor: "bl" });

  k.dot(...P(z), { color: C.blau, r: 4 });
  k.tex("\\lambda\\bx+(1-\\lambda)\\by", P(z)[0] - 4, P(z)[1] + 9, { anchor: "tr", color: C.blau, size: 15, bg: true });
  const m = P([(x[0] + z[0]) / 2, (x[1] + z[1]) / 2]);
  k.tex("w_1,w_2\\ge 0", m[0] + 8, m[1] - 6, { anchor: "bl", color: C.blau, size: 14, bg: true });

  return k.svg();
}
