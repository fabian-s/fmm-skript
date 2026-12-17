/**
 * Breites Bild zu S135, Beispiel „Drei Punkte, zwei Interpolanten".
 * Links der natürliche Spline s und die Parabel p = −x² + 2x durch
 * (0,0), (1,1), (2,0). Rechts die Integranden (s'')² = 9x² bzw. 9(2−x)² und
 * (p'')² = 4; ihre Flächen sind J(s) = 6 und J(p) = 8.
 * Zahlen: scripts/verify/FIG/g.mjs.
 */
import { kurve } from "./_approx.mjs";

export const s = (x) => (x <= 1 ? 1.5 * x - 0.5 * x ** 3 : 1.5 * (2 - x) - 0.5 * (2 - x) ** 3);
export const p = (x) => -x * x + 2 * x;
export const s2q = (x) => (x <= 1 ? 9 * x * x : 9 * (2 - x) ** 2);

export default async function ({ figure }) {
  const k = await figure({
    w: 560,
    h: 200,
    alt: "Links zwei fast deckungsgleiche Bögen durch die Punkte (0,0), (1,1), (2,0): der Spline s in Grün und die Parabel p in Rot. Rechts die quadrierten zweiten Ableitungen über [0, 2]: für p eine waagerechte Linie in Höhe 4, für s zwei Parabeläste, die bei x = 1 bis 9 ansteigen und an den Rändern 0 sind. Die Fläche unter der grünen Kurve ist 6, unter der roten 8.",
  });
  const { C } = k;
  const achsen = (sx, sy, [x0, x1], [y0, y1]) => {
    k.line(sx(x0), sy(0), sx(x1), sy(0), { color: C.achse, width: 1 });
    k.line(sx(0), sy(y0), sx(0), sy(y1), { color: C.achse, width: 1 });
    for (const t of [1, 2]) {
      k.line(sx(t), sy(0), sx(t), sy(0) + 4, { color: C.achse, width: 1 });
      k.tex(String(t), sx(t), sy(0) + 6, { anchor: "t", size: 13, color: C.achse });
    }
  };

  /* ---- links: die beiden Interpolanten ---- */
  {
    const sx = k.scale([-0.1, 2.15], [24, 250]);
    const sy = k.scale([-0.08, 1.25], [k.h - 24, 12]);
    achsen(sx, sy, [-0.1, 2.15], [-0.08, 1.25]);
    k.line(sx(0) - 4, sy(1), sx(0), sy(1), { color: C.achse, width: 1 });
    k.tex("1", sx(0) - 7, sy(1), { anchor: "r", size: 13, color: C.achse });
    k.poly(kurve(p, 0, 2, sx, sy), { color: C.rot, width: 2.2 });
    k.poly(kurve(s, 0, 2, sx, sy), { color: C.gruen, width: 2.2 });
    for (const [x, y] of [
      [0, 0],
      [1, 1],
      [2, 0],
    ])
      k.dot(sx(x), sy(y), { r: 4, color: C.blau });
    k.tex("\\cred{p}", sx(0.25) - 6, sy(p(0.25)) - 2, { anchor: "br", size: 16 });
    k.tex("\\cgreen{s}", sx(0.6) + 8, sy(s(0.6)) + 8, { anchor: "tl", size: 16 });
  }

  /* ---- rechts: (f'')² und die Flächen ---- */
  {
    const sx = k.scale([-0.1, 2.15], [318, k.w - 10]);
    const sy = k.scale([0, 9.6], [k.h - 24, 12]);
    const pts = kurve(s2q, 0, 2, sx, sy, 120);
    k.poly([[sx(0), sy(0)], [sx(0), sy(4)], [sx(2), sy(4)], [sx(2), sy(0)]], { color: "none", fill: C.rot, opacity: 0.13, close: true });
    k.poly([...pts, [sx(2), sy(0)], [sx(0), sy(0)]], { color: "none", fill: C.gruen, opacity: 0.22, close: true });
    achsen(sx, sy, [-0.1, 2.15], [0, 9.6]);
    for (const y of [4, 9]) {
      k.line(sx(0) - 4, sy(y), sx(0), sy(y), { color: C.achse, width: 1 });
      k.tex(String(y), sx(0) - 7, sy(y), { anchor: "r", size: 13, color: C.achse });
    }
    k.line(sx(0), sy(4), sx(2), sy(4), { color: C.rot, width: 2.2 });
    k.poly(pts, { color: C.gruen, width: 2.2 });
    k.tex("(\\cred{p''})^2", sx(1.62), sy(4) - 5, { anchor: "b", size: 15, bg: true });
    k.tex("(\\cgreen{s''})^2", sx(1) + 8, sy(8.6), { anchor: "l", size: 15, bg: true });
    k.tex("J(\\cgreen{s}) = 6", sx(1), sy(1.3), { anchor: "c", size: 14, bg: true });
    k.tex("J(\\cred{p}) = 8", sx(0.36), sy(5.3), { anchor: "c", size: 14, bg: true });
  }
  return k.svg();
}
