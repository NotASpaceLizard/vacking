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
| S5 | As a user, I want a dropdown multiselect to choose which lists are displayed, so that I can focus on relevant lists for a trip. | Dropdown lists all available lists (3 for MVP); multiple lists selectable/deselectable independently; only selected lists render; selection persists across reload via localStorage; if all lists are deselected, show a friendly empty state (e.g. "No lists selected — use the dropdown above to show a list") rather than forcing a minimum-one-selected constraint; hiding a list must NOT touch its underlying checked/customization state — purely a display filter, re-showing restores prior state (regression check on S4). Markup steer (main, not a strict spec): prefer a custom checkbox-panel dropdown (button opens a panel of one checkbox per list) over native `<select multiple>` — better usability, especially on mobile, which this app needs to support well; exact implementation remains developer's call. | Done | 2 |
| S6 | As a user, I want to select or deselect every item in one list at once, so that I can quickly reset or complete a list. | **[CR 2026-08-26 — reopened, supersedes original sprint 2 delivery below]** Each list has a single dynamic control (not two separate buttons) whose label reflects what will happen next based on the list's current state: reads "Deselect all" if every item in the list is currently checked, otherwise reads "Select all"; clicking forces every item in that list to the resulting end state (full-select or full-deselect) regardless of starting mixed state; user-facing terminology uses "select"/"deselect", not "check"/"uncheck"; persists like S4. Label must recompute live from two event sources: (1) that list's own item checkboxes' change handlers, (2) the button's own click (label flips immediately after a bulk action runs); S5 visibility changes do NOT affect a per-list control's scope (only its own list's items matter), unlike S7's global control. Original AC (shipped sprint 2, now superseded): two separate "Check all"/"Uncheck all" buttons — see SPRINT_LOG.md sprint 2 for that delivery's evidence. | Done | 4 |
| S7 | As a user, I want to select or deselect every item across all currently displayed lists at once, so that I can reset everything in one action. | **[CR 2026-08-26 — reopened, supersedes original sprint 2 delivery below]** A single dynamic global control (not two separate buttons), scoped to all currently displayed lists (per S5): label reads "Deselect all" if every item in every displayed list is currently checked, otherwise "Select all"; clicking forces every displayed item to the resulting end state; hidden/deselected lists' underlying data remains untouched (unchanged from original S7 behavior); user-facing terminology uses "select"/"deselect", not "check"/"uncheck"; persists like S4/S6. Edge case (resolved 2026-08-26, see QUESTIONS.md): when zero lists are currently displayed, the global control defaults to "Select all" (not "Deselect all") — avoids a misleading label over a vacuously-true empty scope; clicking it in that state remains a no-op, unchanged from today. Label must recompute live from three event sources, not just after its own click: (1) every individual item checkbox's change handler, (2) the bulk-action button's own click, (3) S5's visibility-picker checkbox handler (since hiding/showing a list changes this control's scope). Original AC (shipped sprint 2, now superseded): two separate global "Check all"/"Uncheck all" buttons — see SPRINT_LOG.md sprint 2 for that delivery's evidence. | Done | 4 |
| S8 | As a user, I want to add a new item to a list for this session only, so that I can track a one-off item without permanently changing the list. | User types a name into a per-list inline input and clicks "Add"; the new item appears immediately inside that list as a normal checkable row (`source:'temp'`); temp items live in memory only — never written to any storage key, so they vanish on reload unless separately saved permanently (S9); UI marks temp items with a muted "(temp)" suffix reusing S13's existing `--text-muted` `#999` (no new colors). Duplicate names are allowed, no validation (a legitimate case, e.g. a genuine second "phone charger"); temp item ids are generated independently (not derived from the same `slugify(name)` scheme used for hardcoded PO items), so a duplicate name never collides with or overwrites an existing item's checked-state entry. An empty/whitespace-only name is a silent no-op on "Add" (trimmed, nothing added, no error message, input keeps whatever was typed) — no new validation-feedback UI. | In Review | 5 |
| S9 | As a user, I want to save an added item permanently, so that it appears on that list every time going forward. | Each temp item shows a "Save" button (visible only while `source:'temp'`); clicking it flips the item's `source` to `'permanent'`, appends `{listId, id, name}` to a new `packing-permanent-items-v1` localStorage array, and removes the "Save"/"(temp)" markers; on load, each list's items = its hardcoded PO items + any permanent items reloaded from that key; a permanent item behaves identically to an original PO item in every respect (checkable, bulk-actionable, ignorable) — no separate code path. Promotion leaves no leftover UI cruft — the "(temp)" badge and "Save" button elements are removed outright (not just hidden), via a targeted update to that item's row, not a full rebuild. | In Review | 5 |
| S10 | As a user, I want to ignore an item on a list, so that it stops appearing in my normal packing view without deleting it. | Every item row (PO/temp/permanent) has an "Ignore" text button; clicking it sets that item ignored in a new, independent `packing-ignored-items-v1` store (keyed by listId+itemId, parallel to and separate from the existing checked-state store) and hides that row in place (no rebuild); checked/customization state is untouched and unaffected by ignoring, same guarantee as S5's hide/re-show. **Cross-story requirement (decided 2026-08-26 sprint 5 sanity check, applies to S6/S7's already-shipped bulk controls):** ignored items are excluded both from S6/S7's select-all/deselect-all *effect* and from their "is everything checked" *label computation* — an ignored item can't be forced to a state by a bulk action and can't block or force a list's (or the global) control's label, consistent with "stops appearing in my normal packing view." | In Review | 5 |
| S11 | As a user, I want to view all items I've ignored, so that I can review or reconsider them later. | A dedicated "Ignored items" `<details>` section, placed after all list sections, default **collapsed** (unlike S2's main lists, which default expanded — this is a secondary/review-later feature); lists every item with `ignored:true` across all lists, grouped by list, regardless of that list's current S5 visibility (an ignored item shows here even if its list is currently hidden); refreshed whenever ignored state changes. Confirmed buildable exactly as stated — ignored-state tracking is fully independent of `visibleListIds` (separate storage key/concern, same pattern as S5-S7), so the panel simply iterates every list unconditionally, no architectural obstacle. | In Review | 5 |
| S12 | As a user, I want to unignore an item, so that it returns to its normal list. | From the S11 panel, each entry has an "Unignore" button; clicking it clears that item's ignored flag and un-hides its original `<li>` in its list — the checkbox never moved, so its prior checked/unchecked state is already correct with no extra bookkeeping; persists via `packing-ignored-items-v1`. Exact original position guaranteed for free, not just "should work" — ignoring never removes an `<li>` from the DOM, only toggles its `hidden` attribute in place (same mutate-in-place principle as S2/S5-S7), so the node never moves and unignoring is a positional zero-op; applies identically to PO, permanent, and temp items. | In Review | 5 |
| S13 | As a user, I want the app to use a dark color scheme, so that it's easier on the eyes and matches the look of the PO's other projects. | Entire app uses the PO's established dark palette, reusing these exact values verbatim (no new colors invented): page background `#1a1a1a`; card/list-section background `#2a2a2a`; border `#555` (single value, not the originally-floated `#444`–`#555` range — see technical notes); body text `#ddd`; links/headers/buttons accent `#4da6ff`; muted/secondary text `#999`. `:root`'s `color-scheme` changed from `light dark` to `dark` (prevents native checkboxes/UA form controls from following OS light-mode preference against the forced dark palette). Applies across all existing UI, including S5-S7 controls (visibility panel, per-list and global check-all/uncheck-all buttons). Checked items use the palette's muted `#999` as text color (replacing the current `opacity: 0.55` dim treatment, which fails WCAG AA at ~4.27:1) combined with the existing `line-through`, landing at ~5.05:1 (passes AA) — concrete, testable via computed style rather than a fuzzy visual check. Dark-only by default; no light/dark toggle (PO asked for a color scheme, not a toggle — see QUESTIONS.md). Scope confirmed CSS-only (`style.css`); `index.html` needs no changes. No functional/behavioral change to any existing story. | Done | 3 |
| S14 | As a user, I want the app to have a proper home-screen icon (a suitcase emoji), so that it looks like a real app when I save it to my phone's home screen instead of showing a generic browser icon. | A `manifest.json` is created and linked from `index.html` via `<link rel="manifest">`; its icon is an SVG containing the 🧳 emoji as centered text (no build step/image tooling required — SVG icons are natively supported by manifest.json on Android/Chrome); an `apple-touch-icon` `<link>` tag is also added in `index.html` for iOS "Add to Home Screen" reliability; manifest's `theme_color` and `background_color` are set to `#1a1a1a` to match S13's dark palette; a PNG fallback (in case SVG doesn't render well on older iOS) is explicitly a follow-up, not required for MVP; no change to existing app functionality — purely additive. | Done | 4 |
| S15 | As a user, I want to specify my trip length in days, so that the app can auto-calculate quantities for items that scale with trip length (e.g. underwear, socks). | User can input/select a trip length in days somewhere in the UI; **default 7 (one week) before the user sets a value** (resolved 2026-08-26, see QUESTIONS.md — avoids rendering zero rows on first load); persists via a new `packing-trip-length-v1` localStorage key (plain number) across reloads. Items flagged `scalesWithTripLength:true` (hardcoded in the list definitions — underwear and socks only) render as **N individual checkable rows** (one per day, e.g. `socks-1`..`socks-N`), not a single item with a quantity badge — **resolved 2026-08-26** (developer's call per original AC): preserves partial-progress tracking (e.g. "3 of 5 pairs packed"), reuses 100% of existing per-item infrastructure (checkbox, bulk actions, ignore) at zero marginal cost. All other current MVP items (shirts, pants, shorts, hoodie, shoes; all toiletries; all electronics) remain fixed quantity, a single row, unaffected. Changing trip length recalculates immediately, no reload: shrinking removes the highest-numbered rows in place, growing adds new unchecked rows; a row's prior checked value reappears automatically if trip length shrinks then grows back to a prior length (relies on checked-state storage's existing tolerance for currently-not-rendered items, same property already exercised by S5/S10's hide mechanics). Trip-length changes are a 4th recompute trigger for a scaling list's S6/S7 dynamic label (rows added/removed by a trip-length change must recompute that list's — and the global — "is everything checked" label, not just the existing item-checkbox/bulk-click/visibility triggers). | Not Started | 6 |
| S16 | As a user, I want weather-based packing recommendations, so that I get list suggestions relevant to my destination's weather. | Scope confirmed by PO (2026-08-26): **domestic (US) destinations only for now** — app looks up weather at a user-specified US destination via a client-side, keyless call using veather's proven pattern (OpenStreetMap Nominatim geocoding + api.weather.gov forecast); based on the result, app recommends a weather-based list; still no backend needed. **Design constraint (PO-mandated):** the geocoding/forecast lookup must sit behind a single, small abstraction (e.g. one "get forecast for destination" function/module) so that swapping in a worldwide provider (e.g. open-meteo.com) later, if international support becomes relevant, is a localized change inside that one function — not a rewrite of calling code. No international support is being built now; this is a design constraint on the US-only implementation, not a second implementation path. Still **blocked on PO supplying the actual weather-based list content** — main will notify the team when the PO is ready to provide it; not ready to estimate or sanity-check until that content exists. | Not Started | Backlog |

