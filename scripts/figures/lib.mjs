/**
 * Werkzeugkasten für statische Abbildungen (`:::abbildung`, KONVENTIONEN.md).
 *
 * Eine Abbildung ist ein Modul `src/chapters/<kap>/figures/<name>.fig.mjs`
 * mit `export default async function (k) { … return k.svg(); }`.
 * `scripts/gen-figures.mjs` ruft es auf und schreibt `<name>.svg` daneben.
 *
 * Regeln, die dieser Baukasten durchsetzt:
 * - 1 Nutzereinheit = 1 CSS-Pixel: Die Abbildung erscheint in ihrer
 *   Entwurfsgröße (Randbilder 240 breit), Beschriftungen also immer gleich groß.
 * - Beschriftungen sind echtes TeX (MathJax, Kursmakros) als Vektorpfade.
 * - Grautöne kommen aus den Widget-Variablen (`--w-text` …) mit hellem
 *   Rückfallwert: inline im Skript passen sie sich hell/dunkel an, im PDF
 *   ersetzt `forPrint()` sie durch die hellen Werte.
 * - Keine `id`s und keine `<defs>`: Mehrere SVGs stehen inline auf einer Seite.
 */
import { createRequire } from "node:module";
import { contours } from "d3-contour";
import { fmmMacros, fmmColorBootstrap } from "../../src/fmm-macros.ts";

const require = createRequire(import.meta.url);

/** Kurspalette (identisch zu FMM_COLORS in src/lib/widgets/util.ts) */
export const C = {
  blau: "#0072B2",
  gruen: "#009E73",
  rot: "#D55E00",
  orange: "#E69F00",
  violett: "#9E57D5",
  // Grautöne: Theme-Variable + heller Rückfallwert
  text: "var(--w-text, #334155)",
  achse: "var(--w-axis, #64748b)",
  blass: "var(--w-muted, #94a3b8)",
  gitter: "var(--w-grid-strong, #cbd5e1)",
  flaeche: "var(--w-grid, #e2e8f0)",
  grund: "var(--w-bg, #ffffff)",
};

let mjPromise = null;
function mathjax() {
  mjPromise ??= require("mathjax")
    .init({
      loader: { load: ["input/tex-full", "output/svg"] },
      tex: { packages: ["base", "ams", "boldsymbol", "color", "unicode", "newcommand", "configmacros"], macros: fmmMacros },
      svg: { fontCache: "none" },
    })
    .then((MJ) => {
      // \cblue usw. brauchen die benannten Farben
      MJ.tex2svg(fmmColorBootstrap);
      return MJ;
    });
  return mjPromise;
}

const fmt = (v) => (Math.round(v * 10) / 10).toString();
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const attrs = (o) =>
  Object.entries(o)
    .filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => ` ${k}="${typeof v === "number" ? fmt(v) : esc(v)}"`)
    .join("");

/** lineare Skala Daten → Pixel */
export function scale([d0, d1], [r0, r1]) {
  const f = (v) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
  f.inv = (p) => d0 + ((p - r0) / (r1 - r0)) * (d1 - d0);
  return f;
}

/**
 * Neue Abbildung. `w`, `h` in Pixeln; `alt` ist der Alternativtext
 * (Pflicht: beschreibt, was man sieht, nicht die Bildunterschrift).
 */
