/**
 * Breites Bild zu S62, @satz:singulaerwertzerlegung: Formate von A = U Σ V^T
 * für eine hohe (m = 5, n = 3) und eine breite Matrix (m = 3, n = 5), beide
 * mit Rang r = 2 (alles frei gewählt). U grün, V^T blau, in Σ nur die
 * r Diagonaleinträge orange; die Blockgrenzen von Σ aus
 * @eq:singulaerwertzerlegung-2 gestrichelt. Stil wie 07-kq/figures/qr-formen.
 */
import { formen } from "./_formen.mjs";

export default async function ({ figure }) {
  const c = 15;
  const r = 2;
  const k = await figure({
    w: 620,
    h: 150,
    alt: "Zwei Formenschemata A gleich U Sigma V transponiert. Links eine hohe Matrix A mit 5 mal 3 Zellen: U ist 5 mal 5, Sigma 5 mal 3, V transponiert 3 mal 3. Rechts eine breite Matrix A mit 3 mal 5 Zellen: U ist 3 mal 3, Sigma 3 mal 5, V transponiert 5 mal 5. In Sigma sind jeweils nur die ersten zwei Diagonaleinträge besetzt; gestrichelte Linien trennen den 2 mal 2 Block ab.",
  });
  const { C } = k;
  const top = 46;

  const panel = (x0, m, n, head) => {
    let x = x0;
    const lab = (tex, cols, color) => k.tex(tex, x + (cols * c) / 2, top - 6, { anchor: "b", color, size: 16 });
    const dim = (tex, cols, rows) => k.tex(tex, x + (cols * c) / 2, top + rows * c + 6, { anchor: "t", color: C.achse, size: 13 });

    // A
    formen(k, x, top, m, n, c, () => "voll");
    lab("\\bA", n);
    dim("m \\times n", n, m);
    k.tex("=", x + n * c + 13, top + (m * c) / 2, { size: 18 });
    x += n * c + 26;

    // U
    formen(k, x, top, m, m, c, () => C.gruen, { tint: 0.35 });
    k.line(x + r * c, top - 3, x + r * c, top + m * c + 3, { color: C.text, width: 1.1, dash: "3 2" });
    lab("\\bU", m, C.gruen);
    dim("m \\times m", m, m);
    x += m * c + 7;

    // Σ
    formen(k, x, top, m, n, c, (i, j) => (i === j && i < r ? C.orange : "leer"), { tint: 0.75 });
    k.line(x + r * c, top - 3, x + r * c, top + m * c + 3, { color: C.text, width: 1.1, dash: "3 2" });
    k.line(x - 3, top + r * c, x + n * c + 3, top + r * c, { color: C.text, width: 1.1, dash: "3 2" });
    lab("\\bSigma", n, C.orange);
    dim("m \\times n", n, m);
    x += n * c + 7;

    // V^T
    formen(k, x, top, n, n, c, () => C.blau, { tint: 0.3 });
    k.line(x - 3, top + r * c, x + n * c + 3, top + r * c, { color: C.text, width: 1.1, dash: "3 2" });
    lab("\\bV^\\top", n, C.blau);
    dim("n \\times n", n, n);
    x += n * c;

    k.tex(head, (x0 + x) / 2, 4, { anchor: "t", size: 15 });
    return x;
  };

  const xEnd = panel(8, 5, 3, "m > n");
  panel(xEnd + 40, 3, 5, "m < n");
  return k.svg();
}
