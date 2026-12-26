[arai.engineering](../README.md) / Field study

# XR Mix · a dial, a graph and two ways to commit

[XR Mix](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/README.md) is a web console and agent interface for a digital mixer. These observations refer to revision `da3701e`. They come from source code and simulator captures. They do not establish measured device latency, usability or accessibility conformance.

## Read the delay panel

Open the [Stereo Delay capture](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/docs/effects-delay.png). Look first at the cream knobs, then the amber display, then the smaller controls. The main adjustments, Time and Mix, have distinctive caps and are repeated as exact readings. Timing, left and right feedback, and filtering occupy different areas.

The [effect catalogue](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/docs/effects.md) documents 61 algorithm IDs and 31 panel designs. [Layout data](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/fxDesign.ts) groups controls by their function while preserving each parameter's index. The [panel](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/FxPanel.svelte) binds the layout to the selected algorithm and the available mixer values.

**Lesson.** Several products can share a way of separating behaviour from appearance without sharing any final artwork. Even inside one product, only controls that mean the same thing deserve identical treatment.

## Follow one adjustment

1. [Control.svelte](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/Control.svelte#L38-L81) places a native range input over a custom drawing. It supplies a label, a formatted value and keyboard input. A relative drag starts at the current value, avoiding a sudden jump to the point of contact.
2. [FxDial.svelte](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/FxDial.svelte#L5-L50) draws scale marks and an arc in SVG. Short stepped scales place marks on the actual available positions. CSS supplies the ridged cap, lighting and pointer.
3. [FxPanel.svelte](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/FxPanel.svelte#L59-L77) checks whether an exact edit still matches the value present when the editor opened. A change from another operator can invalidate the draft.
4. [The control's release path](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/Control.svelte#L47-L67) waits for an outstanding write before sending the final target, provided the control is still valid. Some earlier values may already have reached the mixer.

A control can look right while its scale lies. Check that the pointer, mark, numeric reading and value sent to the device agree at every discrete position.

## Compare the equaliser

Open the [equaliser capture](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/docs/equalizer.png). The curve is an estimate based on settings. The optional spectrum shows measured data, which may have a different source. Keep that distinction visible.

| Part | Implementation | Why the distinction matters |
| --- | --- | --- |
| Frequency grid and band handles | HTML labels and buttons in [EqGraph.svelte](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/EqGraph.svelte#L54-L85) | Text stays legible and handles have independent hit areas. |
| Estimated response | SVG polygon and line | The response scales with the plot. A non-scaling stroke preserves the line weight. |
| Live spectrum and history | [Spectrum.svelte](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/Spectrum.svelte) uses Canvas 2D | Dense samples can redraw without rebuilding the controls. |
| Channel level and peak | [Meter.svelte](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/Meter.svelte) uses CSS with reactive state | A frequently changing value can still fit a simple DOM element. |

The EQ node previews a drag and submits the frequency and gain together on release. A mixer fader can send while moving. Cancelling the first gesture can discard the preview. Cancelling the second cannot promise to restore the previous mix.

## What to improve before copying

- The [pan control](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/Strip.svelte#L54) and [channel EQ knobs](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/Channel.svelte#L204-L206) lack the FX panel's tap-to-edit binding at this revision. Test an exact entry route for arbitrary values without a drag. Preserve the relative gesture for live use.
- The [analyser](https://github.com/arai-engineering/xr-mix/blob/da3701e14686fbfd0b570eda93b6f380ca2e707a/web/src/Analyzer.svelte) offers Freeze and reports the band count. The canvas label alone does not describe the data. A frozen snapshot could expose the strongest bands, frequencies and values in a table without announcing every sample.
- Before adding a scene renderer, measure a dense effects panel and the live analyser together on the target device. The specialised appearance here already comes from native inputs, CSS and SVG.

[Return to the review procedure](../guide/review.md)
