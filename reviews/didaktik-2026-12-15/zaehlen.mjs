#!/usr/bin/env node
/**
 * Wortzählung für den Didaktik-Durchgang 2026-12-15: aktueller Stand gegen den
 * Ausgangs-Commit (BASE). Zählweise wie reviews/straffung-2026-09-25/zaehlen.mjs:
 * Leerzeichen-getrennte Wörter inkl. Mathe/Markup; „Haupttext" = alles außerhalb
 * von :::vertiefung.
 *
 *   node reviews/didaktik-2026-12-15/zaehlen.mjs                # alle Kapitel
 *   node reviews/didaktik-2026-12-15/zaehlen.mjs 07-kq          # je Datei
 *   node reviews/didaktik-2026-12-15/zaehlen.mjs concepts       # Summe Pop-ups
 */
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const BASE = "5f4ff9f";
const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

// --ohne-abb: :::abbildung-Blöcke (Bildunterschriften) zählen nicht zum Haupttext
// (Längenbremse, Regel 8). Sie werden dann wie Vertiefungen aus „main" herausgerechnet.
const OHNE_ABB = process.argv.includes("--ohne-abb");
function count(text) {
  let total = 0, vt = 0, fence = null;
  const re = OHNE_ABB ? /^(:{3,})(vertiefung\[|abbildung\b)/ : /^(:{3,})vertiefung\[/;
  for (const line of text.split("\n")) {
    const w = line.split(/\s+/).filter(Boolean).length;
    total += w;
    if (fence === null) {
      const m = line.match(re);
      if (m) { fence = m[1]; vt += w; }
    } else {
      vt += w;
      if (line.trim() === fence) fence = null;
    }
  }
  return { total, vt, main: total - vt };
}
function base(rel) {
  try {
    return execFileSync("git", ["show", `${BASE}:${rel}`], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch { return ""; }
}
function dirStats(relDir) {
  const rows = [];
  for (const f of readdirSync(join(root, relDir)).filter((f) => f.endsWith(".mdx")).sort()) {
    const rel = `${relDir}/${f}`;
    rows.push({ f, now: count(readFileSync(join(root, rel), "utf8")), old: count(base(rel)) });
  }
  return rows;
}
const pct = (a, b) => (b ? `${(((a - b) / b) * 100).toFixed(1).replace(".", ",")} %` : "neu");
const sum = (rows, k, s) => rows.reduce((t, r) => t + r[k][s], 0);
const line = (name, rows) =>
  `${name.padEnd(28)} Haupttext ${String(sum(rows, "old", "main")).padStart(6)} -> ${String(sum(rows, "now", "main")).padStart(6)} (${pct(sum(rows, "now", "main"), sum(rows, "old", "main"))})   gesamt ${sum(rows, "old", "total")} -> ${sum(rows, "now", "total")} (${pct(sum(rows, "now", "total"), sum(rows, "old", "total"))})`;

const arg = process.argv.slice(2).find((a) => !a.startsWith("--"));
if (arg === "concepts") {
  console.log(line("concepts", dirStats("src/concepts")));
} else if (arg) {
  const rows = dirStats(`src/chapters/${arg}`);
  for (const r of rows) console.log(line(r.f, [r]));
  console.log(line("SUMME " + arg, rows));
} else {
  for (const d of readdirSync(join(root, "src/chapters")).filter((d) => /^\d\d-/.test(d)).sort())
    console.log(line(d, dirStats(`src/chapters/${d}`)));
}
