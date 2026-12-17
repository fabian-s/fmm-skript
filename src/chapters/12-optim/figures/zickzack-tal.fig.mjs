/**
 * Randbild zu S123 (@beispiel:zwei-kruemmungen-eine-schrittweite): drei Schritte
 * Gradientenabstieg mit γ = 0,18 auf f = ½(x1² + 10 x2²) von (5; 1) aus.
 * Zeichnung gemeinsam mit newton-tal (S124), siehe _tal.mjs.
 */
import { W, H, tal, zeichneGd, zeichneMinimum } from "./_tal.mjs";

export default async function ({ figure }) {
  const k = await figure({
    w: W,
    h: H,
    alt: "Elliptische Höhenlinien eines schmalen Tals, flach in x1-Richtung und steil in x2-Richtung. Der Weg des Gradientenabstiegs springt vom Startpunkt (5, 1) aus in jedem Schritt auf die andere Talseite und rückt dabei nur langsam zum Minimum im Nullpunkt vor.",
  });
  const s = tal(k);
  zeichneMinimum(k, s);
  zeichneGd(k, s);
  return k.svg();
}
