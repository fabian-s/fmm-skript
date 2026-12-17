/**
 * Breites Bild zu S33 („Warum Spalten?"), Matrix aus @beispiel:beispiel-3-3-8,
 * A = [[2, 1], [0, 3]].
 * Links (p = 1): Einheitsraute, ihr Bild ist das Parallelogramm mit den Ecken
 *   ±A e1 = ±(2, 0) (Spalte 1, grün) und ±A e2 = ±(1, 3) (Spalte 2, blau);
 *   gestrichelt die 1-Kugel vom Radius ‖A‖₁ = 4, die es an ±(1, 3) berührt.
 * Rechts (p = ∞): Einheitsquadrat, Bild mit den Ecken ±(3, 3), ±(−1, 3);
 *   alle vier liegen auf dem ∞-Quadrat vom Radius ‖A‖∞ = 3.
 * Bildecken nachgerechnet in scripts/verify/FIG/a.mjs.
 */
export default async function ({ figure }) {
  const W = 560;
  const k = await figure({
    w: W,
    h: 270,
    alt: "Zwei Tafeln. Links die Raute der 1-Einheitskugel und ihr Bild unter A, ein Parallelogramm mit den Ecken (2,0) und (1,3) und deren Negativen; die gestrichelte Raute vom Radius 4 berührt es an (1,3). Rechts das Einheitsquadrat und sein Bild mit den Ecken (3,3) und (-1,3) und deren Negativen, alle auf dem gestrichelten Quadrat vom Radius 3.",
  });
  const { C } = k;
  const A = [
    [2, 1],
    [0, 3],
  ];
  const mul = ([x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  const R = 4.6;
  const pw = 260; // Tafelbreite
  const panel = (x0) => {
    const sx = k.scale([-R, R], [x0, x0 + pw]);
    const u = sx(1) - sx(0);
    const cy = 20 + pw / 2 - 10;
    return { P: ([a, b]) => [sx(a), cy - u * b], u, cx: sx(0), cy };
  };
  const axes = ({ P }) => {
    k.line(...P([-R, 0]), ...P([R, 0]), { color: C.gitter, width: 1 });
    k.line(...P([0, -R + 0.3]), ...P([0, R - 0.3]), { color: C.gitter, width: 1 });
  };

  /* --- p = 1 --- */
  {
    const T = panel(10);
    axes(T);
    const ball = [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ];
    k.poly(ball.map((p) => T.P(p)), { color: C.achse, width: 1.2, fill: C.flaeche, close: true });
    const img = ball.map(mul);
    k.poly(img.map((p) => T.P(p)), { color: C.text, width: 2, close: true });
    const big = ball.map(([a, b]) => [4 * a, 4 * b]);
    k.poly(big.map((p) => T.P(p)), { color: C.blau, width: 1.1, dash: "4 3", close: true });
    // Spalten als Pfeile
    k.arrow(...T.P([0, 0]), ...T.P(img[0]), { color: C.gruen, width: 2.2, head: 8 });
    k.arrow(...T.P([0, 0]), ...T.P(img[1]), { color: C.blau, width: 2.2, head: 8 });
    k.dot(...T.P(img[2]), { r: 3, color: C.gruen });
    k.dot(...T.P(img[3]), { r: 3, color: C.blau });
    k.tex("\\bA\\be_1", T.P(img[0])[0] + 2, T.P(img[0])[1] + 6, { anchor: "tl", color: C.gruen, size: 14 });
    k.tex("\\bA\\be_2", T.P(img[1])[0] + 7, T.P(img[1])[1] - 2, { anchor: "l", color: C.blau, size: 14 });
    k.tex("\\|\\bA\\|_1 = \\cblue{4}", T.P([2.2, 2.2])[0] + 14, T.P([2.2, 2.2])[1] + 4, { anchor: "l", size: 14, bg: true });
    k.tex("p = 1", T.P([-R, R])[0] + 2, T.P([-R, R])[1], { anchor: "tl", color: C.achse, size: 14 });
  }

  /* --- p = ∞ --- */
  {
    const T = panel(W - 10 - pw);
    axes(T);
    const ball = [
      [1, 1],
      [-1, 1],
      [-1, -1],
      [1, -1],
    ];
    k.poly(ball.map((p) => T.P(p)), { color: C.achse, width: 1.2, fill: C.flaeche, close: true });
    const img = ball.map(mul);
    k.poly(img.map((p) => T.P(p)), { color: C.text, width: 2, close: true });
    const big = ball.map(([a, b]) => [3 * a, 3 * b]);
    k.poly(big.map((p) => T.P(p)), { color: C.violett, width: 1.1, dash: "4 3", close: true });
    for (const p of img) k.dot(...T.P(p), { r: 3.2, color: C.text });
    k.tex("(\\cred{3},\\, \\cpurp{3})", T.P(img[0])[0] + 2, T.P(img[0])[1] - 6, { anchor: "br", size: 14 });
    k.tex("(-1,\\, \\cpurp{3})", T.P(img[1])[0] - 2, T.P(img[1])[1] - 6, { anchor: "b", size: 14 });
    k.tex("\\|\\bA\\|_\\infty = 3", T.P([3, -3])[0] + 2, T.P([3, -3])[1] + 6, { anchor: "tr", size: 14 });
    k.tex("p = \\infty", T.P([-R, R])[0] + 2, T.P([-R, R])[1], { anchor: "tl", color: C.achse, size: 14 });
  }
  return k.svg();
}
