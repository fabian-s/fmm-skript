/**
 * Erzeugt die statischen Abbildungen des Skripts:
 *   src/chapters/<kap>/figures/<name>.fig.mjs  →  <name>.svg (daneben, eingecheckt)
 *
 * Aufruf: npm run gen:figures            (alle)
 *         npm run gen:figures -- konvex  (nur Dateien, deren Pfad „konvex" enthält)
 *         npm run gen:figures -- --print <ausgabeordner>
 *            schreibt NUR Druckfassungen (Theme-Variablen → helle Farben)
 *            als <kap>--<name>.svg dorthin (für scripts/pdf), die Web-SVGs bleiben.
 *         npm run gen:figures -- --check   prüft, ob die eingecheckten SVGs aktuell sind
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { figure, forPrint } from "./figures/lib.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const chapters = path.join(root, "src/chapters");

const args = process.argv.slice(2);
let printDir = null;
// --check: nichts schreiben, nur prüfen, ob die eingecheckten SVGs aktuell sind
const check = args.includes("--check");
if (check) args.splice(args.indexOf("--check"), 1);
const stale = [];
const pi = args.indexOf("--print");
if (pi >= 0) {
  printDir = path.resolve(args[pi + 1]);
  args.splice(pi, 2);
  fs.mkdirSync(printDir, { recursive: true });
}
const filter = args[0];

const jobs = [];
for (const kap of fs.readdirSync(chapters).sort()) {
  const dir = path.join(chapters, kap, "figures");
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).sort())
    if (f.endsWith(".fig.mjs") && (!filter || path.join(kap, f).includes(filter))) jobs.push({ kap, dir, f });
}

let n = 0;
for (const { kap, dir, f } of jobs) {
  const name = f.replace(/\.fig\.mjs$/, "");
  const mod = await import(pathToFileURL(path.join(dir, f)).href);
  const svg = await mod.default({ figure, file: `${kap}/${name}` });
  if (typeof svg !== "string" || !svg.startsWith("<svg")) throw new Error(`${kap}/${f}: kein SVG zurückgegeben`);
  const target = path.join(dir, `${name}.svg`);
  if (check) {
    if (!fs.existsSync(target) || fs.readFileSync(target, "utf8") !== svg) stale.push(`${kap}/figures/${name}.svg`);
  } else if (printDir) fs.writeFileSync(path.join(printDir, `${kap}--${name}.svg`), forPrint(svg));
  else fs.writeFileSync(target, svg);
  n++;
  console.log(`  ${kap}/figures/${name}.svg  (${(svg.length / 1024).toFixed(1)} KB)`);
}
console.log(`gen-figures: ${n} Abbildung(en)`);
if (check && stale.length) {
  console.error(`gen-figures --check: ${stale.length} SVG(s) passen nicht zu ihrer Quelle (npm run gen:figures):\n  ${stale.join("\n  ")}`);
  process.exit(1);
}
