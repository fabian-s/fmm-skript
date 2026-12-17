/**
 * Breites Bild zu S131, Beispiel „Vier Interpolanten durch drei Punkte":
 * die vier Funktionen aus dem Text durch (0,1), (1,2), (2,5), alle grün,
 * durch die Strichart getrennt (wie im Widget VierInterpolanten). Die Spanne
 * bei x = 1,3 (Lösung der Schätzfrage dahinter) ist bewusst NICHT markiert.
 * Zahlen: scripts/verify/FIG/g.mjs.
 */
import { kurve } from "./_approx.mjs";

export default async function ({ figure }) {
  const k = await figure({
    w: 520,
    h: 230,
    alt: "Drei blaue Datenpunkte bei x = 0, 1 und 2 und vier grüne Kurven, die alle durch diese Punkte laufen: eine Parabel, ein Streckenzug mit Knick bei x = 1, ein kubisches Polynom und eine wellige Kurve. Zwischen den Punkten liegen die Kurven sichtbar auseinander.",
  });
  const { C } = k;
  const f = [
    (x) => 1 + x * x,
    (x) => (x <= 1 ? x + 1 : 3 * x - 1),
    (x) => x ** 3 - 2 * x * x + 2 * x + 1,
    (x) => 1 + x * x + 0.5 * Math.sin(2 * Math.PI * x),
  ];
  const dash = [undefined, "7 4", "2 3", "10 3 2 3"];
  const sx = k.scale([-0.12, 2.2], [40, k.w - 10]);
  const sy = k.scale([0, 5.6], [k.h - 26, 8]);

  // Achsen
  k.line(sx(-0.12), sy(0), sx(2.2), sy(0), { color: C.achse, width: 1 });
  k.line(sx(0), sy(0), sx(0), sy(5.6), { color: C.achse, width: 1 });
  for (const x of [0, 1, 2]) {
    k.line(sx(x), sy(0), sx(x), sy(0) + 4, { color: C.achse, width: 1 });
    k.tex(String(x), sx(x), sy(0) + 6, { anchor: "t", size: 14, color: C.achse });
  }
  for (const y of [1, 2, 3, 4, 5]) {
    k.line(sx(0) - 4, sy(y), sx(0), sy(y), { color: C.achse, width: 1 });
    k.tex(String(y), sx(0) - 7, sy(y), { anchor: "r", size: 14, color: C.achse });
  }
  // Hilfslinien an den Stützstellen
  for (const x of [1, 2]) k.line(sx(x), sy(0), sx(x), sy(5.6), { color: C.gitter, width: 1, dash: "2 3" });

  f.forEach((g, i) => k.poly(kurve(g, 0, 2, sx, sy, 200), { color: C.gruen, width: 2, dash: dash[i] }));

  // Legende oben links (dort ist Platz): Strichmuster und Name
  ["\\wh{f}_1", "\\wh{f}_2", "\\wh{f}_3", "\\wh{f}_4"].forEach((s, i) => {
    const y = 18 + i * 24;
    const x0 = sx(0) + 16;
    k.line(x0, y, x0 + 46, y, { color: C.gruen, width: 2, dash: dash[i] });
    k.tex(s, x0 + 54, y, { anchor: "l", color: C.gruen, size: 16 });
  });

  for (const [x, y] of [
    [0, 1],
    [1, 2],
    [2, 5],
  ])
    k.dot(sx(x), sy(y), { r: 4.5, color: C.blau });
  k.tex("x", sx(2.2) - 2, sy(0) - 4, { anchor: "br", size: 15, color: C.achse });
  return k.svg();
}
