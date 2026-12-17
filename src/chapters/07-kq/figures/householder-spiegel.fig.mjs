/**
 * Randbild zu S75 (vor „Welchen Spiegelvektor v brauchen wir"):
 * a = (1, √3), ‖a‖ = 2 (frei gewählt; bewusst NICHT das Quiz-Beispiel (3, 4)).
 * Gute Wahl α = −sign(a1)‖a‖ = −2: v = a − αe1 = (3, √3), der Spiegel
 * span(v)^⊥ liegt unter 120° und halbiert den Winkel zwischen a (60°) und
 * αe1 (180°). Blass die andere Wahl α = +2 mit Spiegel unter 30°.
 * Zahlen: scripts/verify/FIG/c.mjs.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 142, // gleicher Maßstab in x und y (Winkel und Kreise unverzerrt)
    alt: "Obere Hälfte eines Kreises vom Radius der Länge von a. Der Pfeil a zeigt schräg nach rechts oben. Ein roter Pfeil v führt vom linken Kreispunkt auf der waagerechten Achse zur Spitze von a. Eine Gerade durch den Ursprung senkrecht zu v ist der Spiegel; sie halbiert den Winkel zwischen a und dem linken Ziel. Blass gestrichelt der Spiegel zum rechten Ziel.",
  });
  const { C } = k;
  const R = 2;
  const a = [1, Math.sqrt(3)];
  const sx = k.scale([-2.45, 2.45], [0, k.w]);
  const sy = k.scale([-0.55, 2.35], [k.h, 0]);
  const P = (x, y) => [sx(x), sy(y)];
  const O = P(0, 0);

  // Achse und Halbkreis
  k.line(0, O[1], k.w, O[1], { color: C.achse, width: 1 });
  const arc = [];
  for (let i = 0; i <= 60; i++) {
    const t = Math.PI * (i / 60);
    arc.push(P(R * Math.cos(t), R * Math.sin(t)));
  }
  k.poly(arc, { color: C.gitter, width: 1.2 });

  // Spiegel als Gerade durch 0 in Richtung phi (Grad)
  const mirror = (phi, opts) => {
    const d = [Math.cos((phi * Math.PI) / 180), Math.sin((phi * Math.PI) / 180)];
    const t1 = 2.35;
    const t0 = -0.5 / d[1];
    k.line(...P(t0 * d[0], t0 * d[1]), ...P(t1 * d[0], t1 * d[1]), opts);
    return P(t1 * d[0], t1 * d[1]);
  };
  // andere Wahl (α = +‖a‖): blass
  mirror(30, { color: C.blass, width: 1.1, dash: "4 3" });
  k.line(...P(...a), ...P(R, 0), { color: C.blass, width: 1.1, dash: "2 3" });
  k.dot(...P(R, 0), { r: 3, color: C.blass, hollow: true });
  k.tex("-\\alpha\\be_1", sx(R), O[1] + 6, { anchor: "t", color: C.achse, size: 13 });

  // gute Wahl α = −‖a‖
  const top = mirror(120, { color: C.text, width: 1.6 });
  k.tex("\\spann(\\cbred{\\bv})^\\perp", top[0] + 4, top[1] + 2, { anchor: "tl", size: 13, bg: true });
  k.arrow(...P(-R, 0), ...P(...a), { color: C.rot, width: 2, head: 8 });
  k.tex("\\cbred{\\bv}", sx(-0.75), sy(0.55), { anchor: "tl", size: 15, bg: true });
  k.dot(...P(-R, 0), { r: 3.6, color: C.text });
  k.tex("\\alpha\\be_1", sx(-R) + 2, O[1] + 6, { anchor: "t", size: 14 });

  // zwei gleiche Winkel: der Spiegel halbiert den Winkel zwischen a und αe1
  for (const [p0, p1] of [
    [60, 120],
    [120, 180],
  ]) {
    const r = 0.42;
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const t = ((p0 + ((p1 - p0) * i) / 20) * Math.PI) / 180;
      pts.push(P(r * Math.cos(t), r * Math.sin(t)));
    }
    k.poly(pts, { color: C.achse, width: 1.1 });
    const m = (((p0 + p1) / 2) * Math.PI) / 180;
    k.line(...P(0.35 * Math.cos(m), 0.35 * Math.sin(m)), ...P(0.49 * Math.cos(m), 0.49 * Math.sin(m)), { color: C.achse, width: 1.1 });
  }

  // a
  k.arrow(...O, ...P(...a), { color: C.text, width: 1.8, head: 8 });
  k.tex("\\ba", sx(a[0]) + 5, sy(a[1]) + 2, { anchor: "l" });
  k.dot(...O, { r: 2.2, color: C.achse });

  return k.svg();
}