export async function figure({ w, h, alt, fontSize = 16 }) {
  if (!alt) throw new Error("figure(): alt fehlt");
  const MJ = await mathjax();
  const parts = [];
  const k = {
    w,
    h,
    C,
    scale,
    raw(s) {
      parts.push(s);
    },
    line(x1, y1, x2, y2, { color = C.text, width = 1.5, dash, cap = "round", opacity } = {}) {
      parts.push(
        `<line${attrs({ x1, y1, x2, y2, stroke: color, "stroke-width": width, "stroke-dasharray": dash, "stroke-linecap": cap, opacity })}/>`
      );
    },
    /** Polylinie aus Pixelpunkten */
    poly(pts, { color = C.text, width = 1.5, dash, fill = "none", opacity, close = false } = {}) {
      const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${fmt(x)} ${fmt(y)}`).join("") + (close ? "Z" : "");
      parts.push(
        `<path${attrs({ d, stroke: color, "stroke-width": width, "stroke-dasharray": dash, fill, opacity, "stroke-linejoin": "round", "stroke-linecap": "round" })}/>`
      );
    },
    path(d, opts = {}) {
      const { color = C.text, width = 1.5, fill = "none", dash, opacity } = opts;
      parts.push(`<path${attrs({ d, stroke: color, "stroke-width": width, fill, "stroke-dasharray": dash, opacity })}/>`);
    },
    /** Rechteck, z. B. Matrixblock in einem Formenschema */
    rect(x, y, rw, rh, { color = C.text, width = 1.2, fill = "none", dash, rx = 0, opacity } = {}) {
      parts.push(
        `<rect${attrs({ x, y, width: rw, height: rh, rx, stroke: color, "stroke-width": width, fill, "stroke-dasharray": dash, opacity })}/>`
      );
    },
        dot(x, y, { r = 3.5, color = C.text, hollow = false } = {}) {
      parts.push(
        `<circle${attrs({ cx: x, cy: y, r, fill: hollow ? C.grund : color, stroke: color, "stroke-width": hollow ? 1.5 : 0 })}/>`
      );
    },
    /** Pfeil mit gefüllter Spitze (Polygon statt Marker: keine ids) */
    arrow(x1, y1, x2, y2, { color = C.text, width = 1.6, head = 7 } = {}) {
      const a = Math.atan2(y2 - y1, x2 - x1);
      const bx = x2 - head * Math.cos(a);
      const by = y2 - head * Math.sin(a);
      k.line(x1, y1, bx, by, { color, width, cap: "butt" });
      const s = head * 0.45;
      const p = [
        [x2, y2],
        [bx + s * Math.sin(a), by - s * Math.cos(a)],
        [bx - s * Math.sin(a), by + s * Math.cos(a)],
      ];
      parts.push(`<path${attrs({ d: `M${p.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join("L")}Z`, fill: color })}/>`);
    },
    /**
     * TeX-Beschriftung. `anchor`: Lage des Punkts (x, y) am Kasten der Formel:
     * "c" Mitte, "l"/"r" linke/rechte Mitte, "t"/"b" obere/untere Mitte,
     * "tl", "tr", "bl", "br" Ecken. `bg` legt eine Fläche in Grundfarbe
     * darunter (Beschriftung auf Linien).
     */
    tex(src, x, y, { anchor = "c", color = C.text, size = fontSize, bg = false } = {}) {
      const node = MJ.tex2svg(src, { display: false });
      const html = MJ.startup.adaptor.outerHTML(node);
      const m = html.match(/<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/);
      if (!m) throw new Error(`MathJax lieferte kein SVG für ${src}`);
      if (/merror|data-mjx-error/.test(html) || /fill="red"/.test(html))
        throw new Error(`TeX-Fehler in Beschriftung: ${src}`);
      const [vx, vy, vw, vh] = m[1].split(/\s+/).map(Number);
      const s = size / 1000;
      const bw = vw * s;
      const bh = vh * s;
      const ax = anchor.includes("l") ? 0 : anchor.includes("r") ? bw : bw / 2;
      const ay = anchor.includes("t") ? 0 : anchor.includes("b") ? bh : bh / 2;
      const left = x - ax;
      const top = y - ay;
      if (bg)
        parts.push(`<rect${attrs({ x: left - 2, y: top - 1, width: bw + 4, height: bh + 2, rx: 2, fill: C.grund, opacity: 0.85 })}/>`);
      parts.push(
        `<svg${attrs({ x: left, y: top, width: bw, height: bh, viewBox: `${vx} ${vy} ${vw} ${vh}`, overflow: "visible", style: `color:${color}` })}>${m[2]}</svg>`
      );
      return { left, top, width: bw, height: bh };
    },
    /**
     * Höhenlinien von f(x, y) auf dem Datenfenster der Skalen sx, sy.
     * Liefert Pixelpfade je Niveau. `filled: true` liefert stattdessen die
     * geschlossenen Flächen {f ≥ Niveau} (zum Tönen; für {f ≤ c} −f übergeben).
     */
    contourPaths(f, sx, sy, levels, { n = 100, filled = false } = {}) {
      const [x0, x1] = [sx.inv(0), sx.inv(w)];
      const [y0, y1] = [sy.inv(h), sy.inv(0)];
      const nx = n;
      const ny = Math.max(2, Math.round((n * h) / w));
      const vals = new Float64Array(nx * ny);
      for (let j = 0; j < ny; j++)
        for (let i = 0; i < nx; i++)
          vals[j * nx + i] = f(x0 + ((x1 - x0) * i) / (nx - 1), y1 - ((y1 - y0) * j) / (ny - 1));
      const gen = contours().size([nx, ny]).thresholds(levels).smooth(true);
      // d3-contour liefert geschlossene Flächen; deren Kanten am Gitterrand
      // sind keine Höhenlinien und werden weggelassen.
      // Seiten des Gitterrands, auf denen ein Punkt liegt (Ecken liegen auf zweien)
      const sides = ([gx, gy]) =>
        (gx <= 0.5 ? "L" : "") + (gx >= nx - 0.5 ? "R" : "") + (gy <= 0.5 ? "T" : "") + (gy >= ny - 0.5 ? "B" : "");
      const shareSide = (p, q) => [...sides(p)].some((c) => sides(q).includes(c));
      const toPx = ([gx, gy]) => [
        Math.min(w, Math.max(0, ((gx - 0.5) / (nx - 1)) * w)),
        Math.min(h, Math.max(0, ((gy - 0.5) / (ny - 1)) * h)),
      ];
      return gen(vals).map((c) => {
        let d = "";
        for (const poly of c.coordinates)
          for (const ring of poly) {
            for (let i = 0; i < ring.length; i++) {
              const p = ring[i];
              const q = ring[i - 1];
              const onEdge = !filled && q && shareSide(p, q);
              const [px, py] = toPx(p);
              d += `${!q || onEdge ? "M" : "L"}${fmt(px)} ${fmt(py)}`;
            }
          }
        return { level: c.value, d };
      });
    },
    /**
     * Fläche z = f(x, y) über [x0,x1]×[y0,y1], orthogonal projiziert
     * (Azimut `az`, Höhenwinkel `el` in Grad), schattiert und von hinten nach
     * vorn gezeichnet. Kurven (`curves`: Datenpunkte [x, y], z = f) und Punkte
     * (`points`) werden mit der Fläche nach Tiefe sortiert, Verdecktes bleibt
     * verdeckt. Rückgabe: proj(x, y, z) → [px, py] für Beschriftungen.
     */
    surface({
      f,
      xr,
      yr,
      zScale = 1,
      nx = 40,
      ny = 30,
      az = -35,
      el = 30,
      rect = { x: 0, y: 0, w, h },
      color = C.blau,
      grid = 5,
      curves = [],
      points = [],
    }) {
      const [x0, x1] = xr;
      const [y0, y1] = yr;
      const xc = (x0 + x1) / 2;
      const yc = (y0 + y1) / 2;
      const span = Math.max(x1 - x0, y1 - y0);
      const a = (az * Math.PI) / 180;
      const e = (el * Math.PI) / 180;
      // Datenpunkt -> [X, Y (oben positiv), Tiefe (groß = hinten)]
      const raw = (x, y, z) => {
        const u = (x - xc) / span;
        const v = (y - yc) / span;
        const zz = (z * zScale) / span;
        const xr_ = u * Math.cos(a) - v * Math.sin(a);
        const yr_ = u * Math.sin(a) + v * Math.cos(a);
        return [xr_, zz * Math.cos(e) + yr_ * Math.sin(e), yr_ * Math.cos(e) - zz * Math.sin(e)];
      };
      const X = (i) => x0 + ((x1 - x0) * i) / nx;
      const Y = (j) => y0 + ((y1 - y0) * j) / ny;
      const P = [];
      for (let i = 0; i <= nx; i++) {
        P.push([]);
        for (let j = 0; j <= ny; j++) P[i].push(raw(X(i), Y(j), f(X(i), Y(j))));
      }
      // Einpassen in rect
      const all = P.flat();
      const minX = Math.min(...all.map((p) => p[0]));
      const maxX = Math.max(...all.map((p) => p[0]));
      const minY = Math.min(...all.map((p) => p[1]));
      const maxY = Math.max(...all.map((p) => p[1]));
      const sc = Math.min(rect.w / (maxX - minX), rect.h / (maxY - minY));
      const ox = rect.x + (rect.w - sc * (maxX - minX)) / 2;
      const oy = rect.y + (rect.h - sc * (maxY - minY)) / 2;
      const scr = ([X_, Y_]) => [ox + sc * (X_ - minX), oy + sc * (maxY - Y_)];
      const proj = (x, y, z) => scr(raw(x, y, z));

      // Schattierung: Lambert, Licht von links oben vorn
      const L = (() => {
        const v = [-0.4, -0.6, 0.7];
        const n = Math.hypot(...v);
        return v.map((c) => c / n);
      })();
      const hex = (c) => [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16));
      const base = hex(color);
      const mix = (t) =>
        "#" + base.map((c) => Math.round(255 - (255 - c) * t).toString(16).padStart(2, "0")).join("");
      const prims = [];
      for (let i = 0; i < nx; i++)
        for (let j = 0; j < ny; j++) {
          const xm = (X(i) + X(i + 1)) / 2;
          const ym = (Y(j) + Y(j + 1)) / 2;
          const hx = (X(i + 1) - X(i)) / 2;
          const hy = (Y(j + 1) - Y(j)) / 2;
          const fx = (f(xm + hx, ym) - f(xm - hx, ym)) / (2 * hx);
          const fy = (f(xm, ym + hy) - f(xm, ym - hy)) / (2 * hy);
          const nrm = [-fx * zScale, -fy * zScale, 1];
          const nn = Math.hypot(...nrm);
          const lam = Math.max(0, (nrm[0] * L[0] + nrm[1] * L[1] + nrm[2] * L[2]) / nn);
          const fill = mix(0.18 + 0.55 * (1 - lam));
          const q = [P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]];
          const depth = q.reduce((s_, p) => s_ + p[2], 0) / 4;
          const d = "M" + q.map((p) => scr(p).map(fmt).join(" ")).join("L") + "Z";
          prims.push({ depth, svg: `<path d="${d}" fill="${fill}" stroke="${fill}" stroke-width="0.6" stroke-linejoin="round"/>` });
        }
      // Tiefenvorsprung für Linien auf der Fläche: etwa eine Zellgröße
      const cell = Math.max((x1 - x0) / nx, (y1 - y0) / ny) / span;
      // Gitterlinien als Kanten (je `grid` Zellen), leicht nach vorn gezogen
      const edge = (p, q, stroke, width, bias) => {
        const [ax, ay] = scr(p);
        const [bx, by] = scr(q);
        return {
          depth: (p[2] + q[2]) / 2 - bias,
          svg: `<line x1="${fmt(ax)}" y1="${fmt(ay)}" x2="${fmt(bx)}" y2="${fmt(by)}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"${stroke === "#ffffff" ? ' opacity="0.55"' : ""}/>`,
        };
      };
      const gridCol = "#ffffff";
      for (let i = 0; i <= nx; i += grid)
        for (let j = 0; j < ny; j++) prims.push(edge(P[i][j], P[i][j + 1], gridCol, 0.6, cell * 0.3));
      for (let j = 0; j <= ny; j += grid)
        for (let i = 0; i < nx; i++) prims.push(edge(P[i][j], P[i + 1][j], gridCol, 0.6, cell * 0.3));
      for (const c of curves) {
        const pts = c.pts.map(([x, y]) => raw(x, y, f(x, y)));
        for (let k = 1; k < pts.length; k++) prims.push(edge(pts[k - 1], pts[k], c.color, c.width ?? 2.2, cell * 0.8));
      }
      for (const pt of points) {
        const r = raw(pt.x, pt.y, f(pt.x, pt.y));
        const [cx, cy] = scr(r);
        const col = pt.color ?? C.text;
        prims.push({
          depth: r[2] - cell,
          svg: `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${pt.r ?? 3.5}" fill="${pt.hollow ? C.grund : col}" stroke="${col}" stroke-width="${pt.hollow ? 1.6 : 0}"/>`,
        });
      }
      prims.sort((p, q) => q.depth - p.depth);
      parts.push(prims.map((p) => p.svg).join(""));
      return proj;
    },
    /**
     * Orthographische 3D-Ansicht ohne Fläche (Vektoren, Ebenen, Polyeder im R^3):
     * box = [[x0,x1],[y0,y1],[z0,z1]] wird mit derselben Kamera wie `surface`
     * (az, el in Grad; z nach oben) in rect eingepasst. Rückgabe:
     * { proj(x,y,z) → [px,py], depth(x,y,z) → Tiefe (groß = hinten) }; die
     * Zeichenreihenfolge (hinten zuerst) legt die Figur selbst fest.
     */
    view3d({ box, az = -35, el = 25, rect = { x: 0, y: 0, w, h } }) {
      const [[x0, x1], [y0, y1], [z0, z1]] = box;
      const span = Math.max(x1 - x0, y1 - y0, z1 - z0);
      const a = (az * Math.PI) / 180;
      const e = (el * Math.PI) / 180;
      const raw = (x, y, z) => {
        const u = x / span;
        const v = y / span;
        const zz = z / span;
        const xr_ = u * Math.cos(a) - v * Math.sin(a);
        const yr_ = u * Math.sin(a) + v * Math.cos(a);
        return [xr_, zz * Math.cos(e) + yr_ * Math.sin(e), yr_ * Math.cos(e) - zz * Math.sin(e)];
      };
      const corners = [];
      for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) corners.push(raw(x, y, z));
      const minX = Math.min(...corners.map((p) => p[0]));
      const maxX = Math.max(...corners.map((p) => p[0]));
      const minY = Math.min(...corners.map((p) => p[1]));
      const maxY = Math.max(...corners.map((p) => p[1]));
      const sc = Math.min(rect.w / (maxX - minX), rect.h / (maxY - minY));
      const ox = rect.x + (rect.w - sc * (maxX - minX)) / 2;
      const oy = rect.y + (rect.h - sc * (maxY - minY)) / 2;
      return {
        proj: (x, y, z) => {
          const r = raw(x, y, z);
          return [ox + sc * (r[0] - minX), oy + sc * (maxY - r[1])];
        },
        depth: (x, y, z) => raw(x, y, z)[2],
      };
    },
    svg() {
      return (
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(alt)}">` +
        `<title>${esc(alt)}</title>` +
        parts.join("") +
        `</svg>\n`
      );
    },
  };
  return k;
}

/** Druckfassung: Theme-Variablen durch ihre hellen Rückfallwerte ersetzen */
export const forPrint = (svg) => svg.replace(/var\(--[a-z-]+,\s*(#[0-9a-fA-F]{3,8})\)/g, "$1");
