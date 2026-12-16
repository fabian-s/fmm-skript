/**
 * Randbild zu S112, Beispiel „Ein Dreieck als Schnitt dreier Halbräume":
 * die Randgeraden von X₁ = {x + y ≤ 1}, X₂ = {x ≥ 0}, X₃ = {y ≥ 0}, je ein
 * getönter Streifen auf der zulässigen Seite, der Schnitt als Dreieck mit den
 * Ecken (0,0), (1,0), (0,1). Für X₂ der Normalenvektor a = (−1, 0)ᵀ, der aus der
 * Menge hinauszeigt. Zahlen aus dem Text.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 210,
    alt: "Koordinatenebene mit drei Geraden: x + y = 1, die y-Achse x = 0 und die x-Achse y = 0. Neben jeder Geraden ein schmaler getönter Streifen auf der Seite der Halbebene. Das Dreieck mit den Ecken (0,0), (1,0) und (0,1) ist dunkler getönt. An der Geraden x = 0 zeigt ein Pfeil a = (−1, 0) nach links aus der Menge hinaus.",
  });
  const { C } = k;
  const sx = k.scale([-0.62, 1.55], [0, k.w]);
  const sy = k.scale([-0.42, 1.42], [k.h, 0]);
  const P = ([a, b]) => [sx(a), sy(b)];
  const band = 0.16;
  const strip = (pts) => k.poly(pts.map(P), { color: "none", width: 0, fill: C.blau, opacity: 0.16, close: true });
  // Streifen auf der zulässigen Seite
  strip([
    [-0.62 + 0.0, 1.62],
    [1.62, -0.62],
    [1.62 - band * 1.414, -0.62],
    [-0.62, 1.62 - band * 1.414],
  ]); // x + y ≤ 1
  strip([
    [0, -0.42],
    [band, -0.42],
    [band, 1.42],
    [0, 1.42],
  ]); // x ≥ 0
  strip([
    [-0.62, 0],
    [1.55, 0],
    [1.55, band],
    [-0.62, band],
  ]); // y ≥ 0
  // Schnitt
  const tri = [
    [0, 0],
    [1, 0],
    [0, 1],
  ];
  k.poly(tri.map(P), { color: "none", width: 0, fill: C.grund, close: true });
  k.poly(tri.map(P), { color: "none", width: 0, fill: C.blau, opacity: 0.5, close: true });
  // Randgeraden
  k.line(...P([-0.42, 1.42]), ...P([1.42, -0.42]), { color: C.blau, width: 1.5 });
  k.line(...P([0, -0.42]), ...P([0, 1.42]), { color: C.blau, width: 1.5 });
  k.line(...P([-0.62, 0]), ...P([1.55, 0]), { color: C.blau, width: 1.5 });
  k.tex("\\cblue{\\Xcal_1}", ...P([1.12, -0.3]), { anchor: "l", size: 15 }); // zulässige Seite: x + y ≤ 1
  k.tex("\\cblue{\\Xcal_2}", ...P([0.06, 1.3]), { anchor: "l", size: 15 });
  k.tex("\\cblue{\\Xcal_3}", ...P([1.36, 0.08]), { anchor: "b", size: 15 });
  // Normalenvektor von X2
  k.arrow(...P([0, 0.62]), ...P([-0.42, 0.62]), { color: C.text, width: 1.6, head: 7 });
  k.tex("\\ba", ...P([-0.24, 0.7]), { anchor: "b", size: 15 });
  // Ecken
  const labs = [
    ["(0,0)", "tr", [-5, 4]],
    ["(1,0)", "t", [0, 6]],
    ["(0,1)", "r", [-6, 0]],
  ];
  tri.forEach((c, i) => {
    const [px, py] = P(c);
    k.dot(px, py, { color: C.orange, r: 4 });
    k.tex(labs[i][0], px + labs[i][2][0], py + labs[i][2][1], { anchor: labs[i][1], size: 14, color: C.orange, bg: true });
  });
  return k.svg();
}
