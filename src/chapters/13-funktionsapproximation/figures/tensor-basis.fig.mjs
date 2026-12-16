/**
 * Breites Bild zu S139, Beispiel „Der kleinste Fall: zwei mal zwei": die vier
 * Produkte φ_{j1}(x1) φ_{j2}(x2) mit φ_1(t) = 1 − t, φ_2(t) = t über [0,1]²,
 * je als Fläche: 2 × 2 Panels, jedes an der Stelle seiner Ecke; gemeinsamer
 * Quader `zr` (gleicher Maßstab), grauer Boden mit Höhenlinien, dieselben
 * Höhenlinien auf der Fläche, je Panel ein Richtungskreuz x1/x2.
 * Gefüllter Punkt mit Lot: die Ecke mit Wert 1; offener Punkt: die Stelle
 * (1/4, 1/3), Wert daneben (1/2, 1/6, 1/4, 1/12 aus dem Text).
 * Zahlen: scripts/verify/FIG/g.mjs.
 */
export const PRODUKTE = [
  { f: (a, b) => (1 - a) * (1 - b), tex: "(1-x_1)(1-x_2)", ecke: [0, 0], wert: "\\tfrac12" },
  { f: (a, b) => a * (1 - b), tex: "x_1(1-x_2)", ecke: [1, 0], wert: "\\tfrac16" },
  { f: (a, b) => (1 - a) * b, tex: "(1-x_1)\\,x_2", ecke: [0, 1], wert: "\\tfrac14" },
  { f: (a, b) => a * b, tex: "x_1 x_2", ecke: [1, 1], wert: "\\tfrac1{12}" },
];
export const PUNKT = [1 / 4, 1 / 3];

const ZF = -0.25; // Boden unter der Fläche (die Fläche ist 0 entlang zweier Kanten)
// Kamera je Panel so gedreht, dass die Ecke mit Wert 1 seitlich (außen) liegt
// und der Anstieg im Profil zu sehen ist: Ecken (0,0), (1,1) mit AZ, Ecken
// (1,0), (0,1) mit −AZ. Gemeinsamer Quader zr: gleicher Maßstab in allen Panels.
const AZ = -40;
const EL = 28;
const LEVELS = [0.25, 0.5, 0.75];

