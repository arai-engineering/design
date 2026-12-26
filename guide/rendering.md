[arai.engineering](../README.md) / Technology

# Choose a renderer for each part of the task

A single window can contain a text editor, a vector scale and a moving image. Each part has a different update rate and different demands on interaction. Decide which element owns the value, which one accepts input and which ones only draw.

## The web toolkit

| Need | First choice | Change course when… |
| --- | --- | --- |
| App state, derived values and composition | TypeScript with [Svelte](https://svelte.dev/docs/svelte/overview) for new reactive clients, or the existing framework | A static document works with HTML and a little scripting, or a native application already supplies this layer. |
| Text, focus, selection, forms and tables | Native HTML with explicit labels and the correct input type | A complex composite control needs proven focus management. Evaluate an unstyled accessible primitive against the actual task. |
| Material, typography, layout and simple state changes | CSS custom properties, grid, container queries, gradients and transitions | A shape encodes geometry or a relationship that is hard to express as boxes. |
| Frames, scales, connectors and editable curves | SVG paths with a shared coordinate model | Frequent changes to many individual marks dominate a measured frame. First simplify or group them. |
| Dense changing pixels, trails or procedural imagery | Canvas 2D with a bounded redraw region | Profiling shows drawing or repeated transforms are expensive, or the scene needs batching, textures and effects. |
| Large interactive 2D scenes | [PixiJS](https://pixijs.com/8.x/guides/components/renderers) for scene objects, camera transforms, sprites and filters | The workload needs a specialised pipeline and the project can own its implementation and recovery paths. |
| Custom compositing, simulation or 3D | A suitable engine, WebGL or WebGPU after a small feasibility test | The effect adds little to the task, exceeds the target device budget or lacks a viable fallback. Simplify the effect. |

For a native desktop, mobile or game engine project, start with the platform's editor widgets, accessibility APIs and drawing tools. Keep these decisions about ownership, geometry and update frequency. A web runtime is optional.

## When a version matters

Check the target project's manifest, lockfile and supported devices first. Keep exact versions in that project. Name a major in a design decision when an API changes the implementation.

| If the implementation uses… | Compatibility boundary | In an existing project |
| --- | --- | --- |
| Svelte runes such as `$state` and `$derived` | [Svelte 5 introduced runes](https://svelte.dev/docs/svelte/what-are-runes). | Keep the local reactivity model for a legacy component. A labelled field works without Svelte. |
| `new Application()`, then `await app.init(options)` and `app.canvas` | This is the [PixiJS 8 application lifecycle](https://pixijs.com/8.x/guides/migrations/v8). | In a v7 scene follow the existing constructor and view API. When adopting v8, wait for initialisation before attaching the canvas and handle an abandoned view. |
| A browser capability such as WebGPU | Test availability and successful initialisation on supported devices. | Provide a simpler rendering path if the device or context is unavailable. |

Neither library is required by the guide. Record the capability, the evidence for requiring it and the fallback. Revisit that decision when the workload or device support changes.

## Worked choice · a terrain inspector

A designer changes the contour interval while a map is open. The project already has a map renderer.

- The numeric field owns text editing. A draft can be temporarily empty. Preserve it until it parses into an allowed distance.
- A single conversion maps the distance to contour levels. The map, legend and accessible summary all read that result.
- The existing renderer draws a coarse preview for the current viewport. SVG draws a scale and a selected line where independent focus or precise geometry helps.
- On commit, refine the terrain if needed. Attach the view and request revision to the result. Discard a late result for a superseded view.
- With graphics unavailable, keep the interval, units, range and last confirmed selection readable. Provide a usable list of levels if comparing levels is part of the task.

For a small static contour preview, one SVG may do everything. A new scene engine would add little.

## Keep the drawing surface replaceable

**One source of truth.** Keep domain values, units, permissions and revisions outside the renderer. Convert to screen coordinates at the boundary. Use the inverse transform for hit testing. Test the round trip at the extremes and after zooming or resizing.

**One owner for input.** Place interactive DOM elements above decorative layers, or let the scene handle direct manipulation with an equivalent structured route. Avoid overlapping handlers that can commit twice. Verify tab order against visual order. PixiJS supports [DOM accessibility overlays](https://pixijs.com/8.x/guides/components/accessibility). Test the actual controls and assistive technology even when using them.

**One reason for each redraw.** Ordinary screens can sleep between changes. Draw static artwork once. For live streams, consume the newest visual sample per frame while retaining significant events such as clipping separately. Stop work on hidden views and reconcile with the latest state on return. Release textures, observers and scheduled frames on teardown.

## Decide with a trace

Profile an actual gesture on the slowest supported device. Use the same dataset, viewport, pixel density and gesture for each candidate. Separate time in application code, layout, paint, drawing, compositing and network or device acknowledgement.

| Symptom | First experiment |
| --- | --- |
| Typing stutters while an illustration changes | Keep text synchronous. Coalesce redraws and move costly generation off the input path. |
| Idle battery use remains high | Stop unconditional tickers. Check hidden views and effects that keep redrawing. |
| The graph lags during pan | Reuse geometry, cull offscreen marks and avoid remeasuring layout per mark. |
| High-density displays are slow | Measure backing-store size. Scale down decorative surfaces separately from type and fine controls. |
| Control response feels slow while frames are smooth | Measure input-to-preview and request-to-confirmation separately. |

A canvas measuring 1,000 × 500 CSS pixels configured with a 2× backing store uses 2,000 × 1,000 backing pixels. One uncompressed RGBA8 buffer is 8,000,000 bytes, from four bytes per pixel. Additional buffers and textures can increase that cost. Canvas can improve a particular workload and still be the wrong choice for the rest of the window.

See [MDN on Canvas optimisation](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas) and the [review procedure](review.md) before introducing a second renderer.

[Design the response to input →](interaction.md)
