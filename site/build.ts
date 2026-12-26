import { appendFile, copyFile, cp, mkdir } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { tales } from "./tales";
import { icon } from "./icons";

const root = join(import.meta.dir, "..");
const out = join(root, "dist");
const github = "https://github.com/arai-engineering/design";
const chapters = [
  ["README.md", "Start here", "guide"],
  ["guide/art-direction.md", "Art direction", "art-direction"],
  ["guide/rendering.md", "Rendering", "rendering"],
  ["guide/interaction.md", "Interaction", "interaction"],
  ["guide/agent-interfaces.md", "Agent interfaces", "agent-interfaces"],
  ["guide/review.md", "Review", "review"],
  ["studies/folktales.md", "Argentine folktales", "folktales"],
  ["studies/xr-mix.md", "XR Mix", "xr-mix"],
  ["guide/skill.md", "Use the skill", "skill"],
  [".agents/skills/arai-design/SKILL.md", "Skill instructions", "instructions"],
  ["site/art/README.md", "Art credits", "credits"]
] as const;

const routes = new Map<string,string>(chapters.map(([source,,slug]) => [source, slug + ".html"]));
routes.set("site/README.md", "index.html");
const escape = Bun.escapeHTML;
const current = (active: boolean) => active ? ' aria-current="page"' : "";
const pad = (n: number) => String(n).padStart(2, "0");
const filename = (n: number) => (n === 0 ? "index" : tales[n].key) + ".html";
type Language = "en" | "es";

function page(title: string, body: string, section: "guide" | "skill" | "tales", lang: Language = "en", here = "") {
  const es = lang === "es";
  const up = es ? "../" : "";
  const demo = section === "tales";
  const language = demo ? `<div class="languages">
    <a lang="en" aria-label="English" href="${up}${here}"${current(!es)}>EN</a>
    <a lang="es" aria-label="Español" href="${up}es/${here}"${current(es)}>ES</a></div>` : "";
  return `<!doctype html>
<html lang="${es ? "es-AR" : "en"}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escape(title)} · arai.engineering</title>
  <link rel="icon" href="${up}art/mark.svg">
  <link rel="stylesheet" href="${up}style.css">
  ${demo ? `<script defer src="${up}reader.js"></script>` : ""}
</head>
<body>
  <a class="skip" href="#main">${es ? "Ir al contenido" : "Skip to content"}</a>
  <header class="mast wrap">
    <a class="brand" href="index.html"><img width="42" height="42" alt="" src="${up}art/mark.svg">arai.engineering</a>
    <nav aria-label="${es ? "Principal" : "Main"}">
      <a href="index.html"${current(demo)}>${es ? "Relatos" : "Folktales"}</a>
      <a href="${up}guide.html" hreflang="en"${current(section === "guide")}>${es ? "Guía de diseño" : "Design guide"}</a>
      <a href="${up}skill.html" hreflang="en"${current(section === "skill")}>${es ? "Skill de IA" : "AI skill"}</a>
    </nav>
    <div class="tools">${language}<a class="repo" href="${github}">GitHub ${icon("external")}</a></div>
  </header>
  <main class="wrap" id="main">${body}</main>
  <footer class="wrap"><span>arai.engineering</span>
    <a href="${up}folktales.html#read-the-sources" hreflang="en">${es ? "Fuentes y créditos" : "Sources &amp; credits"}</a>
  </footer>
</body></html>`;
}

