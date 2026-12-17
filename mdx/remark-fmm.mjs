/**
 * remark-fmm — die Autorenschicht des Skripts: Markdown + remark-math +
 * remark-directive werden auf die BESTEHENDEN Komponenten aus src/lib
 * abgebildet. Die Bibliothek bleibt unverändert.
 *
 *   $\bA^\top\bA$              -> <M>{"\\bA^\\top\\bA"}</M>
 *   $$ … $$                    -> <MD>{"…"}</MD>
 *   $$ {#eq-2.3} … $$          -> <Eq tag="2.3">{"…"}</Eq>
 *   $$ {#eq-kkt} … $$          -> <Eq tag="12.5.3" id="eq-kkt">   (Nummer aus der Tabelle)
 *   :::satz[2.4 (Cauchy)] …    -> <EnvBlock kind="Satz" label="2.4 (Cauchy)">
 *   :::satz[#kkt (KKT)] …      -> <EnvBlock kind="Satz" label="12.5.7 (KKT)" id="env-kkt">
 *   ### Titel :id[slug]        -> <h3 id="sec-slug">12.5.1 Titel</h3>
 *   @satz:kkt / @eq:kkt / @sec:optim/x / @kap:optim / @num:kkt / @ref:kkt
 *                              -> <a href="#env-kkt">Satz 12.5.7</a> usw. (siehe mdx/numbers.mjs)
 *   :k[die Spur]{#trace}       -> <ConceptLink id="trace">die Spur</ConceptLink>
 *   :d[Operatornorm]{#operatornorm}
 *                              -> <ConceptLink id="env:operatornorm">  (Begriff des Skripts:
 *                                 Vorschau zeigt den Wortlaut der Definition, graue Linie)
 *   @definition:x / @satz:x …  -> <ConceptLink id="env:x" href="…">   (Link mit Vorschau,
 *                                 nur für PREVIEW_FAMILIES, sonst schlichtes <a>)
 *   :::vertiefung[Titel] …     -> <ExpandedReading title="Titel">   (Zusatzstoff, eingeklappt)
 *   :::interaktiv[Titel] …     -> <Interaktiv title="Titel">         (Widget-Kasten, Kernstoff)
 *   ::::beweis / :::schritt    -> <Proof> / <PStep why={…}>
 *   ::why[…]                   -> das why-Prop des umgebenden :::schritt
 *   ::::quiz / :::frage{wahr}  -> <Quiz> / <Frage wahr>
 *   ::::quiz / :::zahlfrage{loesung=0,433 toleranz=0,01} -> <Zahlfrage>
 *   ::quelle[…]                -> kleine graue Quellenzeile
 *   :::abbildung{bild="sehne"} Unterschrift :::
 *                              -> <Abbildung svgs={[…]} lage="rand">  (statisches SVG aus
 *                                 ./figures/sehne.svg, erzeugt von npm run gen:figures;
 *                                 {breit}: im Textfluss statt am Rand; bild="a b": nebeneinander)
 *   ### 2.2.1 Titel            -> <h3 id="sec-2.2.1">
 *
 * NUMMERN: Handnummern (2.4, {#eq-2.3}, ### 2.2.1) werden unverändert
 * durchgereicht; ID-Labels holen ihre Nummer aus src/chapters/numbers.generated.json
 * (scripts/gen-numbers.mjs), die synchron aus `root` gelesen wird. Beides
 * darf gemischt vorkommen. @-Verweise werden zur Compile-Zeit zu Links.
 *
 * ENTWURFSPRINZIP (nach externem Review 2026-08-06): Dieses Plugin ist ein
 * STRIKTER SYNTAX-COMPILER und sonst nichts. Es legt insbesondere KEIN
 * Layout-<div> um das Dokument — die Seitentypografie kommt aus einem
 * Adapter (src/mdx/SectionBody bzw. ConceptBody), weil derselbe MDX-Inhalt
 * einmal auf hellem Seitenkörper und einmal in einem immer dunklen,
 * schmalen Tooltip-Fenster landet.
 *
 * Zweites Prinzip: lieber laut scheitern als still etwas Falsches erzeugen.
 * Jede Regel unten existiert, weil die Vorgängerfassung an dieser Stelle
 * grün durchkompiliert und dabei Inhalt verloren oder verfälscht hat.
 */
import fs from "node:fs";
import path from "node:path";
import { visit } from "unist-util-visit";
import { Parser } from "acorn";
import acornJsx from "acorn-jsx";
import {
  ENV_KIND,
  loadNumbers,
  chapterOfFile,
  parseEnvLabel,
  parseEqMeta,
  takeHeadingId,
  resolveRef,
  splitRefs,
  mergeRefDirectives,
  hasPreview,
  previewId,
  isPreviewFile,
} from "./numbers.mjs";

const JsxParser = Parser.extend(acornJsx());

/**
 * Erlaubte kind-Werte von <EnvBlock> (siehe src/lib/Math.tsx). Der Wert ist
 * zugleich die ANGEZEIGTE Beschriftung, deshalb gibt es englische und
 * deutsche Direktiven nebeneinander: ein englischsprachiges Buchkapitel soll
 * „Theorem 4.6" schreiben, das deutsche Skript „Satz 4.6".
 */
const ENV = ENV_KIND;

/**
 * Englische Zweitnamen der übrigen Direktiven. Intern wird auf die deutschen
 * Namen normalisiert, damit es nur EINEN Satz Regeln gibt; beide Schreibweisen
 * verhalten sich also garantiert identisch.
 */
const DIRECTIVE_ALIAS = {
  proof: "beweis",
  step: "schritt",
  question: "frage",
  numquestion: "zahlfrage",
  deepdive: "vertiefung",
  interactive: "interaktiv",
  source: "quelle",
  c: "k",
};

/** englische Zweitnamen der Flags */
const FLAG_ALIAS = { true: "wahr", false: "falsch", "no-qed": "ohne-qed" };

/** Komponenten, die das Plugin selbst aus src/lib holt */
const LIB = [
  "M",
  "MD",
  "Eq",
  "EnvBlock",
  "ConceptLink",
  "ExpandedReading",
  "Interaktiv",
  "Proof",
  "PStep",
  "Quiz",
  "Frage",
  "Zahlfrage",
  "Abbildung",
];

