/**
 * Breites Bild zu S108, Bemerkung „Höher ist nicht automatisch besser":
 * f(x) = 1/(1 + x²) (blau) auf [−2, 2] und ihre Taylorpolynome um 0 der
 * Ordnungen 2, 4, 8 (grün, Strichart nach Ordnung), auf [−1,5; 2,5]
 * beschnitten. Gestrichelt |x| = 1 (Konvergenzradius), Marken bei 0,5 und
 * 1,5 (Stellen aus dem Text). Zahlen: scripts/verify/FIG/e.mjs.
 */
// T_k(x) = Σ_{j ≤ k/2} (−x²)^j für gerades k
export const taylor = (k, x) => {
  let s = 0;
  for (let j = 0; j <= k / 2; j++) s += (-x * x) ** j;
  return s;
};
export const ORDNUNGEN = [2, 4, 8];

export default async function ({ figure }) {
  const k = await figure({
    w: 560,
    h: 250,
    alt: "Die glockenförmige Kurve 1/(1 + x²) zwischen x = −2 und x = 2 und drei grüne Polynomkurven der Ordnungen 2, 4 und 8. Zwischen den gestrichelten senkrechten Linien bei x = −1 und x = 1 liegen die Polynome nahe an der Kurve; außerhalb laufen sie nach oben oder unten weg, die höheren Ordnungen früher und steiler. Marken bei x = 0,5 und x = 1,5.",
  });
  const { C } = k;
  const f = (x) => 1 / (1 + x * x);
  const [y0, y1] = [-1.5, 2.5];
  const sx = k.scale([-2, 2], [20, k.w - 20]);
  const sy = k.scale([y0, y1], [k.h - 30, 8]);
  // Achsen
  k.line(sx(-2), sy(0), sx(2), sy(0), { color: C.achse, width: 1 });
  k.line(sx(0), sy(y0), sx(0), sy(y1), { color: C.achse, width: 1 });
  // Konvergenzradius
  for (const s of [-1, 1]) {
    k.line(sx(s), sy(y0), sx(s), sy(y1), { color: C.blass, width: 1.2, dash: "5 4" });
    k.tex(`x = ${s < 0 ? "-" : ""}1`, sx(s), sy(y0) + 4, { anchor: "t", size: 13, color: C.achse });
  }
  // Stellen aus dem Text
  for (const t of [0.5, 1.5]) {
    k.line(sx(t), sy(0) - 4, sx(t), sy(0) + 4, { color: C.text, width: 1.4 });
    k.tex(String(t).replace(".", "{,}"), sx(t), sy(0) + 7, { anchor: "t", size: 13 });
  }
  // Taylorpolynome: nur innerhalb des Fensters zeichnen (Stücke)
  const dashes = { 2: undefined, 4: "7 4", 8: "2 3" };
  const lab = [];
  for (const ord of ORDNUNGEN) {
    let seg = [];
    const segs = [];
    for (let i = 0; i <= 400; i++) {
      const x = -2 + (4 * i) / 400;
      const y = taylor(ord, x);
      if (y >= y0 && y <= y1) seg.push([sx(x), sy(y)]);
      else if (seg.length) {
        segs.push(seg);
        seg = [];
      }
    }
    if (seg.length) segs.push(seg);
    for (const s of segs) k.poly(s, { color: C.gruen, width: 1.8, dash: dashes[ord] });
    // Beschriftung am rechten Austrittspunkt; T_8 am linken, dort ist rechts
    // daneben frei (rechts läge es zwischen den Kurven von T_8 und T_4)
    if (ord === 8) lab.push([ord, segs[0][0]]);
    else {
      const right = segs[segs.length - 1];
      lab.push([ord, right[right.length - 1]]);
    }
  }
  k.poly(
    Array.from({ length: 201 }, (_, i) => {
      const x = -2 + (4 * i) / 200;
      return [sx(x), sy(f(x))];
    }),
    { color: C.blau, width: 2.4 }
  );
  k.tex("\\cblue{f}", sx(1.75), sy(f(1.75)) - 6, { anchor: "b", size: 15 });
  for (const [ord, [px, py]] of lab) {
    const top = py < sy(0);
    k.tex(`\\cgreen{T_{${ord}}}`, px + 5, py + (top ? 6 : -6), {
      anchor: (top ? "t" : "b") + "l",
      size: 14,
      bg: true,
    });
  }
  return k.svg();
}
