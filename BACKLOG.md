# Backlog

MVP scope (per PO, 2026-08-24): three fixed lists — CLOTHES, TOILETRIES, ELECTRONICS
(literal item contents/order below). More lists and features expand later; creating
arbitrary new lists is out of scope for now (see QUESTIONS.md non-blocking entry on
"save lists").

Tech stack (PO decision, relayed by main): plain HTML/CSS/JS, no framework, no
build step, no backend. Persistence via browser localStorage. Same-WiFi/phone
access follow-up resolved — PO will mirror the repo to GitHub themselves; no
hosting/backend needed (see QUESTIONS.md, answered).

## MVP List Contents (verbatim from PO, 2026-08-24)

**CLOTHES:** underwear, socks, shirts, pants, shorts, hoodie, shoes

**TOILETRIES:** soap, face wash, shampoo, conditioner, wash cloth, hustle butter, sunscreen, bug spray, razor, nose trimmer, toothbrush, toothpaste, flossers, deoderant, water pick, cpap, laundry bag

**ELECTRONICS:** steam deck, steam deck charger, head phones, head phones charger, back up head phones, 3.5mm dongle, phone charger, reading light, reading light charger, power bank

Order above is the PO's original order — treat as display order for S1 unless a UX reason to change surfaces later. Spelling ("deoderant") kept verbatim from PO input.

| # | Story (As a... I want... so that...) | Acceptance Criteria | Status | Sprint Assigned |
|---|----------------------------------------|----------------------|--------|------------------|
| S1 | As a user, I want to see the three fixed MVP lists (Clothes, Toiletries, Electronics) with their items when I open the app, so that I can start tracking my packing. | All 3 lists render on page load with exact items/order from PO spec; static HTML/CSS/JS only, no backend/build step; works by opening the HTML file directly in a browser. | Done | 1 |
| S2 | As a user, I want to collapse/expand each list, so that I can focus on one list at a time. | Each list has a visible collapse/expand control; clicking toggles that list's items shown/hidden; default state on first load is expanded; collapsing one list doesn't affect others. | Done | 1 |
| S3 | As a user, I want to check or uncheck an item, so that I can mark it as accounted for (or not). | Each item has a click target that toggles checked/unchecked; checked items are visually distinct (e.g. strikethrough/dim); toggle is immediate, no reload. | Done | 1 |
| S4 | As a user, I want my checked/unchecked state remembered, so that I don't lose progress when I close or reload the browser. | Checked state for every item on every list persists via localStorage; reload restores exact prior state; state is scoped to this browser/device only — NOT synced across devices/browsers even though code is shared via git (confirmed non-goal for MVP per PO). | Done | 1 |
| S5 | As a user, I want a dropdown multiselect to choose which lists are displayed, so that I can focus on relevant lists for a trip. | Dropdown lists all available lists (3 for MVP); multiple lists selectable/deselectable independently; only selected lists render; selection persists across reload via localStorage; if all lists are deselected, show a friendly empty state (e.g. "No lists selected — use the dropdown above to show a list") rather than forcing a minimum-one-selected constraint; hiding a list must NOT touch its underlying checked/customization state — purely a display filter, re-showing restores prior state (regression check on S4). Markup steer (main, not a strict spec): prefer a custom checkbox-panel dropdown (button opens a panel of one checkbox per list) over native `<select multiple>` — better usability, especially on mobile, which this app needs to support well; exact implementation remains developer's call. | In Review | 2 |
| S6 | As a user, I want to check or uncheck every item in one list at once, so that I can quickly reset or complete a list. | Each list has two separate controls — a "Check all" button and an "Uncheck all" button (not a single ambiguous toggle); each forces every item in that list to the specified end state regardless of starting mixed state; persists like S4. | In Review | 2 |
| S7 | As a user, I want to check or uncheck every item across all currently displayed lists at once, so that I can reset everything in one action. | Two separate global controls — "Check all" and "Uncheck all" — each affecting only currently displayed (per S5) lists; sets every item in every displayed list to the specified end state; hidden/deselected lists' underlying data must remain untouched (not just visually unaffected); persists like S4/S6. | In Review | 2 |
| S8 | As a user, I want to add a new item to a list for this session only, so that I can track a one-off item without permanently changing the list. | User can type a name and add it to a chosen list; temp item appears immediately and is checkable; does NOT survive reload unless separately saved permanently (S9); UI distinguishes temp vs. permanent items (visual TBD w/ developer). | Not Started | Backlog |
| S9 | As a user, I want to save an added item permanently, so that it appears on that list every time going forward. | A temp item (S8) can be promoted to permanent; persists across reloads via localStorage same as original PO-supplied items; behaves identically to original items once permanent (checkable, ignorable, etc.). | Not Started | Backlog |
| S10 | As a user, I want to ignore an item on a list, so that it stops appearing in my normal packing view without deleting it. | User can mark any item (original/temp/permanent) as ignored; ignored items removed from normal list view immediately; ignored state persists via localStorage. | Not Started | Backlog |
| S11 | As a user, I want to view all items I've ignored, so that I can review or reconsider them later. | Dedicated view/section lists every currently-ignored item, grouped by list; accessible from main UI without leaving the page; reflects current ignored state accurately. | Not Started | Backlog |
| S12 | As a user, I want to unignore an item, so that it returns to its normal list. | From the ignored-items view (S11), user can unignore an item; item returns to its original list in its prior checked/unchecked state; persists via localStorage. | Not Started | Backlog |

**Technical notes (from developer, sprint 1 sanity check, 2026-08-24):** Model data
as an array of lists (`{id, name, items:[{id, name}]}`), render via loop rather than
bespoke per-list markup. Give every item a stable string id; store checked/ignored
state keyed by item id in a state object separate from static item definitions
(avoids index-based state breaking when S8/S9 insert temp/permanent items). Reserve
(don't build yet) a `source: 'po'|'temp'|'permanent'` field and an `ignored` boolean
on the item shape now so S5-S12 bolt on without a rewrite. No user-facing or
estimate impact on S1-S4. Implementation detail (developer's call, not a product
decision): native `<details>/<summary>` for collapsible lists, real
`<input type="checkbox">` for items — free keyboard/screen-reader support.

**Technical notes (sprint 2, from developer's S5-S7 review, 2026-08-24):** S5's
selected/visible-lists value stored under its own localStorage key
(`packing-visible-lists-v1`, plain array of visible list ids) rather than nested
into the existing `packing-state-v1` checked-state blob — keeps "what's checked"
and "what's shown" independent, no migration risk. Missing key defaults to all 3
visible (backward compatible, no explicit first-run logic needed). Regression risk
caught and fixed: the existing `render()` unconditionally rebuilds the whole DOM
and forces every `<details>` open — calling it again from S6/S7's bulk-action
handlers would silently re-expand any list the user had collapsed (S2 regression).
Fix: bulk actions update existing checkbox DOM nodes' `.checked` in place instead
of calling `render()` again — no new persisted state, no collapse-state tracking
needed. Markup: developer independently chose a checkbox-panel dropdown (matches
main's steer above) — tester should plan individual checkbox clicks in Playwright,
not `selectOption`/ctrl-click semantics.

**Status values:** `Not Started` / `In Progress` / `Blocked` / `In Review` / `Done`

**Notes:**
- Every story needs testable acceptance criteria before it can be committed to a sprint.
- Blocked stories should reference the relevant entry in QUESTIONS.md.
