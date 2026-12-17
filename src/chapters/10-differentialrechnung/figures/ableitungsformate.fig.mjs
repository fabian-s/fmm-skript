/**
 * Breites Bild zu S102, „Fahrplan durch die Spezialfälle": die Tabelle
 * Eingabe × Ausgabe, in jeder Zelle die Gestalt des Ableitungsobjekts als
 * Raster. Gezeichnet mit m = 2 und n = 3 (Vektoren), Y als 2×3, X als 3×2
 * (frei gewählt; die Beschriftungen nennen die allgemeinen Formate).
 * Prüfung: scripts/verify/FIG/e.mjs.
 */
export const FORMATE = {
  // [Zeile (Eingabe), Spalte (Ausgabe)] -> [Zeilen, Spalten] des Ableitungsobjekts
  "x,y": [1, 1],
  "x,vy": [2, 1],
  "x,mY": [2, 3],
  "vx,y": [1, 3],
  "vx,vy": [2, 3],
  "mX,y": [3, 2],
};

export default async function ({ figure }) {
  const k = await figure({
    w: 600,
    h: 300,
    alt: "Tabelle mit drei Zeilen für Skalar, Vektor und Matrix als Eingabe und drei Spalten für Skalar, Vektor und Matrix als Ausgabe. In sechs Zellen ein oranges Kästchenraster: eine Zahl, eine Spalte, eine Matrix wie Y, eine Zeile (der Gradient), eine Matrix mit m Zeilen und n Spalten (die Jacobimatrix) und eine Matrix wie X. Die drei Zellen unten rechts sind gestrichelt und leer: dort bräuchte es einen Tensor.",
  });
  const { C } = k;
  const x0 = 128; // Beginn der Spalten
  const cw = 157; // Spaltenbreite
  const y0 = 40; // Beginn der Zeilen
  const rh = 86; // Zeilenhöhe
  const cell = 13;

  // Kopfzeile und -spalte
  const cols = ["\\text{Skalar } y", "\\text{Vektor } \\by \\in \\R^m", "\\text{Matrix } \\bY"];
  const rows = ["\\text{Skalar } x", "\\text{Vektor } \\bx \\in \\R^n", "\\text{Matrix } \\bX"];
  cols.forEach((s, j) => k.tex(s, x0 + (j + 0.5) * cw, y0 / 2 + 2, { size: 15 }));
  rows.forEach((s, i) => k.tex(s, 6, y0 + (i + 0.5) * rh, { anchor: "l", size: 15 }));
  k.tex("\\text{Ausgabe} \\rightarrow", x0 - 6, 10, { anchor: "r", size: 13, color: C.achse });
  k.tex("\\text{Eingabe} \\downarrow", 6, 30, { anchor: "l", size: 13, color: C.achse });
  for (let j = 0; j <= 3; j++) k.line(x0 + j * cw, y0 - 6, x0 + j * cw, y0 + 3 * rh, { color: C.gitter, width: 1 });
  for (let i = 0; i <= 3; i++) k.line(4, y0 + i * rh, x0 + 3 * cw, y0 + i * rh, { color: C.gitter, width: 1 });

  const lab = {
    "x,y": "\\text{Zahl}",
    "x,vy": "m \\times 1",
    "x,mY": "\\text{wie } \\bY",
    "vx,y": "\\text{Gradient } 1 \\times n",
    "vx,vy": "\\text{Jacobi } m \\times n",
    "mX,y": "\\text{wie } \\bX",
  };
  const rk = ["x", "vx", "mX"];
  const ck = ["y", "vy", "mY"];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const key = `${rk[i]},${ck[j]}`;
      const cx = x0 + (j + 0.5) * cw;
      const top = y0 + i * rh;
      const fm = FORMATE[key];
      if (!fm) {
        k.rect(x0 + j * cw + 14, top + 12, cw - 28, rh - 24, { color: C.blass, width: 1, dash: "4 3", rx: 4 });
        continue;
      }
      const [r, c] = fm;
      const gx = cx - (c * cell) / 2;
      const gy = top + 8 + (3 * cell - r * cell) / 2;
      k.rect(gx, gy, c * cell, r * cell, { color: "none", width: 0, fill: C.orange, opacity: 0.25 });
      for (let a = 1; a < r; a++) k.line(gx, gy + a * cell, gx + c * cell, gy + a * cell, { color: C.orange, width: 0.8, cap: "butt" });
      for (let b = 1; b < c; b++) k.line(gx + b * cell, gy, gx + b * cell, gy + r * cell, { color: C.orange, width: 0.8, cap: "butt" });
      k.rect(gx, gy, c * cell, r * cell, { color: C.orange, width: 1.6 });
      k.tex(lab[key], cx, top + rh - 10, { anchor: "b", size: 13 });
    }
  return k.svg();
}
