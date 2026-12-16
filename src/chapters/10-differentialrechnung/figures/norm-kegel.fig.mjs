/**
 * Randbild zu S106, Beispiel „Gradient der euklidischen Norm": Graph von
 * h(x) = ‖x‖₂ über [−6, 6]² (Fenster frei gewählt), ein Kegel mit Spitze im
 * Nullpunkt. Im Punkt x = (3, 4), h = 5: die Höhenlinie ‖x‖ = 5 und die
 * Mantellinie durch den Punkt; deren Richtung in der Ebene ist der Gradient
 * (0,6; 0,8), ihre Steigung 1. Die Spitze ist hohl markiert (kein Gradient).
 * Stil wie kubisch-flaeche. Zahlen: scripts/verify/FIG/e.mjs.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 210,
    alt: "Schattierte Fläche, der Graph der euklidischen Norm über einem Quadrat um den Nullpunkt: ein nach oben offener Kegel mit der Spitze im Nullpunkt, dort ein hohler Punkt. Auf der hinteren Wand ein Kreis auf Höhe 5 und eine Gerade von der Spitze durch den Punkt über (3, 4); ein oranger Pfeil auf ihr zeigt vom Punkt radial nach außen.",
  });
  const { C } = k;
  const f = (a, b) => Math.hypot(a, b);
  const line = (n, g) => Array.from({ length: n + 1 }, (_, i) => g(i / n));
  const R = 6;
  const proj = k.surface({
    f,
    xr: [-R, R],
    yr: [-R, R],
    zScale: 0.75,
    nx: 16,
    ny: 16,
    grid: 4,
    az: -35,
    el: 50,
    rect: { x: 6, y: 4, w: k.w - 12, h: k.h - 22 },
    curves: [
      // Höhenlinie ‖x‖ = 5
      { pts: line(64, (t) => [5 * Math.cos(2 * Math.PI * t), 5 * Math.sin(2 * Math.PI * t)]), color: C.text, width: 1.2 },
      // Mantellinie durch (3, 4): Richtung (0,6; 0,8)
      { pts: line(16, (t) => [0.6 * 7.4 * t, 0.8 * 7.4 * t]), color: C.gruen, width: 2 },
    ],
    points: [
      { x: 0, y: 0, hollow: true, color: C.text },
      { x: 3, y: 4, color: C.text },
    ],
  });
  // Gradientenrichtung: Pfeil auf der Mantellinie, vom Punkt radial nach außen
  const [ax, ay] = proj(3, 4, 5);
  const [bx, by] = proj(3 + 0.6 * 2.2, 4 + 0.8 * 2.2, 5 + 2.2);
  k.arrow(ax, ay, bx, by, { color: C.orange, width: 2.4, head: 8 });
  k.dot(ax, ay, { r: 3.5, color: C.text });
  k.tex("(3,4)", ax + 6, ay + 2, { anchor: "tl", size: 13, bg: true });
  const [sx, sy] = proj(0, 0, 0);
  k.tex("\\text{Spitze}", sx - 9, sy + 2, { anchor: "r", size: 13, bg: true });

  // Achsenkreuz unten links wie in kubisch-flaeche
  const o = proj(0, 0, 0);
  const dir = (p) => {
    const d = [p[0] - o[0], p[1] - o[1]];
    const n = Math.hypot(...d);
    return [(d[0] / n) * 24, (d[1] / n) * 24];
  };
  const [c0, c1] = [18, k.h - 20];
  for (const [p, lab] of [
    [proj(1, 0, 0), "x_1"],
    [proj(0, 1, 0), "x_2"],
  ]) {
    const [dx, dy] = dir(p);
    k.arrow(c0, c1, c0 + dx, c1 + dy, { color: C.achse, width: 1.2, head: 5 });
    k.tex(lab, c0 + dx * 1.3, c1 + dy * 1.3, { anchor: "c", color: C.achse, size: 13 });
  }
  return k.svg();
}
