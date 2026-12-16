/**
 * Randbild zu S106, Beispiel „Gradient der euklidischen Norm": Graph von
 * h(x) = ‖x‖₂ über der Kreisscheibe ‖x‖ ≤ 7,4 (Fenster frei gewählt), ein
 * Kegel mit Spitze im Nullpunkt. Im Punkt x = (3, 4), h = 5: die Höhenlinie
 * ‖x‖ = 5 und die Mantellinie durch den Punkt; deren Richtung in der Ebene ist
 * der Gradient (0,6; 0,8), ihre Steigung 1. Die Spitze ist hohl markiert (kein
 * Gradient). Stil wie kubisch-flaeche (Konventionen der Erklärvideos): runder
 * Boden mit den Höhenkreisen, dieselben Kreise auf der Fläche; gleich weit
 * auseinanderliegende Kreise zeigen die konstante Steigung (keine Schüssel).
 * Eigenes Polarnetz auf view3d, weil `surface` nur Rechtecke kennt.
 * Zahlen: scripts/verify/FIG/e.mjs.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 210,
    alt: "Schattierte Fläche, der Graph der euklidischen Norm über einer Kreisscheibe um den Nullpunkt: ein nach oben offener Kegel mit der Spitze im Nullpunkt, dort ein hohler Punkt. Auf dem Kegel gleich weit auseinanderliegende Höhenkreise, darunter ein grauer runder Boden mit denselben Kreisen. Auf der hinteren Wand ein dunkler Kreis auf Höhe 5 und eine Gerade von der Spitze durch den Punkt über (3, 4); ein oranger Pfeil auf ihr zeigt vom Punkt radial nach außen.",
  });
  const { C } = k;
  const R = 7.4; // Rand der Kreisscheibe = Ende der Mantellinie
  const ZF = -2.2; // Höhe des Bodens
  const zs = 0.8; // Höhenstauchung fürs Bild
  const line = (n, g) => Array.from({ length: n + 1 }, (_, i) => g(i / n));
  // Kamera: (3, 4) liegt auf der hinteren Seitenwand, die Mantellinie wenig verkürzt
  const { proj: pr, depth } = k.view3d({
    box: [
      [-R, R],
      [-R, R],
      [ZF * zs, R * zs],
    ],
    az: -33,
    el: 48,
    // Quader-Ecken liegen außerhalb der Kreisscheibe: Rechteck größer als das Bild
    rect: { x: -10, y: -19, w: k.w - 22, h: k.h + 20 },
  });
  // Datenpunkt (x1, x2, h) → Bild, Höhe gestaucht
  const proj = (x, y, z) => pr(x, y, z * zs);

  // Boden: Kreisscheibe mit den Höhenkreisen
  const circ = (r, z, n = 72) => line(n, (t) => proj(r * Math.cos(2 * Math.PI * t), r * Math.sin(2 * Math.PI * t), z));
  k.poly(circ(R, ZF), { color: C.gitter, width: 0.8, fill: C.flaeche, close: true });
  for (let r = 1; r < R; r++) k.poly(circ(r, ZF), { color: C.blass, width: 0.8 });

  // Kegel: Vierecke im (ρ, φ)-Gitter, schattiert, hinten zuerst
  const Lv = [-0.4, -0.6, 0.7];
  const Ln = Math.hypot(...Lv);
  const hex = (col) => [1, 3, 5].map((i) => parseInt(col.slice(i, i + 2), 16));
  const base = hex(C.blau);
  const mix = (t) => "#" + base.map((c) => Math.round(255 - (255 - c) * t).toString(16).padStart(2, "0")).join("");
  const nr = 8;
  const np = 48;
  const pt = (rho, phi) => [rho * Math.cos(phi), rho * Math.sin(phi), rho];
  const quads = [];
  for (let i = 0; i < nr; i++)
    for (let j = 0; j < np; j++) {
      const r0 = (R * i) / nr;
      const r1 = (R * (i + 1)) / nr;
      const p0 = (2 * Math.PI * j) / np;
      const p1 = (2 * Math.PI * (j + 1)) / np;
      const q = [pt(r0, p0), pt(r1, p0), pt(r1, p1), pt(r0, p1)];
      const pm = (p0 + p1) / 2;
      // Normale der Fläche z = zs·‖x‖: (−zs cos φ, −zs sin φ, 1)
      const nrm = [-zs * Math.cos(pm), -zs * Math.sin(pm), 1];
      const lam = Math.max(0, (nrm[0] * Lv[0] + nrm[1] * Lv[1] + nrm[2] * Lv[2]) / (Math.hypot(...nrm) * Ln));
      const fill = mix(0.18 + 0.55 * (1 - lam));
      const d = q.reduce((s, p) => s + depth(p[0], p[1], p[2] * zs), 0) / 4;
      const pts = q.map((p) => proj(...p));
      quads.push({ d, svg: `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`, fill });
    }
  quads.sort((a, b) => b.d - a.d);
  for (const q of quads) k.raw(`<path d="${q.svg}" fill="${q.fill}" stroke="${q.fill}" stroke-width="0.6" stroke-linejoin="round"/>`);
  // Blick von oben steiler als die Mantellinien: die Innenseite verdeckt sich nicht
  // selbst, Linien auf dem Kegel dürfen deshalb einfach obenauf liegen.
  for (let r = 1; r < R; r++) if (r !== 5) k.poly(circ(r, r), { color: "#ffffff", width: 0.8, opacity: 0.7 });
  k.poly(circ(R, R), { color: C.blau, width: 1 });
  // Höhenlinie ‖x‖ = 5
  k.poly(line(64, (t) => proj(5 * Math.cos(2 * Math.PI * t), 5 * Math.sin(2 * Math.PI * t), 5)), { color: C.text, width: 1.2 });
  // Mantellinie durch (3, 4): Richtung (0,6; 0,8)
  k.poly(
    line(16, (t) => [0.6 * 7.4 * t, 0.8 * 7.4 * t]).map(([x, y]) => proj(x, y, Math.hypot(x, y))),
    { color: C.gruen, width: 2 }
  );
  // Gradientenrichtung: Pfeil auf der Mantellinie, vom Punkt radial nach außen
  const [ax, ay] = proj(3, 4, 5);
  const [bx, by] = proj(3 + 0.6 * 2.2, 4 + 0.8 * 2.2, 5 + 2.2);
  k.arrow(ax, ay, bx, by, { color: C.orange, width: 2.4, head: 8 });
  k.dot(ax, ay, { r: 3.5, color: C.text });
  const [sx, sy] = proj(0, 0, 0);
  k.dot(sx, sy, { r: 3.5, color: C.text, hollow: true });
  // Beschriftungen außerhalb des Kegels, die Spitze mit Hinweislinie
  const [rx] = proj(R * Math.cos(0.3), R * Math.sin(0.3), R);
  k.tex("(3,4)", Math.max(ax + 8, rx + 4), ay + 2, { anchor: "l", size: 13 });
  const lab = k.tex("\\text{Spitze}", 4, sy + 26, { anchor: "l", size: 13 });
  k.line(lab.left + lab.width + 3, sy + 24, sx - 5, sy + 3, { color: C.text, width: 0.8 });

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
