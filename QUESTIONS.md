# Questions for Product Owner

Log anything needing real Product Owner input here. Blocking questions are also
sent to "main" immediately; non-blocking ones are batched by the Orchestrator.

## Blocking

| Question | Raised By | Status | Answer |
|----------|-----------|--------|--------|
|          |           |        |        |

## Non-blocking

| Question | Raised By | Status | Answer |
|----------|-----------|--------|--------|
| S5 edge case: what should the app show if a user deselects all 3 lists in the multiselect? | tester (surfaced during sprint 2 review) | Answered | main confirmed (within orchestrator authority, not escalated to PO — implementation/UX detail): allow it, show a simple empty state ("No lists selected — use the dropdown above to show a list"), no forced minimum-one-selected rule. |
| "Save lists" isn't fully spelled out — does it mean persisting all user customization (checked state, permanently-added items, ignored items) across sessions, or does it also mean letting users create/name arbitrary new lists (beyond the 3 fixed MVP lists)? Working interpretation (main/scrum-master): the former — persistence only; custom list creation is out of scope for this MVP. | main (relaying PO ambiguity) | Open — proceeding on working interpretation | |
| Does the PO need phone access (same-WiFi small server) or is single-computer/browser use sufficient? Affects persistence/serving layer only, not UI logic — not blocking sprint 1 (localStorage is the safe default). | main | Answered | PO will mirror the repo to GitHub themselves for access elsewhere — no backend, hosting, or deployment work needed from us. Plain HTML/CSS/JS + localStorage stands. Note: localStorage is per-browser/per-device, so packing progress won't sync across devices even though code is shared via git — accepted as expected for MVP; no cross-device sync work unless PO asks later. |

**Status values:** `Open` / `Sent to PO` / `Answered`
