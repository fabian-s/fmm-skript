/**
 * Randbild zu S72, „Geometrische Interpretation": In der Ebene durch b und
 * col(A) zerlegt sich b in die Projektion (Länge cos θ ‖b‖, grün) und das
 * Residuum (Länge sin θ ‖b‖, violett). Gestrichelt die Grenzlagen θ = 0 und
 * θ = 90°. θ = 38° frei gewählt (keine Zahl aus dem Text).
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 220, // gleicher Maßstab in x und y (Winkel und Kreise unverzerrt)
    alt: "Waagerechte Gerade col(A) durch den Ursprung, schräg darüber der Pfeil b mit Winkel theta zur Geraden. Seine Projektion liegt grün auf der Geraden, das Residuum r steht violett senkrecht darauf. Gestrichelt b auf der Geraden und b senkrecht zur Geraden.",
  });
  const { C } = k;
  const th = (38 * Math.PI) / 180;
  const L = 1; // ‖b‖
  const sx = k.scale([-0.12, 1.32], [0, k.w]);
  const sy = k.scale([-0.2, 1.12], [k.h, 0]);
  const P = (a, b) => [sx(a), sy(b)];
  const O = P(0, 0);
  const B = P(L * Math.cos(th), L * Math.sin(th));
  const F = P(L * Math.cos(th), 0);

  // col(A)
  k.line(sx(-0.12), O[1], k.w, O[1], { color: C.achse, width: 1.2 });
  k.tex("\\col(\\bA)", k.w - 4, O[1] + 5, { anchor: "tr", color: C.achse, size: 14 });

  // Grenzlagen
  k.line(...O, ...P(0, L), { color: C.blass, width: 1.3, dash: "4 3" });
  k.dot(...P(0, L), { r: 2.8, color: C.blass });
  k.tex("\\theta = 90^\\circ", sx(0) + 6, sy(L) - 3, { anchor: "bl", color: C.achse, size: 13 });
  // θ = 0: b auf der Geraden (gestrichelter Kreisbogen ‖b‖ zeigt die gleiche Länge)
  const arcPts = [];
  for (let i = 0; i <= 40; i++) {
    const t = (Math.PI / 2) * (i / 40);
    arcPts.push(P(L * Math.cos(t), L * Math.sin(t)));
  }
  k.poly(arcPts, { color: C.blass, width: 1, dash: "2 3" });
  k.dot(...P(L, 0), { r: 2.8, color: C.blass });
  k.tex("\\theta = 0", sx(L) + 2, O[1] - 6, { anchor: "bl", color: C.achse, size: 13 });

  // Projektion und Residuum
  k.line(...O, ...F, { color: C.gruen, width: 3.4, cap: "butt" });
  k.line(...F, ...B, { color: C.violett, width: 2.6 });
  const s = 7;
  k.poly(
    [
      [F[0] - s, F[1]],
      [F[0] - s, F[1] - s],
      [F[0], F[1] - s],
    ],
    { color: C.text, width: 1 }
  );
  k.arrow(...O, ...B, { color: C.text, width: 1.8, head: 8 });
  k.tex("\\bb", B[0] + 3, B[1] - 2, { anchor: "bl" });

  // Winkel θ
  const r0 = 0.24;
  const wp = [];
  for (let i = 0; i <= 20; i++) {
    const t = th * (i / 20);
    wp.push(P(r0 * Math.cos(t), r0 * Math.sin(t)));
  }
  k.poly(wp, { color: C.text, width: 1.1 });
  k.tex("\\theta", ...P(0.3 * Math.cos(th / 2) + 0.03, 0.3 * Math.sin(th / 2)), { anchor: "l", size: 14 });

  // Längen
  k.tex("\\cos\\theta\\,\\left\\|\\bb\\right\\|", (O[0] + F[0]) / 2, O[1] + 6, { anchor: "t", color: C.gruen, size: 14 });
  k.tex("\\cpurp{\\br}", F[0] + 5, (F[1] + B[1]) / 2, { anchor: "l", size: 15 });
  k.tex("\\sin\\theta\\,\\left\\|\\bb\\right\\|", F[0] - 5, sy(0.2), { anchor: "r", color: C.violett, size: 13 });

  return k.svg();
}
