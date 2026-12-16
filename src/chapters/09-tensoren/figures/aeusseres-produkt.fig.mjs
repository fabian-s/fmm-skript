/**
 * Breites Bild zu S93, Beispiel „Äußeres Produkt zweier Vektoren":
 * links die Multiplikationstafel v wᵀ mit v = (1, 2)ᵀ und w = (−2, 3, −11)ᵀ,
 * rechts die drei Spalten als Pfeile in der Ebene, alle auf der Geraden durch v.
 * Zahlen aus dem Text; Prüfung: scripts/verify/FIG/d.mjs.
 */
import { grid, texNum } from "./_matrix.mjs";

export default async function ({ figure }) {
  const k = await figure({
    w: 470,
    h: 230,
    alt: "Links eine Tabelle: die Spalte v = (1, 2) links, die Zeile w transponiert = (−2, 3, −11) oben, innen die Produkte −2, 3, −11 und −4, 6, −22. Rechts die drei Spalten (−2, −4), (3, 6) und (−11, −22) als Pfeile vom Nullpunkt; alle liegen auf einer gestrichelten Geraden durch v.",
  });
  const { C } = k;
  const v = [1, 2];
  const w = [-2, 3, -11];
  const M = v.map((vi) => w.map((wj) => vi * wj));

  // --- Tafel ---
  const cell = 40;
  const x0 = 70;
  const y0 = 78;
  const g = grid(k, M, { x: x0, y: y0, cell, numbers: true, color: () => C.orange, size: 16 });
  // w^T oben, v links
  for (let j = 0; j < 3; j++) {
    k.rect(x0 + j * cell, y0 - cell - 8, cell, cell, { color: C.gruen, width: 1.2 });
    k.tex(texNum(w[j]), g.cx(j), y0 - cell / 2 - 8, { color: C.gruen });
  }
  for (let i = 0; i < 2; i++) {
    k.rect(x0 - cell - 8, y0 + i * cell, cell, cell, { color: C.blau, width: 1.2 });
    k.tex(texNum(v[i]), x0 - cell / 2 - 8, g.cy(i), { color: C.blau });
  }
  k.tex("\\cgreen{\\bw}^\\top", g.x1 + 8, y0 - cell / 2 - 8, { anchor: "l" });
  k.tex("\\cblue{\\bv}", x0 - cell - 14, g.cy(0) + cell / 2, { anchor: "r" });
  k.tex("\\text{Zeile } i = \\cblue{v_i}\\,\\cgreen{\\bw}^\\top", x0 - cell - 8, g.y1 + 14, { anchor: "tl", size: 14 });
  k.tex("\\text{Spalte } j = \\cgreen{w_j}\\,\\cblue{\\bv}", x0 - cell - 8, g.y1 + 36, { anchor: "tl", size: 14 });

  // --- Ebene, gleiche Skala in beiden Richtungen ---
  const s = 6;
  const ox = 395;
  const oy = 62;
  const P = ([a, b]) => [ox + s * a, oy - s * b];
  k.line(ox - 13 * s, oy, ox + 9 * s, oy, { color: C.achse, width: 0.9 });
  k.line(ox, oy + 27 * s, ox, oy - 6 * s, { color: C.achse, width: 0.9 });
  // Gerade durch v
  k.line(...P([-13.5, -27]), ...P([3, 6]), { color: C.blau, width: 1.1, dash: "4 3" });
  for (const j of [2, 0, 1]) {
    const col = [M[0][j], M[1][j]];
    k.arrow(ox, oy, ...P(col), { color: C.orange, width: 2, head: 8 });
  }
  k.arrow(ox, oy, ...P(v), { color: C.blau, width: 2.4, head: 7 });
  k.tex("\\cblue{\\bv}", P(v)[0] + 8, P(v)[1] + 2, { anchor: "l", size: 15 });
  const labs = ["(-2,-4)", "(3,6)", "(-11,-22)"];
  const off = [
    [8, 0, "l"],
    [8, 0, "l"],
    [8, 2, "l"],
  ];
  for (let j = 0; j < 3; j++) {
    const [px, py] = P([M[0][j], M[1][j]]);
    k.tex(labs[j] + "^\\top", px + off[j][0], py + off[j][1], { anchor: off[j][2], color: C.orange, size: 14, bg: true });
  }
  return k.svg();
}
