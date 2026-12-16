/**
 * Randbild zu S54, @beispiel:spd-nachweis-quadratisch-ergaenzen: die
 * quadratische Form f(x) = x^T A x = 4x1² + 4x1x2 + 3x2² zu A = (4 2; 2 3)
 * als Fläche über der Ellipse {f ≤ 4} (Ausschnitt frei gewählt; der Rand
 * liegt dann auf gleicher Höhe und die Schüssel ist als solche lesbar).
 * Darunter die Ebene auf Höhe 0 als grauer Boden mit den Höhenlinien
 * f = 1, 2, 3, 5 und gestrichelt der Ellipse {f = 4}; die Schüssel berührt
 * ihn nur im Ursprung (Konventionen der Erklärvideos, wie kubisch-flaeche). Zahlen: scripts/verify/FIG/b.mjs.
 *
 * Parametrisierung: x(ρ, φ) = ρ · u/√f(u) mit u = (cos φ, sin φ), dann ist
 * f(x) = ρ², ρ ∈ [0, 2].
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 190,
    alt: "Graph der quadratischen Form 4 x1 Quadrat plus 4 x1 x2 plus 3 x2 Quadrat als schattierte Schüssel mit schräg liegendem elliptischem Rand und hellen Höhenlinien, schräg von oben gesehen. Darunter die Ebene auf Höhe 0 als grauer Boden mit Höhenellipsen, gestrichelt dieselbe Ellipse wie der Rand. Die Schüssel berührt diese Ebene nur im Ursprung, dort unten in der Schüssel ein roter Punkt.",
  });
  const { C } = k;
  const f = (a, b) => 4 * a * a + 4 * a * b + 3 * b * b;
  const zs = 0.16; // Höhenstauchung fürs Bild
  const R = 2; // Rand bei f = R² = 4
  const RB = 2.6; // Boden bis f = RB²
  const pt = (rho, phi) => {
    const u = [Math.cos(phi), Math.sin(phi)];
    const s = rho / Math.sqrt(f(...u));
    return [u[0] * s, u[1] * s, rho * rho * zs];
  };
  const x1m = Math.sqrt(1.5) * 1.02; // max |x1| auf {f = 4}
  const x2m = Math.sqrt(2) * 1.02; // max |x2| auf {f = 4}
  // Kamera: Blickrichtung 43° neben den Eigenrichtungen von A (38° und 128°),
  // steiler als die steilste vordere Wand (50°): die ganze Innenseite samt
  // Berührpunkt ist sichtbar
  const { proj, depth } = k.view3d({
    box: [
      [(-x1m * RB) / R, (x1m * RB) / R],
      [(-x2m * RB) / R, (x2m * RB) / R],
      [0, R * R * zs],
    ],
    az: 5,
    el: 52,
    rect: { x: 2, y: 6, w: k.w - 4, h: k.h - 8 },
  });
  const P = (p) => proj(...p);

  const np = 60;
  const ring = (rho, z) =>
    Array.from({ length: np + 1 }, (_, j) => {
      const p = pt(rho, (2 * Math.PI * j) / np);
      return P([p[0], p[1], z ?? p[2]]);
    });

  // Boden: Ebene auf Höhe 0, hellgrau, mit den Höhenlinien f = 1, 2, 3, 4 und 5
  // (f = 4 gestrichelt: der Ausschnitt); die Schüssel verdeckt, was unter ihr liegt
  k.poly(ring(RB, 0), { color: C.gitter, width: 0.8, fill: C.flaeche, close: true });
  for (const c of [1, 2, 3, 5]) k.poly(ring(Math.sqrt(c), 0), { color: C.blass, width: 0.8 });
  k.poly(ring(R, 0), { color: C.achse, width: 1, dash: "3 2.5" });

  // Fläche: Vierecke im (ρ, φ)-Gitter, schattiert, hinten zuerst
  const Lv = [-0.4, -0.6, 0.7];
  const Ln = Math.hypot(...Lv);
  const hex = (col) => [1, 3, 5].map((i) => parseInt(col.slice(i, i + 2), 16));
  const base = hex(C.blau);
  const mix = (t) => "#" + base.map((c) => Math.round(255 - (255 - c) * t).toString(16).padStart(2, "0")).join("");
  const nr = 8;
  const quads = [];
  for (let i = 0; i < nr; i++)
    for (let j = 0; j < np; j++) {
      const r0 = (R * i) / nr;
      const r1 = (R * (i + 1)) / nr;
      const p0 = (2 * Math.PI * j) / np;
      const p1 = (2 * Math.PI * (j + 1)) / np;
      const q = [pt(r0, p0), pt(r1, p0), pt(r1, p1), pt(r0, p1)];
      const m = pt((r0 + r1) / 2, (p0 + p1) / 2);
      // Normale der Fläche z = zs·f: (−zs·∂f/∂x1, −zs·∂f/∂x2, 1)
      const g = [zs * (8 * m[0] + 4 * m[1]), zs * (4 * m[0] + 6 * m[1])];
      const nrm = [-g[0], -g[1], 1];
      const lam = Math.max(0, (nrm[0] * Lv[0] + nrm[1] * Lv[1] + nrm[2] * Lv[2]) / (Math.hypot(...nrm) * Ln));
      const fill = mix(0.18 + 0.55 * (1 - lam));
      const d = q.reduce((s, p) => s + depth(...p), 0) / 4;
      const pts = q.map(P);
      quads.push({ d, svg: `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`, fill });
    }
  quads.sort((a, b) => b.d - a.d);
  for (const q of quads) k.raw(`<path d="${q.svg}" fill="${q.fill}" stroke="${q.fill}" stroke-width="0.6" stroke-linejoin="round"/>`);
  // Blick steiler als jede Wand: die Innenseite verdeckt sich nicht selbst, die
  // Höhenlinien f = 1, 2, 3 auf der Schüssel liegen einfach obenauf
  for (const c of [1, 2, 3]) k.poly(ring(Math.sqrt(c)), { color: "#ffffff", width: 0.8, opacity: 0.7 });
  // Rand f = 4
  k.poly(ring(R), { color: C.blau, width: 1.3 });

  // Ursprung: Berührpunkt mit dem Boden, Beschriftung außerhalb mit Hinweislinie
  const O = P([0, 0, 0]);
  k.dot(...O, { r: 3.5, color: C.rot });
  const lab = k.tex("f(\\bnull) = 0", k.w - 4, 40, { anchor: "r", size: 14, color: C.rot });
  k.line(lab.left + 6, lab.top + lab.height + 2, O[0] + 3, O[1] - 3, { color: C.rot, width: 0.8 });
  k.tex("f(\\bx) = \\bx^\\top\\bA\\bx", 6, 4, { anchor: "tl", size: 14 });

  // kleines Achsenkreuz unten links
  const dir = (p) => {
    const d = [p[0] - O[0], p[1] - O[1]];
    const nn = Math.hypot(...d);
    return [(d[0] / nn) * 22, (d[1] / nn) * 22];
  };
  const [c0, c1] = [22, k.h - 22];
  for (const [p, lab] of [
    [P([1, 0, 0]), "x_1"],
    [P([0, 1, 0]), "x_2"],
  ]) {
    const [dx, dy] = dir(p);
    k.arrow(c0, c1, c0 + dx, c1 + dy, { color: C.achse, width: 1.2, head: 5 });
    k.tex(lab, c0 + dx * 1.4, c1 + dy * 1.4, { anchor: "c", color: C.achse, size: 13 });
  }
  return k.svg();
}
