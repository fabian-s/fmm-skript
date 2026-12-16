/**
 * Breites Bild zu S107, Satz „Hesse-Kriterium für kritische Punkte": die drei
 * Fälle als Flächen f(h) = ½ hᵀ H h über [−1, 1]², mit
 * H = diag(2, 2) (Minimum), diag(−2, −2) (Maximum), diag(−2, 2) (Sattel).
 * Auf jeder Fläche die beiden Schnitte entlang der Eigenrichtungen e1, e2:
 * grün bei positiver, rot bei negativer Krümmung (wie kubisch-flaeche).
 * Zahlen: scripts/verify/FIG/e.mjs.
 */
export const FAELLE = [
  { l1: 2, l2: 2, name: "Minimum" },
  { l1: -2, l2: -2, name: "Maximum" },
  { l1: -2, l2: 2, name: "Sattel" },
];

export default async function ({ figure }) {
  const k = await figure({
    w: 630,
    h: 210,
    alt: "Drei schattierte Flächen nebeneinander über demselben Quadrat: eine nach oben offene Schale mit zwei grünen Schnitten durch den Tiefpunkt, eine nach unten offene Kuppel mit zwei roten Schnitten durch den Hochpunkt und ein Sattel mit einem roten und einem grünen Schnitt. Der kritische Punkt in der Mitte ist jeweils markiert; darunter stehen die Eigenwerte.",
  });
  const { C } = k;
  const line = (n, g) => Array.from({ length: n + 1 }, (_, i) => g(i / n));
  const pw = k.w / 3;
  const col = (l) => (l > 0 ? C.gruen : C.rot);
  FAELLE.forEach(({ l1, l2, name }, i) => {
    const f = (a, b) => 0.5 * (l1 * a * a + l2 * b * b);
    const x = i * pw;
    k.surface({
      f,
      xr: [-1, 1],
      yr: [-1, 1],
      zScale: 0.55,
      nx: 10,
      ny: 10,
      grid: 5,
      az: -35,
      el: 40,
      rect: { x: x + 12, y: 4, w: pw - 24, h: 150 },
      curves: [
        { pts: line(12, (t) => [-1 + 2 * t, 0]), color: col(l1), width: 2.2 },
        { pts: line(12, (t) => [0, -1 + 2 * t]), color: col(l2), width: 2.2 },
      ],
      points: [{ x: 0, y: 0, color: C.text }],
    });
    k.tex(`\\text{${name}}`, x + pw / 2, 168, { size: 15 });
    k.tex(`\\lambda_1 = ${l1},\\ \\lambda_2 = ${l2}`, x + pw / 2, 192, { size: 14, color: C.orange });
  });
  return k.svg();
}
