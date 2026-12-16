/**
 * Breites Bild zu S107, Bemerkung „Wenn die Hesse-Matrix nichts entscheidet":
 * x⁴, −x⁴ und x³ auf [−1,2; 1,2] im selben Maßstab; in allen drei ist
 * f'(0) = f''(0) = 0, der Nullpunkt ist markiert.
 * Zahlen: scripts/verify/FIG/e.mjs.
 */
export const FUNKTIONEN = [
  { f: (x) => x ** 4, tex: "x^4", name: "Minimum" },
  { f: (x) => -(x ** 4), tex: "-x^4", name: "Maximum" },
  { f: (x) => x ** 3, tex: "x^3", name: "weder noch" },
];

export default async function ({ figure }) {
  const k = await figure({
    w: 600,
    h: 190,
    alt: "Drei kleine Funktionsgraphen nebeneinander mit derselben Achsenteilung. Links x hoch 4, flach im Nullpunkt und dort am tiefsten; in der Mitte minus x hoch 4, flach im Nullpunkt und dort am höchsten; rechts x hoch 3, flach im Nullpunkt, links davon negativ und rechts positiv. Der Nullpunkt ist in allen drei markiert.",
  });
  const { C } = k;
  const pw = k.w / 3;
  const X = 1.2;
  const Y = 2.1;
  FUNKTIONEN.forEach(({ f, tex, name }, i) => {
    const sx = k.scale([-X, X], [i * pw + 16, (i + 1) * pw - 16]);
    const sy = k.scale([-Y, Y], [150, 6]);
    k.line(sx(-X), sy(0), sx(X), sy(0), { color: C.achse, width: 1 });
    k.line(sx(0), sy(-Y), sx(0), sy(Y), { color: C.achse, width: 1 });
    const pts = [];
    for (let j = 0; j <= 120; j++) {
      const x = -X + (2 * X * j) / 120;
      const y = f(x);
      if (Math.abs(y) <= Y) pts.push([sx(x), sy(y)]);
    }
    k.poly(pts, { color: C.blau, width: 2.2 });
    k.dot(sx(0), sy(0), { r: 3.5, color: C.text });
    // Funktionsname oben am äußeren Ast
    const lx = 0.98;
    const ly = f(lx);
    k.tex(`\\cblue{${tex}}`, sx(lx) + 4, sy(ly), { anchor: ly > 0 ? "tl" : "bl", size: 15 });
    k.tex(`\\text{${name}}`, i * pw + pw / 2, 170, { size: 15 });
  });
  return k.svg();
}
