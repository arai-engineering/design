[arai.engineering](../README.md) / Review

# Test the experience and decide what to keep

Run one real task through the checks below. Use the same data and starting state each time. Include a difficult but plausible case, such as a bill with a one-off charge or a control that loses its connection.

## 1. Remove the effects

Disable decorative graphics and nonessential motion. Ask someone to find the current state, change a value and recover from a failed update. If a graphic carries essential information, supply a [textual comparison, table or equivalent control](https://www.w3.org/WAI/tutorials/images/complex/) that answers the same question.

Use [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/) as the web design target. These checks cover recurring risks in custom interfaces. A complete conformance assessment has a wider scope.

| Check | Evidence to look for |
| --- | --- |
| Keyboard | Complete the task without a pointer. Focus is visible, follows a useful order, avoids traps and stays in view under sticky panels and overlays. |
| Pointer | Complete a custom drag action using clicks or taps alone unless dragging is essential. [Keyboard access is a separate requirement](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html). |
| Target size | Check at least 24 × 24 CSS pixels under [2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum), or verify a specified exception such as sufficient spacing. Use larger hit areas where the task allows. |
| Reading and editing | Check [labels, instructions, errors and correction](https://www.w3.org/WAI/tutorials/forms/) with a screen reader. Test dictation, paste, text selection and composition. Confirm field names, units and changed values. |
| Contrast | Test normal text at 4.5:1 and large text at 3:1 under [1.4.3](https://www.w3.org/TR/WCAG22/#contrast-minimum). Check required control cues and meaningful graphics at 3:1 against adjacent colours under [1.4.11](https://www.w3.org/TR/WCAG22/#non-text-contrast). Apply the stated exceptions. Test the weakest part of gradients. |
| Space | Check text resizing to 200% and [reflow](https://www.w3.org/TR/WCAG22/#reflow) at a width of 320 CSS pixels for vertical content. Keep genuinely two-dimensional content such as a map within its own area. Let surrounding controls reflow. |
| Motion | Honour reduced motion. Provide [pause, stop, hide or update controls](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) where applicable. A moving or blinking element and an auto-updating feed have different conditions. Avoid flashes. |

Our preference to suppress nonessential interaction animation goes beyond AA. [Animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) is an AAA criterion. Test the reduced version with the same attention as the fully animated one.

## 2. Restore the art and hide the logo

Ask a person from the intended audience what the surface controls, where they would act and which value is confirmed. Observe before explaining. A decorative line mistaken for a handle, an editable readout mistaken for a label and a draft mistaken for a saved value are all actionable findings.

Compare against a simpler version of the same interaction. Keep expressive details that improve recognition, orientation or enjoyment without increasing mistakes. Record aesthetic preference separately from measured task outcomes.

## 3. Interrupt the operation

Use the smallest supported screen, a slower target device and a busy dataset. Switch views during a request. Trigger cancellation, stale data, offline operation, an out-of-order reply and a rejected edit. Repeat with the AI unavailable. Verify that the person can still inspect the last observation and tell what remains unresolved.

Capture separate timings for input to visible response, request to confirmed result and any time spent refining the graphic. At a refresh rate of 60 Hz a frame spans about 16.7 ms, from 1,000 ms ÷ 60. That includes all browser work. Match the budget to the actual display and product. Check long frames, idle work, peak memory and what happens after repeatedly opening and closing the view.

Use automated tests for state transitions, conversions, keyboard flows and representative visual states. Pin procedural seeds, fonts and data during image comparisons. Check assistive technology, perceived responsiveness and confusing affordances with people.

## 4. Decide what deserves reuse

Keep the first implementation in its product. When another product independently needs similar behaviour, compare the reasons each one changes.

- **Document a technique** when the useful part is an idea, such as preserving corner geometry or separating draft from confirmed state.
- **Share tests or small functions** when the behaviour and edge cases agree, such as a reversible coordinate transform or an interruptible animation timeline.
- **Consider a shared component** when interaction, semantics, failure handling and maintenance needs agree across real uses. Keep product art and domain policy at the call site.
- **Keep implementations separate** when similarity ends at appearance. A fader that can send live writes and a forecast slider that commits on Apply may look alike. Their cancellation behaviour is different.

Write a short field note in the relevant project. Include the task, alternatives, constraints, evidence and what would make the decision change. Link stable observations from this guide. If a later project contradicts a rule, narrow its scope and keep the counterexample.

[Read the XR Mix study →](../studies/xr-mix.md)
