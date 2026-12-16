/**
 * Hilfen für die Matrixschemata in Kap. 9 (kein Abbildungsmodul).
 *
 * grid(k, M, { x, y, cell, ... }) zeichnet die Matrix M (Array von Zeilen)
 * als Raster mit linker oberer Ecke (x, y). Optionen:
 *   numbers  Einträge als Zahlen schreiben (Nullen als blasser Punkt)
 *   skip     (i, j, v) → true: Zelle ohne Zahl/Punkt lassen
 *   fill     (i, j, v) → Farbe oder null: Zellfüllung
 *   opacity  (i, j, v) → Deckkraft der Füllung (Standard 1)
 *   block    [p, q]: dickere Linien nach je p Zeilen und q Spalten
 *   color    (i, j, v) → Farbe der Zahl
 * Rückgabe: { cx(j), cy(i), x1, y1 } (Zellmitten und rechte/untere Kante).
 */
export const texNum = (v) => (v < 0 ? `-${Math.abs(v)}` : `${v}`);

export function grid(k, M, { x, y, cell, numbers = false, skip, fill, opacity, block, color, size = 14 }) {
  const { C } = k;
  const m = M.length;
  const n = M[0].length;
  const cx = (j) => x + (j + 0.5) * cell;
  const cy = (i) => y + (i + 0.5) * cell;
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) {
      const f = fill?.(i, j, M[i][j]);
      if (f) k.rect(x + j * cell, y + i * cell, cell, cell, { color: "none", width: 0, fill: f, opacity: opacity?.(i, j, M[i][j]) });
    }
  // dünne Zelllinien
  for (let i = 0; i <= m; i++) k.line(x, y + i * cell, x + n * cell, y + i * cell, { color: C.gitter, width: 0.8, cap: "butt" });
  for (let j = 0; j <= n; j++) k.line(x + j * cell, y, x + j * cell, y + m * cell, { color: C.gitter, width: 0.8, cap: "butt" });
  // Blockgrenzen
  if (block) {
    const [p, q] = block;
    for (let i = p; i < m; i += p) k.line(x, y + i * cell, x + n * cell, y + i * cell, { color: C.text, width: 1.6, cap: "butt" });
    for (let j = q; j < n; j += q) k.line(x + j * cell, y, x + j * cell, y + m * cell, { color: C.text, width: 1.6, cap: "butt" });
  }
  k.rect(x, y, n * cell, m * cell, { color: C.text, width: 1.4 });
  if (numbers)
    for (let i = 0; i < m; i++)
      for (let j = 0; j < n; j++) {
        const v = M[i][j];
        if (skip?.(i, j, v)) continue;
        if (v === 0) k.dot(cx(j), cy(i), { r: 1.6, color: C.blass });
        else k.tex(texNum(v), cx(j), cy(i), { size, color: color?.(i, j, v) ?? C.text });
      }
  return { cx, cy, x1: x + n * cell, y1: y + m * cell };
}

/** Kroneckerprodukt (für die Bilder und das Prüfskript) */
export function kron(A, B) {
  const [m, n, p, q] = [A.length, A[0].length, B.length, B[0].length];
  return Array.from({ length: m * p }, (_, r) =>
    Array.from({ length: n * q }, (_, c) => A[Math.floor(r / p)][Math.floor(c / q)] * B[r % p][c % q] + 0)
  );
}

export const eye = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
