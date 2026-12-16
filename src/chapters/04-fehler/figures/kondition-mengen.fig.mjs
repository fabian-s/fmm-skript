/**
 * Breites Bild zu S42 (Einleitung Kondition): die Menge E der plausiblen
 * Inputs um x und ihr Bild R = f(E). Oben gut konditioniert (R klein wie E),
 * unten schlecht konditioniert (R lang gestreckt). Unten zusätzlich ein Punkt
 * x̃ ∈ E (rot) und sein Bild f(x̃). Schematisch: f in jeder Zeile lokal
 * linear, M = Drehung um 15° · diag(s1, s2), Faktoren frei gewählt.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 540,
    h: 196,
    alt: "Zwei Zeilen. Links jeweils eine kleine Kreisscheibe E um den Punkt x, ein Pfeil f nach rechts zur Bildmenge R um f(x). Oben ist R eine ähnlich kleine Scheibe, unten eine lange, schmale Ellipse. Unten liegt ein roter Punkt x-Schlange in E, sein Bild liegt weit von f(x) entfernt.",
  });
  const { C } = k;
  const r = 22;
  const ex = 95;
  const fx = 300;
  const rows = [
    { y: 54, s: [1.25, 1.0], lab: "\\text{gut konditioniert}" },
    { y: 150, s: [3.2, 0.38], lab: "\\text{schlecht konditioniert}" },
  ];
  const a = (-15 * Math.PI) / 180;
  const M = (s, [dx, dy]) => {
    // dy nach oben positiv; Rückgabe in Pixeln (y nach unten)
    const px = s[0] * dx;
    const py = s[1] * dy;
    const qx = Math.cos(a) * px - Math.sin(a) * py;
    const qy = Math.sin(a) * px + Math.cos(a) * py;
    return [qx, -qy];
  };
  const circlePts = (n = 100) => {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = (2 * Math.PI * i) / n;
      pts.push([r * Math.cos(t), r * Math.sin(t)]);
    }
    return pts;
  };
  for (const [idx, row] of rows.entries()) {
    const E = circlePts().map(([dx, dy]) => [ex + dx, row.y - dy]);
    k.poly(E, { color: "none", fill: C.blau, opacity: 0.15, close: true });
    k.poly(E, { color: C.blau, width: 1.6, close: true });
    k.dot(ex, row.y, { r: 3, color: C.text });
    k.tex("\\bx", ex - 4, row.y - 3, { anchor: "br", size: 15 });
    k.tex("E", ex - r - 6, row.y, { anchor: "r", color: C.blau, size: 15 });

    const Rp = circlePts().map((d) => {
      const [qx, qy] = M(row.s, d);
      return [fx + qx, row.y + qy];
    });
    k.poly(Rp, { color: "none", fill: C.gruen, opacity: 0.15, close: true });
    k.poly(Rp, { color: C.gruen, width: 1.6, close: true });
    k.dot(fx, row.y, { r: 3, color: C.text });
    k.tex("f(\\bx)", fx - 6, row.y - (idx === 0 ? 30 : 12), { anchor: "b", size: 15 });
    k.line(fx - 3, row.y - (idx === 0 ? 30 : 12), fx, row.y - 3, { color: C.text, width: 0.8 });

    k.arrow(ex + r + 14, row.y, fx - 95, row.y, { color: C.text, width: 1.6 });
    k.tex("f", (ex + r + 14 + fx - 95) / 2, row.y - 5, { anchor: "b", size: 15 });
    k.tex(row.lab, 534, row.y, { anchor: "r", color: C.achse, size: 14 });
  }
  // R = f(E) einmal beschriften
  const R0 = M(rows[0].s, [0, -r]);
  k.tex("R = f(E)", fx, rows[0].y + R0[1] + 5, { anchor: "t", color: C.gruen, size: 15 });

  // gestörter Input unten
  const row = rows[1];
  const d = [0.8 * r, 0];
  k.dot(ex + d[0], row.y - d[1], { r: 3.5, color: C.rot });
  k.tex("\\wt{\\bx}", ex + d[0] + 5, row.y + 3, { anchor: "tl", color: C.rot, size: 15 });
  const q = M(row.s, d);
  k.dot(fx + q[0], row.y + q[1], { r: 3.5, color: C.rot });
  k.tex("f(\\wt{\\bx})", fx + q[0] + 2, row.y + q[1] + 6, { anchor: "t", color: C.rot, size: 15 });
  return k.svg();
}
