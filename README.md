# Arai Design

A field guide for building software with the visual character and responsiveness of a game. Start with what a person needs to see, change or verify. Give that work its own typography, geometry and behaviour.

![Three ways to edit a value. A mixer dial shows its position, a ledger shows the change against a bill, and a map shows the effect of a new contour interval.](figures/controls.svg)

**The shared part is the design process.** Each product gets its own layout, materials, controls and motion. There is no package to install, starter layout or prescribed palette.

## Start with one interaction

Choose an ordinary action people will repeat. Make it convincing at a real size, with real copy and difficult data, before designing the rest of the product.

1. **Name the decision.** A producer asks whether the last adjustment took effect. A planner asks whether an increase will recur. A map editor asks what detail disappears when changing scale.
2. **Draw the consequence.** Put the relevant value, comparison or preview next to the action. Keep the primary task possible with the art and animation turned off.
3. **Give the action character.** Borrow a useful convention from the work. A dial has index marks, a ledger aligns amounts and a map has a scale. Decide what stays still as the value changes.
4. **Build the complete interaction.** Include keyboard and touch, interrupted input, delayed confirmation, failure and recovery. Let someone use it at speed.
5. **Keep the evidence.** Record the design choice, what happened during use, and what you would change next time. Let repeated experience determine what becomes shared code.

## Find a decision

| I want to… | Read |
| --- | --- |
| Make a window or field recognisable without a logo | [Art direction and SVG construction](guide/art-direction.md) |
| Choose between HTML, CSS, SVG, Canvas, PixiJS and a custom renderer | [Technology and rendering](guide/rendering.md) |
| Give a control weight and responsiveness without misleading the user | [Interaction and motion](guide/interaction.md) |
| Design a form, chat or dashboard when an agent does much of the work | [Working with agents](guide/agent-interfaces.md) |
| Test access, performance and clarity, then decide what to reuse | [Review and evolution](guide/review.md) |
| See which choices held up in a real implementation | [XR Mix field study](studies/xr-mix.md) |

## Working with this guide

For an existing product, keep its stack and design conventions where they serve the task. For a new web project, begin with native HTML, CSS and SVG. Svelte and TypeScript are a practical default for reactive screens. Add a drawing surface when the work benefits from one. The same reasoning applies to native applications through platform controls, vector paths and a separate rendering surface.

When bringing this into another project, link the relevant chapters from its design notes or agent instructions. Keep decisions about the audience, visual references, supported devices and performance limits in that project. A change to this guide should never silently redesign a product.

A designer or coding agent can begin with a single question. **What can someone recognise, verify or do here that would be harder in a generic form?** Show the answer in one working interaction. Review it before repeating it across the product.

The illustrations are original design studies. Worked examples are hypothetical unless labelled as implementation observations. Technical references sit beside the decisions they support.
