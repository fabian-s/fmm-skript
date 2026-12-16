/**
 * Randbild zu S121 (@beispiel:optimierungsprobleme-in-statistik-und, Ridge und
 * Lasso als beschränktes Problem). Verlust und KQ-Punkt wie im Widget
 * S125RidgeLasso (die frühere S125-Vertiefung „Eckenschwelle" ist gestrichen):
 *   f(β) = (β − β̂)ᵀ A (β − β̂),  A = [[2, 0,6], [0,6, 1]],  β̂ = (1,6; 0,9).
 * Radius c = 1 frei gewählt (unter der Eckenschwelle 1,3429). Berührpunkte
 * und Niveaus werden hier berechnet und in FIG/f nachgeprüft.
 */
export const A = [
  [2, 0.6],
  [0.6, 1],
];
export const BHAT = [1.6, 0.9];
export const RADIUS = 1;
export const verlust = (x, y) => {
  const u = x - BHAT[0];
  const v = y - BHAT[1];
  return A[0][0] * u * u + 2 * A[0][1] * u * v + A[1][1] * v * v;
};

/** Ridge: β(ν) = (A + νI)⁻¹ A β̂ mit ‖β(ν)‖₂ = c, ν per Bisektion */
export function ridgePunkt(c = RADIUS) {
  const Ab = [A[0][0] * BHAT[0] + A[0][1] * BHAT[1], A[1][0] * BHAT[0] + A[1][1] * BHAT[1]];
  const sol = (mu) => {
    const a = A[0][0] + mu;
    const d = A[1][1] + mu;
    const o = A[0][1];
    const det = a * d - o * o;
    return [(d * Ab[0] - o * Ab[1]) / det, (-o * Ab[0] + a * Ab[1]) / det];
  };
  let lo = 0;
  let hi = 100;
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2;
    if (Math.hypot(...sol(m)) > c) lo = m;
    else hi = m;
  }
  return sol(lo);
}
/** Lasso: unterhalb der Eckenschwelle die Ecke (c; 0) */
export const lassoPunkt = (c = RADIUS) => [c, 0];

/** Ellipse {f = niveau} als Punktliste (Hauptachsen von A) */
function ellipse(niveau, n = 72) {
  const [a, o, d] = [A[0][0], A[0][1], A[1][1]];
  const tr = (a + d) / 2;
  const disc = Math.sqrt(((a - d) / 2) ** 2 + o * o);
  const l1 = tr + disc;
  const l2 = tr - disc;
  const v1 = [o, l1 - a];
  const n1 = Math.hypot(...v1);
  const e1 = [v1[0] / n1, v1[1] / n1];
  const e2 = [-e1[1], e1[0]];
  const r1 = Math.sqrt(niveau / l1);
  const r2 = Math.sqrt(niveau / l2);
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n;
    const c1 = r1 * Math.cos(t);
    const c2 = r2 * Math.sin(t);
    pts.push([BHAT[0] + c1 * e1[0] + c2 * e2[0], BHAT[1] + c1 * e1[1] + c2 * e2[1]]);
  }
  return pts;
}

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 118,
    alt: "Zwei kleine Bilder der β1-β2-Ebene. Um den Kleinste-Quadrate-Punkt liegen elliptische Höhenlinien. Links berührt die Ellipse eine Kreisscheibe um den Nullpunkt in einem Randpunkt mit beiden Koordinaten ungleich null, rechts berührt sie eine Raute genau in deren Ecke auf der β1-Achse.",
  });
  const { C } = k;
  const pw = 116;
  const bx = [-1.15, 2.05];
  const by = [-1.15, 1.45];
  const ppu = pw / (bx[1] - bx[0]);
  const top = 20;

  const panel = (x0, menge, beruehr, titel) => {
    const sx = (v) => x0 + (v - bx[0]) * ppu;
    const sy = (v) => top + (by[1] - v) * ppu;
    const P = ([a, b]) => [sx(a), sy(b)];
    const inside = ([a, b]) => a >= bx[0] && a <= bx[1] && b >= by[0] && b <= by[1];
    // Achsen
    k.line(sx(bx[0]), sy(0), sx(bx[1]), sy(0), { color: C.blass, width: 0.8 });
    k.line(sx(0), sy(by[0]), sx(0), sy(by[1]), { color: C.blass, width: 0.8 });
    // zulässige Menge
    k.raw(`<path d="M${menge.map(P).map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L")}Z" fill="${C.rot}" opacity="0.15"/>`);
    k.poly(menge.map(P), { color: C.rot, width: 1.6, close: true });
    // Höhenlinien: zwei kleinere grau, die berührende blau; numerisch abgeschnitten
    const f0 = verlust(...beruehr);
    for (const [niv, col, wd] of [
      [f0 * 0.2, C.gitter, 1],
      [f0 * 0.55, C.gitter, 1],
      [f0, C.blau, 1.8],
    ]) {
      let seg = [];
      for (const p of ellipse(niv)) {
        if (inside(p)) seg.push(P(p));
        else {
          if (seg.length > 1) k.poly(seg, { color: col, width: wd });
          seg = [];
        }
      }
      if (seg.length > 1) k.poly(seg, { color: col, width: wd });
    }
    k.dot(...P(BHAT), { r: 2.8, color: C.text });
    k.tex("\\wh{\\bbeta}", P(BHAT)[0] - 2, P(BHAT)[1] - 4, { anchor: "b", size: 14, bg: true });
    k.dot(...P(beruehr), { r: 3.6, color: C.gruen });
    k.tex(titel, x0 + pw / 2, 1, { anchor: "t", color: C.text, size: 14 });
  };

  const kreis = [];
  for (let i = 0; i < 64; i++) kreis.push([RADIUS * Math.cos((2 * Math.PI * i) / 64), RADIUS * Math.sin((2 * Math.PI * i) / 64)]);
  const raute = [
    [RADIUS, 0],
    [0, RADIUS],
    [-RADIUS, 0],
    [0, -RADIUS],
  ];
  panel(0, kreis, ridgePunkt(), "\\text{Ridge}");
  panel(k.w - pw, raute, lassoPunkt(), "\\text{Lasso}");
  return k.svg();
}