function talePage(i: number, lang: Language) {
  const es = lang === "es";
  const up = es ? "../" : "";
  const tale = tales[i];
  const t = tale[lang];
  const title = t.title.join(" ");
  const print = `${up}art/${tale.key}.webp`;
  const close = `<button type="button" class="round close-dialog" aria-label="${es ? "Cerrar" : "Close"}" autofocus>${icon("close")}</button>`;
  const links = tales.map((item, n) => `<a class="entry" href="${filename(n)}"${current(i === n)}>
    <img alt="" width="96" height="72" src="${up}art/${item.key}.webp">
    <span><span class="label">${pad(n+1)} <b>·</b> ${escape(item[lang].region)}</span>
      <span class="entry-title">${escape(item[lang].title.join(" "))}</span></span>
    ${i === n ? icon("star") : icon("next")}</a>`).join("");
  const body = `
  <section class="spread" aria-labelledby="title">
    <div class="copy${t.title[1].length > 11 ? " long-title" : ""}">
      <div class="label kicker">${icon("star")} ${escape(t.kind)} <b>·</b> ${escape(t.region)}</div>
      <h1 id="title">${escape(t.title[0])} <em>${escape(t.title[1])}</em></h1>
      <p class="intro">${escape(t.intro)}</p>
      <div class="actions">
        <a href="#story" id="read" class="primary">${icon("book")}${es ? "Leer el relato" : "Read the tale"}</a>
        <a class="notes" href="${up}folktales.html" hreflang="en">${icon("layers")} ${es ? "Notas de diseño" : "Design notes"}</a>
      </div>
    </div>
    <figure>
      <div class="mount">
        ${icon("corner").repeat(4)}
        <div class="print">
          <img class="proof" src="${print}" width="1536" height="1024" alt="${escape(t.alt)}">
          <img class="ink" src="${print}" width="1536" height="1024" alt="">
        </div>
      </div>
      <figcaption class="print-tools">
        <div class="compare" hidden>
          <button type="button" data-value="0">${icon("mono")} ${es ? "B/N" : "Mono"}</button>
          <input type="range" min="0" max="100" step="1" value="100" id="amount"
            aria-label="${es ? "Porcentaje en color" : "Percentage in colour"}">
          <button type="button" data-value="100">${icon("colour")} ${es ? "Color" : "Colour"}</button>
        </div>
        <a href="${print}" class="enlarge">${icon("expand")} ${es ? "Ampliar" : "Enlarge"}</a>
      </figcaption>
    </figure>
  </section>
  <nav class="collection" aria-labelledby="collection-title">
    <div class="ruling">
      <h2 class="label" id="collection-title">${es ? "Relatos de Argentina" : "Argentine folktales"}</h2>
      <span></span>
      <a class="round" href="${filename((i+tales.length-1)%tales.length)}" aria-label="${es ? "Relato anterior" : "Previous tale"}">${icon("prev")}</a>
      <a class="round" href="${filename((i+1)%tales.length)}" aria-label="${es ? "Relato siguiente" : "Next tale"}">${icon("next")}</a>
    </div>
    <div class="entries">${links}</div>
  </nav>

  <article id="story" aria-labelledby="story-title">
    <div class="reading-tools" hidden>
      <div role="group" aria-label="${es ? "Tamaño del texto" : "Text size"}">
        <button type="button" id="smaller" aria-label="${es ? "Achicar texto" : "Smaller text"}">A−</button>
        <output for="smaller larger" id="size">100%</output>
        <button type="button" id="larger" aria-label="${es ? "Agrandar texto" : "Larger text"}">A+</button>
      </div>${close}
    </div>
    <div class="prose">
      <div class="kicker label">${icon("star")} ${escape(t.kind)} <b>·</b> ${escape(t.region)}</div>
      <h2 id="story-title">${escape(title)}</h2>
      ${t.story.map(p => `<p>${escape(p)}</p>`).join("")}
      <aside><div class="label">${es ? "Versión libre basada en" : "Retold from"}</div>
        <a lang="es" href="${escape(tale.source)}">${escape(tale.credit)} ${icon("external")}</a>
      </aside>
    </div>
  </article>
  <dialog id="reader" aria-labelledby="story-title"></dialog>
  <dialog id="detail" aria-label="${es ? "Ilustración" : "Illustration"}">${close}</dialog>`;
  return page(title, body, "tales", lang, filename(i));
}

// Render the marked example from its two source blocks. Keep the snippet and
// the editable preview identical, including the frame geometry.
async function fieldExample(markdown: string) {
  const match = markdown.match(/<!-- demo:field -->\s*```html\n([\s\S]*?)```\s*```css\n([\s\S]*?)```/);
  if (!match) throw new Error("Missing HTML or CSS for the framed field");
  const [, html, css] = match;
  await appendFile(join(out, "style.css"), "\n" + css.replace("../figures/", "figures/"));
  return `<div class="field-example">
    <label><input type="checkbox" id="compact"> Use a narrow field</label>
    <div>${html}</div>
  </div>`;
}

async function guidePage([source, title, slug]: typeof chapters[number]) {
  const path = join(root, source);
  const markdown = (await Bun.file(path).text()).replace(/^---\n[\s\S]*?\n---\n/, "");
  const example = slug === "art-direction" ? await fieldExample(markdown) : "";
  const content = Bun.markdown.html(markdown, { headings: { ids: true } })
    .replace("<!-- demo:field -->", () => example)
    .replace(/(href|src)="([^"]+)"/g, (original, attr, url) => {
      if (/^(?:https?:|#)/.test(url)) return original;
      const [file, hash] = url.split("#");
      const key = relative(root, resolve(dirname(path), file));
      const link = routes.get(key) ?? key.replace(/^site\//, "");
      return `${attr}="${link}${hash ? "#" + hash : ""}"`;
    })
    .replaceAll("<table>", '<div class="scroll"><table>').replaceAll("</table>", "</table></div>");
  const labels = new Map([["guide","Field guide"],["folktales","Field studies"],["skill","For agents"],["credits","Colophon"]]);
  const nav = chapters.map(([file, label, key]) =>
    (labels.has(key) ? `<div class="label">${labels.get(key)}</div>` : "") +
    `<a href="${routes.get(file)}"${current(key === slug)}>${label}</a>`).join("");
  const article = `<div class="guide"><nav aria-label="Chapters">${nav}</nav>
    <article class="chapter">${content}</article></div>`;
  return page(title, article, ["skill","instructions"].includes(slug) ? "skill" : "guide");
}

await mkdir(join(out,"es"), { recursive: true });
await mkdir(join(out,"art"), { recursive: true });
await cp(join(root,"figures"), join(out,"figures"), { recursive: true });
for (const file of ["style.css","reader.js","art/mark.svg", ...tales.map(t => "art/"+t.key+".webp")]) {
  await copyFile(join(import.meta.dir, file), join(out, file));
}
for (const lang of ["en","es"] as const) {
  for (const i of tales.keys()) {
    await Bun.write(join(out, lang === "es" ? "es" : "", filename(i)), talePage(i,lang));
  }
}
for (const chapter of chapters) {
  await Bun.write(join(out, routes.get(chapter[0])!), await guidePage(chapter));
}
console.log("Built dist/index.html");