**Technical notes (sprint 5, developer follow-up confirmations, 2026-08-26):**
Answered the 5 items tester's testability check surfaced (all folded into the
S8-S12 rows above): duplicate names allowed, no validation, with a data-safety
note independent of that UX call — temp item ids are generated independently of
the `slugify(name)` scheme used for hardcoded PO items, so a same-named temp
item can never collide with/overwrite an existing item's checked-state entry;
empty/whitespace-only name is a trim-and-silent-no-op on "Add" (no new
validation-feedback UI, matches the app's existing minimal-messaging
precedent); S9 promotion cleanup confirmed complete (elements removed outright
via targeted row update, not hidden, nothing to resurface); S11 confirmed
buildable exactly as stated (ignored-state fully independent of
`visibleListIds`); S12's exact-position guarantee confirmed for free (ignore
only toggles `hidden` in place, node never moves). Also confirmed both
regression-scope items tester flagged: S13's palette will be applied explicitly
to every new element (not relying on `color-scheme: dark`'s UA defaults alone) —
add-item `<input>` gets the existing `--bg-card`/`--border`/`--text` custom
properties, Save/Ignore/Unignore are plain `<button>`s that inherit existing
accent styling for free, the ignored-items view reuses the same card-panel
treatment as `.list-picker`/`.packing-list`; and all new per-item controls are
confirmed descendants of each list's `<details>`, so S2 collapse contains them
for free, no extra code. No blockers — ready to implement.

**Technical notes (sprint 5, developer sanity check, 2026-08-26):** Biggest
architectural step so far — first time items get added/removed post-render, not
just mutated in place — but the sprint-1 reserved fields hold up. Refinements
approved (technical/architecture-level, decided directly, no product impact):
temp/permanent items live in the SAME `list.items` array as PO items (tagged by
`source`), not a parallel array — means S6/S7's bulk controls and their dynamic
labels automatically include temp/permanent items for free, zero code changes
there, since they already iterate "every item in `list.items`." `ignored` modeled
as its own persisted state object keyed by listId+itemId (`packing-ignored-items-v1`),
parallel to the existing checked-state store, not a static boolean on the item
definition — cleaner shape, same "separate concerns, separate keys" pattern as
S5/S6/S7, zero migration risk. New storage keys, none touching existing
`packing-state-v1`/`packing-visible-lists-v1`: `packing-permanent-items-v1` (S9,
array of `{listId, id, name}`), `packing-ignored-items-v1` (S10, `{listId:
{itemId: true}}`), `packing-trip-length-v1` (S15, plain number). S15's
`scalesWithTripLength:true` flag is hardcoded in the list definitions (underwear
and socks only), orthogonal to `source`/`ignored`. S15 row ids are stable and
positional (`socks-1`..`socks-N`); shrink removes the highest-numbered rows in
place, growth adds new unchecked ones — no full rebuild either direction.
Three decisions surfaced during this sanity check were resolved by scrum-master
directly (see QUESTIONS.md): S10/S6/S7 ignored-item exclusion, S15's default
trip length (7), and S15's UI treatment (N rows, confirmed per developer's own
recommendation against the AC's already-delegated call). Estimate: largest sprint
so far by a clear margin — S8-S12 together are a moderate-to-large step up from
S6/S7 (first post-init DOM add/remove); S15 is a further, separate moderate lift
on top given the recalculation/state-continuity design. No blockers, but
developer flagged this needs a real testability pass given the surface area.
Sequencing note: developer suggested (not insisting) splitting S8-S12 and S15
into two sprints given combined size — relayed to main for a sequencing call
since main explicitly directed folding S15 into this sprint. **Resolved
2026-08-26: main agreed with developer's risk read — sprint 5 = S8-S12 only;
S15 moves to sprint 6 (Sprint Assigned updated in its row above).** Rationale
(main): better to keep each slice clean and testable than combine for momentum,
especially on the first sprint where items get added/removed dynamically rather
than just mutated.

**Technical notes (sprint 5, tester testability check, 2026-08-26):** All 6
stories (as originally scoped, before the split above) confirmed testable; one
test-plan file per story drafted: test-plans/S8-add-temp-item.md (10 TCs),
S9-save-permanent-item.md (7 TCs), S10-ignore-item.md (8 TCs),
S11-view-ignored-items.md (6 TCs), S12-unignore-item.md (7 TCs),
S15-trip-length-auto-quantity.md (10 TCs) — all placeholders pending
implementation, same as every prior sprint's draft phase. Tester independently
flagged the same S10/S6-S7 exclusion question developer had already surfaced and
scrum-master had already resolved (see QUESTIONS.md and S10's AC above) —
confirms the "exclude ignored items" answer independently; TC10.6 to be updated
to that firm expected value. Tester also flagged a real tradeoff on S15's
already-decided "N rows" UI treatment: under N rows, does a shrink discard
checked state (answer: no — same non-rendered-item tolerance as hidden/ignored
items, state reappears on regrow, per developer's own design) and does growth
correctly trigger a label recompute (answer: yes, now spelled out as S15's 4th
recompute trigger above) — since S15 is now sprint 6, this gets a fresh
confirmation at that sprint's sanity check rather than being re-litigated now.
Smaller open items, all developer-implementation-level, to be confirmed before
sprint 5 (S8-S12) locks: S8/S9 id-collision handling (typed name matching an
existing item), S8 empty/whitespace-name rejection, S9 whether the temp-vs-
permanent visual marker fully disappears post-promotion, S11 whether the
ignored-items view respects S5's list-visibility filter or shows everything
regardless, S12 whether an unignored item returns to its exact original
position (flagged as a real regression risk against S1's exact-order AC).
Regression checks tester wants covered this sprint: S1's exact 34-item
list/order stays intact; S4's `packing-state-v1` schema stays backward-
compatible (no migration needed); S5 visibility filtering keeps working on
lists containing temp/permanent/ignored items; S13's dark palette must extend
to every new element sprint 5 introduces (add-item input, promote/ignore/
unignore controls, ignored-items view) — otherwise unstyled light-mode form
controls would sit on the dark theme, a real visual regression despite S13
itself staying Done; S2 collapse behavior — confirm new per-item controls live
inside each list's `<details>` (so collapsing hides them too) intentionally.

**Technical notes (sprint 4, developer sanity check + tester testability check, 2026-08-26):**
*S6/S7:* Developer confirmed the dynamic label genuinely needs live recompute logic (not
something the existing architecture handles for free) — purely additive/derived UI state,
no persistence-format change, zero risk to S1-S5. Plan: a small helper answering "are all
items in [scope] currently checked?" against the existing `state` object, a DOM reference
per button (same pattern as the existing `sectionsByListId` map), invoked from the three
event sources now captured in each story's AC above. Terminology sweep confirmed fully
covered by the button rework alone — developer grepped `script.js`/`index.html` and found
the *only* user-facing "check" text anywhere today is the 4 button labels themselves being
replaced; no separate audit needed. Estimate: small-to-medium, roughly comparable to S5.
Tester's testability check confirms both reworked test plans (test-plans/S6*.md, 10 TCs;
test-plans/S7*.md, 12 TCs) are ready, including a dedicated TC for the recompute-after-
individual-item-click behavior (S6 TC6.5; S7 TC7.9/7.10) and one genuinely new case for S7
(TC7.6: a hidden list must be excluded from the label's own "is everything checked"
computation, not just from the click's effect — stricter than the old design). AC stands as
literally written (label must reflect current state at all times) — recompute wiring is an
implementation completeness question for developer, not an AC relaxation.

*S14:* Developer pulled up veather's actual `manifest.json` to confirm the real technique:
an `icons` array with two `data:image/svg+xml` URIs (192x192 and 512x512), each a
100x100-viewBox SVG (solid `<rect>` background + centered `<text>` emoji, minimally
percent-encoded), `background_color`/`theme_color` both `#1a1a1a`. One deviation from
veather's own precedent, not a blocker: veather has no `apple-touch-icon` tag, so that part
of our AC is new rather than copied — developer's plan is to reuse the same SVG data URI for
it (consistent with the PNG fallback already being deferred). Estimate: tiny, smaller than
S13. Tester's testability check: test-plans/S14-manifest-icon.md drafted (8 TCs) — manifest
validity, exact `#1a1a1a` values, exact 🧳 in the SVG, required `<link>` tags, no-build-step/
no-new-binary-asset check, full regression re-run. Verifying `manifest.json` via direct
`fs` read rather than in-page `fetch()`, avoiding the `file://` fetch-reliability issue
flagged back at S1. Two minor open schema details (exact `icons[].sizes` convention, exact
`apple-touch-icon` href target) are developer-implementation-level, already covered by
developer's stated plan above — not blocking, same pattern as S13.

No blockers from either developer or tester. Ready to lock.

**Technical notes (S6/S7 change request + S14-S16 new stories, relayed by main, 2026-08-26):**
New PO requirements/CRs came in while S13 was mid-lock-in; per main's instruction, none of
these interrupted S13 — logged here for the next planning cycle.

*CR on S6/S7 (reopen):* PO wants the two-button "Check all"/"Uncheck all" design (both
per-list and global) merged into a single dynamic button per control, label driven by
current state ("Deselect all" if fully selected, else "Select all"), and "check"/"uncheck"
replaced with "select"/"deselect" in user-facing text generally. This invalidates
TC6.1/TC7.1 (which assert 6 and 2 distinct controls respectively) and likely other TCs
referencing the old two-button semantics — test-plans/S6* and S7* both need a fresh
developer sanity check + tester testability pass, not a quick patch, same rigor as an
original story. Also in scope: audit all user-facing UI text app-wide for the word "check"
and swap to "select" terminology (excludes non-user-facing things like the
`packing-state-v1` key name or `<input type="checkbox">`'s HTML semantics); S3's checkbox
widget itself isn't changing structurally, just wording if "check" appears in its copy.

*S14 (manifest/icon):* straightforward, low-risk, independent of everything else; pairs
naturally with S13 since `theme_color`/`background_color` reuse S13's `#1a1a1a`. Sibling
project `veather/manifest.json` has a reusable working technique (confirmed by developer,
2026-08-26): icon embedded as an inline SVG data-URI (emoji rendered as centered SVG
`<text>` over a solid `<rect>` background) — no build step/image tooling needed. Same
technique works for our suitcase emoji, just swap the emoji character; veather's example
already uses `#1a1a1a` for `background_color`/`theme_color`, matching our S13 palette, so
no color translation needed either.

*S15 (trip-length auto-quantity):* will likely need a developer data-model sanity check
before commitment — current item shape is just `{id, name}` (plus reserved `source`/
`ignored` fields per sprint-1 notes), no quantity concept yet; also note a UI-treatment
ambiguity (single item with a quantity badge vs. N individual checkable rows) that needs a
decision at that sprint's planning.

*S16 (weather-based recommendations):* still not ready to scope or estimate — blocked on PO
supplying actual list content; main will ping the team when ready. Resolved (PO, via main,
2026-08-26): domestic (US) coverage is fine for now, no international travel planned — see
QUESTIONS.md and the design constraint folded into the AC above. Sibling project
`veather/veather.html` (~lines 944-1080) has reusable working fetch-based code for the
US-only path — geocoding via OpenStreetMap Nominatim (`countrycodes=us` hardcoded), forecast
via api.weather.gov, both free/keyless — safe to build against directly now, but wrap it in
one small "get forecast for destination"-type function per the PO's flexibility constraint
rather than calling Nominatim/NWS from multiple call sites, so a future worldwide provider
swap (e.g. open-meteo.com) stays a localized change. This is forward-looking guidance for
whenever S16 is actually picked up — no action needed now, still parked on missing list
content.

**Scrum-master sequencing — approved by main, 2026-08-26 (updated same day):** Sprint 3
finished S13; sprint 4 finished S6/S7 reopen + S14. Sprint 5 = S8-S12 only (item lifecycle,
bigger data-model lift). **Update:** originally planned to fold S15 in alongside sprint 5's
data-model work, but developer's sprint-5 sanity check flagged this as the largest
combined lift yet with a genuinely different flavor of complexity (dynamic row
count/recalculation vs. add/flag/hide); main agreed with the risk read and split it —
S15 now gets its own sprint 6, planned separately with its own sanity check + testability
check. S16 stays parked in Backlog until PO supplies content. Each sprint still goes
through the usual developer sanity check + tester testability check before formal lock,
same as sprints 1-4.

**Technical notes (S13 dark color scheme, relaying new PO requirement via main, 2026-08-25):**
Palette sourced verbatim from the PO's sibling projects for visual consistency —
`vapanese/style.css` and `veather/color-palette.html` — do not invent new colors.
Decision (main, within orchestrator authority, not escalated to PO): dark-only, no
light/dark toggle; PO's ask was "a dark color scheme," and a toggle (as vapanese
implements) is more than what was requested. Sprint sequencing note (scrum-master
judgment): slotted S13 ahead of S8-S12 — it's a visual/CSS pass over *existing* UI
only and lower risk to do before S8-S12 adds more elements that would otherwise
need re-touching for dark mode afterward.

**Technical notes (S13, developer's sprint 3 sanity check, 2026-08-26):** Ran actual
WCAG contrast-ratio math against current `style.css`, not just eyeballing. No
feasibility concerns, zero risk to S1-S12 — pure CSS pass, no HTML/JS changes.
Planned approach (developer's call): CSS custom properties in `:root`
(`--bg-page`, `--bg-card`, `--border`, `--text`, `--text-muted`, `--accent`)
referenced via `var()` instead of repeating hex values. Catch found and folded into
the AC above: `style.css:2` currently sets `color-scheme: light dark;`, which is
why the app has no explicit body color/background today (silently follows OS
preference via UA defaults) — must change to `color-scheme: dark;` or native
checkboxes could still render per OS light-mode UA styling against the forced dark
palette. Contrast findings (WCAG AA normal-text floor 4.5:1, UI-boundary floor
3:1): body text `#ddd` ~12.8:1 on `#1a1a1a` / ~10.6:1 on `#2a2a2a` (excellent);
accent `#4da6ff` ~6.8:1 / ~5.6:1 (passes AA); muted `#999` ~6.1:1 on `#1a1a1a` /
~5.05:1 on `#2a2a2a` (passes AA, not AAA — fine for secondary text); checked-item
dim treatment (`opacity: 0.55` on `#ddd` text over `#2a2a2a`) resolves to an
effective ~`#8c8c8c`, only ~4.27:1 — just under the AA floor, confirmed the concern
that prompted this sanity check. Fix (approved, in AC above): checked-item text
color set directly to `#999` instead of opacity, kept with `line-through` — ~5.05:1
passes AA and reuses an existing palette color rather than inventing a new dim
shade. Border range `#444`–`#555` both land under the 3:1 UI-boundary guideline
against these backgrounds (common/deliberate for subtle dark-UI borders, not
treated as a defect) — developer recommended pinning to the single lighter value
`#555` everywhere rather than leaving an ambiguous range; approved, reflected in AC
above. Estimate: small/low complexity, single-session CSS-only pass (~116 lines in
`style.css` today), comparable to or smaller than S2's effort. No blockers —
developer ready to implement once AC is locked.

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
