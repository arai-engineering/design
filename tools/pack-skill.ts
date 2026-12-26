// Take only the chapters routed by the skill and their local illustrations.
import { cp, mkdir } from "node:fs/promises";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const source = join(root, ".agents/skills/arai-design");
const dest = join(root, "build/arai-design");
const refs = join(dest, "references");

await mkdir(refs, { recursive: true });
await cp(join(source, "agents"), join(dest, "agents"), { recursive: true });
const skill = await Bun.file(join(source, "SKILL.md")).text();
await Bun.write(join(dest, "SKILL.md"), skill.replaceAll("](../../../", "](references/"));

for (const [, path] of skill.matchAll(/\]\(\.\.\/\.\.\/\.\.\/((?:guide|studies)\/[\w-]+\.md)\)/g)) {
  const chapter = await Bun.file(join(root, path)).text();
  await Bun.write(join(refs, path), chapter.replaceAll("](../README.md)", "](../../SKILL.md)"));
}
await cp(join(root, "figures"), join(refs, "figures"), { recursive: true });
console.log("Packaged build/arai-design");
