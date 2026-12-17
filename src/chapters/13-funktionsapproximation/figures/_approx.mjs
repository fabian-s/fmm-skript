/**
 * Gemeinsame Rechnungen der Abbildungen zu Kapitel 13 (kein .fig.mjs).
 *
 * - bspline(t, q, x): alle B-Splines vom Grad q zur Knotenfolge t an x
 *   (Cox-de-Boor, rechts geschlossen wie in den Widgets)
 * - kq(B, y): Kleinste Quadrate über die Normalengleichungen (Cholesky)
 * - glaettung(K): Datensatz und Fit aus S137Glaettung.tsx (Seed 15032026)
 * - biasVarianz(K): Simulation aus S138BiasVarianz.tsx (Seeds 20250813, 77002)
 * - achsen(k, …): schlichtes Achsenkreuz für die Funktionsgraphen
 *
 * Die Zahlen prüft scripts/verify/FIG/g.mjs.
 */

export function mulberry32(seed) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Werte aller B-Splines vom Grad q zur Knotenfolge t an der Stelle x. */
export function bspline(t, q, x) {
  const nk = t.length;
  let prev = new Array(nk - 1).fill(0);
  for (let i = 0; i < nk - 1; i++) if (t[i] <= x && x < t[i + 1]) prev[i] = 1;
  if (x >= t[nk - 1])
    for (let i = nk - 2; i >= 0; i--)
      if (t[i] < t[i + 1]) {
        prev[i] = 1;
        break;
      }
  for (let d = 1; d <= q; d++) {
    const cur = new Array(nk - 1 - d).fill(0);
    for (let i = 0; i < cur.length; i++) {
      let v = 0;
      const d1 = t[i + d] - t[i];
      if (d1 > 0) v += ((x - t[i]) / d1) * prev[i];
      const d2 = t[i + d + 1] - t[i + 1];
      if (d2 > 0) v += ((t[i + d + 1] - x) / d2) * prev[i + 1];
      cur[i] = v;
    }
    prev = cur;
  }
  return prev;
}

/** Offene Knotenfolge: Ränder (q+1)-fach, dazwischen die inneren Knoten. */
export const offeneKnoten = (a, b, innen, q = 3) => [
  ...Array(q + 1).fill(a),
  ...innen,
  ...Array(q + 1).fill(b),
];

/** KQ-Lösung von B a ≈ y über B^T B a = B^T y (Cholesky). */
export function kq(B, y) {
  const K = B[0].length;
  const G = Array.from({ length: K }, () => new Array(K).fill(0));
  const c = new Array(K).fill(0);
  B.forEach((row, i) => {
    for (let j = 0; j < K; j++) {
      if (!row[j]) continue;
      c[j] += row[j] * y[i];
      for (let k = 0; k < K; k++) G[j][k] += row[j] * row[k];
    }
  });
  const L = Array.from({ length: K }, () => new Array(K).fill(0));
  for (let i = 0; i < K; i++)
    for (let j = 0; j <= i; j++) {
      let s = G[i][j];
      for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k];
      L[i][j] = i === j ? Math.sqrt(s) : s / L[j][j];
    }
  const z = new Array(K).fill(0);
  for (let i = 0; i < K; i++) {
    let s = c[i];
    for (let k = 0; k < i; k++) s -= L[i][k] * z[k];
    z[i] = s / L[i][i];
  }
  const a = new Array(K).fill(0);
  for (let i = K - 1; i >= 0; i--) {
    let s = z[i];
    for (let k = i + 1; k < K; k++) s -= L[k][i] * a[k];
    a[i] = s / L[i][i];
  }
  return a;
}

/* ---------- 13.7: Datensatz und Fits wie in S137Glaettung.tsx ---------- */
export const fGlatt = (x) => Math.sin(x) + 0.5 * Math.sin(2 * x);
export const GLATT_MAX = 2 * Math.PI;

export function glaettDaten() {
  const N = 50;
  const r = mulberry32(15032026);
  const xs = [];
  for (let i = 0; i < N; i++) xs.push(r() * GLATT_MAX);
  xs.sort((a, b) => a - b);
  const eps = [];
  while (eps.length < N) {
    const u1 = Math.max(r(), 1e-12);
    const u2 = r();
    const rad = 0.3 * Math.sqrt(-2 * Math.log(u1));
    eps.push(rad * Math.cos(2 * Math.PI * u2));
    if (eps.length < N) eps.push(rad * Math.sin(2 * Math.PI * u2));
  }
  return { xs, ys: xs.map((x, i) => fGlatt(x) + eps[i]), eps };
}

function quantil(s, p) {
  const h = (s.length - 1) * p;
  const lo = Math.floor(h);
  const hi = Math.min(lo + 1, s.length - 1);
  return s[lo] + (h - lo) * (s[hi] - s[lo]);
}

