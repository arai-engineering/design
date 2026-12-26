import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { tales } from "../site/tales";
import "../site/build";
import "./pack-skill";

const root = join(import.meta.dir, "..");
const site = join(root, "dist");
const pack = join(root, "build/arai-design");

function files(base: string, glob: string) {
  return [...new Bun.Glob(glob).scanSync({cwd: base, absolute: true, dot: true})];
}

function checkLinks(base: string, source: string, html: string) {
  for (const [, url] of html.matchAll(/(?:href|src)="(.*?)"/g)) {
    if (url.startsWith("https://")) continue;
    const [file, fragment] = url.split("#");
    const path = file ? resolve(dirname(source), file) : source;
    const context = relative(root, source) + " → " + url;
    expect(relative(base, path).startsWith(".."), context).toBeFalse();
    expect(existsSync(path), context).toBeTrue();
    if (fragment && path.endsWith(".html")) expect(ids.get(path)?.has(fragment), context).toBeTrue();
  }
}

const pages = new Map<string,string>();
const ids = new Map<string,Set<string>>();
for (const path of files(site, "**/*.html")) {
  const html = await Bun.file(path).text();
  pages.set(path,html);
  ids.set(path,new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])));
}

test("each page has one h1, valid local links and unique, resolvable IDs", () => {
  for (const [path,html] of pages) {
    checkLinks(site, path, html);
    expect(html.match(/<h1\b/g)?.length, path).toBe(1);
    expect(ids.get(path)?.size, path).toBe(html.match(/\bid="/g)?.length);
    for (const [,ref] of html.matchAll(/(?:aria-labelledby|for)="(.*?)"/g)) {
      for (const id of ref.split(" ")) expect(ids.get(path)?.has(id), path+" → "+id).toBeTrue();
    }
  }
});

test("site navigation reaches every chapter and story from the landing page", () => {
  const reachable = new Set([join(site, "index.html")]);
  for (const path of reachable) {
    for (const [,url] of pages.get(path)!.matchAll(/href="([^"#]+\.html)(?:#.*?)?"/g)) {
      if (!url.startsWith("https://")) reachable.add(resolve(dirname(path),url));
    }
  }
  expect(reachable).toEqual(new Set(pages.keys()));
});

test("language switches keep the tale and each complete text is available before scripts run", () => {
  for (const [i,tale] of tales.entries()) {
    const file = (i === 0 ? "index" : tale.key) + ".html";
    for (const lang of ["en","es"] as const) {
      const html = pages.get(join(site, lang === "en" ? "" : "es", file))!;
      const other = lang === "en" ? "es/" : "../";
      expect(html).toContain('href="' + other + file + '"');
      expect(html).toContain(Bun.escapeHTML(tale.source));
      expect(html).toContain('alt="' + Bun.escapeHTML(tale[lang].alt) + '"');
      expect(html).toContain('href="#story"');
      for (const paragraph of tale[lang].story) expect(html).toContain(Bun.escapeHTML(paragraph));
    }
  }
});

test("the field preview uses the same artwork and values as the chapter", async () => {
  const markdown = await Bun.file(join(root, "guide/art-direction.md")).text();
  const field = markdown.match(/```html\n([\s\S]+?)```/)![1];
  expect(pages.get(join(site, "art-direction.html"))).toContain(field);
  const css = await Bun.file(join(site, "style.css")).text();
  for (const [,path] of css.matchAll(/url\("([^"]+)"\)/g)) {
    expect(existsSync(join(site, path)), path).toBeTrue();
  }
});

test("both the repository and the portable skill resolve their own local references", async () => {
  for (const base of [root, pack]) {
    const globs = base === root
      ? ["*.md", "guide/*.md", "studies/*.md", "site/**/*.md", ".agents/skills/*/SKILL.md"]
      : ["**/*.md"];
    const docs = globs.flatMap(pattern => files(base, pattern));
    expect(docs.some(p => p.endsWith("/SKILL.md"))).toBeTrue();
    for (const path of docs) checkLinks(base, path, Bun.markdown.html(await Bun.file(path).text()));
  }
});

test("the skill routes to a packaged copy of every reference it uses", async () => {
  const source = await Bun.file(join(root, ".agents/skills/arai-design/SKILL.md")).text();
  const copy = await Bun.file(join(pack, "SKILL.md")).text();
  for (const [,chapter] of source.matchAll(/\]\(\.\.\/\.\.\/\.\.\/(.+?\.md)\)/g)) {
    expect(copy).toContain("](references/" + chapter + ")");
    expect(existsSync(join(pack,"references",chapter))).toBeTrue();
  }
});
