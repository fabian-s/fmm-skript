/**
 * Breites Bild zu S93, Beispiel „Kroneckerprodukt zweier kleiner Matrizen":
 * A ⊗_K B (6×6) als Raster mit 2×2 Blöcken der Größe 3×3; links und oben die
 * Indizes (i₁, j₁) bzw. (i₂, j₂): der des ersten Faktors läuft langsam, der des
 * zweiten schnell. Hervorgehoben a₂₂ b₃₁ = −5 in Zeile 6, Spalte 4.
 * Zahlen: scripts/verify/FIG/d.mjs.
 */
import { grid, kron } from "./_matrix.mjs";

export const A = [
  [1, 0],
  [2, 5],
];
export const B = [
  [3, 0, 0],
  [0, 2, 0],
  [-1, 0, -1],
];

export default async function ({ figure }) {
  const k = await figure({
    w: 440,
    h: 300,
    alt: "Die 6-mal-6-Matrix A Kronecker B als Raster, durch dicke Linien in vier 3-mal-3-Blöcke geteilt: 1 mal B, 0 mal B (leer), 2 mal B und 5 mal B. Links neben jeder Zeile die Indizes i1 und j1, über jeder Spalte i2 und j2. Der Eintrag −5 in Zeile 6, Spalte 4 ist umrandet und als a22 mal b31 beschriftet.",
  });
  const { C } = k;
  const D = kron(A, B);
  const cell = 32;
  const x0 = 62;
  const y0 = 74;
  const blockFill = (i, j) => (A[Math.floor(i / 3)][Math.floor(j / 3)] === 0 ? null : C.orange);
  const g = grid(k, D, {
    x: x0,
    y: y0,
    cell,
    numbers: true,
    skip: (i, j) => A[Math.floor(i / 3)][Math.floor(j / 3)] === 0,
    block: [3, 3],
    fill: blockFill,
    opacity: () => 0.1,
    size: 15,
  });

  // Zeilenindizes: i1 (langsam, blau), j1 (schnell, grün)
  for (let r = 0; r < 6; r++) {
    k.tex(`${(r % 3) + 1}`, x0 - 12, g.cy(r), { color: C.gruen, size: 14 });
  }
  for (let b = 0; b < 2; b++) {
    const ya = y0 + b * 3 * cell + 5;
    const yb = y0 + (b + 1) * 3 * cell - 5;
    k.line(x0 - 26, ya, x0 - 26, yb, { color: C.blau, width: 1.4 });
    k.tex(`${b + 1}`, x0 - 34, (ya + yb) / 2, { color: C.blau, size: 14, anchor: "r" });
  }
  k.tex("\\cblue{i_1}", x0 - 34, g.y1 + 8, { size: 14, anchor: "t" });
  k.tex("\\cgreen{j_1}", x0 - 12, g.y1 + 8, { size: 14, anchor: "t" });
  // Spaltenindizes: i2 (blau), j2 (grün)
  for (let c = 0; c < 6; c++) k.tex(`${(c % 3) + 1}`, g.cx(c), y0 - 12, { color: C.gruen, size: 14 });
  for (let b = 0; b < 2; b++) {
    const xa = x0 + b * 3 * cell + 5;
    const xb = x0 + (b + 1) * 3 * cell - 5;
    k.line(xa, y0 - 26, xb, y0 - 26, { color: C.blau, width: 1.4 });
    k.tex(`${b + 1}`, (xa + xb) / 2, y0 - 34, { color: C.blau, size: 14, anchor: "b" });
  }
  k.tex("\\cblue{i_2}", x0 - 10, y0 - 36, { size: 14, anchor: "r" });
  k.tex("\\cgreen{j_2}", x0 - 10, y0 - 12, { size: 14, anchor: "r" });

  // der leere Block 0 · B
  const lab = [
    ["\\cblue{1}\\cdot\\cgreen{\\bB}", "\\cblue{0}\\cdot\\cgreen{\\bB}"],
    ["\\cblue{2}\\cdot\\cgreen{\\bB}", "\\cblue{5}\\cdot\\cgreen{\\bB}"],
  ];
  for (let bi = 0; bi < 2; bi++)
    for (let bj = 0; bj < 2; bj++) {
      const yb = y0 + bi * 3 * cell;
      const xb = x0 + bj * 3 * cell;
      if (A[bi][bj] === 0) k.tex(lab[bi][bj], xb + 1.5 * cell, yb + 1.5 * cell, { size: 15 });
    }

  // der Eintrag −5: Zeile 6, Spalte 4
  const [r, c] = [5, 3];
  k.rect(x0 + c * cell + 1.5, y0 + r * cell + 1.5, cell - 3, cell - 3, { color: C.text, width: 2.4, rx: 3 });
  const tx = g.x1 + 22;
  const ty = y0 + 3.6 * cell;
  k.line(x0 + (c + 1) * cell - 1, g.cy(r), tx - 6, ty + 22, { color: C.text, width: 1.1 });
  k.tex("\\cblue{a_{2,2}}\\,\\cgreen{b_{3,1}} = \\cblue{5}\\cdot(\\cgreen{-1})", tx, ty, { anchor: "l", size: 15 });
  k.tex("\\text{Zeile } (\\cblue{2}-1)\\cdot 3+\\cgreen{3} = 6", tx, ty + 24, { anchor: "l", size: 14 });
  k.tex("\\text{Spalte } (\\cblue{2}-1)\\cdot 3+\\cgreen{1} = 4", tx, ty + 46, { anchor: "l", size: 14 });
  return k.svg();
}
