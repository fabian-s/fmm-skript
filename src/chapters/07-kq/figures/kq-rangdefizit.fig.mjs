/**
 * Randbild zu S76, @beispiel:rangdefizientes-kq-problem: Alle KQ-Lösungen
 * liegen auf x1 + x2 = 2. Die Minimum-Norm-Lösung x̂ = (1, 1) (Norm √2) ist
 * der Fußpunkt des Lots vom Ursprung, in Richtung v1 (blau, Zeilenraum);
 * (2, 0) (Norm 2) liegt um z = (1, −1) (violett, Kern) daneben.
 * Kreise um 0 mit Radius √2 und 2. Zahlen: scripts/verify/FIG/c.mjs.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 236, // gleicher Maßstab in x und y (Winkel und Kreise unverzerrt)
    alt: "Ebene mit Achsen x1 und x2 und der fallenden Geraden x1 + x2 = 2. Vom Ursprung führt ein blauer Pfeil senkrecht auf die Gerade zum Punkt (1, 1); ein Kreisbogen um den Ursprung berührt die Gerade dort. Ein violetter Pfeil führt auf der Geraden weiter zum Punkt (2, 0), durch den ein größerer Kreisbogen geht.",
  });
  const { C } = k;
  const sx = k.scale([-0.35, 2.7], [0, k.w]);
  const sy = k.scale([-0.45, 2.55], [k.h, 0]);
  const P = (a, b) => [sx(a), sy(b)];
  const O = P(0, 0);

  // Achsen
  k.arrow(sx(-0.3), O[1], sx(2.65), O[1], { color: C.achse, width: 1, head: 6 });
  k.arrow(O[0], sy(-0.4), O[0], sy(2.5), { color: C.achse, width: 1, head: 6 });
  k.tex("x_1", sx(2.65), O[1] + 5, { anchor: "tr", color: C.achse, size: 13 });
  k.tex("x_2", O[0] - 5, sy(2.5), { anchor: "tr", color: C.achse, size: 13 });
  for (const v of [1, 2]) {
    k.line(sx(v), O[1] - 3, sx(v), O[1] + 3, { color: C.achse, width: 1 });
    k.line(O[0] - 3, sy(v), O[0] + 3, sy(v), { color: C.achse, width: 1 });
  }
  k.tex("1", sx(1), O[1] + 5, { anchor: "t", color: C.achse, size: 13 });
  k.tex("1", O[0] - 5, sy(1), { anchor: "r", color: C.achse, size: 13 });

  // Kreisbögen um 0
  const arc = (r, opts) => {
    const pts = [];
    for (let i = 0; i <= 50; i++) {
      const t = (-0.12 + (Math.PI / 2 + 0.24) * i / 50);
      pts.push(P(r * Math.cos(t), r * Math.sin(t)));
    }
    k.poly(pts, opts);
  };
  arc(Math.SQRT2, { color: C.blau, width: 1.1, dash: "4 3" });
  arc(2, { color: C.blass, width: 1.1, dash: "4 3" });

  // Lösungsgerade
  k.line(...P(-0.3, 2.3), ...P(2.45, -0.45), { color: C.text, width: 2 });
  k.tex("x_1 + x_2 = 2", sx(0.25), sy(2.05) - 2, { anchor: "bl", size: 14, bg: true });

  // rechter Winkel bei x̂
  const u = [Math.SQRT1_2, Math.SQRT1_2];
  const w = [Math.SQRT1_2, -Math.SQRT1_2];
  const e = 0.12;
  k.poly(
    [
      P(1 - e * u[0], 1 - e * u[1]),
      P(1 - e * u[0] + e * w[0], 1 - e * u[1] + e * w[1]),
      P(1 + e * w[0], 1 + e * w[1]),
    ],
    { color: C.text, width: 1 }
  );

  // x̂ in Richtung v1, z längs der Geraden
  k.arrow(...O, ...P(1, 1), { color: C.blau, width: 2.2, head: 9 });
  k.arrow(...P(1, 1), ...P(2, 0), { color: C.violett, width: 2.2, head: 9 });
  k.tex("\\cpurp{\\bz}", sx(1.6), sy(0.55), { anchor: "bl", size: 15 });
  k.dot(...P(1, 1), { r: 3.8, color: C.text });
  k.dot(...P(2, 0), { r: 3.4, color: C.text, hollow: true });
  k.tex("\\wh{\\bx} = (1,1)^\\top", sx(1) + 9, sy(1) - 4, { anchor: "bl", size: 14, bg: true });
  k.tex("\\sqrt2", sx(0.5) - 5, sy(0.5) - 5, { anchor: "br", color: C.blau, size: 13 });
  k.tex("(2,0)^\\top", sx(2) - 6, O[1] + 5, { anchor: "tr", size: 13, bg: true });

  return k.svg();
}
