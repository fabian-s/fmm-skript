/**
 * Randbild zu S125 (@beispiel:eine-box-beschraenkung): f(x) = (x − 3)² unter
 * 0 ≤ x ≤ 2. Optimum x* = 2 mit f = 1, unbeschränktes Minimum x = 3,
 * Abstiegsrichtung −f'(2) = 2 nach rechts gegen die Schranke h2 (Text).
 */
export const f = (x) => (x - 3) ** 2;
export const df = (x) => 2 * (x - 3);
export const BOX = [0, 2];

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 175,
    alt: "Parabel f(x) = (x − 3)² mit Tiefpunkt bei x = 3. Auf der x-Achse ist das zulässige Intervall von 0 bis 2 rot markiert, an seinen Enden stehen die Schranken h1 und h2. Das Optimum liegt am rechten Rand x = 2; ein Pfeil zeigt von dort nach rechts zum unbeschränkten Minimum und stößt an die Schranke.",
  });
  const { C } = k;
  const sx = k.scale([-0.45, 3.6], [0, k.w]);
  const sy = k.scale([-0.9, 9.6], [k.h - 2, 2]);
  const yA = sy(0);

  // unzulässige Bereiche blass
  k.rect(0, 0, sx(BOX[0]), yA, { color: "none", width: 0, fill: C.flaeche, opacity: 0.7 });
  k.rect(sx(BOX[1]), 0, k.w - sx(BOX[1]), yA, { color: "none", width: 0, fill: C.flaeche, opacity: 0.7 });

  k.line(0, yA, k.w, yA, { color: C.achse, width: 1 });
  k.line(sx(BOX[0]), yA, sx(BOX[1]), yA, { color: C.rot, width: 3, cap: "butt" });
  // Schranken als Wände
  for (const [t, lab, an] of [
    [BOX[0], "\\cred{h_1}", "tr"],
    [BOX[1], "\\cred{h_2}", "tl"],
  ]) {
    k.line(sx(t), yA + 6, sx(t), sy(6.2), { color: C.rot, width: 2 });
    k.tex(lab, sx(t) + (an === "tl" ? 4 : -4), sy(6.2), { anchor: an, size: 14 });
  }

  // Parabel
  const pts = [];
  for (let i = 0; i <= 100; i++) {
    const t = -0.45 + (4.05 * i) / 100;
    if (f(t) <= 9.6) pts.push([sx(t), sy(f(t))]);
  }
  k.poly(pts, { color: C.blau, width: 2 });
  k.tex("\\cblue{f}", sx(0.75), sy(7.2), { anchor: "c", size: 15 });

  // unbeschränktes Minimum (unzulässig) und Optimum
  k.dot(sx(3), sy(0), { r: 3.4, color: C.blau, hollow: true });
  k.tex("3", sx(3), yA + 5, { anchor: "t", color: C.achse, size: 13 });
  k.tex("0", sx(0) + 3, yA + 5, { anchor: "tl", color: C.achse, size: 13 });
  k.tex("\\cgreen{x^\\star = 2}", sx(2) - 4, yA + 5, { anchor: "tr", size: 14 });
  // Abstiegsrichtung −f'(2) = 2 (Länge im Bild: 0,55 Einheiten)
  const ys = sy(f(2));
  k.arrow(sx(2), ys, sx(2) + 0.55 * (sx(1) - sx(0)) * (-df(2) / 2), ys, { color: C.orange, width: 2, head: 7 });
  k.tex("\\corange{-f'(2)}", sx(2) + 4, ys - 5, { anchor: "bl", size: 14, bg: true });
  k.dot(sx(2), ys, { r: 3.8, color: C.gruen });
  return k.svg();
}
