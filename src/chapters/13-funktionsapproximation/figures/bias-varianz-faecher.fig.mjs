/**
 * Breites Bild zu S138 vor „Der zweite Summand B⁺ε trägt den Zufall …":
 * die Simulation des Widgets BiasVarianzExplorer (f = sin 3x auf [0, 2π],
 * n = 100 feste Stellen, σ = 0,3, Seeds 20250813/77002). Je Teilbild die
 * ersten zwölf Wiederholungen (dünn) und der Mittelwert über alle 200
 * Wiederholungen (dick), für K = 5, 15 und 40 (Zeilen der Tabelle in
 * @beispiel:bias-und-varianz-beim-sinusbeispiel; K = 12, die Lösung der
 * Schätzfrage im Widget, bleibt bewusst weg).
 * Zahlen: scripts/verify/FIG/g.mjs.
 */
import { biasVarianz, fSin3, kurve, kurveGeschnitten } from "./_approx.mjs";

export const K_WERTE = [5, 15, 40];
export const FENSTER = [-1.7, 1.7];

export default async function ({ figure }) {
  const k = await figure({
    w: 620,
    h: 180,
    alt: "Drei Graphen mit der violetten Kurve sin(3x) über [0, 2π]. Links liegen zwölf dünne grüne Schätzkurven dicht beieinander, aber gemeinsam deutlich neben der violetten Kurve, ihre Ausschläge sind zu flach. In der Mitte liegen sie eng um die violette Kurve. Rechts liegt ihr dicker grüner Mittelwert auf der violetten Kurve, die einzelnen dünnen Kurven streuen aber weit und schießen in Datenlücken und am rechten Rand aus dem Bild.",
  });
  const { C } = k;
  const pw = 200;
  const gap = 10;
  const B = 2 * Math.PI;
  K_WERTE.forEach((K, idx) => {
    const x0 = idx * (pw + gap);
    const sx = k.scale([0, B], [x0 + 2, x0 + pw - 2]);
    const sy = k.scale(FENSTER, [k.h - 2, 24]);
    const r = biasVarianz(K);
    k.rect(x0 + 2, 24, pw - 4, k.h - 26, { color: C.gitter, width: 1 });
    k.line(x0 + 2, sy(0), x0 + pw - 2, sy(0), { color: C.gitter, width: 1 });
    const n = K > 20 ? 150 : 60;
    for (const a of r.koeff)
      for (const teil of kurveGeschnitten(r.kurve(a), 0, B, sx, sy, FENSTER, n))
        k.poly(teil, { color: C.gruen, width: 0.8, opacity: 0.5 });
    k.poly(kurve(r.kurve(r.mittel), 0, B, sx, sy, n), { color: C.gruen, width: 2.6 });
    k.poly(kurve(fSin3, 0, B, sx, sy, 90), { color: C.violett, width: 1.8, dash: "5 3" });
    k.tex(`K = ${K}`, x0 + pw / 2, 2, { anchor: "t", size: 15 });
  });
  return k.svg();
}
