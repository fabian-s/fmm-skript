/**
 * Randbild zu S114, Absatz nach der Definition „Subgradient und
 * Subdifferential": f(x) = |x| mit einem Fächer von Stützgeraden y = v·x im
 * Knick, v ∈ {−1, −½, 0, ½, 1} (grün), und zwei Geraden mit v = ±1,5 (rot),
 * die den Graphen schneiden. Prüfung: scripts/verify/FIG/d.mjs.
 */
export const GUT = [-1, -0.5, 0, 0.5, 1];
export const SCHLECHT = [-1.5, 1.5];

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 190,
    alt: "Der Graph des Betrags, ein V mit dem Knick im Nullpunkt. Durch den Knick fünf grüne Geraden mit Steigungen von −1 bis 1, die alle unter dem Graphen bleiben; zwei rote Geraden mit Steigung 1,5 und −1,5 schneiden den Graphen.",
  });
  const { C } = k;
  const sx = k.scale([-1.55, 1.55], [0, k.w]);
  const sy = k.scale([-1.05, 1.75], [k.h - 6, 0]);
  const P = (a, b) => [sx(a), sy(b)];
  // Geraden: nur innerhalb des Fensters
  const gerade = (v, opts) => {
    const xm = Math.min(1.55, 1.75 / Math.abs(v || 1e-9), 1.05 / Math.abs(v || 1e-9));
    k.line(...P(-xm, -v * xm), ...P(xm, v * xm), opts);
  };
  k.line(0, sy(0), k.w, sy(0), { color: C.achse, width: 0.9 });
  for (const v of SCHLECHT) gerade(v, { color: C.rot, width: 1.4, dash: "5 3" });
  for (const v of GUT) gerade(v, { color: C.gruen, width: v === 0 || Math.abs(v) === 1 ? 1.8 : 1.1 });
  k.poly(
    [
      P(-1.55, 1.55),
      P(0, 0),
      P(1.55, 1.55),
    ],
    { color: C.blau, width: 3 }
  );
  k.dot(...P(0, 0), { color: C.orange, r: 4 });
  k.tex("|x|", ...P(-0.72, 1.35), { anchor: "r", color: C.blau, size: 15 });
  k.tex("|v| > 1", ...P(0.0, 1.12), { anchor: "b", color: C.rot, size: 14, bg: true });
  k.tex("v \\in [-1, 1]", ...P(1.5, 0.19), { anchor: "r", color: C.gruen, size: 14, bg: true });
  return k.svg();
}
