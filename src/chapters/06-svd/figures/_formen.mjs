/**
 * Kopie von 05-lgs/figures/_formen.mjs. Hilfe für die Matrix-Formenschemata in Kap. 6 (kein Abbildungsmodul), im
 * Stil von 07-kq/figures/qr-formen: besetzte Zellen grau getönt mit dunklerem
 * Raster, leere Zellen (Nullen) weiß mit hellem Raster, Rollenfarben als
 * Tönung auf Weiß.
 *
 * formen(k, x0, y0, rows, cols, c, kind): kind(i, j) liefert
 *   "leer"            Null, weiß
 *   "voll"            besetzt, grau
 *   eine Farbe C.*    besetzt, in dieser Farbe getönt
 * Zelllinien werden zu zwei Pfaden zusammengefasst (klein im SVG).
 * Rückgabe: { cx(j), cy(i), x1, y1 }.
 */
export function formen(k, x0, y0, rows, cols, c, kind, { tint = 0.3 } = {}) {
  const { C } = k;
  const K = [];
  for (let i = 0; i < rows; i++) {
    K.push([]);
    for (let j = 0; j < cols; j++) {
      const t = kind(i, j);
      K[i].push(t);
      if (t === "voll") k.rect(x0 + j * c, y0 + i * c, c, c, { color: "none", width: 0, fill: C.gitter });
      else if (t !== "leer") k.rect(x0 + j * c, y0 + i * c, c, c, { color: "none", width: 0, fill: t, opacity: tint });
    }
  }
  const full = (i, j) => i >= 0 && j >= 0 && i < rows && j < cols && K[i][j] !== "leer";
  const f = (v) => Math.round(v * 10) / 10;
  let dLight = "";
  let dDark = "";
  // waagerechte Kanten zwischen Zeile i-1 und i
  for (let i = 1; i < rows; i++)
    for (let j = 0; j < cols; j++) {
      const seg = `M${f(x0 + j * c)} ${f(y0 + i * c)}h${c}`;
      if (full(i - 1, j) || full(i, j)) dDark += seg;
      else dLight += seg;
    }
  for (let j = 1; j < cols; j++)
    for (let i = 0; i < rows; i++) {
      const seg = `M${f(x0 + j * c)} ${f(y0 + i * c)}v${c}`;
      if (full(i, j - 1) || full(i, j)) dDark += seg;
      else dLight += seg;
    }
  if (dLight) k.path(dLight, { color: C.gitter, width: 0.8 });
  if (dDark) k.path(dDark, { color: C.achse, width: 0.8 });
  k.rect(x0, y0, cols * c, rows * c, { color: C.text, width: 1.4 });
  return { cx: (j) => x0 + (j + 0.5) * c, cy: (i) => y0 + (i + 0.5) * c, x1: x0 + cols * c, y1: y0 + rows * c };
}
