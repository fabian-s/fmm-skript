/**
 * Breites Bild zu S94, Beispiel „Die Tensorproduktbasis von P₁ ⊗ P₁":
 * die vier Basisfunktionen 1, x, y, xy auf [0,1]² als Flächen, alle mit
 * derselben Kamera und derselben z-Skala (0 bis 1).
 *
 * k.surface passt jede Fläche einzeln in ihr Rechteck ein; für eine gemeinsame
 * Skala zeichnen wir die Flächen deshalb selbst über k.view3d (feste Box
 * [0,1]³), mit derselben Lambert-Schattierung wie k.surface.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 600,
    h: 178,
    alt: "Vier kleine 3D-Bilder über dem Einheitsquadrat, alle gleich skaliert: die waagrechte Ebene in Höhe 1, die in x-Richtung von 0 auf 1 ansteigende Ebene, die in y-Richtung ansteigende Ebene und die verdrehte Fläche xy, die nur in der Ecke x = y = 1 die Höhe 1 erreicht. Darunter die Beschriftungen 1⊗1, x⊗1, 1⊗y, x⊗y.",
  });
  const { C } = k;
  const fs = [
    [(x, y) => 1, "\\phi_1 = \\cblue{1}\\otimes\\cgreen{1}"],
    [(x, y) => x, "\\phi_2 = \\cblue{x}\\otimes\\cgreen{1}"],
    [(x, y) => y, "\\phi_3 = \\cblue{1}\\otimes\\cgreen{y}"],
    [(x, y) => x * y, "\\phi_4 = \\cblue{x}\\otimes\\cgreen{y}"],
  ];
  const pw = k.w / 4;
  const N = 8;
  const L = [-0.4, -0.6, 0.7].map((c, _, v) => c / Math.hypot(...v));
  const base = [0, 114, 178]; // C.blau
  const mix = (t) => "#" + base.map((c) => Math.round(255 - (255 - c) * t).toString(16).padStart(2, "0")).join("");

  fs.forEach(([f, lab], p) => {
    const { proj, depth } = k.view3d({
      box: [
        [0, 1],
        [0, 1],
        [0, 1],
      ],
      az: 32,
      el: 28,
      rect: { x: p * pw + 14, y: 6, w: pw - 28, h: 128 },
    });
    const S = (x, y, z) => proj(x, y, z).map((v) => Math.round(v * 10) / 10).join(" ");
    // Boden und senkrechte Kanten (hinten zuerst)
    k.poly(
      [proj(0, 0, 0), proj(1, 0, 0), proj(1, 1, 0), proj(0, 1, 0)],
      { color: C.gitter, width: 1, close: true, fill: C.flaeche, opacity: 0.6 }
    );
    const prims = [];
    for (const [x, y] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ])
      if (f(x, y) > 0)
        prims.push({
          d: depth(x, y, f(x, y) / 2) + 0.02,
          s: `<line x1="${S(x, y, 0).split(" ")[0]}" y1="${S(x, y, 0).split(" ")[1]}" x2="${S(x, y, f(x, y)).split(" ")[0]}" y2="${S(x, y, f(x, y)).split(" ")[1]}" stroke="${C.achse}" stroke-width="0.9" stroke-dasharray="2 2"/>`,
        });
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++) {
        const [x0, x1, y0, y1] = [i / N, (i + 1) / N, j / N, (j + 1) / N];
        const q = [
          [x0, y0],
          [x1, y0],
          [x1, y1],
          [x0, y1],
        ];
        const xm = (x0 + x1) / 2;
        const ym = (y0 + y1) / 2;
        const h = 1e-4;
        const fx = (f(xm + h, ym) - f(xm - h, ym)) / (2 * h);
        const fy = (f(xm, ym + h) - f(xm, ym - h)) / (2 * h);
        const nn = Math.hypot(fx, fy, 1);
        const lam = Math.max(0, (-fx * L[0] - fy * L[1] + L[2]) / nn);
        const fill = mix(0.18 + 0.55 * (1 - lam));
        const d = "M" + q.map(([x, y]) => S(x, y, f(x, y))).join("L") + "Z";
        prims.push({
          d: depth(xm, ym, f(xm, ym)),
          s: `<path d="${d}" fill="${fill}" stroke="${fill}" stroke-width="0.6" stroke-linejoin="round"/>`,
        });
      }
    // Gitterlinien x = const und y = const (achsenparallele Schnitte: Geraden)
    const seg = (xa, ya, xb, yb) => {
      const [p1, p2] = [proj(xa, ya, f(xa, ya)), proj(xb, yb, f(xb, yb))];
      prims.push({
        d: depth((xa + xb) / 2, (ya + yb) / 2, f((xa + xb) / 2, (ya + yb) / 2)) - 0.03,
        s: `<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="${C.blau}" stroke-width="0.7" opacity="0.55"/>`,
      });
    };
    for (let i = 2; i < N; i += 2)
      for (let j = 0; j < N; j++) {
        seg(i / N, j / N, i / N, (j + 1) / N);
        seg(j / N, i / N, (j + 1) / N, i / N);
      }
    prims.sort((a, b) => b.d - a.d);
    k.raw(prims.map((p_) => p_.s).join(""));
    // Rand der Fläche: vier Geraden (achsenparallele Schnitte)
    for (const e of [
      [(t) => [t, 0]],
      [(t) => [1, t]],
      [(t) => [t, 1]],
      [(t) => [0, t]],
    ]) {
      const pts = [0, 0.5, 1].map((t) => e[0](t)).map(([x, y]) => proj(x, y, f(x, y)));
      k.poly(pts, { color: C.blau, width: 1.4 });
    }
    // Achsen: x (blau) vorne rechts, y (grün) vorne links, Höhenmaß an der Ecke (0, 1)
    const [ax, ay] = proj(0.5, 0, 0);
    k.tex("\\cblue{x}", ax + 3, ay + 3, { anchor: "tl", size: 14 });
    const [bx, by] = proj(0, 0.5, 0);
    k.tex("\\cgreen{y}", bx - 3, by + 3, { anchor: "tr", size: 14 });
    const [tx, ty] = proj(0, 1, 1);
    k.line(tx - 3, ty, tx + 3, ty, { color: C.achse, width: 1 });
    k.line(...proj(0, 1, 0), tx, ty, { color: C.achse, width: 0.8 });
    k.tex("1", tx - 5, ty, { anchor: "r", size: 13, color: C.achse });
    k.tex(lab, p * pw + pw / 2, k.h - 4, { anchor: "b", size: 15 });
  });
  return k.svg();
}
