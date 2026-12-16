/**
 * Breites Bild zu S93, Beispiele „S ⊗_K I_n verteilt die Einträge" und
 * „I_n ⊗_K S ist blockdiagonal": oben der Textfall p = n = 2 mit
 * S = (1 2; 3 4) als Zahlen, darunter das Muster für p = n = 3 (frei gewählt).
 * Hervorgehoben (orange) jeweils die Zellen, in denen s₁₂ steht.
 * Zahlen: scripts/verify/FIG/d.mjs.
 */
import { grid, kron, eye } from "./_matrix.mjs";

export const S = [
  [1, 2],
  [3, 4],
];

export default async function ({ figure }) {
  const k = await figure({
    w: 440,
    h: 336,
    alt: "Zwei Spalten. Links S Kronecker I: oben die 4-mal-4-Matrix mit den Zeilen 1 0 2 0, 0 1 0 2, 3 0 4 0, 0 3 0 4, darunter das Muster für drei mal drei, in jedem Block eine Diagonale. Rechts I Kronecker S: die Blockdiagonalmatrix mit zwei bzw. drei Kopien von S auf der Diagonalen. In allen vier Rastern sind die Zellen des Eintrags s12 orange.",
  });
  const { C } = k;
  // Index (Zeile, Spalte) von s im Produkt: welches s_ij steht in Zelle (r, c)?
  const srcSI = (p, n) => (r, c) => [Math.floor(r / n), Math.floor(c / n), r % n === c % n]; // S ⊗ I_n
  const srcIS = (p, n) => (r, c) => [r % p, c % p, Math.floor(r / p) === Math.floor(c / p)]; // I_n ⊗ S
  const panel = (M, src, x, y, cell, numbers, bl) => {
    const fill = (i, j) => {
      const [a, b, on] = src(i, j);
      if (!on) return null;
      return a === 0 && b === 1 ? C.orange : C.flaeche;
    };
    return grid(k, M, { x, y, cell, numbers, fill, block: bl, size: 15 });
  };

  const colX = [20, 300];
  const cellA = 30;
  const cellB = 13;
  const yA = 34;
  const yB = 178;
  const S3 = [
    [1, 2, 3],
    [2, 4, 5],
    [3, 5, 6],
  ];
  const specs = [
    {
      title: "\\cblue{\\bS}\\kron\\cgreen{\\bI_n}",
      A: kron(S, eye(2)),
      B: kron(S3, eye(3)),
      src: srcSI,
      sort: "\\text{sortiert nach Messung}",
    },
    {
      title: "\\cgreen{\\bI_n}\\kron\\cblue{\\bS}",
      A: kron(eye(2), S),
      B: kron(eye(3), S3),
      src: srcIS,
      sort: "\\text{sortiert nach Person}",
    },
  ];
  specs.forEach((sp, c) => {
    const x = colX[c];
    k.tex(sp.title, x, 14, { anchor: "l", size: 16 });
    panel(sp.A, sp.src(2, 2), x, yA, cellA, true, [2, 2]);
    panel(sp.B, sp.src(3, 3), x, yB, cellB, false, [3, 3]);
    k.tex(sp.sort, x, yB + 9 * cellB + 12, { anchor: "tl", size: 14 });
  });
  const mid = (colX[0] + 4 * cellA + colX[1]) / 2;
  k.tex("p = n = 2", mid, yA + 2 * cellA, { size: 14, color: C.achse });
  k.tex("p = n = 3", mid, yB + 4.5 * cellB, { size: 14, color: C.achse });
  // Legende: orange = die Zellen mit s_12
  k.rect(mid - 34, 8, 12, 12, { color: "none", width: 0, fill: C.orange });
  k.tex("= \\cblue{s_{12}}", mid - 16, 14, { anchor: "l", size: 15 });
  return k.svg();
}