/** Fit mit K kubischen B-Splines, innere Knoten auf den Quantilen der x_i. */
export function glaettung(K) {
  const { xs, ys } = glaettDaten();
  const m = K - 3;
  const innen = Array.from({ length: m - 1 }, (_, i) => quantil(xs, (i + 1) / m));
  const t = offeneKnoten(0, GLATT_MAX, innen);
  const a = kq(xs.map((x) => bspline(t, 3, x)), ys);
  const fhat = (x) => bspline(t, 3, Math.min(Math.max(x, 0), GLATT_MAX)).reduce((s, b, k) => s + b * a[k], 0);
  return { xs, ys, t, a, fhat };
}

/* ---------- 13.8: Simulation wie in S138BiasVarianz.tsx ---------- */
export const fSin3 = (x) => Math.sin(3 * x);

export function biasVarianz(K, { R = 200, proben = 12 } = {}) {
  const N = 100;
  const B_END = 2 * Math.PI;
  const rngX = mulberry32(20250813);
  const xs = Array.from({ length: N }, () => B_END * rngX()).sort((p, q) => p - q);
  const fx = xs.map(fSin3);
  const rngE = mulberry32(77002);
  const eps = [];
  for (let r = 0; r < R; r++) {
    const row = new Array(N).fill(0);
    for (let i = 0; i < N; i += 2) {
      const u1 = Math.max(rngE(), 1e-12);
      const u2 = rngE();
      const rad = Math.sqrt(-2 * Math.log(u1));
      row[i] = rad * Math.cos(2 * Math.PI * u2);
      if (i + 1 < N) row[i + 1] = rad * Math.sin(2 * Math.PI * u2);
    }
    eps.push(row);
  }
  const m = K - 4;
  const innen = Array.from({ length: m }, (_, i) => ((i + 1) * B_END) / (m + 1));
  const t = offeneKnoten(0, B_END, innen);
  const Bm = xs.map((x) => bspline(t, 3, x));
  const koeff = [];
  const mittel = new Array(K).fill(0);
  let bias2 = 0;
  let varianz = 0;
  const summe = new Array(N).fill(0);
  const quad = new Array(N).fill(0);
  for (let r = 0; r < R; r++) {
    const a = kq(Bm, fx.map((v, i) => v + 0.3 * eps[r][i]));
    if (r < proben) koeff.push(a);
    for (let k = 0; k < K; k++) mittel[k] += a[k] / R;
    for (let i = 0; i < N; i++) {
      const v = Bm[i].reduce((s, b, k) => s + b * a[k], 0);
      summe[i] += v;
      quad[i] += v * v;
    }
  }
  for (let i = 0; i < N; i++) {
    const mit = summe[i] / R;
    bias2 += (mit - fx[i]) ** 2 / N;
    varianz += (quad[i] / R - mit * mit) / N;
  }
  const kurve = (a) => (x) => bspline(t, 3, x).reduce((s, b, k) => s + b * a[k], 0);
  return { K, t, innen, koeff, mittel, bias2, varianz, kurve };
}

/* ---------- Zeichenhilfen ---------- */

/** Kurve f über [a, b] in Pixelpunkten (n Stützstellen). */
export const kurve = (f, a, b, sx, sy, n = 160) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n;
    return [sx(x), sy(f(x))];
  });

/**
 * Kurve, auf das Band ylo ≤ y ≤ yhi beschnitten: Teilstücke enden genau am
 * Rand (keine ids/clipPath möglich). Rückgabe: Liste von Pixel-Polylinien.
 */
export function kurveGeschnitten(f, a, b, sx, sy, [ylo, yhi], n = 400) {
  const teile = [];
  let cur = [];
  const rein = (v) => v >= ylo && v <= yhi;
  let xa = a;
  let va = f(a);
  if (rein(va)) cur.push([sx(xa), sy(va)]);
  for (let i = 1; i <= n; i++) {
    const xb = a + ((b - a) * i) / n;
    const vb = f(xb);
    // Schnittpunkte der Strecke mit den Bandgrenzen
    const schnitt = (g) => [sx(xa + ((g - va) / (vb - va)) * (xb - xa)), sy(g)];
    if (rein(va) && rein(vb)) cur.push([sx(xb), sy(vb)]);
    else if (rein(va)) {
      cur.push(schnitt(vb > yhi ? yhi : ylo));
      teile.push(cur);
      cur = [];
    } else if (rein(vb)) {
      cur = [schnitt(va > yhi ? yhi : ylo), [sx(xb), sy(vb)]];
    } else if ((va > yhi && vb < ylo) || (va < ylo && vb > yhi)) {
      teile.push([schnitt(va > yhi ? yhi : ylo), schnitt(vb > yhi ? yhi : ylo)]);
    }
    xa = xb;
    va = vb;
  }
  if (cur.length > 1) teile.push(cur);
  return teile;
}
