/**
 * Randbild zu S139, Bemerkung „Was das Tensorkapitel dazu schon gesagt hat":
 * das Koeffizientengitter für K = 4 (frei gewählt) bei p = 1, 2, 3 Variablen,
 * also K, K², K³ = 4, 16, 64 Koeffizienten; darunter der Fall p = K = 10
 * aus dem Text (10^10 Koeffizienten).
 */
export const K = 4;

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 150,
    alt: "Drei Koeffizientengitter nebeneinander: eine Reihe aus 4 Kästchen, ein Quadrat aus 4 mal 4 Kästchen und ein Würfel aus 4 mal 4 mal 4 Kästchen, beschriftet mit K, K hoch 2 und K hoch 3. Darunter: Für p gleich K gleich 10 sind es 10 hoch 10 Koeffizienten.",
  });
  const { C } = k;
  const c = 11; // Kantenlänge eines Kästchens
  const yb = 92; // Unterkante der Gitter
  const stil = { color: C.orange, width: 1, fill: C.grund };
  const n = K;

  // p = 1: Reihe
  const x1 = 8;
  for (let i = 0; i < n; i++) k.rect(x1 + i * c, yb - c, c, c, stil);
  // p = 2: Quadrat
  const x2 = 72;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) k.rect(x2 + i * c, yb - (j + 1) * c, c, c, stil);
  // p = 3: Würfel in Schrägbild (Tiefe nach rechts oben, halbe Länge)
  const x3 = 146;
  const d = [0.5 * c * Math.cos(Math.PI / 4), -0.5 * c * Math.sin(Math.PI / 4)];
  const P = (i, j, t) => [x3 + i * c + t * d[0], yb - j * c + t * d[1]];
  const quad = (a, b, cc, dd) => k.poly([a, b, cc, dd], { color: C.orange, width: 1, fill: C.grund, close: true });
  // Deckfläche und rechte Seitenfläche, dann Vorderfläche
  for (let i = 0; i < n; i++) for (let t = n - 1; t >= 0; t--) quad(P(i, n, t), P(i + 1, n, t), P(i + 1, n, t + 1), P(i, n, t + 1));
  for (let j = 0; j < n; j++) for (let t = n - 1; t >= 0; t--) quad(P(n, j, t), P(n, j + 1, t), P(n, j + 1, t + 1), P(n, j, t + 1));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) quad(P(i, j, 0), P(i + 1, j, 0), P(i + 1, j + 1, 0), P(i, j + 1, 0));

  const lab = [
    [x1 + (n * c) / 2, "p=1", "K"],
    [x2 + (n * c) / 2, "p=2", "K^2"],
    [x3 + (n * c) / 2 + d[0] * 2, "p=3", "K^3"],
  ];
  for (const [x, p, kk] of lab) {
    k.tex(kk, x, yb + 6, { anchor: "t", size: 15 });
    k.tex(p, x, 4, { anchor: "t", size: 13, color: C.achse });
  }
  k.tex("p = K = 10\\colon\\ 10^{10}", k.w / 2, k.h - 2, { anchor: "b", size: 14 });
  return k.svg();
}
