/**
 * Randbild zu S35 (Normenäquivalenz), n = 2: Der 2-Einheitskreis (blau) liegt
 * im ∞-Einheitsquadrat (grün), das Quadrat im Kreis vom Radius √2 (hellblau
 * gestrichelt). Berührpunkte: (±1, 0), (0, ±1) für ‖x‖∞ ≤ ‖x‖₂, die Ecken
 * (±1, ±1) für ‖x‖₂ ≤ √2 ‖x‖∞. Zahlen in scripts/verify/FIG/a.mjs.
 */
export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 190,
    alt: "Einheitskreis, darum das achsenparallele Quadrat mit Ecken (±1, ±1), das ihn an vier Punkten berührt, und darum gestrichelt der Kreis vom Radius Wurzel 2 durch die vier Ecken des Quadrats.",
  });
  const { C } = k;
  const r2 = Math.SQRT2;
  const cx = 82;
  const cy = 95;
  const u = 56;
  const P = ([a, b]) => [cx + u * a, cy - u * b];
  // äußerer Kreis hellblau (Okabe-Ito „sky blue“), damit er sich vom Einheitskreis abhebt
  const HELLBLAU = "#56B4E9";
  const circle = (r) => {
    const pts = [];
    for (let i = 0; i <= 160; i++) {
      const t = (2 * Math.PI * i) / 160;
      pts.push(P([r * Math.cos(t), r * Math.sin(t)]));
    }
    return pts;
  };
  k.line(cx - u * 1.55, cy, cx + u * 1.55, cy, { color: C.gitter, width: 1 });
  k.line(cx, cy - u * 1.55, cx, cy + u * 1.55, { color: C.gitter, width: 1 });

  k.poly(circle(r2), { color: HELLBLAU, width: 1.6, dash: "5 3", close: true });
  const sq = [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ].map(P);
  k.poly(sq, { color: "none", fill: C.gruen, opacity: 0.12, close: true });
  k.poly(sq, { color: C.gruen, width: 2, close: true });
  k.poly(circle(1), { color: C.blau, width: 2.2, close: true });

  // Gleichheitsstellen
  k.dot(...P([1, 0]), { r: 3, color: C.text });
  k.dot(...P([1, 1]), { r: 3.5, color: C.text });
  k.line(...P([0, 0]), ...P([1, 1]), { color: C.text, width: 1.2, dash: "2 2" });
  k.tex("\\sqrt{2}", ...P([0.32, 0.62]), { anchor: "r", size: 13 });
  k.tex("(1, 1)", P([1, 1])[0] + 6, P([1, 1])[1] - 3, { anchor: "bl", size: 13 });

  // Legende rechts
  const lx = 166;
  k.tex("\\|\\bx\\|_2 \\le 1", lx, 136, { anchor: "l", color: C.blau, size: 13 });
  k.tex("\\|\\bx\\|_\\infty \\le 1", lx, 156, { anchor: "l", color: C.gruen, size: 13 });
  k.tex("\\|\\bx\\|_2 \\le \\sqrt{2}", lx, 176, { anchor: "l", color: HELLBLAU, size: 13 });
  return k.svg();
}
