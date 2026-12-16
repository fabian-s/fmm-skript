/**
 * Breites Bild zu S74, @definition:qr-zerlegung: Formen von A (m × n),
 * Q (m × m) und (R; 0) für m = 5, n = 3 (frei gewählt). Belegte Einträge
 * getönt, Nullen leer; die letzten m − n Spalten von Q und der Nullblock
 * orange: im Produkt treffen sie nur aufeinander.
 */
export default async function ({ figure }) {
  const m = 5;
  const n = 3;
  const c = 20; // Zellgröße
  const k = await figure({
    w: 340,
    h: 160,
    alt: "Matrixschema der QR-Zerlegung: ein hohes Rechteck A aus 5 mal 3 Zellen ist gleich einem Quadrat Q aus 5 mal 5 Zellen mal einem Block aus einer oberen Dreiecksmatrix R mit 3 mal 3 Zellen über einem Nullblock aus 2 mal 3 Zellen. Die letzten zwei Spalten von Q und der Nullblock sind orange getönt.",
  });
  const { C } = k;
  const top = 30;

  // Raster: full(i, j) → "voll" | "blass" | "leer"
  const grid = (x0, y0, rows, cols, kind) => {
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++) {
        const t = kind(i, j);
        k.rect(x0 + j * c, y0 + i * c, c, c, {
          color: t === "leer" ? C.gitter : C.achse,
          width: 0.8,
          fill: t === "voll" ? C.gitter : C.grund,
        });
        if (t === "blass") k.rect(x0 + j * c, y0 + i * c, c, c, { color: "none", fill: C.orange, opacity: 0.3 });
      }
    k.rect(x0, y0, cols * c, rows * c, { color: C.text, width: 1.4 });
  };

  // A
  const xA = 20;
  grid(xA, top, m, n, () => "voll");
  k.tex("\\bA", xA + (n * c) / 2, top - 8, { anchor: "b" });
  k.tex("m \\times n", xA + (n * c) / 2, top + m * c + 8, { anchor: "t", color: C.achse, size: 14 });

  k.tex("=", xA + n * c + 22, top + (m * c) / 2, { size: 20 });

  // Q
  const xQ = xA + n * c + 44;
  grid(xQ, top, m, m, (i, j) => (j < n ? "voll" : "blass"));
  k.line(xQ + n * c, top - 4, xQ + n * c, top + m * c + 4, { color: C.text, width: 1.2, dash: "3 2" });
  k.tex("\\bQ", xQ + (m * c) / 2, top - 8, { anchor: "b" });
  k.tex("n", xQ + (n * c) / 2, top + m * c + 8, { anchor: "t", color: C.achse, size: 14 });
  k.tex("m-n", xQ + n * c + ((m - n) * c) / 2, top + m * c + 8, { anchor: "t", color: C.orange, size: 14 });

  // (R; 0)
  const xR = xQ + m * c + 16;
  grid(xR, top, m, n, (i, j) => (i >= n ? "blass" : j >= i ? "voll" : "leer"));
  k.line(xR - 4, top + n * c, xR + n * c + 4, top + n * c, { color: C.text, width: 1.2, dash: "3 2" });
  for (let i = 0; i < n; i++)
    for (let j = 0; j < i; j++) k.tex("0", xR + j * c + c / 2, top + i * c + c / 2, { color: C.blass, size: 12 });
  k.tex("\\bR", xR + n * c + 8, top + (n * c) / 2 - 8, { anchor: "l" });
  k.tex("n \\times n", xR + n * c + 8, top + (n * c) / 2 + 10, { anchor: "l", color: C.achse, size: 12 });
  k.tex("\\bnull", xR + n * c + 8, top + n * c + ((m - n) * c) / 2, { anchor: "l", color: C.orange });

  return k.svg();
}
