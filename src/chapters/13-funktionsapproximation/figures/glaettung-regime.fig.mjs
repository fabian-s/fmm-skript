/**
 * Breites Bild zu S137 vor „Die Tabelle zeigt drei Regime": derselbe
 * Datensatz wie im Widget SplineGlaettung (n = 50, σ = 0,3, Seed 15032026),
 * angepasst mit K = 4, 11 und 40 kubischen B-Splines (Knoten auf den
 * Quantilen). Wahre Funktion violett, Daten blau, Fit grün. Bei K = 40
 * verlässt der Fit das Fenster [−2,2; 2,2]; er wird am Rand abgeschnitten.
 * Zahlen (Abstände 0,247 / 0,072 / 1,908): scripts/verify/FIG/g.mjs.
 */
import { fGlatt, glaettung, GLATT_MAX, kurve, kurveGeschnitten } from "./_approx.mjs";

export const K_WERTE = [4, 11, 40];
export const FENSTER = [-2.2, 2.2];

export default async function ({ figure }) {
  const k = await figure({
    w: 620,
    h: 190,
    alt: "Drei Graphen mit denselben 50 blauen Datenpunkten um eine violette Wellenkurve. Links ist die grüne Schätzkurve eine glatte, flache Welle, die beide Wellen der wahren Funktion nicht nachbildet. In der Mitte liegt die grüne Kurve dicht an der violetten. Rechts schlägt die grüne Kurve zwischen den Punkten heftig aus und verlässt mehrfach das Bildfenster.",
  });
  const { C } = k;
  const pw = 200;
  const gap = 10;
  K_WERTE.forEach((K, idx) => {
    const x0 = idx * (pw + gap);
    const sx = k.scale([0, GLATT_MAX], [x0 + 2, x0 + pw - 2]);
    const sy = k.scale(FENSTER, [k.h - 2, 24]);
    const { xs, ys, fhat } = glaettung(K);
    k.rect(x0 + 2, 24, pw - 4, k.h - 26, { color: C.gitter, width: 1 });
    k.line(x0 + 2, sy(0), x0 + pw - 2, sy(0), { color: C.gitter, width: 1 });
    k.poly(kurve(fGlatt, 0, GLATT_MAX, sx, sy, 100), { color: C.violett, width: 1.8, dash: "5 3" });
    xs.forEach((x, i) => k.dot(sx(x), sy(ys[i]), { r: 2.3, color: C.blau }));
    for (const teil of kurveGeschnitten(fhat, 0, GLATT_MAX, sx, sy, FENSTER, K > 20 ? 700 : 150))
      k.poly(teil, { color: C.gruen, width: 2 });
    k.tex(`K = ${K}`, x0 + pw / 2, 2, { anchor: "t", size: 15 });
  });
  return k.svg();
}
