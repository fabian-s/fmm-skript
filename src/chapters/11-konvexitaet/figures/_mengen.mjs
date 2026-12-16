/**
 * Hilfen für die Mengenbilder in Kap. 11 (kein Abbildungsmodul).
 */

/** geschlossene Kurve in Polarform um (cx, cy): r(θ) → Punktliste */
export const polar = (r, [cx, cy], n = 120) =>
  Array.from({ length: n }, (_, i) => {
    const t = (2 * Math.PI * i) / n;
    const rr = r(t);
    return [cx + rr * Math.cos(t), cy + rr * Math.sin(t)];
  });

/** Punkt im Polygon (gerade/ungerade-Regel) */
export function inside([x, y], poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

/**
 * Strecke a→b in Stücke innerhalb/außerhalb des Polygons zerlegen:
 * [{ inside, t0, t1 }] mit Parametern in [0, 1].
 */
export function pieces(a, b, poly, n = 400) {
  const at = (t) => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
  const out = [];
  let cur = { inside: inside(at(0), poly), t0: 0 };
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const s = inside(at(t), poly);
    if (s !== cur.inside) {
      out.push({ ...cur, t1: t - 0.5 / n });
      cur = { inside: s, t0: t - 0.5 / n };
    }
  }
  out.push({ ...cur, t1: 1 });
  return out;
}

/** Bohne für das Gegenbeispiel: Ellipse, oben in der Mitte eingedellt (Einheiten frei) */
export const bohne = (n = 140) =>
  Array.from({ length: n }, (_, i) => {
    const t = (2 * Math.PI * i) / n;
    const x = 1.1 * Math.cos(t);
    const y = 0.85 * Math.sin(t);
    return [x, Math.sin(t) > 0 ? y - 0.75 * Math.exp(-((x / 0.45) ** 2)) : y];
  });
