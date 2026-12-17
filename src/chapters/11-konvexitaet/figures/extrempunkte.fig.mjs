/**
 * Breites Bild zu S112, Definition „Extrempunkt": Kreisscheibe (der ganze Rand
 * ist extrem), Quadrat [−1,1]² (nur die Ecken; (1,0) ist Mittelpunkt der
 * Strecke von (1,−½) nach (1,½)), Dreieck (die Ecken). Zahlen fürs Quadrat aus
 * dem Vertiefungskasten; Prüfung: scripts/verify/FIG/d.mjs.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 480,
    h: 178,
    alt: "Drei konvexe Mengen nebeneinander. Links eine Kreisscheibe, deren ganzer Rand orange markiert ist. In der Mitte das Quadrat von −1 bis 1 mit vier orangen Ecken; am rechten Rand eine grüne Strecke von (1, −1/2) nach (1, 1/2) mit dem nicht extremen Mittelpunkt (1, 0). Rechts ein Dreieck mit drei orangen Ecken.",
  });
  const { C } = k;
  const pw = k.w / 3;
  const R = 58; // Pixel je Einheit
  const cy = 78;
  const fillSet = (pts) => {
    k.poly(pts, { color: "none", width: 0, fill: C.blau, opacity: 0.15, close: true });
    k.poly(pts, { color: C.blau, width: 1.4, close: true });
  };
  const label = (src, i) => k.tex(src, pw * i + pw / 2, k.h - 4, { anchor: "b", size: 14 });

  // Kreisscheibe
  {
    const cx = pw / 2;
    const circ = Array.from({ length: 96 }, (_, i) => [cx + R * Math.cos((i * Math.PI) / 48), cy + R * Math.sin((i * Math.PI) / 48)]);
    fillSet(circ);
    k.poly(circ, { color: C.orange, width: 3.2, close: true });
    label("\\text{Kreisscheibe}", 0);
  }
  // Quadrat [-1,1]^2
  {
    const cx = pw * 1.5;
    const P = ([a, b]) => [cx + R * a, cy - R * b];
    const sq = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ];
    fillSet(sq.map(P));
    const u = [1, -0.5];
    const w = [1, 0.5];
    k.line(...P(u), ...P(w), { color: C.gruen, width: 3 });
    k.dot(...P(u), { color: C.gruen, r: 3.2 });
    k.dot(...P(w), { color: C.gruen, r: 3.2 });
    k.dot(...P([1, 0]), { color: C.text, hollow: true, r: 3.6 });
    for (const c of sq) k.dot(...P(c), { color: C.orange, r: 5 });
    k.tex("(1,0)^\\top", P([1, 0])[0] - 7, P([1, 0])[1], { anchor: "r", size: 14 });
    label("\\text{Quadrat } [-1,1]^2", 1);
  }
  // Dreieck
  {
    const cx = pw * 2.5;
    const tri = [
      [cx - R, cy + R],
      [cx + R, cy + R],
      [cx - 0.35 * R, cy - R],
    ];
    fillSet(tri);
    for (const c of tri) k.dot(...c, { color: C.orange, r: 5 });
    label("\\text{Dreieck}", 2);
  }
  return k.svg();
}
