/**
 * Randbild zu S33 („Geometrisch: …"): D = diag(3, 1) bildet den Einheitskreis
 * auf die achsenparallele Ellipse mit Halbachsen 3 und 1 ab; die längste
 * Halbachse (orange, Bild von e1) ist ‖D‖₂ = 3. Alle Zahlen aus dem Text.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 128,
    alt: "Einheitskreis gestrichelt um den Nullpunkt, darum die flache Bildellipse von D mit Halbachsen 3 waagrecht und 1 senkrecht. Pfeil von e1 auf 3 e1 als längste Halbachse.",
  });
  const { C } = k;
  const sx = k.scale([-3.35, 3.35], [0, k.w]);
  const u = sx(1) - sx(0);
  const cy = 56;
  const P = ([a, b]) => [sx(a), cy - u * b];

  // Achsen
  k.line(0, cy, k.w, cy, { color: C.gitter, width: 1 });
  k.line(sx(0), cy - u * 1.6, sx(0), cy + u * 1.6, { color: C.gitter, width: 1 });

  // Bildellipse und Einheitskreis
  const ell = [];
  const circ = [];
  for (let i = 0; i <= 160; i++) {
    const t = (2 * Math.PI * i) / 160;
    ell.push(P([3 * Math.cos(t), Math.sin(t)]));
    circ.push(P([Math.cos(t), Math.sin(t)]));
  }
  k.poly(ell, { color: "none", fill: C.blau, opacity: 0.12, close: true });
  k.poly(ell, { color: C.blau, width: 2, close: true });
  k.poly(circ, { color: C.achse, width: 1.3, dash: "4 3", close: true });

  // Halbachsen: lange (Bild von e1) orange, kurze (Bild von e2) blau
  k.arrow(...P([0, 0]), ...P([3, 0]), { color: C.orange, width: 2.4, head: 8 });
  k.arrow(...P([0, 0]), ...P([0, 1]), { color: C.text, width: 1.6, head: 7 });
  k.dot(...P([1, 0]), { r: 3, color: C.text });
  k.tex("\\be_1", sx(1) + 2, cy - 4, { anchor: "bl", size: 14 });
  k.tex("\\bD\\be_1 = 3\\be_1", k.w - 4, k.h - 4, { anchor: "br", color: C.orange, size: 14 });
  k.tex("1", sx(0) - 5, cy - u * 0.55, { anchor: "r", size: 14 });

  // Beschriftung unter der Figur
  k.tex("\\|\\bD\\|_2 = 3", 4, k.h - 4, { anchor: "bl", color: C.orange, size: 14 });
  return k.svg();
}