/* Lese-Priorität eines Begriffs an dieser Textstelle (KONVENTIONEN.md):
 * :k[Spur]{#trace .wichtig}. Ohne Klasse: keine Markierung. */
const RELEVANCE = new Map([
  ["wichtig", "essential"],
  ["hilfreich", "helpful"],
]);
const relevanceOf = (n) => RELEVANCE.get(n.attributes?.class);
/** Text, mit dem ein Inline-Knoten beginnt; Mathe und Code zählen nicht als Wort */
const leadingText = (n) =>
  n?.type === "text" ? n.value : n?.type === "emphasis" || n?.type === "strong" ? leadingText(n.children[0]) : "";

/** erlaubte Attribute je Direktive (alles andere ist ein Fehler) */
const ALLOWED_ATTRS = {
  k: ["id", "class"],
  d: ["id", "class"],
  vertiefung: ["title"],
  interaktiv: ["title"],
  beweis: ["ohne-qed", "no-qed"],
  schritt: [],
  why: [],
  quiz: [],
  frage: ["wahr", "falsch", "true", "false"],
  zahlfrage: ["loesung", "toleranz", "einheit"],
  quelle: [],
  abbildung: ["bild", "breit"],
};
for (const name of Object.keys(ENV)) ALLOWED_ATTRS[name] = ["label"];

/** Attribute, die als reine Flags geschrieben werden MÜSSEN */
const BARE_FLAGS = new Set(["wahr", "falsch", "ohne-qed", "true", "false", "no-qed", "breit"]);

/** im why-Prop unterstützte Inline-Knoten (alles andere scheitert) */
const WHY_OK = new Set([
  "text",
  "emphasis",
  "strong",
  "inlineCode",
  "inlineMath",
  "link",
  "textDirective",
  "paragraph",
]);

/** kleingeschriebene JSX-Namen, die als HTML durchgehen */
const HTML = new Set(
  ("a abbr b br code col colgroup dd div dl dt em figcaption figure h1 h2 h3 h4 h5 h6 hr i " +
    "img li ol p pre s small span strong sub sup table tbody td tfoot th thead tr u ul kbd " +
    "details summary blockquote caption mark time var samp").split(" ")
);

/* ------------------------------------------------------------------ */
/* estree-Helfer                                                       */
/* ------------------------------------------------------------------ */

const parse = (src) => JsxParser.parse(src, { ecmaVersion: 2022, sourceType: "module" });

/**
 * {"…"} bzw. {<>…</>} als MDX-Expression-Knoten. `fmmGenerated` markiert sie:
 * die Regel „keine freien Ausdrücke" unten prüft nur Autoren-Ausdrücke.
 */
const expression = (src, flow = false) => ({
  type: flow ? "mdxFlowExpression" : "mdxTextExpression",
  value: src,
  data: { estree: parse(src), fmmGenerated: true },
});

const attr = (name, value) => ({ type: "mdxJsxAttribute", name, value });

/** name={<>…</>} */
const attrExpr = (name, src) =>
  attr(name, { type: "mdxJsxAttributeValueExpression", value: src, data: { estree: parse(src) } });

/** Erzeugt ein JSX-Element und ÜBERNIMMT die Quellposition des Originals,
 *  damit Fehlermeldungen und Sourcemaps auf die MDX-Zeile zeigen. */
const el = (name, attributes, children, from, flow = true) => ({
  type: flow ? "mdxJsxFlowElement" : "mdxJsxTextElement",
  name,
  attributes,
  children,
  position: from?.position,
  data: { fmmGenerated: true },
});

/* ------------------------------------------------------------------ */
/* Inline-mdast -> JSX-Quelltext (nur für das why-Prop von <PStep>)     */
/* ------------------------------------------------------------------ */

function jsxAll(nodes, fail) {
  return (nodes ?? []).map((n) => jsxOne(n, fail)).join("");
}

function jsxOne(n, fail) {
  if (!WHY_OK.has(n.type))
    fail(n, `::why[…] unterstützt keinen Knoten vom Typ „${n.type}" — erlaubt sind Text, ` + `*kursiv*, **fett**, \`code\`, $Mathe$, Links und :k[…]{#id}`);
  switch (n.type) {
    case "text":
      return `{${JSON.stringify(n.value)}}`;
    case "paragraph":
      return jsxAll(n.children, fail);
    case "emphasis":
      return `<em>${jsxAll(n.children, fail)}</em>`;
    case "strong":
      return `<strong>${jsxAll(n.children, fail)}</strong>`;
    case "inlineCode":
      return `<code>{${JSON.stringify(n.value)}}</code>`;
    case "inlineMath":
      return `<M>{${JSON.stringify(n.value)}}</M>`;
    case "link":
      if (n.data?.fmmPreview)
        return `<ConceptLink id={${JSON.stringify(n.data.fmmPreview)}} href={${JSON.stringify(n.url)}}>${jsxAll(
          n.children,
          fail
        )}</ConceptLink>`;
      return `<a href={${JSON.stringify(n.url)}}>${jsxAll(n.children, fail)}</a>`;
    case "textDirective":
      if (n.name !== "k" && n.name !== "d") fail(n, `im ::why[…] sind nur :k[…]{#id} und :d[…]{#id} als Direktiven erlaubt`);
      if (!n.attributes?.id) fail(n, `:${n.name}[…] braucht eine ID`);
      return `<ConceptLink id={${JSON.stringify(n.name === "d" ? previewId(n.attributes.id) : n.attributes.id)}}${
        relevanceOf(n) ? ` relevance=${JSON.stringify(relevanceOf(n))}` : ""
      }>${jsxAll(n.children, fail)}</ConceptLink>`;
    default:
      return "";
  }
}

/* ------------------------------------------------------------------ */
/* Hilfen                                                              */
/* ------------------------------------------------------------------ */

