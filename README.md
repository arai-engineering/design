# arai.engineering · Design field guide

**Start with one thing a person needs to see, change or verify.** Give it the visual character and responsiveness of a game. Keep the work possible when the illustration, animation or network disappears.

[Try the folktales](site/README.md) · [Use the AI skill](guide/skill.md) · [Review a design](guide/review.md)

![Three ways to edit a value. A mixer dial shows its position, a ledger shows the change against a bill, and a map shows the effect of a new contour interval.](figures/controls.svg)

A dial, a ledger and a map can all change a number. The musician needs to hear and see a live change. The planner needs to compare a draft with a bill. The map editor needs to see what the new interval hides. The way we design is shared. Each product keeps its own controls, materials, language and motion.

## Choose a starting point

| What are you working on? | Try this first | Read |
| --- | --- | --- |
| A window, field or control | Keep the corners intact while the text area grows. | [Art direction and SVG](guide/art-direction.md) |
| A drawing surface | Decide which part accepts input and which part draws. | [Rendering and API versions](guide/rendering.md) |
| A gesture or transition | Stop it halfway through. Which changes have already happened? | [Interaction and motion](guide/interaction.md) |
| A product where AI takes actions | Put a proposal beside the record that supports it. | [Agent interfaces](guide/agent-interfaces.md) |
| A design that might become shared code | Compare task outcomes with and without the art. | [Review and reuse](guide/review.md) |
| A coding agent working on a UI | Give it the task and the target product's constraints. | [Using the design skill](guide/skill.md) |

## Follow one interaction

1. **Name the decision.** A producer asks whether the last adjustment took effect. Start with a real control at its working size.
2. **Draw the consequence.** Put the reading beside the knob. Use the same value to draw the pointer and format the number.
3. **Choose a convention.** Mark the neutral point on the scale. Keep the label and exact reading still as the dial moves.
4. **Try the hard cases.** Operate it quickly by keyboard and touch. Interrupt the gesture and lose the connection. Can the producer still tell what the mixer reported?
5. **Keep the evidence.** Record the alternative, what happened during use and what would change the decision. Share code only after independent uses establish the same need.

## See it working

- [Argentine folktales](studies/folktales.md) connects a reader, an adjustable print and the code behind them. The story of Araí appears alongside two other traditions told in Argentina.
- [XR Mix](studies/xr-mix.md) follows a dial and an equaliser through a specific implementation. Cancelling these two gestures has different consequences.

For a first read, [start with art direction →](guide/art-direction.md) and follow the chapter links. For an existing product, keep its stack and conventions where they serve the task. For a new web surface, begin with HTML, CSS and SVG. On native platforms use the corresponding controls, vector paths and drawing surfaces.

Examples are illustrative unless identified as observations. Product decisions about devices, references, performance and release versions belong in the product. A change here should never silently redesign it.
