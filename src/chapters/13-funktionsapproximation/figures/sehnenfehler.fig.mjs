/**
 * Randbild zu S136, Satz „Fehler der stückweise linearen Interpolation":
 * ein Teilintervall [x_{i−1}, x_i] der Breite h_i, eine konkave Funktion f
 * (frei gewählt: f(t) = 1,6 − 0,9 (t − 1,2)², also |f''| = 1,8 konstant),
 * die Sehne p und der Abstand |f − p| an einer Zwischenstelle x̃. Für diese
 * Parabel ist der Abstand in der Mitte genau h²/8 · max|f''|, die Schranke
 * des Satzes wird also erreicht.
 * Zahlen: scripts/verify/FIG/g.mjs.
 */
import { kurve } from "./_approx.mjs";

export const f = (t) => 1.6 - 0.9 * (t - 1.2) ** 2;
export const [XA, XB, XT] = [0.4, 2.0, 0.85];

export default async function ({ figure }) {
  const k = await figure({
    w: 240,
    h: 165,
    alt: "Ein gewölbter Kurvenbogen f über einem Teilintervall zwischen zwei Knoten und die gerade Sehne p zwischen den beiden Kurvenpunkten. An einer Zwischenstelle x-Schlange markiert ein roter senkrechter Strich den Abstand zwischen Kurve und Sehne; in der Intervallmitte ist der Abstand am größten.",
  });
  const { C } = k;
  const sx = k.scale([0.05, 2.35], [6, k.w - 6]);
  const sy = k.scale([0.62, 1.72], [k.h - 22, 4]);
  const p = (t) => f(XA) + ((f(XB) - f(XA)) / (XB - XA)) * (t - XA);
  const yAx = sy(0.62);
  k.line(0, yAx, k.w, yAx, { color: C.achse, width: 1 });

  // f, außerhalb des Teilintervalls blass
  k.poly(kurve(f, 0.2, XA, sx, sy, 30), { color: C.blass, width: 1.6 });
  k.poly(kurve(f, XB, 2.2, sx, sy, 30), { color: C.blass, width: 1.6 });
  k.poly(kurve(f, XA, XB, sx, sy, 80), { color: C.text, width: 2.2 });
  k.tex("f", sx(1.2) + 4, sy(f(1.2)) - 4, { anchor: "bl", size: 16 });

  // Sehne p
  k.line(sx(XA), sy(p(XA)), sx(XB), sy(p(XB)), { color: C.gruen, width: 2.2 });
  k.tex("\\cgreen{p}", sx(1.62), sy(p(1.62)) - 4, { anchor: "b", size: 16 });

  // Knoten und h_i
  for (const [t, lab] of [
    [XA, "x_{i-1}"],
    [XB, "x_i"],
  ]) {
    k.line(sx(t), yAx, sx(t), sy(f(t)), { color: C.blass, width: 1, dash: "2 3" });
    k.line(sx(t), yAx - 4, sx(t), yAx + 4, { color: C.orange, width: 2 });
    k.tex(`\\corange{${lab}}`, sx(t), yAx + 6, { anchor: "t", size: 14 });
    k.dot(sx(t), sy(f(t)), { r: 3, color: C.text });
  }
  const yh = sy(0.8);
  k.arrow(sx(1.2), yh, sx(XA) + 1, yh, { color: C.orange, width: 1.2, head: 6 });
  k.arrow(sx(1.2), yh, sx(XB) - 1, yh, { color: C.orange, width: 1.2, head: 6 });
  k.tex("\\corange{h_i}", sx(1.2), yh - 3, { anchor: "b", size: 14, bg: true });

  // Abstand an der Zwischenstelle x̃
  k.line(sx(XT), yAx, sx(XT), sy(p(XT)), { color: C.blass, width: 1, dash: "2 3" });
  k.line(sx(XT), sy(p(XT)), sx(XT), sy(f(XT)), { color: C.rot, width: 2.6, cap: "butt" });
  k.tex("\\wt{x}", sx(XT), yAx + 6, { anchor: "t", size: 14 });
  k.tex("\\cred{|f-p|}", sx(XT) + 6, sy((f(XT) + p(XT)) / 2) + 4, { anchor: "l", size: 14 });
  return k.svg();
}
