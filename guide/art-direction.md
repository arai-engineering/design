[arai.engineering](../README.md) / Art direction

# Make ordinary controls distinctive

Start with the part people touch most often. If a product only looks distinctive on its launch screen, its identity disappears during use.

## Find a convention worth keeping

Study the objects and documents that the intended audience already reads. Pick a detail that helps them work. Then draw an original interpretation. Keep a note of the source and what the detail communicates.

| Product | Useful convention | How it changes the interface | What stays quiet |
| --- | --- | --- | --- |
| Mixer | A scale has a meaningful neutral point | The arc grows from neutral. The pointer lands exactly on a detent. | The label and exact value stay still. |
| Monthly planner | A ledger aligns related amounts | The original bill and draft estimate share a right edge. A signed difference appears in the margin. | Unchanged entries collapse into a labelled subtotal. |
| Map editor | Terrain detail depends on scale | A contour interval field sits beside a sample of the actual terrain. | The scale indicator stays fixed as the sample redraws. |

Sketch the same task at rest, under direct input and after an error. Hide the logo. The hierarchy, geometry and response to input should still identify the product.

## Draw a window from the inside out

**Content.** Fit a long name, a negative value, localised units and a two-line error first. Place the primary reading where the eye naturally returns. Keep changing numbers aligned with tabular figures when the typeface supports them.

**Structure.** Give the window a recognisable outline and a clear relationship to its parent. An inspector belongs beside the selected item. A modal suits a decision that must be resolved before continuing. When a dialog closes, return focus to a sensible control in the original context.

**Material.** Choose where light comes from. Raised controls catch light on one edge and cast a shadow on the opposite edge. An inset display reverses that treatment. Reserve the strongest contrast for the reading, active control and focus indicator. Keep grain away from small type.

**Detail.** Choose a recurring shape with a job. A cut corner can mark an editable surface. An engraved line can connect a label to its measurement. Repeat the feature only where it carries the same meaning. A second visual cue, such as a persistent label or border, keeps that meaning available when effects disappear.

## Construct a field that survives resizing

![Nine-slice guides divide an original frame. The wide input preserves its corners, extends the edges and leaves space for native text, a caret and a separate focus outline.](../figures/frame-construction.svg)

For static ornament, draw a frame with simple straight stretches between the details. Slice it just beyond the corners. The illustration uses a 196 × 160 drawing with guides 44 units from each edge. The size of the control is independent of those drawing coordinates.

- **Static frame.** Use CSS [border-image](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-image) on a decorative layer. [Nine-slice geometry](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-image-slice) isolates the corners. Set the destination border widths deliberately. Stretch straight edges or repeat a seamless motif. Leave the centre clear.
- **Responsive artwork.** If the field needs a moving notch or an index tied to a value, position small SVG pieces at the ends. Compute only the connecting path from the measured width. A [non-scaling stroke](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/vector-effect) keeps line weight consistent but cannot preserve a stretched motif.
- **Editing.** Keep a labelled native input in normal flow. Let the browser own the caret, selection, text composition, paste and autofill. Ignore pointer events on the decorative layer and hide duplicate art from assistive technology. Give the input enough padding to clear the ornament.
- **Focus and error.** Draw focus independently of the artwork. Keep it visible when the field is invalid. Add corrective text connected to the field. In [forced colours](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors), rely on real borders and system colours.

When space runs out, remove an ornamental end piece before reducing the space for a value.

### Fit a border to a native field

The [source border](../figures/field-edge.svg) uses the geometry above. The vertical slice is 44 ÷ 160 = 27.5%. The horizontal slice is 44 ÷ 196 ≈ 22.449%. The destination border is 16 CSS pixels wide on each side in this example. The padding inside it can change independently.

<!-- demo:field -->

```html
<label for="archive-name">Project name</label>
<input id="archive-name" type="text" value="Yerba mate">
```

```css
#archive-name {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin-block: .5rem;
  font: inherit;
  color: #172f32;
  background: #faf7ee;
  padding: .25em .6em;
  border: 16px solid #172f32;
  border-image: url("../figures/field-edge.svg") 27.5% 22.449% stretch;
}
#archive-name:focus-visible {
  outline: 3px solid #00685e;
  outline-offset: 3px;
}
@media (forced-colors: active) {
  #archive-name { border-image: none; border: 2px solid CanvasText; }
  #archive-name:focus-visible { outline-color: Highlight; }
}
```

The URL assumes a stylesheet beside this guide. Try a short name and a long one. Resize the parent, select text and tab through the field. The diamonds should stay square, the caret should clear the artwork and the focus outline should remain visible.

## A project cover can be part of the form

Imagine an archive where a name generates an illustrated landscape. A name edit changes the proposed cover while the input and action stay in place. A lighting choice changes the palette. Saving fixes that composition so a rename tomorrow preserves the visual cue people learned to recognise.

For a reproducible cover, store its seed, generator revision and palette with the project. If an old generator may disappear, keep a rendered copy. The project still has a readable name if the image fails.

**Review it at working speed.** Rename several projects in succession. Can someone find the previous project again? Does animation compete with typing? Those answers determine how much illustration to keep.

[Choose the rendering technology →](rendering.md)