export default async function ({ figure }) {
  const k = await figure({
    w: 620,
    h: 450,
    alt: "Vier schattierte Flächen über dem Einheitsquadrat in zwei Reihen, im selben Maßstab, je über einem grauen Boden mit Höhenlinien. Jedes Bild steht an der Stelle seiner Ecke (x1 = 1 rechts, x2 = 1 oben) und ist so gedreht, dass diese Ecke außen liegt; ein kleines Pfeilkreuz zeigt die Richtungen x1 und x2. Jede Fläche ist ein verdrehtes Blatt mit geraden Rändern: Sie steigt in genau einer Ecke auf Höhe 1 (Punkt mit gestricheltem Lot auf den Boden) und liegt auf den beiden gegenüberliegenden Kanten auf Höhe 0. Ein offener Punkt markiert die Stelle (1/4, 1/3); neben jedem Bild steht der Wert dort: 1/2 unten links, 1/6 unten rechts, 1/4 oben links, 1/12 oben rechts.",
  });
  const { C } = k;
  const pw = k.w / 2;
  const ph = k.h / 2;
  PRODUKTE.forEach(({ f, tex, ecke, wert }, idx) => {
    // Panel an der Stelle „seiner" Ecke: x1 = 1 rechts, x2 = 1 oben
    const x0 = ecke[0] * pw;
    const y0 = (1 - ecke[1]) * ph;
    k.tex(`\\corange{${tex}}`, x0 + pw / 2, y0 + 4, { anchor: "t", size: 16 });
    const proj = k.surface({
      f,
      xr: [0, 1],
      yr: [0, 1],
      zScale: 0.65,
      nx: 5,
      ny: 5,
      zr: [ZF, 1],
      floor: { z: ZF, levels: LEVELS },
      grid: 0,
      levels: { values: LEVELS, n: 10, color: "#fff" },
      az: ecke[0] === ecke[1] ? AZ : -AZ,
      el: EL,
      color: C.orange,
      rect: { x: x0 + 10, y: y0 + 28, w: pw - 20, h: ph - 32 },
      points: [
        { x: PUNKT[0], y: PUNKT[1], color: C.text, hollow: true, r: 4 },
      ],
    });
    // Rand der Fläche: vier Geraden (die Fläche ist entlang der Achsen gerade).
    // Bei dieser Kamera liegt der ganze Rand sichtbar oben auf. Die Ecke mit
    // Wert 1 ist der äußerste Punkt des Panels: ihr Lot auf den Boden wird von
    // nichts verdeckt und darf deshalb einfach danach gezeichnet werden.
    k.poly([[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => proj(a, b, f(a, b))), { color: C.achse, width: 1, close: true });
    const oben = proj(ecke[0], ecke[1], 1);
    const unten = proj(ecke[0], ecke[1], ZF);
    k.line(...oben, ...unten, { color: C.achse, width: 1, dash: "4 3" });
    k.dot(...unten, { r: 2.2, color: C.achse });
    k.dot(...oben, { r: 4.5, color: C.text });
    // Wert an der Stelle (1/4, 1/3): kleine Legende „○ = Wert" unten außen,
    // Richtungskreuz x1/x2 dieses Panels unten innen
    const aussen = ecke[0] === 0;
    const lx = aussen ? x0 + 14 : x0 + pw - 62;
    const ly = y0 + ph - 22;
    k.dot(lx, ly, { r: 4, color: C.text, hollow: true });
    k.tex(`= ${wert}`, lx + 9, ly, { anchor: "l", size: 16 });
    richtungen(proj, aussen ? x0 + pw - 52 : x0 + 52, y0 + 72);
  });
  // Richtungskreuz, als Ganzes (Pfeile mit Beschriftung) um (cx, cy) zentriert
  function richtungen(proj, cx, cy) {
    const o = proj(0, 0, 0);
    const ds = [proj(1, 0, 0), proj(0, 1, 0)].map((p) => {
      const d = [p[0] - o[0], p[1] - o[1]];
      const n = Math.hypot(...d);
      return [(d[0] / n) * 26, (d[1] / n) * 26];
    });
    const xs = [0, ...ds.map((d) => d[0] * 1.45)];
    const ys = [0, ...ds.map((d) => d[1] * 1.45)];
    const c0 = cx - (Math.min(...xs) + Math.max(...xs)) / 2;
    const c1 = cy - (Math.min(...ys) + Math.max(...ys)) / 2;
    ds.forEach(([dx, dy], i) => {
      k.arrow(c0, c1, c0 + dx, c1 + dy, { color: C.achse, width: 1.2, head: 5 });
      k.tex(`x_${i + 1}`, c0 + dx * 1.45, c1 + dy * 1.45, { anchor: "c", color: C.achse, size: 13 });
    });
  }
  // Dateigröße (FIG/g: < 62 KB), ohne sichtbaren Unterschied:
  // - Strichbreite und Linienverbindung der Flächenfacetten einmal an einer
  //   Gruppe statt an jeder Facette (alle anderen Elemente setzen ihre
  //   Strichbreite selbst oder haben keinen Strich);
  // - Ecken der Facetten auf ganze Pixel (gemeinsame Ecken bleiben gemeinsam;
  //   Linien bleiben fein, sonst werden die Höhenlinien treppig);
  // - MathJax-Metadaten (data-mml-node, data-c) weg.
  return k
    .svg()
    .replace(/ stroke-width="0.6" stroke-linejoin="round"\/>/g, "/>")
    .replace(
      /<path d="([^"]*)"( fill="#[0-9a-f]{6}" stroke="#[0-9a-f]{6}")/g,
      (_, d, rest) => `<path d="${d.replace(/-?\d+\.\d+/g, (v) => String(Math.round(+v)))}"${rest}`
    )
    .replace(/ data-[a-z-]+="[^"]*"/g, "")
    .replace(/(<title>[\s\S]*?<\/title>)/, '$1<g stroke-width="0.6" stroke-linejoin="round">')
    .replace(/<\/svg>\n$/, "</g></svg>\n");
}
