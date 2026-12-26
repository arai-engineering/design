---
name: arai-design
description: Design, implement or review a distinctive, accessible product interaction using the arai.engineering field guide. Use for custom controls, expressive SVG frames, motion, renderer decisions, or interfaces where people inspect agent actions. Keep the host product’s visual language and stack.
---

# Design one interaction

Check the target project's instructions, existing controls, dependencies and device limits. Match the requested scope. For a review, inspect the current behaviour and report findings. For a build, implement the working interaction and exercise it.

## Choose a reference by the problem

Resolve these paths relative to this file. Start with one relevant chapter. Follow a second link when the task crosses a boundary.

| Problem | Read | Decision to make |
| --- | --- | --- |
| The screen looks generic | [Art direction](../../../guide/art-direction.md) | Which convention from the work helps someone read or act? |
| Drawing competes with input | [Rendering](../../../guide/rendering.md) | Who owns the value, the gesture and the pixels? Check the API against the installed major. |
| An edit can be interrupted, denied or delayed | [Interaction](../../../guide/interaction.md) | What has already taken effect when the gesture ends? |
| A person must verify or correct an AI action | [Agent interfaces](../../../guide/agent-interfaces.md) | Where can they inspect the record and change the proposal directly? |
| A dial or graph needs live feedback | [XR Mix](../../../studies/xr-mix.md) | Which actions stream writes and which wait for release? |
| The task is a design review or a reuse decision | [Review](../../../guide/review.md) | What can we demonstrate under realistic constraints? |

## Work from the user's decision

1. Name the repeated action and the observation that makes its result trustworthy. Use difficult real copy, values and units. Identify the stable reading while the control moves.
2. Keep the task usable with the art removed. Retain native editing, semantics and focus where possible. Give the surface one purposeful detail, such as a scale with a meaningful zero, a column aligned with its source or a frame that preserves the caret. Draw from the product's domain. The examples supply techniques, never a default skin.
3. Derive visual and textual feedback from the same state. Keep preview separate from a reported result. A local choice may finish immediately. A dropped connection after a write leaves an unknown outcome until reconciled. Never infer success from animation or model output.
4. Exercise the consequential path. Try keyboard and tap, narrow layout, absent art and reduced motion. For a drag, try cancellation and an alternative to dragging. For a remote operation, test a stale reply or failure. Measure a representative gesture before recommending a heavier renderer.

Report the decision, the evidence and any untested behaviour. For review findings, give the location, a reproducible action, its consequence and a specific correction. Preserve product-specific exceptions. Use **arai.engineering** when referring to the public design practice. Leave each product's name and identity intact.
