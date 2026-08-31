# Test Plan — S24: Create a custom packing list from within the app

**STATUS: AC clarification resolved (main, 2026-08-26) — test cases now fully
specified; still pending developer sanity check + implementation, no build
exists to execute against yet.** Sprint 11. Requested with the same rigor as
prior batches — "the single biggest structural change since S1's original
rendering," per the story's own framing (list *membership* becomes dynamic,
not just item content within an already-known list). One open question this
review surfaced was resolved directly by main the same day (implementation/
UX-detail authority, no PO escalation) — see "Resolved by main's direct
decision" below and QUESTIONS.md.

**Story:** As a user, I want to create a new custom packing list from within
the app, so that I can track items for a trip type the PO's fixed lists
don't cover.

**Acceptance criteria:** see BACKLOG.md S24 row (2026-08-26) for full
verbatim text; key clauses quoted inline below.

**Deliverable under test:** `index.html`/`script.js`/`style.css`, opened via
`file://` URL. Not yet implemented — confirmed directly against the actual
on-disk `script.js` (no `packing-custom-lists-v1` key, no "Create list"
control anywhere yet).

**Tooling:** Playwright, same setup as S1-S20. No network mocking needed.

## Testability review summary (for scrum-master / developer)

### Clear enough to test as-is

- **Feature parity by construction.** `custom: true` is a list-level flag
  nothing but Factory Reset needs to check; every other mechanism
  (checkable items, S9 promotion, S10/S18 ignore/delete, S6 bulk control,
  S5/S17 visibility picker, S7 global scope) already iterates `LISTS`/
  `list.items` generically and needs zero new branching, by the same
  "shape-identical, so zero special-casing" logic S16/S21 already proved out
  for `weatherTriggered`. Directly testable as a straight regression re-run
  against a newly-created custom list, same TCs already proven against every
  prior list.
- **Auto-show on creation via the existing `setListVisible(newId, true)`.**
  Explicit, and validates the S16 refactor's own stated purpose (a third
  caller, after the picker checkbox and the weather auto-trigger) — directly
  testable via the same assertions already proven for S16's auto-show.
- **Id derivation: `slugify(name)`, same scheme as PO lists — deliberate
  choice, unlike S8's independent temp-item ids.** Explicit and unambiguous;
  testable via the same independent-slugify-computation technique already
  used in S1(CR)'s TC1.7.
- **Collision scope: any existing list's id, PO/custom/weatherTriggered
  alike — silent no-op.** Explicit, exhaustive (covers every category of
  list that can exist), testable directly.
- **No `window.confirm()`.** Explicit, consistent with S8's precedent (no
  confirmation anywhere on a creation action in this app).
- **UI placement: inline inside "Show/hide lists," below the checkbox
  list, not a new Tools sub-section.** Explicit, directly testable via DOM
  order.
- **Factory Reset amendment: clears `packing-custom-lists-v1`.** Explicit.
  The AC's phrasing also mentions removing custom lists "from in-memory
  `LISTS`," but per this app's own already-established Factory Reset design
  (a genuine page reload, specifically chosen so `LISTS` rebuilds from
  scratch with no manual in-memory teardown needed — the same reasoning
  already documented for temp items and, more recently, S16's destination
  key) clearing the storage key plus the existing reload should be
  sufficient on its own; no *additional* teardown code should be needed
  beyond the one `removeItem()` call already planned for every other key.
  Not flagging as an open question — this is confirming an extension of
  already-settled precedent, not a new ambiguity — but worth a dedicated TC
  (TC24.11) rather than assumed silently, matching how S16/S20's own
  Factory Reset amendments were each given their own TC too.
- **"Restore original items" needs no changes.** Explicit, and the AC's own
  reasoning is airtight: no item inside a custom list can ever have
  `source:'po'`, so that action's existing `source==='po'` filter already
  excludes custom-list content as a structural consequence, not a new rule
  to add. Testable as a simple confirmation, not really an open question.

### Deliberately deferred to Developer's sanity check (not an AC gap — explicitly routed there in the AC itself)

- **Whether the "iterates `LISTS` generically" assumptions actually hold
  once list *membership* is dynamic, not just item content within an
  already-known list.** The AC explicitly flags this as "the single biggest
  structural change... not assumed to just work" and routes it to
  Developer's sanity check by name — same handling as S16's NWS
  field-matching question, not something for me to guess at or resolve here.
  TC24.5/24.6 below are written to the AC's own stated expectation (registers
  into `sectionsByListId`/`listControlButtons`/`visibilityCheckboxesByListId`
  at creation time, in that order, before the auto-show call) but are
  explicitly flagged as needing Developer's confirmation that this ordering
  is what actually gets built, not guessed by me.

### Resolved by main's direct decision (2026-08-26)

1. **Empty/whitespace-only list name — resolved to the broader reading:
   silent no-op, same as S8's precedent.** The AC's "which also applies here
   identically" clause was importing the whole empty-name *trigger*, not
   just the collision no-op's silent *tone*. Rationale (main): an unnamed
   list (`id:''`/`name:''`) would be a broken, purposeless state, and
   nothing else in the AC addresses or tolerates that outcome, so the
   narrower reading doesn't hold up. TC24.9 confirmed correct as written —
   no change needed.

## Test cases

