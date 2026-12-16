/**
 * Breites Bild zu S139, Beispiel „Der kleinste Fall: zwei mal zwei": die vier
 * Produkte φ_{j1}(x1) φ_{j2}(x2) mit φ_1(t) = 1 − t, φ_2(t) = t über [0,1]²,
 * je als Fläche. Gefüllter Punkt: die Ecke mit Wert 1; offener Punkt: die
 * Stelle (1/4, 1/3) mit den Werten 1/2, 1/6, 1/4, 1/12 aus dem Text.
 * Zahlen: scripts/verify/FIG/g.mjs.
 */
export const PRODUKTE = [
  { f: (a, b) => (1 - a) * (1 - b), tex: "(1-x_1)(1-x_2)", ecke: [0, 0], wert: "\\tfrac12" },
  { f: (a, b) => a * (1 - b), tex: "x_1(1-x_2)", ecke: [1, 0], wert: "\\tfrac16" },
  { f: (a, b) => (1 - a) * b, tex: "(1-x_1)\\,x_2", ecke: [0, 1], wert: "\\tfrac14" },
  { f: (a, b) => a * b, tex: "x_1 x_2", ecke: [1, 1], wert: "\\tfrac1{12}" },
];
export const PUNKT = [1 / 4, 1 / 3];

// Orange zu Weiß gemischt (wie die Schattierung in lib.surface)
const mix = (t) =>
  "#" + [0xe6, 0x9f, 0x00].map((c) => Math.round(255 - (255 - c) * t).toString(16).padStart(2, "0")).join("");

export default async function ({ figure }) {
  const k = await figure({
    w: 620,
    h: 200,
    alt: "Vier kleine Flächen über dem Einheitsquadrat, jede eben entlang der Achsenrichtungen und verdreht wie ein Satteldach. Jede Fläche steigt in genau einer Ecke auf Höhe 1 und liegt in den drei anderen Ecken auf Höhe 0. Ein offener Punkt markiert auf jeder Fläche die Stelle (1/4, 1/3); darunter steht der Funktionswert dort: 1/2, 1/6, 1/4 und 1/12.",
  });
  const { C } = k;
  const pw = 155;
  PRODUKTE.forEach(({ f, tex, ecke, wert }, idx) => {
    const x0 = idx * pw;
    k.tex(`\\corange{${tex}}`, x0 + pw / 2, 2, { anchor: "t", size: 14 });
    // Gemeinsame Kamera für alle vier Teilbilder: k.surface passt jede Fläche
    // einzeln in ihr Rechteck ein, die Höhen wären dann nicht vergleichbar.
    // Deshalb view3d mit festem Würfel [0,1]³ und eigene, grobe Facetten.
    const { proj, depth } = k.view3d({
      box: [[0, 1], [0, 1], [0, 1]],
      az: -35,
      el: 28,
      rect: { x: x0 + 8, y: 24, w: pw - 16, h: k.h - 52 },
    });
    // Grundquadrat (z = 0) als dünner Rahmen, hinter der Fläche
    k.poly([[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => proj(a, b, 0)), { color: C.achse, width: 0.8, close: true, dash: "2 2" });
    // Lot von der Ecke mit Wert 1: hinten vor der Fläche zeichnen (wird verdeckt), vorn danach
    const lot = () => {
      const [ex, ey] = proj(ecke[0], ecke[1], 1);
      const [gx, gy] = proj(ecke[0], ecke[1], 0);
      k.line(gx, gy, ex, ey, { color: C.achse, width: 0.8, dash: "2 2" });
    };
    const hinten = depth(ecke[0], ecke[1], 0) > depth(0.5, 0.5, 0);
    if (hinten) lot();
    const m = 6;
    const facetten = [];
    for (let i = 0; i < m; i++)
      for (let j = 0; j < m; j++) {
        const ecken = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([u, v]) => [u / m, v / m]);
        const [xm, ym] = [(i + 0.5) / m, (j + 0.5) / m];
        // Lambert-Schattierung wie in lib.surface (Licht von links oben vorn)
        const h = 1e-4;
        const fx = (f(xm + h, ym) - f(xm - h, ym)) / (2 * h);
        const fy = (f(xm, ym + h) - f(xm, ym - h)) / (2 * h);
        const L = [-0.4, -0.6, 0.7].map((c) => c / Math.hypot(-0.4, -0.6, 0.7));
        const lam = Math.max(0, (-fx * L[0] - fy * L[1] + L[2]) / Math.hypot(fx, fy, 1));
        facetten.push({ ecken, tiefe: depth(xm, ym, f(xm, ym)), t: 0.18 + 0.55 * (1 - lam) });
      }
    facetten.sort((p, q) => q.tiefe - p.tiefe);
    for (const { ecken, t } of facetten) {
      const pts = ecken.map(([a, b]) => proj(a, b, f(a, b)));
      const farbe = mix(t);
      k.poly(pts, { color: farbe, width: 0.6, fill: farbe, close: true });
    }
    // Gitterlinien je zwei Facetten
    for (let i = 0; i <= m; i += 2) {
      k.poly(Array.from({ length: m + 1 }, (_, j) => proj(i / m, j / m, f(i / m, j / m))), { color: C.grund, width: 0.7, opacity: 0.6 });
      k.poly(Array.from({ length: m + 1 }, (_, j) => proj(j / m, i / m, f(j / m, i / m))), { color: C.grund, width: 0.7, opacity: 0.6 });
    }
    const [ex, ey] = proj(ecke[0], ecke[1], 1);
    k.dot(ex, ey, { r: 3.6, color: C.text });
    if (!hinten) lot();
    if (idx === 0) {
      // Achsenrichtungen an den vorderen Kanten des Grundquadrats
      const [ax, ay] = proj(0.5, 0, 0);
      const [bx, by] = proj(1, 0.5, 0);
      k.tex("x_1", ax - 6, ay + 4, { anchor: "tr", size: 13, color: C.achse });
      k.tex("x_2", bx + 6, by + 4, { anchor: "tl", size: 13, color: C.achse });
    }
    const [px, py] = proj(PUNKT[0], PUNKT[1], f(...PUNKT));
    k.dot(px, py, { r: 3.6, color: C.text, hollow: true });
    k.tex(wert, x0 + pw / 2, k.h - 2, { anchor: "b", size: 16 });
  });
  return k.svg();
}
