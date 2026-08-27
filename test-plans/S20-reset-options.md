# Test Plan — S20: Reset options (Restore original items / Factory reset)

**STATUS: FORMALLY EXECUTED, 2026-08-26 — 9/9 PASS, zero defects.** Developer
implemented and self-verified S18-S20 (18/18, full regression clean). Formal
pass below is tester's own independent script. This file carried the two
genuine AC-level open items this sprint-7 review surfaced — S18 and S19's own
reviews found none of their own and point back here for the one item (S19's
TC19.7 3rd trigger) that overlapped. Both are now
resolved — see "Resolved by main's direct decision" below and QUESTIONS.md.

**Story:** As a user, I want two one-click reset actions — restoring just the
original items I've deleted, or wiping everything back to a fresh install —
so that I can undo small mistakes or start completely over without manually
toggling every item.

**Acceptance criteria:** see BACKLOG.md S20 row (2026-08-26) for full verbatim
text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented. Depends on S18 (`packing-deleted-items-v1`)
and interacts with S19's panel.

**Tooling:** Playwright, same setup as S1-S19. `window.confirm()` is the
literal native browser dialog (AC's own wording, not a custom in-page UI) —
intercept via `page.on('dialog', ...)`, calling `.accept()` or `.dismiss()`
as needed per TC. Same technique needed nowhere else in this app so far —
worth calling out in case it's the first time this codebase's test scripts
need dialog interception. **Second tooling note, confirmed by main
2026-08-26:** "Factory reset" fires an actual full page reload (Developer's
recommendation, to sidestep the risk of safely re-running `init()` in place),
not just an in-page DOM re-render — TC20.6/TC20.7/TC20.8 need a genuine
navigation wait (e.g. `page.waitForNavigation()`/`waitForLoadState()` around
the confirmed dialog, or simply re-`waitForSelector('details.packing-list')`
after) before reading post-reset state, the same pattern already used for
every existing reload-based TC in this suite (e.g. TC4.2, TC8.5) — not a new
technique, just confirming this action needs it and "Restore original items"
(TC20.4) deliberately does not.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **Fourth Tools sub-section, flat `<h2>`, two always-visible/enabled
  buttons.** Explicit, concrete — same flat pattern as "Show/hide lists,"
  explicitly contrasted against the disclosure-needing panels.
- **"Restore original items" scope: current `source === 'po'` only, checked
  live against `LISTS`.** Concrete and unambiguous — explicitly says *current*
  source, not a stored tag, and explicitly calls out that this means a
  promoted-then-deleted item stays deleted. This is scrum-master's flagged
  case (their message item 2) and it's already precisely specified in the
  AC, not something I'm surfacing as new — just confirming it reads as a
  clean, falsifiable TC (TC20.2).
- **"Restore original items" leaves checked/ignored/permanent-items/
  visible-lists storage untouched.** Concrete, a straightforward multi-key
  byte-identical comparison.
- **"Factory reset" scope: clears state/ignored/deleted, removes permanent
  items from both storage AND `list.items`, discards temp items, restores
  exact pristine first-load state.** Concrete and exhaustive — the AC
  enumerates every storage key by name, leaving nothing to infer.
- **"Factory reset" also clears `packing-visible-lists-v1`.** Already
  decided directly (scrum-master's message item 3) and already reflected in
  BACKLOG.md as a settled decision, not an open question — straightforward
  TC (TC20.7): hide a list, Factory Reset, confirm all 3 visible again.
- **`window.confirm()` gates both actions; cancel = no-op, confirm = proceeds
  immediately.** Concrete, and explicitly contrasted with individual
  delete's deliberate lack of a dialog (S18's own AC) — easy absence/presence
  pairing across the two stories.
- **Both buttons always visible/enabled regardless of state.** Explicit,
  same precedent as S7's zero-lists-displayed default already cites.

### Resolved by main's direct decision (2026-08-26)

Unlike S18/S19 (which found no AC-level gaps of their own), these two came
directly out of cross-checking S20's text against this app's own established
"never reload, always mutate in place" precedent — the same kind of check
that caught S17's double-disclosure issue by reading one story's wording
against a sibling story's already-shipped behavior instead of in isolation.

1. **"Restore original items" must live-update — no reload.** Ratified
   exactly as inferred: main list un-hides restored rows, S6/S7 labels
   recompute, S19's Deleted panel drops the entries — all immediately, no
   reload. Rationale (main): the "always mutate live" precedent applies by
   default; Factory Reset's reload carve-out (see item 2) is scoped to
   Factory Reset only, tied to Developer's specific concern about safely
   re-running `init()` in place — not a general exception. Restoring some
   deleted PO items back into view doesn't touch `init()` at all; it's the
   same category of live DOM update Unignore (S12) already does today. No
   change needed to TC20.4 — it was already written to this reading.
2. **Factory Reset closing Tools too is correct, and automatic.** Confirmed
   yes — and the actual mechanism is stronger than "a full re-render":
   Factory Reset triggers a genuine full page reload (Developer's
   recommendation, to sidestep the risk of safely re-running `init()` in
   place), so everything resets to real first-load state by definition,
   including Tools being closed — same as list-collapse state already not
   surviving a real reload today. No change needed to TC20.8's expected
   value; see the Tooling section above for the one testing-technique
   consequence this does require (a genuine navigation wait, not just a DOM
   check).

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC20.1 | Reset-options sub-section exists, flat heading, both buttons always enabled | Open Tools, deselect all lists (S5 empty state), with nothing deleted | Fourth sub-section, plain `<h2>Reset options</h2>` (no inner disclosure), both buttons present, visible, and enabled regardless of the empty-list-selection state |
| TC20.2 | "Restore original items" scope: current `source==='po'` only (scrum-master's flagged case) | Delete a genuine PO item AND a promoted-then-deleted (now permanent) item; click "Restore original items" (confirm the dialog) | The PO item's deleted flag clears; the promoted item's deleted flag does NOT clear — it stays deleted, confirming source is checked live, not by a stored original-source tag |
| TC20.3 | "Restore original items" leaves other storage untouched | Same setup as TC20.2, plus check one item and hide one list first | `packing-state-v1`, `packing-ignored-items-v1`, `packing-permanent-items-v1`, `packing-visible-lists-v1` all byte-identical before/after the action |
| TC20.4 | "Restore original items" live-updates the UI, no reload (resolved 2026-08-26: confirmed required, not optional) | Delete a PO item, click "Restore original items" and confirm, WITHOUT reloading | Restored item's row un-hides immediately; its list's S6 label recomputes if applicable; S19's Deleted panel drops the entry immediately — all without a reload (same live-DOM-update category as Unignore) |
| TC20.5 | `window.confirm()` gates both actions; cancel = true no-op | Trigger each button, dismiss/cancel the dialog each time | Both storage keys relevant to each action are byte-for-byte unchanged after a cancel; no visible UI change either |
| TC20.6 | Factory reset: full scope | Check items, ignore one, delete one, promote a temp item, hide a list; click Factory Reset, confirm, and wait for the resulting page reload to complete (navigation wait, not just a DOM-mutation check — see Tooling above) | `packing-state-v1`/`packing-ignored-items-v1`/`packing-deleted-items-v1` all cleared/empty; `packing-permanent-items-v1` empty and the promoted item gone from its list's rendered items entirely; any temp items present are gone; the 3 lists show exactly S1's original 34 items, all unchecked, none ignored/deleted |
| TC20.7 | Factory reset also clears `packing-visible-lists-v1` (scrum-master's flagged case) | Hide a list via S5/Tools, then Factory Reset, confirm, and wait for the page reload to complete | `packing-visible-lists-v1` cleared/reset; all 3 lists visible again after the reset, including the one that was hidden beforehand |
| TC20.8 | Tools' own open/closed state after Factory Reset (resolved 2026-08-26: closes too, automatically, because Factory Reset is a genuine page reload, not a special-cased behavior) | Open Tools, click Factory Reset from inside it, confirm, and wait for the page reload to complete | Tools panel is closed post-reload — same as any fresh first load, no special handling needed to achieve this |
| TC20.9 | No console/pageerror | Run both actions (confirm and cancel paths) several times | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| 1 | TC20.1 | `node vacking-tests-s18-s20.js` (see below) | Flat `<h2>Reset options</h2>`, both buttons always visible/enabled | `<h2>` present; buttons `["Restore original items","Factory reset"]`; both enabled even with 0 lists displayed | Pass |
| 1 (resolved) | TC20.2 | same run | "Restore original items" scope: current `source==='po'` only (**scrum-master's flagged case**) | Genuine PO item restored; promoted-then-deleted item stayed deleted | Pass |
| 1 | TC20.3 | same run | "Restore original items" leaves other storage untouched | `packing-state-v1`/`packing-ignored-items-v1`/`packing-permanent-items-v1`/`packing-visible-lists-v1` all byte-identical before/after | Pass |
| 1 (resolved) | TC20.4 | same run | "Restore original items" live-updates the UI, no reload | Row un-hidden, label recomputed, Deleted-panel entry dropped — all without a reload | Pass |
| 1 | TC20.5 | same run | `window.confirm()` gates both actions; cancel = true no-op | Cancelling either action left every relevant storage key unchanged; no reload occurred on Factory Reset's cancel | Pass |
| 1 | TC20.6 | same run | Factory reset: full scope | All 4 storage keys cleared; 34 items rendered (S1's original count); promoted/temp items gone; nothing checked | Pass |
| 1 | TC20.7 | same run | Factory reset also clears `packing-visible-lists-v1` (**scrum-master's flagged case**) | Key cleared; previously-hidden Electronics visible again | Pass |
| 1 (resolved) | TC20.8 | same run | Tools' own open/closed state after Factory Reset | Open before (had to be, to click the button); closed after the resulting reload — automatic, no special-casing needed | Pass |
| - | TC20.9 | same run | Zero console/pageerror | `[]` | Pass |

**Overall verdict: PASS (9/9 test cases).** Executed 2026-08-26 via Playwright
(Edge, channel `msedge`, headless) against the actual `index.html`/`script.js`/
`style.css` on disk, written independently against S20's real implementation.
Zero defects found. Both AC-level clarifications this review originally
surfaced (live-update requirement for "Restore original items"; Tools' own
open state after Factory Reset) confirmed correctly built exactly as main
resolved them — TC20.4 and TC20.8 both pass as written, no surprises.

## Commands run and output

Script: `c:\tmp\pw-test\vacking-tests-s18-s20.js` (covers S18-S20 in one run,
requires `page.on('dialog', ...)` handling for `window.confirm()` and a real
navigation wait for Factory Reset's page reload — both noted in the Tooling
section above), executed with:

```
cd /c/tmp/pw-test && node vacking-tests-s18-s20.js
```

Raw output (S20 portion):

```
[PASS] TC20.1 - "Reset options" <h2> present: true; buttons: ["Restore original items","Factory reset"]; both enabled even with 0 lists displayed: true
[PASS] TC20.2 - genuine PO item ("socks") restored: true (expect true); promoted-then-deleted item stays deleted: true (expect true) - confirms source is checked live, not by a stored original-source tag
[PASS] TC20.3 - all 4 other storage keys byte-identical before/after "Restore original items": state=true, ignored=true, permanent=true, visible=true
[PASS] TC20.4 - main-list row un-hidden with no reload: true (expect true); list label recomputed live: "Select all" -> "Select all"; Deleted panel entry dropped live: 0 (expect 0)
[PASS] TC20.5 - cancelling "Restore original items": packing-deleted-items-v1 unchanged=true; cancelling "Factory reset": no reload happened (still 3 list sections=true), all storage unchanged=true
[PASS] TC20.6 - post-reset storage: state=null, ignored=null, deleted=null, permanent=null (all expect empty/null); total rendered items=34 (expect 34, S1's original count); promoted item gone: true; temp item gone: true; nothing checked: true
[PASS] TC20.7 - packing-visible-lists-v1 after Factory Reset: null (expect null/cleared); Electronics (previously hidden) visible again: true (expect true)
[PASS] TC20.8 - Tools open before Factory Reset (had to be, to click the button): true (expect true); Tools closed after the resulting page reload: true (expect true, automatic first-load default, no special-casing needed)
[PASS] TC20.9 - console/pageerror across all S20 scenarios: [] (expect none)

=== S18-S20 SUMMARY ===
27/27 passed
```

**Tooling note (transparency, not a defect):** one iteration bug in my own
script surfaced and was fixed before finalizing this result: TC20.6's
"nothing checked" assertion initially queried every `input[type=checkbox]`
on the page, which also matches the "Show/hide lists" visibility checkboxes
(legitimately `checked=true` post-reset, since all 3 lists default visible
again) — scoped to `.items input[type="checkbox"]` (actual item checkboxes
only). Also hit and fixed a Playwright dialog-listener bug (registering a
second `page.on('dialog', ...)` without removing the first one throws
"Cannot accept dialog which is already handled" the next time a dialog
fires) — `autoDialog()` now calls `page.removeAllListeners('dialog')` before
attaching a new one. Neither was a product defect.

Full regression baseline re-run clean this same session (see
test-plans/S18-delete-item.md for the complete breakdown): S1-S4 25/25, S13
12/12, S6/S7-v2 24/24, S14 8/8, S8-S12 formal 38/38, TC8.5-fix 6/6, S17 14/14
(selector/count updated in place to reflect S18-S20 filling S17's two
reserved slots — expected, not a regression). **154/154 total, zero
collateral regression.**

(To be filled in at execution time — no build exists yet.)
