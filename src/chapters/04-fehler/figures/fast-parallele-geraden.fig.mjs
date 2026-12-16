/**
 * Randbild zu S42, @beispiel:lgs-kleine-stoerung-grosse-wirkung: in der
 * (y1, y2)-Ebene die Geraden y1 + y2 = 2 (erste Gleichung), y1 + 1,05 y2 = 2,05
 * (zweite, blau) und die verschobene y1 + 1,05 y2 = 2,10 (rot gestrichelt).
 * Schnittpunkte y = (1; 1) und ỹ = (0; 2) aus dem Text; Abstand der beiden
 * parallelen Geraden ≈ 0,035 (nachgerechnet in scripts/verify/FIG/a.mjs).
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 240, // gleicher Maßstab in x und y (Winkel und Kreise unverzerrt)
    alt: "Ebene mit den Achsen y1 und y2 und drei fast parallelen fallenden Geraden. Die erste Gerade schneidet die blaue zweite in (1, 1) und die rot gestrichelte, leicht verschobene zweite Gerade in (0, 2).",
  });
  const { C } = k;
  const sx = k.scale([-0.55, 2.35], [0, k.w]);
  const sy = k.scale([-0.25, 2.65], [k.h, 0]);
  const P = (a, b) => [sx(a), sy(b)];

  // Achsen
  k.arrow(...P(-0.55, 0), ...P(2.35, 0), { color: C.achse, width: 1, head: 6 });
  k.arrow(...P(0, -0.25), ...P(0, 2.65), { color: C.achse, width: 1, head: 6 });
  k.tex("y_1", k.w - 4, sy(0) - 4, { anchor: "br", color: C.achse, size: 14 });
  k.tex("y_2", sx(0) + 5, 3, { anchor: "tl", color: C.achse, size: 14 });
  for (const t of [1, 2]) {
    k.line(sx(t), sy(0) - 3, sx(t), sy(0) + 3, { color: C.achse, width: 1 });
    k.tex(String(t), sx(t), sy(0) + 5, { anchor: "t", color: C.achse, size: 13 });
    k.line(sx(0) - 3, sy(t), sx(0) + 3, sy(t), { color: C.achse, width: 1 });
  }
  k.tex("1", sx(0) - 5, sy(1), { anchor: "r", color: C.achse, size: 13 });

  // Geraden y1 = c - a*y2, über y2 parametrisiert
  const lineY2 = (a, c, opts) => {
    const y2a = -0.25;
    const y2b = 2.65;
    k.line(...P(c - a * y2a, y2a), ...P(c - a * y2b, y2b), opts);
  };
  lineY2(1, 2, { color: C.text, width: 1.6 });
  lineY2(1.05, 2.05, { color: C.blau, width: 1.6 });
  lineY2(1.05, 2.1, { color: C.rot, width: 1.6, dash: "5 3" });

  // Schnittpunkte
  k.dot(...P(1, 1), { r: 4, color: C.blau });
  k.dot(...P(0, 2), { r: 4, color: C.rot });
  k.tex("\\by = (1;\\ 1)", P(1, 1)[0] - 8, P(1, 1)[1] + 8, { anchor: "tr", color: C.blau, size: 14 });
  k.tex("\\wt{\\by} = (0;\\ 2)", P(0, 2)[0] + 9, P(0, 2)[1] + 2, { anchor: "l", color: C.rot, size: 14 });
  return k.svg();
}
