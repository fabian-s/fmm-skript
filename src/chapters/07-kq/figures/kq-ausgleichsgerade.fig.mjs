/**
 * Randbild zu S73, @beispiel:beispiel-7-3-6: die Punkte (1,2), (2,3), (3,5),
 * die KQ-Gerade b̂ = 1/3 + 3/2 t (blau, wie x̂ im Text) und die Residuen
 * r̂ = (1/6, −1/3, 1/6) als senkrechte Strecken (violett).
 * Zahlen: scripts/verify/FIG/c.mjs.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 190,
    alt: "Drei Datenpunkte bei t = 1, 2, 3 mit den Höhen 2, 3 und 5 und eine steigende blaue Gerade. Von jedem Punkt führt eine kurze senkrechte violette Strecke zur Geraden (vertikaler Abstand): der mittlere Punkt liegt unter ihr, die äußeren darüber.",
  });
  const { C } = k;
  const t = [1, 2, 3];
  const b = [2, 3, 5];
  const x1 = 1 / 3;
  const x2 = 3 / 2;
  const g = (s) => x1 + x2 * s;
  // Ausschnitt ohne Nullpunkt, damit die Residuen (1/6, 1/3) sichtbar sind
  const sx = k.scale([0.45, 3.6], [24, k.w - 4]);
  const sy = k.scale([1.45, 5.45], [k.h - 22, 4]);
  const [t0, b0] = [0.45, 1.45];

  // Achsen
  k.arrow(sx(t0), sy(b0), sx(3.6), sy(b0), { color: C.achse, width: 1.1, head: 6 });
  k.arrow(sx(t0), sy(b0), sx(t0), sy(5.45), { color: C.achse, width: 1.1, head: 6 });
  k.tex("t", sx(3.6) - 2, sy(b0) + 5, { anchor: "tr", color: C.achse, size: 14 });
  k.tex("b", sx(t0) + 6, sy(5.45) + 2, { anchor: "tl", color: C.achse, size: 14 });
  for (const v of [1, 2, 3]) {
    k.line(sx(v), sy(b0), sx(v), sy(b0) + 4, { color: C.achse, width: 1 });
    k.tex(String(v), sx(v), sy(b0) + 6, { anchor: "t", color: C.achse, size: 13 });
  }
  for (const v of [2, 3, 4, 5]) {
    k.line(sx(t0) - 4, sy(v), sx(t0), sy(v), { color: C.achse, width: 1 });
    k.tex(String(v), sx(t0) - 6, sy(v), { anchor: "r", color: C.achse, size: 13 });
  }

  // Gerade
  k.line(sx(0.75), sy(g(0.75)), sx(3.45), sy(g(3.45)), { color: C.blau, width: 2 });
  k.tex("\\wh{b} = \\tfrac13 + \\tfrac32\\,t", sx(0.62), sy(4.75), { anchor: "l", color: C.blau, size: 14 });

  // Residuen und Punkte
  for (let i = 0; i < 3; i++) {
    k.line(sx(t[i]), sy(b[i]), sx(t[i]), sy(g(t[i])), { color: C.violett, width: 3, cap: "butt" });
    k.dot(sx(t[i]), sy(b[i]), { r: 3.2, color: C.text });
  }
  const lab = ["\\tfrac16", "-\\tfrac13", "\\tfrac16"];
  for (let i = 0; i < 3; i++) {
    const y = (sy(b[i]) + sy(g(t[i]))) / 2;
    k.tex(lab[i], sx(t[i]) + 8, y + (i === 1 ? 0 : 4), { anchor: "l", color: C.violett, size: 13 });
  }
  return k.svg();
}
