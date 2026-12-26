[arai.engineering](../README.md) / Working with agents

# Design what people need to inspect

Assume an agent has finished the routine work. A person opens the product to see what happened, understand an exception or intervene. Put the relevant object and its current state within reach even if the conversation happened in a different client.

## One change across a dashboard, a conversation and a form

A fictional December bill contains an annual adjustment. The agent proposes changing January's forecast. The person should be able to check that suggestion without asking the agent to explain its own answer.

| Entry | November | December billed | January proposal |
| --- | ---: | ---: | ---: |
| Energy instalment | €112 | €112 | €112 |
| Annual energy adjustment | €0 | €68 | €0 |
| Other costs | €1,688 | €1,706 | €1,706 |
| **Total** | **€1,800** | **€1,886** | **€1,818** |

All figures are illustrative. December increased by €86, of which €68 came from the annual adjustment. The proposal assumes other costs stay at December levels. A December bill establishes what was charged. January still requires an estimate.

### Dashboard · find the exception

Lead with the total change and the entries responsible. Show the previous and current periods side by side, with a clear boundary before the forecast. Give recurring items a compact subtotal that opens into source rows. Preserve the active period, filters and selected bill when someone returns.

A signed bar in the margin can show the size and direction of a change. Keep the amount in the table so the comparison survives missing graphics, colour loss and copy/paste. A missing feed gets a date and a stale or unavailable state. Zero means a measured zero.

### Conversation · resolve uncertainty

Place a short exchange beside the selected bill. If chat lives elsewhere, make the equivalent details available from the bill.

> **Why exclude €68?**
>
> The December statement lists €112 as the regular instalment and €68 as an annual adjustment. I used €112 for January. The next instalment is unconfirmed.

The useful controls are **Inspect statement** and **Edit estimate**. A link should open the exact bill and relevant line, subject to the viewer's access. Keep the model's explanation separate from the record it cites.

Preserve reading position while new messages arrive. Provide a way to jump to the latest reply. Let people stop generation, copy text and return to the composer. For streaming text, keep partial tokens outside the live announcement path. Announce a completed reply once, for example through a named [conversation log](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA23). Test for duplicate announcements.

### Form · change the smallest useful thing

A labelled January energy field opens with the proposed €112. The billed December amount remains visible and read-only. Entering €125 previews €1,831, calculated as €1,706 + €125. If the person clears the field, suspend the total until the entry is valid.

**Apply January estimate** names the specific change. A successful response updates the plan and records who changed it. Keep the original bill intact. If the plan changed elsewhere, show the newer value beside the draft and let the person reconcile them.

A distinct product identity can live in the alignment of the columns, the way the selected line expands into the field and the way a confirmed estimate moves into the plan. A full-screen chat would obscure the comparison here.

## Give both clients the same facts

- Read the same records through the product's domain layer. Give each person and agent its own permissions. The backend validates scope, value and revision for each action.
- Separate a proposal from an executed change. Keep its target, evidence, assumptions, prior value, proposed value, author and source revision available for review.
- Calculate totals and effects in deterministic product code. Let the language model explain or propose. A generated answer alone cannot establish that an operation succeeded.
- Show a receipt based on the actual outcome. If a batch partially succeeds, identify the applied, failed and unknown items separately. Undo only where reversal is supported. Stopping generation does not recall an action already sent.
- For actions people need to verify or correct, keep a direct route that works when the model is unavailable. It can be narrower than the agent's full capabilities.

## When should chat be central?

Give chat the main area when the actual work is a conversation, such as interviewing, exploring an ambiguous request or revising prose together. Give the object more room when people need simultaneous comparison, spatial relationships or rapid repeated edits. A selected object can supply context in either layout.

[Review the result →](review.md)
