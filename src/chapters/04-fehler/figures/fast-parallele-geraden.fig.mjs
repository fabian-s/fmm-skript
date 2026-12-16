/**
 * Randbild zu S42, @beispiel:lgs-kleine-stoerung-grosse-wirkung: in der
 * (y1, y2)-Ebene die Geraden der ersten Gleichung y1 + y2 = 2 (schwarz), der
 * zweiten y1 + 1,05 y2 = 2,05 (blau) und der verschobenen zweiten
 * y1 + 1,05 y2 = 2,10 (rot gestrichelt); Schlüssel mit den Gleichungen unter
 * dem Achsenkreuz. Schnittpunkte y = (1; 1) und ỹ = (0; 2) aus dem Text.
 * Die Verschiebung (Abstand der beiden parallelen Geraden ≈ 0,034) ist im
 * Achsenmaßstab kaum zu sehen und steht deshalb in einer Lupe (8-fach); der
 * Weg des Schnittpunkts (√2 ≈ 1,41) als Maßpfeil daneben.
 * Zahlen: scripts/verify/FIG/a.mjs.
 */
export const GERADEN = [
  // a1 y1 + a2 y2 = c
  { a: [1, 1], c: 2, tex: "y_1 + y_2 = 2", rolle: "erste" },
  { a: [1, 1.05], c: 2.05, tex: "y_1 + 1{,}05\\,y_2 = 2{,}05", rolle: "zweite" },
  { a: [1, 1.05], c: 2.1, tex: "y_1 + 1{,}05\\,y_2 = 2{,}10", rolle: "verschoben" },
];
export const ABSTAND = "0{,}034"; // Abstand der beiden parallelen Geraden
export const WEG = "\\sqrt2 \\approx 1{,}41"; // ‖ỹ − y‖₂
export const LUPE = { mitte: [1.6, 0.44], faktor: 8 };

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 318,
    alt: "Achsenkreuz y1, y2 im gleichen Maßstab mit drei fast deckungsgleichen fallenden Geraden: grau die erste Gleichung, blau die zweite, rot gestrichelt die verschobene zweite. Schwarz und blau schneiden sich in y = (1, 1), schwarz und rot in ỹ = (0, 2); ein Maßpfeil neben den Geraden zeigt den Weg des Schnittpunkts, Wurzel 2, etwa 1,41. Eine kreisförmige Lupe unten links vergrößert eine Stelle der Geraden achtfach: Dort sieht man, dass die rote Gerade nur um 0,034 neben der blauen liegt. Unter dem Achsenkreuz ein Schlüssel mit den drei Gleichungen.",
  });
  const { C } = k;
  const farbe = [C.text, C.blau, C.rot];
  const strich = [undefined, undefined, "5 3"];
  // gleicher Maßstab: 2,8 Einheiten auf 240 px in beiden Richtungen
  const sx = k.scale([-0.3, 2.5], [0, 240]);
  const sy = k.scale([-0.3, 2.5], [240, 0]);
  const P = (a, b) => [sx(a), sy(b)];

  // Achsen
  k.arrow(...P(-0.3, 0), ...P(2.5, 0), { color: C.achse, width: 1, head: 6 });
  k.arrow(...P(0, -0.3), ...P(0, 2.5), { color: C.achse, width: 1, head: 6 });
  k.tex("y_1", 238, sy(0) - 4, { anchor: "br", color: C.achse, size: 14 });
  k.tex("y_2", sx(0) + 6, 2, { anchor: "tl", color: C.achse, size: 14 });
  for (const t of [1, 2]) {
    k.line(sx(t), sy(0) - 3, sx(t), sy(0) + 3, { color: C.achse, width: 1 });
    // y1 = 2 ohne Zahl: dort laufen die Geraden durch die Achse
    if (t === 1) k.tex(String(t), sx(t), sy(0) + 5, { anchor: "t", color: C.achse, size: 13 });
    k.line(sx(0) - 3, sy(t), sx(0) + 3, sy(t), { color: C.achse, width: 1 });
    k.tex(String(t), sx(0) - 5, sy(t), { anchor: "r", color: C.achse, size: 13 });
  }

  // Gerade a1 y1 + a2 y2 = c als Strecke über y2 ∈ [y2a, y2b]
  const punkt = ({ a, c }, y2) => [(c - a[1] * y2) / a[0], y2];
  GERADEN.forEach((g, i) => {
    k.line(...P(...punkt(g, -0.3)), ...P(...punkt(g, 2.5)), { color: farbe[i], width: 1.6, dash: strich[i] });
  });

  // Maßpfeil für den Weg des Schnittpunkts, parallel zur Strecke y → ỹ,
  // um 0,28 nach rechts oben versetzt (über den Geraden ist Platz)
  const d = 0.28;
  const [m1, m2] = [P(1 + d, 1 + d), P(d, 2 + d)];
  for (const [[ax, ay], [bx, by]] of [
    [P(1, 1), m1],
    [P(0, 2), m2],
  ])
    k.line(ax + (bx - ax) * 0.25, ay + (by - ay) * 0.25, bx + (bx - ax) * 0.12, by + (by - ay) * 0.12, { color: C.achse, width: 0.8 });
  k.arrow(...m1, ...m2, { color: C.text, width: 1.3, head: 6 });
  k.tex(WEG, sx(0.5 + d) + 9, sy(1.5 + d) - 2, { anchor: "bl", size: 14 });

  // Schnittpunkte
  k.dot(...P(1, 1), { r: 3.8, color: C.blau });
  k.dot(...P(0, 2), { r: 3.8, color: C.rot });
  // Beschriftungen unterhalb der Geraden (oben rechts liegt der Maßpfeil)
  k.tex("\\by", sx(1) + 2, sy(1) + 16, { anchor: "tl", color: C.blau, size: 15 });
  k.tex("\\wt{\\by}", sx(0) - 5, sy(2) + 9, { anchor: "tr", color: C.rot, size: 15 });

  // Lupe: Kreis um LUPE.mitte (Daten), faktor-fach vergrößert, unten links
  const R = 32;
  const [lx, ly] = [sx(0.6), sy(0.62)];
  const [qx, qy] = P(...LUPE.mitte);
  const r0 = R / LUPE.faktor;
  k.raw(`<circle cx="${qx.toFixed(1)}" cy="${qy.toFixed(1)}" r="${r0.toFixed(1)}" fill="none" stroke="${C.achse}" stroke-width="1"/>`);
  // Verbindung: Tangenten-ähnlich als Strecke zwischen den Kreisrändern
  const ang = Math.atan2(qy - ly, qx - lx);
  k.line(lx + R * Math.cos(ang), ly + R * Math.sin(ang), qx - r0 * Math.cos(ang), qy - r0 * Math.sin(ang), { color: C.achse, width: 0.8 });
  k.raw(`<circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="${R}" fill="${C.grund}" stroke="${C.achse}" stroke-width="1"/>`);
  // Geraden in der Lupe: Pixel um (qx, qy) mit faktor gestreckt, am Kreis abgeschnitten
  const lupe = ([px, py]) => [lx + (px - qx) * LUPE.faktor, ly + (py - qy) * LUPE.faktor];
  const imKreis = (A, B) => {
    // Strecke A→B auf den Kreis (lx, ly, R − 1) beschneiden
    const [dx, dy] = [B[0] - A[0], B[1] - A[1]];
    const [fx, fy] = [A[0] - lx, A[1] - ly];
    const a = dx * dx + dy * dy;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - (R - 1) ** 2;
    const disc = Math.sqrt(b * b - 4 * a * c);
    const t0 = Math.max(0, (-b - disc) / (2 * a));
    const t1 = Math.min(1, (-b + disc) / (2 * a));
    return [
      [A[0] + t0 * dx, A[1] + t0 * dy],
      [A[0] + t1 * dx, A[1] + t1 * dy],
    ];
  };
  GERADEN.forEach((g, i) => {
    const [A, B] = imKreis(lupe(P(...punkt(g, LUPE.mitte[1] - 0.2))), lupe(P(...punkt(g, LUPE.mitte[1] + 0.2))));
    k.line(...A, ...B, { color: farbe[i], width: 1.6, dash: strich[i] });
  });
  // Abstand blau – rot in der Lupe: Lot von der blauen auf die rote Gerade
  {
    const [g2, g3] = [GERADEN[1], GERADEN[2]];
    const n = Math.hypot(...g2.a);
    const fuss = punkt(g2, LUPE.mitte[1] + 0.012);
    const ziel = [fuss[0] + ((g3.c - g2.c) / n) * (g2.a[0] / n), fuss[1] + ((g3.c - g2.c) / n) * (g2.a[1] / n)];
    const [A, B] = [lupe(P(...fuss)), lupe(P(...ziel))];
    k.arrow(...A, ...B, { color: C.text, width: 1, head: 4.5 });
    k.arrow(...B, ...A, { color: C.text, width: 1, head: 4.5 });
  }
  k.tex(ABSTAND, lx - 10, ly - R - 3, { anchor: "b", size: 14 });

  // Schlüssel unter dem Achsenkreuz
  GERADEN.forEach((g, i) => {
    const y = 262 + i * 19;
    k.line(6, y, 30, y, { color: farbe[i], width: 1.6, dash: strich[i] });
    k.tex(g.tex, 37, y, { anchor: "l", color: farbe[i], size: 14 });
  });
  k.tex("\\text{(verschoben)}", 236, 262 + 2 * 19, { anchor: "r", color: C.rot, size: 13 });
  return k.svg();
}