| ID | Covers AC | Steps | Expected |
|----|-----------|-------|----------|
| TC24.1 | Create-list control exists, correctly placed | Open Tools, expand "Show/hide lists" | A name `<input>` + "Create list" button, positioned below the existing checkbox picker, within the same sub-section (not a new 6th sub-section) |
| TC24.2 | Creating a list persists via `packing-custom-lists-v1` | Type a name, click "Create list", reload | `packing-custom-lists-v1` contains `{id, name}` for it; list still present and correctly populated after reload |
| TC24.3 | New list's id derives via `slugify(name)`, same scheme as PO lists | Create a list named "Business Trip" | Rendered list's `data-list-id` is `business-trip`, independently computed the same way TC1.7 verifies PO items |
| TC24.4 | Collision with any existing list's id (PO/custom/weatherTriggered) is a silent no-op | Attempt to create a list named "Clothes" (collides with the PO list); separately attempt "Rain" (collides with a weatherTriggered list) | Neither creates a duplicate or errors; no new `packing-custom-lists-v1` entry for either attempt; input retains what was typed (no error message, matching the app's minimal-messaging precedent) |
| TC24.5 `[pending Developer's sanity-check confirmation]` | New list auto-shows immediately via `setListVisible`, correctly registered first | Create a list; without reloading, check its DOM section's `hidden` state and its picker checkbox's `.checked` state | Both reflect visible=true immediately — proves the new list was registered into `sectionsByListId`/`visibilityCheckboxesByListId` *before* the auto-show call, not after (a registration-ordering bug would leave `packing-visible-lists-v1` correct but the DOM stale) |
| TC24.6 `[pending Developer's sanity-check confirmation]` | New list's section and picker checkbox both append at the end, in creation order, after every existing list including weather ones | Create two custom lists in sequence | Both appear after Rain/Cold/Snow (the current last entries) in both the main page and the picker, in the order created |
| TC24.7 | Full per-list infrastructure reuse (regression) — zero special-casing | Exercise S2 collapse, S6 per-list bulk control, S8 add-item, S9 promote, S10 ignore, S18 delete on a newly-created custom list | All behave identically to a PO list's own already-proven TCs, just against the new `data-list-id` |
| TC24.8 | A brand-new (zero-item) custom list's S6 bulk control behaves consistently with the app's existing vacuous-scope precedent | Create a list, inspect its per-list "Select all"/"Deselect all" button before adding any items | Label reads "Select all" (vacuous empty scope, same default already established for S7's zero-lists-displayed case); clicking it is a harmless no-op |
| TC24.9 | Empty/whitespace-only name is a silent no-op, same as S8's item-add precedent (resolved 2026-08-26: broader reading confirmed) | Attempt to create a list with an empty name, then a whitespace-only name | Neither creates a list; no `packing-custom-lists-v1` entry; input retains exactly what was typed |
| TC24.10 | No `window.confirm()` on creation | Create a list, listen for `dialog` events | Zero `dialog` events |
| TC24.11 | Factory Reset also clears `packing-custom-lists-v1` and the resulting reload naturally removes custom lists from the rendered page, with no separate teardown code needed | Create a custom list, add and check an item in it; run S20's existing Factory Reset flow | `packing-custom-lists-v1` cleared; the custom list's `<details>` section is gone from the page after the resulting reload — confirms the existing reload-based design (chosen specifically to avoid manual `LISTS` teardown) already covers this without new code |
| TC24.12 | "Restore original items" (S20) never touches custom-list content | Create a custom list, add + delete an item in it (source will be `'temp'` before Save or `'permanent'` after — never `'po'`); run S20's "Restore original items" | The custom-list item stays deleted regardless of its source, confirming the existing `source==='po'`-only filter already excludes it structurally |
| TC24.13 | Regression: S23's picker bulk "Select all"/"Deselect all" (once built) correctly includes a list created *after* Tools was first rendered | Create a custom list, then click S23's picker-wide bulk control | The new list's checkbox is included in the bulk action's effect and label computation, same as every list that existed at page-load time — confirms `visibilityCheckboxesByListId` is consulted live at click time, not snapshotted once at Tools-build time |
| TC24.14 | No console/pageerror during list creation | Create several lists, including a collision attempt and an empty-name attempt | None |

## Results

| AC # | Test Case | Steps/Command | Expected | Actual | Pass/Fail |
|------|-----------|----------------|----------|--------|-----------|
| - | TC24.1-TC24.14 | Pending — not yet implemented (TC24.5/24.6 also depend on Developer's sanity-check confirmation of the registration-ordering question; TC24.13 depends on S23 also being implemented) | | | |

**Overall verdict:** Not yet executed — testability review complete, all 14
test cases now have firm, unambiguous expected values. The one AC-level gap
this review surfaced (empty/whitespace-name handling) was resolved directly
by main the same day — see "Resolved by main's direct decision" above and
QUESTIONS.md; TC24.9 needed no change, already written to the confirmed
reading. The genuinely open architectural question this story itself
raises — whether "iterates `LISTS` generically" assumptions hold once list
membership is dynamic — is correctly routed to Developer's sanity check by
the AC's own text, not something I'm resolving or escalating here; TC24.5/
24.6 are written to the AC's stated expectation, flagged as pending that
confirmation rather than assumed. Everything else is concrete and testable,
largely by direct extension of S16's `setListVisible`/registration-map
precedent and S1(CR)/S21's already-proven per-list infrastructure reuse
pattern.

## Commands run and output

(To be filled in at execution time — no build exists yet.)
