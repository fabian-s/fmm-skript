/**
 * Breites Bild zu S107, Satz „Hesse-Kriterium für kritische Punkte": die drei
 * Fälle als Flächen f(h) = ½ hᵀ H h über [−1, 1]², mit
 * H = diag(2, 2) (Minimum), diag(−2, −2) (Maximum), diag(−2, 2) (Sattel).
 * Auf jeder Fläche die beiden Schnitte entlang der Eigenrichtungen e1, e2:
 * grün bei positiver, rot bei negativer Krümmung (wie kubisch-flaeche).
 * Alle drei in einem gemeinsamen Quader (zr), mit Boden, Höhenlinien und Lot.
 * Zahlen: scripts/verify/FIG/e.mjs.
 */
export const FAELLE = [
  { l1: 2, l2: 2, name: "Minimum" },
  { l1: -2, l2: -2, name: "Maximum" },
  { l1: -2, l2: 2, name: "Sattel" },
];

// gemeinsamer Boden und gemeinsame Höhenlinien (0 fehlt: beim Sattel zwei sich
// kreuzende Geraden, die als Linie zerfasern)
const ZF = -2.6;
const AZ = -30;
const EL = 42;
const LEVELS = [-1.5, -0.75, 0.75, 1.5];

export default async function ({ figure }) {
  const k = await figure({
    w: 630,
    h: 210,
    alt: "Drei schattierte Flächen nebeneinander über demselben Quadrat, im selben Maßstab, je über einem grauen Boden mit Höhenlinien (Kreise beim Minimum und Maximum, Hyperbeln beim Sattel): eine nach oben offene Schale mit zwei grünen Schnitten durch den Tiefpunkt, eine nach unten offene Kuppel mit zwei roten Schnitten durch den Hochpunkt und ein Sattel mit einem roten und einem grünen Schnitt. Der kritische Punkt in der Mitte ist jeweils markiert; darunter stehen die Eigenwerte.",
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
      zScale: 0.35,
      nx: 10,
      ny: 10,
      // ein gemeinsamer Quader für alle drei Flächen (gleicher Maßstab), Boden
      // mit Höhenlinien, dieselben Linien auf der Fläche, Lot vom kritischen Punkt
      zr: [ZF, 2],
      floor: { z: ZF, levels: [-0.25, 0.25, ...LEVELS] },
      grid: 0,
      levels: { values: LEVELS, n: 16 },
      az: AZ,
      el: EL,
      rect: { x: x + 6, y: 2, w: pw - 12, h: 158 },
      curves: [
        { pts: line(20, (t) => [-1 + 2 * t, 0]), color: col(l1), width: 2.2 },
        { pts: line(20, (t) => [0, -1 + 2 * t]), color: col(l2), width: 2.2 },
      ],
      points: [{ x: 0, y: 0, color: C.text, drop: true }],
    });
    k.tex(`\\text{${name}}`, x + pw / 2, 172, { size: 15 });
    k.tex(`\\lambda_1 = ${l1},\\ \\lambda_2 = ${l2}`, x + pw / 2, 195, { size: 14, color: C.orange });
  });
  return k.svg();
}
