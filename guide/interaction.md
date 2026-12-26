[arai.engineering](../README.md) / Interaction

# Give each action a recognisable response

A control feels precise when it follows the person operating it, shows what will change and settles into a state they can trust. Decide which part moves, which part stays put and which event makes the result real.

## Separate input, preview and confirmation

Consider a light in a room controlled over a network. The switch is currently off. A person turns it on.

| Event | Visual response | Meaning and recovery |
| --- | --- | --- |
| Focus or hover | The switch edge gains contrast. Keyboard focus has its own outline. | The control is available. The light is still off. |
| Press | The cap depresses underneath the pointer. The target stays fixed. | Input was received. Cancelling before activation leaves the light alone. |
| Activate | The switch previews the intended position. The label reads “Turning on”. | A request is pending. Expose the last confirmed state if the distinction matters. |
| Device reports on | The indicator illuminates and the label reads “On”. | The device reported the new state. Optional motion ends promptly. |
| Device rejects | The switch returns to the reported position. “Off · device locked” stays visible. | The person knows what prevented the change. |
| Connection drops | The display reads “State unknown · last seen off”. | Recheck the device before offering another operation. A timeout alone cannot prove failure. |

A local setting may complete on activation. A scheduled job may have separate accepted, running and completed events. Use only the states the product can actually observe.

## Choreograph the action

**Direct manipulation.** Keep the held object attached to the pointer. A fader should follow the gesture without easing. If an adjacent graph is costly, reduce its detail while dragging. Preserve exact values in the readout.

**Weight.** Keep the button's hit area in place. Move its face, shorten its shadow and settle it on release. The finger or keyboard press should produce the first visible change. A keyboard activation deserves the same result and focus continuity.

**Continuity.** When opening an inspector, keep the selected object visible if space permits. On a small screen, carry its name and selection into the new view. Restore the original scroll position and focus on return.

**Interruption.** Retarget a changing graphic from its current displayed position. Coalesce obsolete visual updates. Keep the underlying operation independent of animation callbacks so an interrupted animation cannot lose a save.

**Frequency.** A newly created project might earn a short illustrated reveal. An operation repeated across many rows should settle quietly. Reserve sound and haptics for deliberate feedback appropriate to the environment. Keep them optional and leave studio monitoring silent by default.

## Implement motion in proportion to the change

- Start from the complete static state. Add transitions for a local change. Prefer [transform and opacity](https://web.dev/articles/animations-guide) for motion that only needs movement or fading. Inspect paint and layout before optimising.
- Use an explicit animation timeline when several parts must reverse or cancel together. Use [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) for custom drawing. Derive progress from elapsed time, stop on completion and handle a long gap when a tab resumes.
- Enable nonessential motion under [no motion preference](https://www.w3.org/WAI/WCAG22/Techniques/css/C39). Respect the same preference in scripted drawing and respond if it changes during use. Replace camera travel, shake and particle effects with an immediate change of state and a clear label.

## Handle difficult input

For a relative drag, capture the initiating [pointer](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events), target identity and starting value. Ignore unrelated pointers. Handle release, cancellation, lost capture, removal and permission changes. Keep ordinary page scrolling available beyond the gesture surface.

Distinguish two behaviours before binding a slider.

- **Preview until release.** Cancelling can discard the draft. A chart selection often works this way.
- **Stream while dragging.** Earlier writes may already have taken effect. On cancellation stop sending and reconcile the reported state. Reversing the change is a new action.

Give the user another way to enter or select the value by click or tap, plus keyboard operation. A labelled exact-value field beside the slider is often useful even for experienced operators.

**Stress test.** Activate twice quickly, reverse direction mid-transition, disconnect during a write, then deliver an older reply after a newer one. Keep the newest valid observation and show any unresolved difference. Repeat with motion disabled.

[Apply this to agent-assisted work →](agent-interfaces.md)
