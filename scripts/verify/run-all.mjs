import { readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, relative } from "node:path";
import { spawnSync } from "node:child_process";

const root = dirname(fileURLToPath(import.meta.url));
const thisFile = fileURLToPath(import.meta.url);

async function scriptsIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return scriptsIn(path);
    const isScript = entry.name.endsWith(".mjs") || entry.name.endsWith(".R");
    return entry.isFile() && isScript && path !== thisFile ? [path] : [];
  }));
  return nested.flat();
}

// R-Prüfskripte laufen mit, wenn Rscript vorhanden ist; sonst werden sie gemeldet und übersprungen.
const hasR = spawnSync("Rscript", ["--version"], { stdio: "ignore" }).status === 0;
const all = (await scriptsIn(root)).sort();
const skipped = hasR ? [] : all.filter((s) => s.endsWith(".R"));
const scripts = all.filter((s) => !skipped.includes(s));
for (const s of skipped) console.warn(`Übersprungen (kein Rscript): ${relative(process.cwd(), s)}`);
let failed = false;
for (const script of scripts) {
  const label = relative(process.cwd(), script);
  const result = script.endsWith(".R")
    ? spawnSync("Rscript", [script], { stdio: "inherit" })
    : spawnSync(process.execPath, [script], { stdio: "inherit" });
  if (result.status !== 0) {
    failed = true;
    console.error(`Fehlgeschlagen: ${label}`);
  }
}
if (failed) process.exitCode = 1;
else console.log(`${scripts.length} Prüfscripte erfolgreich ausgeführt.`);
