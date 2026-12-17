/**
 * Randbild zu S112, Definition „Konvexe Menge": links eine konvexe Menge mit
 * einer Verbindungsstrecke ganz darin, rechts eine Bohne mit Deller, deren
 * Strecke zwischen x und y die Menge verlässt. Formen und Punkte frei gewählt;
 * dass die Strecke rechts hinaus- und links nicht hinausläuft, prüft
 * scripts/verify/FIG/d.mjs.
 */
import { polar, pieces, bohne } from "./_mengen.mjs";

// Datenkoordinaten (y nach oben); je Teilbild ein Fenster [-1.3, 1.3]²
export const oval = (t) => 1 / Math.hypot(Math.cos(t) / 1.15, Math.sin(t) / 0.85);
export const L = { x: [-0.6, 0.4], y: [0.55, -0.4] }; // links: x, y
export const R = { x: [-0.65, 0.4], y: [0.65, 0.4] }; // rechts: x, y beiderseits des Dellers

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 118,
    alt: "Links eine ovale Menge mit zwei Punkten x und y; ihre Verbindungsstrecke liegt ganz in der Menge. Rechts eine bohnenförmige Menge mit einer Einbuchtung oben; die Strecke zwischen den Punkten x und y links und rechts der Einbuchtung verläuft im Mittelteil außerhalb der Menge.",
  });
  const { C } = k;
  const half = (k.w - 8) / 2;
  const panel = (x0, r, a, b) => {
    const sx = k.scale([-1.3, 1.3], [x0, x0 + half]);
    const sy = k.scale([-1.3, 1.3], [k.h + 8, k.h + 8 - half]);
    const P = ([u, v]) => [sx(u), sy(v)];
    const poly = Array.isArray(r) ? r : polar(r, [0, 0]);
    k.poly(poly.map(P), { color: "none", width: 0, fill: C.blau, opacity: 0.15, close: true });
    k.poly(poly.map(P), { color: C.blau, width: 1.6, close: true });
    for (const pc of pieces(a, b, poly)) {
      const at = (t) => P([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
      k.line(...at(pc.t0), ...at(pc.t1), { color: pc.inside ? C.gruen : C.rot, width: 2.4 });
    }
    k.dot(...P(a), { color: C.text });
    k.dot(...P(b), { color: C.text });
    return P;
  };
  const P1 = panel(0, oval, L.x, L.y);
  k.tex("\\bx", P1(L.x)[0] - 5, P1(L.x)[1], { anchor: "r", size: 15 });
  k.tex("\\by", P1(L.y)[0] + 5, P1(L.y)[1], { anchor: "l", size: 15 });
  k.tex("\\text{konvex}", P1([0, 1.2])[0], 2, { anchor: "t", size: 14, color: C.blau });
  const P2 = panel(half + 8, bohne(), R.x, R.y);
  k.tex("\\bx", P2(R.x)[0] - 5, P2(R.x)[1] + 2, { anchor: "r", size: 15 });
  k.tex("\\by", P2(R.y)[0] + 5, P2(R.y)[1] + 2, { anchor: "l", size: 15 });
  k.tex("\\text{nicht konvex}", P2([0, 1.2])[0], 2, { anchor: "t", size: 14, color: C.blau });
  return k.svg();
}
