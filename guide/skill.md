[arai.engineering](../README.md) / AI skill

# Give an agent a design task

Use [arai-design](../.agents/skills/arai-design/SKILL.md) to build or review an interface. The [agent interfaces chapter](agent-interfaces.md) covers a separate question, how people inspect work done by an AI inside a product.

## Try it in this repository

In a [Codex workspace](https://developers.openai.com/codex/skills/) opened here, the skill lives in the repository's `.agents/skills` directory. Invoke it by name with the task and its constraints. Other agents can read the linked instructions directly.

> Use $arai-design to review the print comparison in the folktales demo. Can a keyboard user get back to the full-colour print? Check what happens when the illustration fails. Report observed behaviour and the smallest useful fix.

A useful review identifies the input, the visible outcome and which parts were verified. A useful implementation leaves a working interaction in the target project.

## Take it to another project

Build a self-contained copy from the repository root with [Bun](https://bun.com/). It contains a snapshot of the linked chapters, figures and field study, so an agent can use it without accessing GitHub.

```sh
bun run tools/pack-skill.ts
```

Copy the resulting `build/arai-design` directory into the other project's `.agents/skills/` or the equivalent location for your agent. Keep the directory name. If a copy already exists, compare the changes before replacing it. Rebuild when you want to adopt a guide revision. No site build or runtime dependency is needed to use the copy.

> Use $arai-design to implement a gain control in the existing mixer. Preserve its framework and live writes. Keep the exact reading visible and handle a cancelled drag without claiming the mix was restored.

## How it chooses a chapter

The agent starts from the requested action, checks the host product, then opens the relevant reference. Frame geometry leads to art direction. A delayed or rejected write leads to interaction. A rendering change needs evidence from the target workload. The host project's installed APIs and product constraints determine the implementation.

[Browse the guide](../README.md) · [See the folktales example →](../studies/folktales.md)
