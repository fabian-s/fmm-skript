/**
 * Breites Bild zu S126 (@bemerkung:golden-section-search): drei Schritte der
 * Golden Section Search auf [a, b] = [0, 1]. Testfunktion frei gewählt,
 * unimodal, nicht konvex: f(x) = (0,002 + (x − 0,33)²)^(1/4).
 * Testpunkte im goldenen Schnitt, g = (√5 − 1)/2 = 0,618…: x1 = b − g(b − a),
 * x2 = a + g(b − a); verworfen wird [a, x1) bei f(x1) > f(x2), sonst (x2, b].
 */
export const f = (x) => (0.002 + (x - 0.33) ** 2) ** 0.25;
export const G = (Math.sqrt(5) - 1) / 2;

/** Schritte: Intervall, Testpunkte, welcher Testpunkt neu ist, verworfene Seite */
export function schritte(n = 3, a0 = 0, b0 = 1) {
  const out = [];
  let [a, b] = [a0, b0];
  let alt = null; // wiederverwendeter Testpunkt
  for (let s = 0; s < n; s++) {
    const x1 = b - G * (b - a);
    const x2 = a + G * (b - a);
    const links = f(x1) > f(x2); // verwirf [a, x1)
    out.push({ a, b, x1, x2, neu: [x1, x2].filter((x) => alt === null || Math.abs(x - alt) > 1e-12), links });
    if (links) {
      a = x1;
      alt = x2;
    } else {
      b = x2;
      alt = x1;
    }
  }
  return out;
}

export default async function ({ figure }) {
  const k = await figure({
    w: 640,
    h: 150,
    alt: "Drei Bilder nebeneinander mit derselben Funktion, die eine einzige Mulde hat. In jedem Bild zwei Testpunkte im Intervall mit ihren Funktionswerten; das Teilstück jenseits des höheren Testwerts ist grau und fällt weg. Von Bild zu Bild wird das Intervall kürzer, und einer der beiden Testpunkte ist jeweils schon aus dem vorigen Schritt bekannt.",
  });
  const { C } = k;
  const pw = 200;
  const gap = (k.w - 3 * pw) / 2;
  const yr = [0.12, 0.86];
  const plotTop = 4;
  const yAx = 104;
  const laengen = ["L", "0{,}618\\,L", "0{,}618^2 L"];
  const S = schritte();

  S.forEach((st, i) => {
    const x0 = i * (pw + gap);
    const sx = k.scale([-0.03, 1.03], [x0, x0 + pw]);
    const sy = k.scale(yr, [yAx, plotTop]);
    // Kurve
    // Kurve: außerhalb des aktuellen Intervalls blass
    const kurve = (u, v, col) => {
      const pts = [];
      for (let j = 0; j <= 80; j++) {
        const t = u + ((v - u) * j) / 80;
        pts.push([sx(t), sy(f(t))]);
      }
      k.poly(pts, { color: col, width: 1.6 });
    };
    if (st.a > 0) kurve(0, st.a, C.gitter);
    if (st.b < 1) kurve(st.b, 1, C.gitter);
    kurve(st.a, st.b, C.text);
    k.line(x0, yAx, x0 + pw, yAx, { color: C.achse, width: 0.8 });

    // Intervall: behalten blau, verworfen grau
    const [wa, wb] = st.links ? [st.a, st.x1] : [st.x2, st.b];
    const [ka, kb] = st.links ? [st.x1, st.b] : [st.a, st.x2];
    const yb = yAx + 9;
    k.line(sx(wa), yb, sx(wb), yb, { color: C.gitter, width: 6, cap: "butt" });
    k.line(sx(ka), yb, sx(kb), yb, { color: C.blau, width: 6, cap: "butt" });
    for (const t of [st.a, st.b]) k.line(sx(t), yb - 6, sx(t), yb + 6, { color: C.text, width: 1.4 });
    k.tex(laengen[i], sx((st.a + st.b) / 2), yb + 9, { anchor: "t", size: 14 });

    // Testpunkte: neu orange, wiederverwendet blau
    for (const x of [st.x1, st.x2]) {
      const neu = st.neu.some((y) => Math.abs(y - x) < 1e-12);
      const col = neu ? C.orange : C.blau;
      k.line(sx(x), yAx, sx(x), sy(f(x)), { color: col, width: 1.4, dash: "3 2" });
      k.dot(sx(x), sy(f(x)), { r: 3.6, color: col });
    }
    if (i === 0) {
      k.tex("a", sx(st.a), yb + 9, { anchor: "t", size: 14 });
      k.tex("b", sx(st.b), yb + 9, { anchor: "t", size: 14 });
    }
  });
  return k.svg();
}