/** Klartext eines Knotens (für Überschriften-IDs). */
function plain(node) {
  if (node.type === "text" || node.type === "inlineCode") return node.value;
  if (node.type === "inlineMath") return "";
  return (node.children ?? []).map(plain).join("");
}

/**
 * Directive-Label: `:::satz[2.4 (Cauchy)]` legt einen ersten Absatz mit
 * data.directiveLabel ab. Zieht ihn heraus und liefert seinen Klartext.
 */
function takeLabel(node, fail) {
  const first = node.children?.[0];
  if (!first?.data?.directiveLabel) return null;
  node.children = node.children.slice(1);
  // Das Label wird als STRING an <EnvBlock label> gereicht. plain() wirft
  // alles weg, was kein Text ist — aus `:::satz[2.4 ($\bA$ regulär)]` wurde
  // still „2.4 ( regulär)". Lieber laut scheitern als die Formel schlucken.
  const bad = [];
  const scan = (n) => {
    if (n.type === "text" || n.type === "inlineCode" || n.type === "paragraph")
      return (n.children ?? []).forEach(scan);
    bad.push(n.type === "inlineMath" ? "Mathematik" : n.data?.fmmRef ? "@-Verweise" : n.type);
  };
  (first.children ?? []).forEach(scan);
  if (bad.length)
    fail(
      node,
      `das Label in [ … ] wird als reiner Text weitergereicht und kann ` +
        `${[...new Set(bad)].join("/")} nicht darstellen — schreib es ohne ` +
        `Auszeichnung, z.B. [2.4 (Cauchy-Schwarz)]`,
      "remark-fmm:label-markup"
    );
  return plain(first);
}

const DIRECTIVE_TYPES = new Set(["containerDirective", "leafDirective", "textDirective"]);


function hasAuthoredContent(node) {
  if (!node) return false;
  if (node.type === "text") return Boolean(node.value?.trim());
  if (["inlineCode", "inlineMath", "math", "code", "image", "mdxJsxTextElement", "mdxJsxFlowElement"].includes(node.type))
    return true;
  return (node.children ?? []).some(hasAuthoredContent);
}

/* ------------------------------------------------------------------ */
/* Das Plugin                                                          */
/* ------------------------------------------------------------------ */

