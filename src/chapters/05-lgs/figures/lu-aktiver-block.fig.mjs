/**
 * Breites Bild zu S53, Abschnitt „Komplexität": die Arbeitsmatrix (M | r)
 * vor Schritt k = 1, k = 3 und k = n − 1 für n = 6 (frei gewählt). Grau:
 * fertige Zeilen von U und die Pivotzeile, weiß: Nullen, rot: Pivot m_kk,
 * blau: die Einträge unter dem Pivot (sie liefern die Multiplikatoren l_ik
 * und werden zu Nullen), orange: der aktive Block (n−k) × (n−k) samt rechter
 * Seite, den Schritt k neu berechnet.
 */
import { formen } from "./_formen.mjs";

export default async function ({ figure }) {
  const n = 6;
  const c = 20;
  const k = await figure({
    w: 600,
    h: 206,
    alt: "Drei Stadien einer 6 mal 6 Arbeitsmatrix M mit rechter Seite r, vor Schritt k gleich 1, k gleich 3 und k gleich n minus 1. Jeweils ist das Pivot rot, die Spalte darunter blau, links davon stehen Nullen, oben die fertigen Zeilen. Der orange getönte aktive Block rechts unten samt rechter Seite schrumpft von 5 mal 5 über 3 mal 3 auf 1 mal 1.",
  });
  const { C } = k;
  const top = 50;
  const gap = 6; // Abstand Matrix | rechte Seite
  const pw = n * c + gap + c;
  const steps = [
    [1, "k = 1", "n-1"],
    [3, "k", "n-k"],
    [n - 1, "k = n-1", "1"],
  ];
  const dx = 212;
  const x0 = 26;

  steps.forEach(([kk, head, dim], p) => {
    const x = x0 + p * dx;
    const q = kk - 1; // Pivotindex, 0-basiert
    const kind = (i, j) => {
      if (i < q) return j >= i ? "voll" : "leer";
      if (j < q) return "leer";
      if (i === q && j === q) return C.rot;
      if (i === q) return "voll";
      if (j === q) return C.blau;
      return C.orange;
    };
    formen(k, x, top, n, n, c, kind, { tint: 0.4 });
    formen(k, x + n * c + gap, top, n, 1, c, (i) => (i <= q ? "voll" : C.orange), { tint: 0.4 });
    k.rect(x + q * c + 1, top + q * c + 1, c - 2, c - 2, { color: C.rot, width: 2, fill: C.rot, opacity: 0.6 });

    k.tex(head, x + pw / 2, 4, { anchor: "t", size: 15 });
    k.tex("\\bM", x + (n * c) / 2, top - 6, { anchor: "b", size: 15 });
    k.tex("\\br", x + n * c + gap + c / 2, top - 6, { anchor: "b", size: 15 });
    // Pivotzeile k links markieren
    k.tex("k", x - 6, top + q * c + c / 2, { anchor: "r", color: C.rot, size: 14 });

    // Maß des aktiven Blocks unten
    const yb = top + n * c + 8;
    const xa = x + (q + 1) * c;
    const xb = x + n * c;
    k.path(`M${xa} ${yb - 3}v3H${xb}v-3`, { color: C.orange, width: 1.3 });
    k.tex(dim, (xa + xb) / 2, yb + 5, { anchor: "t", color: C.orange, size: 14 });

    if (p < 2) k.arrow(x + pw + 12, top + (n * c) / 2, x + dx - 16, top + (n * c) / 2, { color: C.achse, width: 1.4, head: 7 });
  });

  return k.svg();
}
