/**
 * Breites Bild zu S64, @satz:summenform-der-svd: A (m × n, hier 5 × 4) als
 * Summe σ1 u1 v1^T + σ2 u2 v2^T + … + σr ur vr^T. Jeder Baustein: Spalte u_i
 * (grün) links, Zeile v_i^T (blau) oben, ihr Produkt ein volles Rechteck vom
 * Format von A. Die Tönung einer Zelle (a, b) ist |u_a v_b|, mit σ_i/σ1
 * abgeschwächt; A ist mit der Summe der drei gezeigten Bausteine getönt. Vektoren und Gewichte sind frei gewählt und nur Muster:
 * es geht um die Form, keine Zahl erscheint im Bild.
 */
import { formen } from "./_formen.mjs";

export default async function ({ figure }) {
  const m = 5;
  const n = 4;
  const c = 14;
  const k = await figure({
    w: 530,
    h: 156,
    alt: "Formenschema: Eine Matrix A mit 5 mal 4 Zellen ist gleich sigma 1 mal u1 v1 transponiert plus sigma 2 mal u2 v2 transponiert plus Pünktchen plus sigma r mal ur vr transponiert. Jeder Summand ist ein volles Rechteck vom Format von A, gebildet aus einer grünen Spalte links und einer blauen Zeile oben; seine Zellen sind umso dunkler, je größer das Produkt der Einträge ist, und die Summanden werden von links nach rechts blasser. Die Zellen von A sind so getönt wie die Summe der drei Bausteine.",
  });
  const { C } = k;
  const top = 44; // Oberkante der Blöcke
  const yc = top + (m * c) / 2;

  // Muster (frei gewählt)
  const U = [
    [0.9, 0.6, 0.3, 0.5, 0.2],
    [0.2, 0.7, 0.9, 0.1, 0.5],
    [0.6, 0.1, 0.4, 0.9, 0.7],
  ];
  const V = [
    [0.8, 0.5, 0.9, 0.3],
    [0.3, 0.9, 0.2, 0.7],
    [0.6, 0.2, 0.5, 0.9],
  ];
  const w = [1, 0.62, 0.32]; // σ_i / σ_1, fallend

  // A selbst: Tönung = Summe der drei gezeigten Bausteine (auf das Maximum
  // normiert), damit A sichtbar die Summe der Bilder rechts ist
  const S = (a, b) => w.reduce((s, wi, i) => s + wi * U[i][a] * V[i][b], 0);
  let Smax = 0;
  for (let a = 0; a < m; a++) for (let b = 0; b < n; b++) Smax = Math.max(Smax, S(a, b));
  let x = 8;
  for (let a = 0; a < m; a++)
    for (let b = 0; b < n; b++)
      k.rect(x + b * c, top + a * c, c, c, { color: "none", width: 0, fill: C.achse, opacity: 0.06 + 0.94 * (S(a, b) / Smax) });
  formen(k, x, top, m, n, c, () => "leer");
  k.tex("\\bA", x + (n * c) / 2, top - 22, { anchor: "b" });
  k.tex("m \\times n", x + (n * c) / 2, top + m * c + 6, { anchor: "t", color: C.achse, size: 13 });
  x += n * c + 16;
  k.tex("=", x, yc, { size: 18 });
  x += 16;

  const term = (i, sig, uLab, vLab) => {
    k.tex(sig, x, yc, { anchor: "l", color: C.orange, size: 16 });
    x += 26;
    // Spalte u_i
    const ui = U[i];
    for (let a = 0; a < m; a++) k.rect(x, top + a * c, c, c, { color: "none", width: 0, fill: C.gruen, opacity: 0.15 + 0.6 * ui[a] });
    formen(k, x, top, m, 1, c, () => "leer");
    k.tex(uLab, x + c / 2, top + m * c + 6, { anchor: "t", color: C.gruen, size: 14 });
    const bx = x + c + 4;
    // Zeile v_i^T
    const vi = V[i];
    for (let b = 0; b < n; b++) k.rect(bx + b * c, top - c - 4, c, c, { color: "none", width: 0, fill: C.blau, opacity: 0.15 + 0.6 * vi[b] });
    formen(k, bx, top - c - 4, 1, n, c, () => "leer");
    k.tex(vLab, bx + n * c + 4, top - c / 2 - 4, { anchor: "l", color: C.blau, size: 14 });
    // Produkt: volles Rechteck, Rang 1
    for (let a = 0; a < m; a++)
      for (let b = 0; b < n; b++)
        k.rect(bx + b * c, top + a * c, c, c, { color: "none", width: 0, fill: C.achse, opacity: 0.06 + 0.94 * w[i] * ui[a] * vi[b] });
    formen(k, bx, top, m, n, c, () => "leer");
    if (i === 0) k.tex("\\text{Rang } 1", bx + (n * c) / 2, top + m * c + 6, { anchor: "t", color: C.achse, size: 13 });
    x = bx + n * c;
  };

  term(0, "\\sigma_1", "\\bu_1", "\\bv_1^\\top");
  x += 16;
  k.tex("+", x, yc, { size: 18 });
  x += 14;
  term(1, "\\sigma_2", "\\bu_2", "\\bv_2^\\top");
  x += 14;
  k.tex("+ \\cdots +", x, yc, { anchor: "l", size: 18 });
  x += 62;
  term(2, "\\sigma_r", "\\bu_r", "\\bv_r^\\top");

  return k.svg();
}
