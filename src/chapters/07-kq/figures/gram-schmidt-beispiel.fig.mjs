/**
 * Randbild zu S74, @beispiel:qr-zerlegung-via-gram-schmidt: alles spielt in
 * der x1x3-Ebene (= col(A)). q1 = (1,0,0), a2 = (2,0,2), R12 q1 = (2,0,0),
 * q̃2 = (0,0,2), q2 = (0,0,1); q3 = (0,1,0) steht senkrecht auf der Bildebene.
 * Alle Zahlen stehen im Text.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 221, // gleicher Maßstab in x und y (Winkel und Kreise unverzerrt)
    alt: "Ebene mit waagerechter Achse x1 und senkrechter Achse x3. Vom Ursprung: rot q1 der Länge 1 nach rechts, grün der doppelt so lange Anteil R12 q1, blau a2 schräg nach rechts oben zum Punkt (2, 2). Orange der senkrechte Rest der Länge 2 nach oben, darin violett q2 der Länge 1; ein gestricheltes Lot von der Spitze von a2 auf die x1-Achse.",
  });
  const { C } = k;
  const sx = k.scale([-0.45, 2.75], [0, k.w]);
  const sy = k.scale([-0.5, 2.45], [k.h, 0]);
  const P = (a, b) => [sx(a), sy(b)];
  const O = P(0, 0);

  // Achsen
  k.arrow(sx(-0.3), O[1], sx(2.7), O[1], { color: C.achse, width: 1, head: 6 });
  k.arrow(O[0], sy(-0.35), O[0], sy(2.4), { color: C.achse, width: 1, head: 6 });
  k.tex("x_1", sx(2.7), O[1] + 6, { anchor: "tr", color: C.achse, size: 13 });
  k.tex("x_3", O[0] - 6, sy(2.4), { anchor: "tr", color: C.achse, size: 13 });
  for (const v of [1, 2]) {
    k.line(sx(v), O[1] - 3, sx(v), O[1] + 3, { color: C.achse, width: 1 });
    k.line(O[0] - 3, sy(v), O[0] + 3, sy(v), { color: C.achse, width: 1 });
    k.tex(String(v), O[0] - 6, sy(v), { anchor: "r", color: C.achse, size: 13 });
  }

  // Lot von a2 auf die x1-Achse = verschobener Rest
  k.line(...P(2, 2), ...P(2, 0), { color: C.orange, width: 1.3, dash: "4 3" });

  // Projektionsanteil und q1
  k.arrow(...O, ...P(2, 0), { color: C.gruen, width: 4.2, head: 10 });
  k.arrow(...O, ...P(1, 0), { color: C.rot, width: 2, head: 8 });
  k.tex("\\cbred{\\bq_1}", sx(0.5), O[1] + 7, { anchor: "t", size: 15 });
  k.tex("\\cgreen{R_{12}}\\,\\cbred{\\bq_1}", sx(1.55), O[1] + 7, { anchor: "t", size: 15 });

  // Rest und q2
  k.arrow(...O, ...P(0, 2), { color: C.orange, width: 4.2, head: 10 });
  k.arrow(...O, ...P(0, 1), { color: C.violett, width: 2, head: 8 });
  k.tex("\\cborange{\\wt{\\bq}_2}", sx(0.1), sy(1.6), { anchor: "l", size: 15 });
  k.tex("\\cbpurp{\\bq_2}", sx(0.1), sy(0.6), { anchor: "l", size: 15 });

  // a2
  k.arrow(...O, ...P(2, 2), { color: C.blau, width: 2.2, head: 9 });
  k.tex("\\cblue{\\ba_2}", sx(2) - 4, sy(2) - 4, { anchor: "br", size: 15 });

  // q3 = e2 zeigt in die Bildebene hinein: x1 nach rechts, x3 nach oben, also
  // e1 × e3 = −e2 zum Betrachter (Rechtssystem) → Symbol ⊗ (Pfeilende)
  const [cx, cy] = [sx(-0.25), sy(-0.3)];
  k.raw(`<circle cx="${cx}" cy="${cy}" r="5" fill="none" stroke="${C.text}" stroke-width="1.1"/>`);
  k.line(cx - 3.3, cy - 3.3, cx + 3.3, cy + 3.3, { color: C.text, width: 1.1 });
  k.line(cx - 3.3, cy + 3.3, cx + 3.3, cy - 3.3, { color: C.text, width: 1.1 });
  k.tex("\\bq_3", sx(-0.25) + 8, sy(-0.3), { anchor: "l", size: 14 });

  return k.svg();
}
