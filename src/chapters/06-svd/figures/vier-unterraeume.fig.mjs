/**
 * Breites Bild zu S62, @beispiel:alle-unterraeume-einer-rang-1-matrix:
 * A = (1 1; 1 1; 0 0). Links der R^2 mit Zeilenraum span{v1} und Kern
 * span{v2}, rechts der R^3 mit Spaltenraum span{u1} und linkem Kern
 * span{u2, u3} (Ebene x1 + x2 = 0). v blau, u grün, σ orange wie im Text.
 * Zahlen: scripts/verify/FIG/b.mjs.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 620,
    h: 250,
    alt: "Links die Ebene R2 mit zwei senkrechten Geraden durch den Ursprung: der Zeilenraum in Richtung v1 gleich (1, 1) durch Wurzel 2 und der Kern in Richtung v2 gleich (1, minus 1) durch Wurzel 2. Ein Pfeil A führt nach rechts in den Raum R3: Dort liegt der Spaltenraum als Gerade in Richtung u1 gleich (1, 1, 0) durch Wurzel 2, senkrecht auf der Ebene des linken Kerns, die u2 und u3 aufspannen. v1 geht auf 2 u1, v2 auf den Nullvektor.",
  });
  const { C } = k;
  const s2 = Math.SQRT1_2;

  /* ---- links: R^2 ---- */
  const cx = 105;
  const cy = 132;
  const sc = 80; // Pixel je Einheit
  const P2 = (a, b) => [cx + sc * a, cy - sc * b];
  k.line(cx - 100, cy, cx + 100, cy, { color: C.gitter, width: 1 });
  k.line(cx, cy - 100, cx, cy + 100, { color: C.gitter, width: 1 });
  const L = 1.25;
  k.line(...P2(-L * s2 * 1.0, -L * s2), ...P2(L * s2, L * s2), { color: C.blau, width: 2.4 });
  k.line(...P2(-L * s2, L * s2), ...P2(L * s2, -L * s2), { color: C.blau, width: 1.4, dash: "5 4" });
  // rechter Winkel
  const q = 0.13;
  k.poly([P2(q * s2, q * s2), P2(q * s2 + q * s2, q * s2 - q * s2), P2(q * s2, -q * s2)], { color: C.text, width: 1 });
  k.arrow(...P2(0, 0), ...P2(s2, s2), { color: C.blau, width: 2, head: 8 });
  k.arrow(...P2(0, 0), ...P2(s2, -s2), { color: C.blau, width: 2, head: 8 });
  k.tex("\\bv_1", ...P2(s2 - 0.17, s2 + 0.02), { anchor: "br", color: C.blau, size: 15 });
  k.tex("\\bv_2", ...P2(s2 + 0.06, -s2 + 0.1), { anchor: "bl", color: C.blau, size: 15 });
  k.tex("\\col(\\bA^\\top)", ...P2(L * s2 - 0.05, L * s2 + 0.04), { anchor: "bl", color: C.blau, size: 14 });
  k.tex("\\operatorname{Kern}(\\bA)", ...P2(L * s2 - 0.05, -L * s2 - 0.04), { anchor: "tl", color: C.blau, size: 14 });
  k.tex("\\R^2", 14, 10, { anchor: "tl", color: C.achse, size: 15 });

  /* ---- Mitte: die Abbildung ---- */
  const mx0 = 262;
  const mx1 = 352;
  const my = 108;
  k.arrow(mx0, my, mx1, my, { color: C.text, width: 1.6, head: 8 });
  k.tex("\\bA", (mx0 + mx1) / 2, my - 6, { anchor: "b", size: 16 });
  k.tex("\\cblue{\\bv_1} \\mapsto \\corange{2}\\,\\cgreen{\\bu_1}", (mx0 + mx1) / 2, my + 12, { anchor: "t", size: 14 });
  k.tex("\\cblue{\\bv_2} \\mapsto \\bnull", (mx0 + mx1) / 2, my + 36, { anchor: "t", size: 14 });

  /* ---- rechts: R^3 ---- */
  const B = 1.15;
  const { proj, depth } = k.view3d({
    box: [
      [-B, B],
      [-B, B],
      [-B, B],
    ],
    az: 15,
    el: 22,
    rect: { x: 372, y: 8, w: 240, h: 236 },
  });
  const P = (v) => proj(...v);
  const D = (v) => depth(...v);
  const mul = (a, v) => v.map((t) => a * t);
  const add = (...vs) => vs[0].map((_, i) => vs.reduce((s, v) => s + v[i], 0));
  const u1 = [s2, s2, 0];
  const u2 = [-s2, s2, 0];
  const u3 = [0, 0, 1];

  // Koordinatenachsen, blass
  for (const [e, lab] of [
    [[1, 0, 0], "x_1"],
    [[0, 1, 0], "x_2"],
    [[0, 0, 1], "x_3"],
  ]) {
    k.line(...P(mul(-B, e)), ...P(mul(B, e)), { color: C.gitter, width: 1 });
    k.tex(lab, ...P(mul(B * 1.08, e)), { anchor: "c", color: C.blass, size: 12 });
  }

  // Gerade span{u1}: hintere Hälfte vor der Ebene zeichnen
  const Lu = 1.45;
  const ends = [mul(Lu, u1), mul(-Lu, u1)];
  const [back, front] = D(ends[0]) > D(ends[1]) ? ends : [ends[1], ends[0]];
  // hinter der Ebene blasser (Grün zur Hälfte mit Weiß gemischt): Grün hinter der
  // grünen Ebene wäre sonst nicht vom vorderen Teil zu unterscheiden
  const HINTEN = "#80CEB9";
  k.line(...P([0, 0, 0]), ...P(back), { color: HINTEN, width: 2.4 });
  // u1 zeigt in die hintere Hälfte: Pfeil ebenfalls vor der Ebene zeichnen,
  // damit die Ebene ihn sichtbar verdeckt (Okklusion)
  const u1hinten = D(u1) > D(mul(-1, u1));
  if (u1hinten) k.arrow(...P([0, 0, 0]), ...P(u1), { color: HINTEN, width: 2, head: 8 });

  // Ebene span{u2, u3}
  const a = 1.05;
  const b = 0.95;
  const corners = [add(mul(a, u2), mul(b, u3)), add(mul(-a, u2), mul(b, u3)), add(mul(-a, u2), mul(-b, u3)), add(mul(a, u2), mul(-b, u3))];
  k.poly(corners.map(P), { color: C.gruen, width: 1, fill: C.gruen, opacity: 0.2, close: true });
  k.poly(corners.map(P), { color: C.gruen, width: 1, close: true });

  k.line(...P([0, 0, 0]), ...P(front), { color: C.gruen, width: 2.4 });
  // rechter Winkel zwischen u1 und u3
  const w = 0.16;
  k.poly([P(mul(w, u1)), P(add(mul(w, u1), mul(w, u3))), P(mul(w, u3))], { color: C.text, width: 1 });
  for (const [v, lab, anc] of [
    [u1, "\\bu_1", "tl"],
    [u2, "\\bu_2", "br"],
    [u3, "\\bu_3", "bl"],
  ]) {
    if (!(v === u1 && u1hinten)) k.arrow(...P([0, 0, 0]), ...P(v), { color: C.gruen, width: 2, head: 8 });
    const [px, py] = P(mul(1.04, v));
    k.tex(lab, px + (anc.includes("l") ? 3 : -3), py, { anchor: anc, color: C.gruen, size: 15 });
  }
  k.tex("\\col(\\bA)", ...P(mul(1.0, front)), { anchor: "tl", color: C.gruen, size: 14 });
  k.tex("\\operatorname{Kern}(\\bA^\\top)", ...P(corners[0]), { anchor: "br", color: C.gruen, size: 14 });
  k.tex("\\R^3", 380, 10, { anchor: "tl", color: C.achse, size: 15 });

  return k.svg();
}