export default function remarkFmm(options = {}) {
  const libRoot = path.resolve(options.root ?? process.cwd(), "src/lib");

  return (tree, file) => {
    /** Importe der statischen Abbildungen: Variablenname -> Pfad */
    const figImports = new Map();
    const fail = (node, msg, rule = "remark-fmm") => file.fail(msg, node?.position, rule);
    const source = String(file.value ?? "");
    const lines = source.split("\n");
    // Nummerntabelle: pro Datei frisch (mtime-gecacht), damit ein laufender
    // Dev-Server nach gen-numbers die neuen Nummern sieht. `options.numbers`
    // ist der Testhaken der Fixtures.
    const numbers = options.numbers ?? loadNumbers(options.root ?? process.cwd());
    // Vorschau-Kopie (src/definitions/, scripts/gen-definitions.mjs): sie
    // erscheint in FREMDEN Kapiteln, also absolute Links und keine Anker-IDs
    const inPreview = isPreviewFile(file.path);
    const refCtx = { chapterId: chapterOfFile(file.path), absolute: inPreview };
    const rawOf = (node) => {
      const a = node.position?.start?.offset;
      const b = node.position?.end?.offset;
      return a == null || b == null ? null : source.slice(a, b);
    };

    /* ---- 0. Maskiertes Dollarzeichen IN Mathematik -------------------- */
    // `$a \$ b$` beendet die Formel schon am maskierten Dollar: es entsteht
    // <M>{"a \\"}</M> plus literales „b$ nach", grün kompiliert und still
    // falsch. Geprüft wird deshalb der ROHTEXT der Mathe-Knoten, nicht die
    // ganze Datei — ein `\$` im Fliesstext („Der Preis ist \$5") ist
    // gewöhnliches Markdown und völlig in Ordnung, und ein Backtick-Span
    // kann die Prüfung nicht mehr aushebeln.
    visit(tree, (node) => {
      // nur INLINE-Mathe: in $$…$$ ist alles bis zum Schlusszaun roh, ein
      // \$ überlebt dort unbeschadet und wird von MathJax gesetzt.
      if (node.type !== "inlineMath") return;
      const a = node.position?.start?.offset;
      const b = node.position?.end?.offset;
      if (a == null || b == null) return;
      if (!source.slice(a, b).includes("\\$")) return;
      fail(
        node,
        `maskiertes Dollarzeichen „\\$" in einer Formel: der Markdown-Parser ` +
          `beendet die Mathematik dort, statt ein Zeichen zu setzen — die Formel ` +
          `wäre still zerstört. Nutze \\mathdollar oder \\text{\\textdollar}.`,
        "remark-fmm:dollar"
      );
    });

    /* ---- 0a. @-Verweise wieder zusammensetzen ------------------------ */
    // remark-directive hat „@satz:kkt" in Text + Direktive „:kkt" zerlegt.
    for (const e of mergeRefDirectives(tree, visit)) fail(e.node, e.message, "remark-fmm:ref-syntax");

    /* ---- 0b. Englische Zweitnamen auf die internen Namen abbilden --- */
    visit(tree, (node) => {
      if (!DIRECTIVE_TYPES.has(node.type)) return;
      if (DIRECTIVE_ALIAS[node.name]) node.name = DIRECTIVE_ALIAS[node.name];
      const a = node.attributes;
      if (!a) return;
      for (const [en, de] of Object.entries(FLAG_ALIAS))
        if (en in a && !(de in a)) {
          a[de] = a[en];
          delete a[en];
        }
      if (node.name === "zahlfrage") {
        if ("answer" in a && !("loesung" in a)) {
          a.loesung = a.answer;
          delete a.answer;
        }
        if ("tol" in a && !("toleranz" in a)) {
          a.toleranz = a.tol;
          delete a.tol;
        }
      }
    });

    /* ---- 1. Struktur prüfen, BEVOR irgendetwas umgebaut wird ------- */

    visit(tree, (node, index, parent) => {
      if (!DIRECTIVE_TYPES.has(node.type)) return;
      const name = node.name;
      const a = node.attributes ?? {};

      // unbekannte Namen zuerst: sonst laufen die Regeln unten ins Leere
      const known =
        (node.type === "textDirective" && (name === "k" || name === "d")) ||
        (node.type === "textDirective" && name === "id" && parent?.type === "heading") ||
        (node.type === "leafDirective" && (name === "quelle" || name === "why")) ||
        (node.type === "containerDirective" &&
          (ENV[name] ||
            ["vertiefung", "interaktiv", "beweis", "schritt", "quiz", "frage", "zahlfrage", "abbildung"].includes(name)));
      if (!known) {
        const sigil = node.type === "textDirective" ? ":" : node.type === "leafDirective" ? "::" : ":::";
        const hint = node.type === "textDirective" && name === "id" ? " — :id[…] ist nur am Ende einer Überschrift erlaubt" : "";
        fail(node, `unbekannte Direktive ${sigil}${name}${hint}`, "remark-fmm:unknown-directive");
      }
      if (node.type === "textDirective" && name === "id") return; // wird in Schritt 4 aufgelöst
      if (node.type === "textDirective" && name === "d") {
        const env = a.id ? numbers.envs?.[a.id] : null;
        if (!hasPreview(env))
          fail(
            node,
            env
              ? `:d[…]{#${a.id}} zeigt auf ${env.legacy ? "eine Handnummer" : `ein(e) ${env.kind}`} — :d geht nur auf Definitionen, Sätze, Lemmata und Korollare mit ID-Label`
              : `:d[…] braucht die ID einer Definition (bzw. eines Satzes), z.B. :d[Operatornorm]{#operatornorm}${a.id ? ` — „${a.id}" steht nicht in der Nummerntabelle (npm run gen:numbers)` : ""}`,
            "remark-fmm:d-id"
          );
      }

      // Attribute: nur erlaubte, und Flags müssen bar sein
      for (const [key, value] of Object.entries(a)) {
        if (!(ALLOWED_ATTRS[name] ?? []).includes(key))
          fail(
            node,
            `„${key}" ist kein erlaubtes Attribut von ${name} — erlaubt: ` +
              `${(ALLOWED_ATTRS[name] ?? []).join(", ") || "(keine)"}`,
            "remark-fmm:unknown-attribute"
          );
        // `{wahr=false}` hat früher WAHR bedeutet, weil nur die Existenz des
        // Schlüssels geprüft wurde. Flags dürfen deshalb keinen Wert tragen.
        if (BARE_FLAGS.has(key) && value !== "" && value !== null && value !== undefined)
          fail(
            node,
            `„${key}" ist ein Flag und darf keinen Wert haben — schreibe {${key}}, nicht ` +
              `{${key}=${value}}`,
            "remark-fmm:flag-with-value"
          );
      }

      if (a.class !== undefined && !relevanceOf(node))
        fail(
          node,
          `.${a.class} ist keine Lese-Priorität — erlaubt: ${[...RELEVANCE.keys()].map((c) => `.${c}`).join(", ")}, oder keine Klasse`,
          "remark-fmm:relevance"
        );
      // Das Zeichen steht hinter dem Link: „Projektions?-Koeffizienten" zerreißt das Wort.
      if (a.class !== undefined && /^[\p{L}\p{N}\p{Pd}]/u.test(leadingText(parent?.children?.[index + 1])))
        fail(
          node,
          `Bewerteter Begriff mitten im Wort: Das Zeichen ${relevanceOf(node) === "essential" ? "!" : "?"} stünde vor dem folgenden Text. Klammere das ganze Wort ein oder lass die Bewertung weg.`,
          "remark-fmm:relevance-word"
        );

      // Container müssen explizit geschlossen sein. Ein fehlendes ::: frisst
      // sonst still den Rest der Datei.
      if (node.type === "containerDirective") {
        const endLine = lines[(node.position?.end?.line ?? 0) - 1] ?? "";
        if (!/^\s*:{3,}\s*$/.test(endLine))
          fail(
            node,
            `:::${name} ist nicht geschlossen — der Block reicht bis zum Dateiende. ` +
              `Setze eine Zeile mit ${":".repeat(3)} (bzw. mehr Doppelpunkten als die inneren Blöcke).`,
            "remark-fmm:unclosed"
          );
      }

      // Verschachtelung
      const parentName = parent?.type === "containerDirective" ? parent.name : null;
      if (name === "schritt" && parentName !== "beweis")
        fail(node, `:::schritt darf nur direkt in ::::beweis stehen`, "remark-fmm:nesting");
      if (name === "frage" && parentName !== "quiz")
        fail(node, `:::frage darf nur direkt in ::::quiz stehen`, "remark-fmm:nesting");
      if (name === "zahlfrage" && parentName !== "quiz")
        fail(node, `:::zahlfrage darf nur direkt in ::::quiz stehen`, "remark-fmm:nesting");
      if (name === "why" && parentName !== "schritt")
        fail(node, `::why[…] darf nur direkt in :::schritt stehen`, "remark-fmm:nesting");

      if (name === "beweis")
        for (const c of node.children ?? [])
          if (!(c.type === "containerDirective" && c.name === "schritt"))
            fail(c, `::::beweis darf nur :::schritt-Blöcke enthalten`, "remark-fmm:nesting");
      if (name === "quiz")
        for (const c of node.children ?? [])
          if (!(c.type === "containerDirective" && ["frage", "zahlfrage"].includes(c.name)))
            fail(
              c,
              `::::quiz darf nur :::frage- oder :::zahlfrage-Blöcke enthalten — freier Text würde als ` +
                `Quizfrage gerendert`,
              "remark-fmm:nesting"
            );
      if (name === "schritt") {
        const whys = (node.children ?? []).filter(
          (c) => c.type === "leafDirective" && c.name === "why"
        );
        if (whys.length > 1)
          fail(whys[1], `:::schritt darf höchstens ein ::why[…] haben`, "remark-fmm:duplicate-why");
      }
      if (name === "frage") {
        const wahr = "wahr" in a;
        const falsch = "falsch" in a;
        if (wahr === falsch)
          fail(
            node,
            `:::frage braucht genau eines von {wahr} oder {falsch}`,
            "remark-fmm:frage-flag"
          );
        const blocks = (node.children ?? []).filter(hasAuthoredContent);
        if (blocks.length === 0)
          fail(node, `:::frage ist leer — ergänze Aussage und Erklärung`, "remark-fmm:empty-frage");
        if (blocks.length === 1)
          fail(
            node,
            `:::frage braucht nach der Aussage einen eigenen Erklärungsblock`,
            "remark-fmm:missing-explanation"
          );
      }
      if (name === "zahlfrage") {
        const numAttr = (v) => {
          const t = String(v ?? "").trim().replace(/,/g, ".").replace(/−/g, "-");
          // nur echte Dezimalzahlen (kein 0x1A, kein 1.000 als Tausender)
          return /^[-+]?(\d+(\.\d*)?|\.\d+)([eE][-+]?\d+)?$/.test(t) ? Number(t) : NaN;
        };
        const loesung = numAttr(a.loesung);
        const toleranz = numAttr(a.toleranz);
        if (!Number.isFinite(loesung))
          fail(node, `:::zahlfrage braucht eine endliche {loesung=…}`, "remark-fmm:zahlfrage-loesung");
        if (!Number.isFinite(toleranz) || toleranz < 0)
          fail(node, `:::zahlfrage braucht eine nichtnegative endliche {toleranz=…}`, "remark-fmm:zahlfrage-toleranz");
        const blocks = (node.children ?? []).filter(hasAuthoredContent);
        if (blocks.length === 0)
          fail(node, `:::zahlfrage ist leer — ergänze Frage und Erklärung`, "remark-fmm:empty-zahlfrage");
        if (blocks.length === 1)
          fail(node, `:::zahlfrage braucht nach der Frage einen eigenen Erklärungsblock`, "remark-fmm:missing-zahlfrage-explanation");
      }
    });

    /* ---- 1b. @-Verweise -> Links ------------------------------------ */
    // Läuft VOR dem Umbau der Direktiven: so landen Verweise in ::why[…]
    // als link-Knoten in jsxAll() (WHY_OK kennt link), und takeLabel() sieht
    // einen Verweis im Label als Auszeichnung und lehnt ihn ab. Der Text
    // kommt fertig aus der Tabelle — das Orakel und die Druckfassung sehen
    // dieselben Nummern wie der Browser.
    // Text in Autoren-Links ([…](url), <a href>) kann nicht noch einmal verlinkt werden.
    visit(tree, (n) => {
      if (!(n.type === "link" || ((n.type === "mdxJsxTextElement" || n.type === "mdxJsxFlowElement") && n.name === "a"))) return;
      visit(n, "text", (t) => {
        t.data = { ...(t.data ?? {}), fmmInLink: true };
      });
    });
    visit(tree, "text", (node, index, parent) => {
      const split = splitRefs(node.value, rawOf(node));
      if (!split) return;
      if (split.error) fail(node, split.error, "remark-fmm:ref-escape");
      if (node.data?.fmmInLink)
        fail(parent, `@-Verweis innerhalb eines Links [ … ]( … ) — der Verweis verlinkt selbst`, "remark-fmm:ref-in-link");
      const out = [];
      for (const seg of split.segments) {
        if (seg.text != null) {
          out.push({ type: "text", value: seg.text, position: node.position });
          continue;
        }
        let r;
        try {
          r = resolveRef(numbers, seg.ref.type, seg.ref.id, refCtx);
        } catch (e) {
          fail(node, `${e.message} (Tabelle: npm run gen:numbers)`, "remark-fmm:unknown-ref");
        }
        out.push({
          type: "link",
          url: r.href,
          title: null,
          children: [{ type: "text", value: r.text, position: node.position }],
          position: node.position,
          data: {
            fmmRef: true,
            refTarget: r.target,
            refAnchor: r.anchor,
            fmmPreview: r.target === "env" && hasPreview(numbers.envs?.[seg.ref.id]) ? previewId(seg.ref.id) : null,
          },
        });
      }
      parent.children.splice(index, 1, ...out);
      return index + out.length;
    });

    /* ---- 2. Direktiven umbauen ------------------------------------ */
    visit(tree, (node, index, parent) => {
      if (!DIRECTIVE_TYPES.has(node.type)) return;
      const a = node.attributes ?? {};
      const name = node.name;

      if (node.type === "textDirective" && name === "id") return; // Überschrift, Schritt 4

      if (node.type === "textDirective") {
        if (!a.id)
          fail(node, `:k[…] braucht eine Concept-ID, z.B. :k[die Spur]{#trace}`, "remark-fmm:k-id");
        const id = name === "d" ? previewId(a.id) : a.id;
        const attrs = [attr("id", id)];
        if (relevanceOf(node)) attrs.push(attr("relevance", relevanceOf(node)));
        parent.children[index] = el("ConceptLink", attrs, node.children, node, false);
        return;
      }

      if (node.type === "leafDirective" && name === "quelle") {
        parent.children[index] = el(
          "p",
          [attr("className", "text-sm text-slate-500 dark:text-slate-400")],
          node.children,
          node
        );
        return;
      }

      if (name === "why") return; // wird vom umgebenden :::schritt eingesammelt

      if (ENV[name]) {
        const rawLabel = takeLabel(node, fail) ?? a.label;
        if (!rawLabel)
          fail(
            node,
            `:::${name} braucht ein Label, z.B. :::${name}[#kurz-id (Name)] oder (alt) :::${name}[2.4 (Cauchy-Schwarz)]`,
            "remark-fmm:missing-label"
          );
        const p = parseEnvLabel(rawLabel);
        let label = rawLabel;
        const attrs = [attr("kind", ENV[name])];
        if (p.form === "id") {
          const entry = numbers.envs?.[p.id];
          if (!entry || entry.legacy)
            fail(
              node,
              `Env-ID „${p.id}" steht nicht in der Nummerntabelle — npm run gen:numbers (bzw. ID prüfen: a-z, 0-9, -)`,
              "remark-fmm:unknown-id"
            );
          if (entry.directive !== name && ENV[entry.directive] !== ENV[name])
            fail(node, `Env-ID „${p.id}" ist in der Tabelle ein ${entry.kind}, hier :::${name} — Tabelle veraltet? npm run gen:numbers`, "remark-fmm:unknown-id");
          label = entry.label;
          attrs.push(attr("id", entry.anchor));
        } else if (p.form === "unnumbered") {
          label = p.name;
        }
        attrs.splice(1, 0, attr("label", label));
        parent.children[index] = el("EnvBlock", attrs, node.children, node);
        return;
      }

      if (name === "vertiefung") {
        const title = takeLabel(node, fail) ?? a.title;
        if (!title)
          fail(node, `:::vertiefung braucht einen Titel in [ … ]`, "remark-fmm:missing-label");
        parent.children[index] = el(
          "ExpandedReading",
          [attr("title", title)],
          node.children,
          node
        );
        return;
      }

      if (name === "abbildung") {
        if (node.children?.some((c) => c.data?.directiveLabel))
          fail(node, `:::abbildung hat keinen Titel in [ … ] — die Unterschrift steht im Block`, "remark-fmm:abbildung");
        if (!("breit" in a) && parent.type !== "root")
          fail(
            node,
            `Randbilder (:::abbildung ohne {breit}) stehen auf oberster Ebene, VOR dem Absatz oder Kasten, neben dem sie erscheinen sollen — nicht in einem anderen Block`,
            "remark-fmm:abbildung"
          );
        const names = String(a.bild ?? "").trim().split(/\s+/).filter(Boolean);
        if (!names.length)
          fail(node, `:::abbildung braucht bild="name" (Datei ./figures/name.svg)`, "remark-fmm:abbildung");
        if (!node.children?.length)
          fail(node, `:::abbildung braucht eine Bildunterschrift (ein Satz)`, "remark-fmm:abbildung");
        const vars = names.map((n) => {
          if (!/^[a-z0-9][a-z0-9-]*$/.test(n))
            fail(node, `Abbildungsname „${n}": a-z, 0-9, - (nicht am Anfang)`, "remark-fmm:abbildung");
          const svgFile = path.join(path.dirname(file.path ?? "."), "figures", `${n}.svg`);
          if (!fs.existsSync(svgFile))
            fail(
              node,
              `Abbildung ${path.relative(process.cwd(), svgFile)} fehlt — ./figures/${n}.fig.mjs anlegen und npm run gen:figures`,
              "remark-fmm:abbildung"
            );
          const v = `__abb_${n.replace(/-/g, "_")}`;
          figImports.set(v, `./figures/${n}.svg?raw`);
          return v;
        });
        const fig = numbers.figs?.[names[0]];
        if (!fig)
          fail(node, `Abbildung „${names[0]}" steht nicht in der Nummerntabelle — npm run gen:numbers`, "remark-fmm:unknown-id");
        parent.children[index] = el(
          "Abbildung",
          [
            attrExpr("svgs", `[${vars.join(", ")}]`),
            attr("lage", "breit" in a ? "text" : "rand"),
            attr("nummer", fig.num),
            attr("anker", fig.anchor),
          ],
          node.children,
          node
        );
        return;
      }

      if (name === "interaktiv") {
        const title = takeLabel(node, fail) ?? a.title;
        if (!title)
          fail(node, `:::interaktiv braucht einen Titel in [ … ]`, "remark-fmm:missing-label");
        parent.children[index] = el("Interaktiv", [attr("title", title)], node.children, node);
        return;
      }

      if (name === "beweis") {
        const attrs = "ohne-qed" in a ? [attrExpr("qed", "false")] : [];
        parent.children[index] = el("Proof", attrs, node.children, node);
        return;
      }

      if (name === "schritt") {
        let why = null;
        node.children = node.children.filter((c) => {
          if (c.type === "leafDirective" && c.name === "why") {
            why = `<>${jsxAll(c.children, fail)}</>`;
            return false;
          }
          return true;
        });
        parent.children[index] = el(
          "PStep",
          why ? [attrExpr("why", why)] : [],
          node.children,
          node
        );
        return;
      }

      if (name === "quiz") {
        parent.children[index] = el("Quiz", [], node.children, node);
        return;
      }
      if (name === "frage") {
        parent.children[index] = el(
          "Frage",
          [attrExpr("wahr", String("wahr" in a))],
          node.children,
          node
        );
        return;
      }
      if (name === "zahlfrage") {
        const loesung = Number(String(a.loesung).trim().replace(/,/g, ".").replace(/−/g, "-"));
        const toleranz = Number(String(a.toleranz).trim().replace(/,/g, ".").replace(/−/g, "-"));
        const attrs = [
          attrExpr("loesung", String(loesung)),
          attrExpr("toleranz", String(toleranz)),
          ...(a.einheit ? [attr("einheit", a.einheit)] : []),
        ];
        parent.children[index] = el("Zahlfrage", attrs, node.children, node);
        return;
      }
    });

    /* ---- 2b. Verweise mit Vorschau -> <ConceptLink href> ------------- */
    // (die in ::why[…] hat jsxAll() schon umgesetzt)
    visit(tree, "link", (node, index, parent) => {
      if (!node.data?.fmmPreview) return;
      parent.children[index] = el(
        "ConceptLink",
        [attr("id", node.data.fmmPreview), attr("href", node.url)],
        node.children,
        node,
        false
      );
    });

    /* ---- 3. Mathematik -------------------------------------------- */
    const eqTags = new Map();
    visit(tree, (node, index, parent) => {
      if (node.type === "inlineMath") {
        parent.children[index] = el(
          "M",
          [],
          [expression(JSON.stringify(node.value))],
          node,
          false
        );
        return;
      }
      if (node.type !== "math") return;
      // genau EIN {#eq-…}-Token, sonst Fehler. Vorher wurde „$$ garbage" und
      // „$$ {#eq_2.3}" still zu einer unnummerierten Gleichung.
      const p = parseEqMeta(node.meta);
      if (p?.error) fail(node, p.error, "remark-fmm:eq-meta");
      let tag = null;
      const attrs = [];
      if (p) {
        if (p.legacy) tag = p.id;
        else {
          const entry = numbers.eqs?.[p.id];
          if (!entry || entry.legacy)
            fail(node, `Gleichungs-ID „${p.id}" steht nicht in der Nummerntabelle — npm run gen:numbers`, "remark-fmm:unknown-id");
          tag = entry.num;
          if (!inPreview) attrs.push(attr("id", entry.anchor));
        }
        if (eqTags.has(p.id))
          fail(node, `Gleichungsnummer „${p.id}" ist doppelt vergeben`, "remark-fmm:duplicate-eq");
        eqTags.set(p.id, node.position);
      }
      parent.children[index] = tag
        ? el("Eq", [attr("tag", tag), ...attrs], [expression(JSON.stringify(node.value), true)], node)
        : el("MD", [], [expression(JSON.stringify(node.value), true)], node);
    });

    /* ---- 4. Überschriften: IDs NUR aus der Nummerierung ------------ */
    // Frühere Fassung sluggte auch unnummerierte Überschriften; allein in
    // Kapitel 3 wären daraus vier gleiche id="selbsttest" geworden.
    // ID-Form `### Titel :id[slug]`: Nummer aus der Tabelle vor den Titel, id="sec-slug".
    const headingIds = new Map();
    visit(tree, "heading", (node, index, parent) => {
      const h = takeHeadingId(node, plain);
      if (h.error) fail(node, h.error, "remark-fmm:heading-id");
      const attrs = [];
      let id = null;
      if (h.legacy) id = `sec-${h.legacy}`;
      else if (h.id) {
        const entry = numbers.subs?.[h.id];
        if (!entry || entry.legacy)
          fail(node, `Überschriften-ID „${h.id}" steht nicht in der Nummerntabelle — npm run gen:numbers`, "remark-fmm:unknown-id");
        id = entry.anchor;
        node.children = [{ type: "text", value: `${entry.num} `, position: node.position }, ...node.children];
      }
      if (id) {
        if (headingIds.has(id))
          fail(node, `Überschriften-ID „${id}" ist in dieser Datei doppelt`, "remark-fmm:duplicate-id");
        headingIds.set(id, node.position);
        attrs.push(attr("id", id));
      }
      parent.children[index] = el(`h${node.depth}`, attrs, node.children, node);
    });

    /* ---- 4b. Übrig gebliebene Zaun-Zeile ---------------------------- */
    // Gleich viele Doppelpunkte innen wie aussen: remark-directive schliesst
    // den äusseren Block schon am inneren Zaun, der letzte `:::` bleibt als
    // Absatz stehen und wird auf der Seite ANGEZEIGT. Der äussere Block
    // braucht mehr Doppelpunkte als der innere.
    visit(tree, "paragraph", (node) => {
      const only = (node.children ?? []).every((c) => c.type === "text");
      if (!only) return;
      const text = (node.children ?? []).map((c) => c.value).join("").trim();
      if (/^:{2,}$/.test(text))
        fail(
          node,
          `hier steht eine nackte Zaun-Zeile „${text}" im Text. Ein Block, der ` +
            `andere Blöcke enthält, braucht MEHR Doppelpunkte als sie: ` +
            `::::beweis um :::schritt, ::::quiz um :::frage.`,
          "remark-fmm:stray-fence"
        );
    });

    /* ---- 4c. <pre> in MDX ist eine Falle ---------------------------- */
    // MDX liest die Kinder von <pre> als MARKDOWN. Aus einer ASCII-Grafik
    // wird ein Absatz ohne Einrückung — grün kompiliert und still zerstört,
    // genau das, was jede andere Regel hier verhindert. Ein Zaun-Codeblock
    // (```) bleibt dagegen zeichengetreu.
    visit(tree, (node) => {
      if (node.type !== "mdxJsxFlowElement" || node.name !== "pre") return;
      if (node.data?.fmmGenerated) return;
      const kids = node.children ?? [];
      const harmless = kids.length === 0 || (kids.length === 1 && kids[0].type === "text");
      if (harmless) return;
      fail(
        node,
        `<pre> im MDX: die Kinder werden als Markdown gelesen, dabei geht die ` +
          `Einrückung verloren und der Inhalt landet in einem <p>. Nimm einen ` +
          `Zaun-Codeblock (\`\`\`), oder — wenn Teile farbig sein sollen — eine ` +
          `importierte .tsx-Komponente.`,
        "remark-fmm:pre-in-mdx"
      );
    });

    /* ---- 5. Keine freien Ausdrücke im Fließtext -------------------- */
    // `Die Menge {1,2,3}` kompilierte grün zum JS-Ausdruck (1,2,3) und
    // renderte „Die Menge 3" — stiller Textverlust. Ein Lint kann das nicht
    // zuverlässig von einem gewollten {x} unterscheiden, weil der Parser
    // denselben Knotentyp liefert. Also sind freie Ausdrücke schlicht nicht
    // Teil der Sprache; dynamisches JSX gehört in importierte Widgets.
    visit(tree, (node) => {
      if (node.type !== "mdxTextExpression" && node.type !== "mdxFlowExpression") return;
      if (node.data?.fmmGenerated) return;
      const program = node.data?.estree;
      // Nur ein AST ohne Anweisungen und mit Kommentar ist ein Kommentar.
      // Präfixprüfungen lassen etwa {/* Notiz */ 7 /* Ende */} durch.
      if (program?.body?.length === 0 && (program.comments?.length ?? 0) > 0) return;
      fail(
        node,
        `geschweifte Klammern im Fließtext werden als JavaScript ausgewertet und ` +
          `verschlucken den Text: aus {1,2,3} wird „3". Schreibe \\{ und \\} für ` +
          `Klammern, und lege alles Dynamische in ein importiertes Widget.`,
        "remark-fmm:free-expression"
      );
    });

    /* ---- 5b. Randbilder: zwei Fassungen --------------------------- */
    // Ein Float muss VOR dem Text stehen, neben dem er beginnt. Gelesen wird
    // das Bild aber NACH der Stelle, die es zeigt. Deshalb wird jede Folge
    // aufeinanderfolgender Randbilder zweimal ausgegeben:
    //   .fmm-abb-weit   an der Quellstelle (breites Fenster: Floats im Rand)
    //   .fmm-abb-schmal nach dem NÄCHSTEN Block, also nach dem Absatz oder
    //                   Kasten, zu dem die Bilder gehören (schmal: nebeneinander)
    // Sichtbar ist je nach Fensterbreite genau eine (index.css). Die
    // Druckfassung (scripts/pdf) setzt die Bilder ebenfalls nach diesen Block.
    {
      const isRand = (n) =>
        n?.type === "mdxJsxFlowElement" &&
        n.name === "Abbildung" &&
        n.attributes.some((x) => x.name === "lage" && x.value === "rand");
      const kids = tree.children;
      const out = [];
      for (let i = 0; i < kids.length; i++) {
        if (!isRand(kids[i])) {
          out.push(kids[i]);
          continue;
        }
        const run = [];
        while (i < kids.length && isRand(kids[i])) run.push(kids[i++]);
        // Anker nicht an eine der beiden Fassungen (eine ist immer ausgeblendet),
        // sondern als leere Marke an die Quellstelle = Anfang des zugehörigen Texts
        for (const f of run) {
          const k = f.attributes.findIndex((x) => x.name === "anker");
          const [anker] = f.attributes.splice(k, 1);
          out.push(el("span", [attr("id", anker.value), attr("className", "fmm-abb-anker")], [], f));
        }
        out.push(el("div", [attr("className", "fmm-abb-weit")], run, run[0]));
        // der Block, zu dem die Bilder gehören (Leerzeilen sind keine Knoten)
        if (i < kids.length) out.push(kids[i]);
        out.push(el("div", [attr("className", "fmm-abb-schmal")], structuredClone(run), run[0]));
      }
      tree.children = out;
    }

    /* ---- 6. Komponenten: bindungsbewusste Prüfung ------------------ */
    const esm = tree.children.filter((c) => c.type === "mdxjsEsm");
    const body = tree.children.filter((c) => c.type !== "mdxjsEsm");

    // Alles, was im Modulkopf gebunden wird: Importe UND lokale Deklarationen
    // (const X = …, function X(), export const X = …). Die Vorgängerfassung
    // kannte nur Importe und wies lokale Komponenten fälschlich zurück.
    const bound = new Set();
    const declared = (d) => {
      if (!d) return;
      if (d.type === "VariableDeclaration") for (const v of d.declarations) bindPattern(v.id);
      else if (d.id?.name) bound.add(d.id.name);
    };
    const bindPattern = (p) => {
      if (!p) return;
      if (p.type === "Identifier") bound.add(p.name);
      else if (p.type === "ObjectPattern") for (const pr of p.properties) bindPattern(pr.value ?? pr.argument);
      else if (p.type === "ArrayPattern") for (const e of p.elements) bindPattern(e);
    };
    for (const node of esm)
      for (const st of node.data?.estree?.body ?? []) {
        if (st.type === "ImportDeclaration") for (const sp of st.specifiers) bound.add(sp.local.name);
        else if (st.type === "VariableDeclaration" || st.type === "FunctionDeclaration") declared(st);
        else if (st.type === "ExportNamedDeclaration") declared(st.declaration);
      }

    for (const name of LIB)
      if (bound.has(name))
        fail(
          esm.find((node) => String(node.value ?? "").includes(name)) ?? tree,
          `„${name}" ist für die MDX-Autorenschicht reserviert und darf nicht importiert ` +
            `oder lokal deklariert werden`,
          "remark-fmm:reserved-component"
        );

    // Erstes Vorkommen je Name merken, damit die Fehlermeldung eine Zeile hat.
    const used = new Map();
    visit(tree, (n) => {
      if (n.type !== "mdxJsxFlowElement" && n.type !== "mdxJsxTextElement") return;
      if (!n.name) return; // Fragment <>…</>
      if (n.data?.fmmGenerated) return; // vom Plugin erzeugt
      if (!used.has(n.name)) used.set(n.name, n);
    });

    for (const [name, node] of used) {
      // <Foo.Bar/> bindet nur Foo
      const root = name.split(".")[0];
      if (/^[a-z]/.test(root)) {
        if (!HTML.has(root))
          fail(
            node,
            `<${name}> ist kein bekanntes HTML-Element. Komponenten müssen groß ` +
              `geschrieben werden, sonst erzeugt MDX still ein unbekanntes HTML-Tag.`,
            "remark-fmm:lowercase-component"
          );
        continue;
      }
      if (LIB.includes(root)) continue; // liefert das Plugin selbst
      if (!bound.has(root))
        fail(
          node,
          `<${name}> wird verwendet, ist aber nicht importiert — ergänze oben z.B. ` +
            `import { ${root} } from "./widgets/…";`,
          "remark-fmm:missing-import"
        );
    }

    const needed = LIB;
    let rel = path
      .relative(path.dirname(file.path ?? path.join(libRoot, "..", "x.mdx")), libRoot)
      .replace(/\\/g, "/");
    if (!rel.startsWith(".")) rel = `./${rel}`;
    const importSrc = `import { ${needed.join(", ")} } from ${JSON.stringify(rel)};`;

    /* ---- 7. Fragment statt Layout-Wrapper -------------------------- */
    // KEIN <div className="…"> mehr: die Typografie kommt aus dem Adapter,
    // weil derselbe Inhalt auf heller Seite und im dunklen Tooltip landet.
    tree.children = [
      ...(needed.length
        ? [{ type: "mdxjsEsm", value: importSrc, data: { estree: parse(importSrc) } }]
        : []),
      ...[...figImports].map(([v, p]) => {
        const src = `import ${v} from ${JSON.stringify(p)};`;
        return { type: "mdxjsEsm", value: src, data: { estree: parse(src) } };
      }),
      ...esm,
      ...body,
    ];

    if (typeof options.onFile === "function")
      options.onFile({ path: file.path, headingIds: [...headingIds.keys()], eqTags: [...eqTags.keys()] });
  };
}
